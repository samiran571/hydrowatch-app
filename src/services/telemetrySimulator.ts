import { Station, Alert, EventFeedItem, DemoScenario } from '../types';
import { evaluateStationTelemetry } from './aiEngine';

export interface TelemetryTickResult {
  updatedStations: Station[];
  newAlerts: Alert[];
  newEventItems: EventFeedItem[];
  activeScenarioName: string;
}

export function generateTelemetryTick(
  currentStations: Station[],
  currentScenario: DemoScenario,
  scenarioStepCounter: number
): TelemetryTickResult {
  const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const updatedStations: Station[] = [];
  const newAlerts: Alert[] = [];
  const newEventItems: EventFeedItem[] = [];

  currentStations.forEach(station => {
    let nextLevel = station.water_level;
    let nextBattery = station.battery_percentage;
    let nextSignal = station.signal_strength;
    let nextComm = station.communication_status;
    let nextRainfall = station.rainfall;

    // Apply Scenario Specific Logic
    if (currentScenario === 'SENSOR_SPIKE' && station.id === 'DWLR-102') {
      // Reproduce prompt example sequence based on step counter
      const spikeSequence = [4.32, 4.34, 17.80, 4.33, 4.35];
      const seqIndex = scenarioStepCounter % spikeSequence.length;
      nextLevel = spikeSequence[seqIndex];
      nextRainfall = 0.0;
    } else if (currentScenario === 'SENSOR_FAILURE' && station.id === 'DWLR-104') {
      // Sensor degradation / impossible value
      const failureSequence = [-999.0, 45.8, 14.25, 0.0, 88.5];
      nextLevel = failureSequence[scenarioStepCounter % failureSequence.length];
    } else if (currentScenario === 'COMM_FAILURE' && station.id === 'DWLR-103') {
      nextBattery = 0;
      nextSignal = 0;
      nextComm = 'OFFLINE';
    } else if (currentScenario === 'HEAVY_RAINFALL') {
      nextRainfall = 58.4 + Math.sin(scenarioStepCounter) * 10;
      // Slight gradual water level rise due to rain
      nextLevel = station.baseline_level + 0.3 + (scenarioStepCounter * 0.05);
    } else if (currentScenario === 'REGIONAL_RISE' && ['DWLR-101', 'DWLR-102', 'DWLR-105'].includes(station.id)) {
      // Coordinated real water event!
      nextRainfall = 62.0;
      nextLevel = station.baseline_level + 1.25 + (Math.sin(scenarioStepCounter * 0.5) * 0.2);
    } else {
      // Normal minor fluctuation (+/- 0.02m)
      const noise = (Math.random() - 0.5) * 0.03;
      nextLevel = Math.max(0.5, Number((station.water_level + noise).toFixed(2)));
      if (Math.random() < 0.1) {
        nextBattery = Math.max(10, station.battery_percentage - 1);
      }
      if (currentScenario === 'NORMAL') {
        nextComm = 'ONLINE';
        if (nextBattery < 20) nextBattery = 85;
      }
    }

    const previousLevel = station.water_level;
    const changeVal = Number((nextLevel - previousLevel).toFixed(2));

    const candidateStation: Station = {
      ...station,
      previous_water_level: previousLevel,
      water_level: Number(nextLevel.toFixed(2)),
      change_val: changeVal,
      battery_percentage: nextBattery,
      signal_strength: nextSignal,
      communication_status: nextComm,
      rainfall: Number(nextRainfall.toFixed(1)),
      last_updated: 'Just now',
    };

    // Evaluate AI
    const aiResult = evaluateStationTelemetry(candidateStation, currentStations);
    candidateStation.ai_status = aiResult.severity;
    if (aiResult.severity === 'CRITICAL' || aiResult.severity === 'HIGH') {
      candidateStation.maintenance_recommended = true;
      candidateStation.predicted_failure_risk = Math.min(98, candidateStation.predicted_failure_risk + 15);
    } else if (aiResult.severity === 'NORMAL') {
      candidateStation.predicted_failure_risk = Math.max(4, candidateStation.predicted_failure_risk - 2);
    }

    updatedStations.push(candidateStation);

    // Generate Alert if Warning/High/Critical
    if (aiResult.severity !== 'NORMAL') {
      const alertId = `ALT-${Math.floor(1000 + Math.random() * 9000)}`;
      newAlerts.push({
        id: alertId,
        station_id: candidateStation.id,
        station_name: candidateStation.name,
        timestamp: nowStr,
        type: aiResult.anomaly_type,
        severity: aiResult.severity,
        description: aiResult.explanation,
        ai_confidence: aiResult.confidence,
        status: 'ACTIVE',
        recommended_action: aiResult.recommended_action,
      });

      // Add to live event log
      newEventItems.push({
        id: `EVT-${Date.now()}-${candidateStation.id}`,
        timestamp: nowStr,
        station_id: candidateStation.id,
        station_name: candidateStation.name,
        message: `${aiResult.anomaly_type} detected (${aiResult.severity}) — Water Level: ${nextLevel.toFixed(2)} m`,
        severity: aiResult.severity,
        category: 'AI_VALIDATION',
      });
    } else if (Math.random() < 0.15) {
      newEventItems.push({
        id: `EVT-${Date.now()}-${candidateStation.id}`,
        timestamp: nowStr,
        station_id: candidateStation.id,
        station_name: candidateStation.name,
        message: `Telemetry synced cleanly. Level: ${nextLevel.toFixed(2)} m, Battery: ${nextBattery}%`,
        severity: 'NORMAL',
        category: 'TELEMETRY',
      });
    }
  });

  return {
    updatedStations,
    newAlerts,
    newEventItems,
    activeScenarioName: currentScenario,
  };
}
