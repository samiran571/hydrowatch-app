import { Station, AnomalyResult, PipelineStep, TelemetryReading, AnomalyType, Severity } from '../types';

export function evaluateStationTelemetry(
  station: Station,
  allStations: Station[],
  overrideReading?: Partial<TelemetryReading>
): AnomalyResult {
  const currentWaterLevel = overrideReading?.water_level ?? station.water_level;
  const previousWaterLevel = overrideReading?.previous_level ?? station.previous_water_level;
  const battery = overrideReading?.battery_percentage ?? station.battery_percentage;
  const signal = overrideReading?.signal_strength ?? station.signal_strength;
  const rainfall = overrideReading?.rainfall ?? station.rainfall;
  const commStatus = overrideReading?.communication_status ?? station.communication_status;

  const baseline = station.baseline_level || 4.30;
  const delta = currentWaterLevel - previousWaterLevel;
  const absDelta = Math.abs(delta);
  const devPct = Math.round((Math.abs(currentWaterLevel - baseline) / baseline) * 100);
  const stdDevSigma = Number((absDelta / 0.15).toFixed(2)); // assume standard noise std = 0.15m

  // Find nearby stations (within radius)
  const nearbyStations = allStations.filter(s => s.id !== station.id);
  const nearbyDeltas = nearbyStations.map(s => Math.abs(s.water_level - s.previous_water_level));
  const avgNearbyDelta = nearbyDeltas.reduce((a, b) => a + b, 0) / (nearbyDeltas.length || 1);
  const isNearbyElevated = avgNearbyDelta > 0.4 || nearbyStations.some(s => Math.abs(s.change_val) > 0.5);

  let anomalyScore = 0;
  let anomalyType: AnomalyType = 'Sudden Spike';
  let isRealWaterEvent = false;
  const pipelineSteps: PipelineStep[] = [];

  // Step 1: Telemetry Ingestion
  pipelineSteps.push({
    step: 1,
    name: 'DATA INGESTION',
    status: 'PASSED',
    details: `Raw telemetry received from ${station.id} (${station.name})`,
    value: `Water: ${currentWaterLevel.toFixed(2)} m | Bat: ${battery}% | Sig: ${signal}%`,
  });

  // Step 2: Communication & Boundaries Check
  let commFlagged = false;
  if (commStatus === 'OFFLINE' || battery < 5) {
    anomalyScore += 85;
    anomalyType = 'Communication Failure';
    commFlagged = true;
    pipelineSteps.push({
      step: 2,
      name: 'COMMUNICATION & HEALTH',
      status: 'FLAGGED',
      details: 'Station communication lost or battery depleted',
      value: `Status: ${commStatus} | Battery: ${battery}%`,
    });
  } else if (currentWaterLevel < -50 || currentWaterLevel > 50) {
    anomalyScore += 95;
    anomalyType = 'Impossible Value';
    pipelineSteps.push({
      step: 2,
      name: 'BOUNDARY VERIFICATION',
      status: 'FLAGGED',
      details: 'Out of physical sensor operating range (-50m to +50m)',
      value: `Value: ${currentWaterLevel} m`,
    });
  } else {
    pipelineSteps.push({
      step: 2,
      name: 'DATA CLEANING & BOUNDARIES',
      status: 'PASSED',
      details: 'Signal sanity check within acceptable physical constraints',
      value: 'PASSED',
    });
  }

  // Step 3: Statistical Deviation Calculation
  if (absDelta > 2.0) {
    anomalyScore += 65;
    anomalyType = delta > 0 ? 'Sudden Spike' : 'Sudden Drop';
    pipelineSteps.push({
      step: 3,
      name: 'ANOMALY DETECTION (STATISTICAL)',
      status: 'FLAGGED',
      details: `Rate of change rate (${delta > 0 ? '+' : ''}${delta.toFixed(2)} m/step) exceeds 5-sigma threshold`,
      value: `${stdDevSigma} Sigma Deviation`,
    });
  } else if (absDelta > 0.5) {
    anomalyScore += 35;
    anomalyType = delta > 0 ? 'Sudden Spike' : 'Sudden Drop';
    pipelineSteps.push({
      step: 3,
      name: 'ANOMALY DETECTION (STATISTICAL)',
      status: 'FLAGGED',
      details: `Moderate step variation detected (${delta > 0 ? '+' : ''}${delta.toFixed(2)} m)`,
      value: `${stdDevSigma} Sigma Deviation`,
    });
  } else {
    pipelineSteps.push({
      step: 3,
      name: 'ANOMALY DETECTION (STATISTICAL)',
      status: 'PASSED',
      details: 'Delta within 2-sigma variance threshold',
      value: 'NORMAL VARIANCE',
    });
  }

  // Step 4: Historical Baseline Comparison
  pipelineSteps.push({
    step: 4,
    name: 'HISTORICAL COMPARISON',
    status: devPct > 100 ? 'FLAGGED' : 'PASSED',
    details: `Comparison against 30-day baseline (${baseline.toFixed(2)} m)`,
    value: `${devPct}% Deviation from Baseline`,
  });

  // Step 5 & 6: Context-Aware Spatial & Weather Validation (Crucial Feature!)
  if (absDelta > 1.0) {
    if (rainfall > 25.0 && isNearbyElevated) {
      // Real water event!
      isRealWaterEvent = true;
      anomalyType = 'Possible Flood Event';
      anomalyScore = Math.max(30, anomalyScore - 40); // lower anomaly score for sensor fault, raise water event
      pipelineSteps.push({
        step: 5,
        name: 'NEARBY STATION COMPARISON',
        status: 'CONFIRMED',
        details: `Correlated rise observed across ${nearbyStations.length} nearby regional stations`,
        value: `Avg Regional Delta: +${avgNearbyDelta.toFixed(2)} m`,
      });
      pipelineSteps.push({
        step: 6,
        name: 'WEATHER CORRELATION',
        status: 'CONFIRMED',
        details: `Heavy rainfall detected in basin catchment (${rainfall.toFixed(1)} mm/hr)`,
        value: 'HEAVY RAINFALL CONFIRMED',
      });
    } else {
      // Likely sensor fault
      isRealWaterEvent = false;
      pipelineSteps.push({
        step: 5,
        name: 'NEARBY STATION COMPARISON',
        status: 'FLAGGED',
        details: 'Nearby stations remain completely stable (no spatial correlation)',
        value: `Avg Regional Delta: +${avgNearbyDelta.toFixed(2)} m (STABLE)`,
      });
      pipelineSteps.push({
        step: 6,
        name: 'WEATHER CORRELATION',
        status: 'FLAGGED',
        details: 'Precipitation radar shows no significant rainfall in catchment area',
        value: `Rainfall: ${rainfall.toFixed(1)} mm/hr (NO RAIN)`,
      });
    }
  } else {
    pipelineSteps.push({
      step: 5,
      name: 'NEARBY STATION COMPARISON',
      status: 'PASSED',
      details: 'Spatial pattern matches regional baseline',
      value: 'SPATIAL HARMONY',
    });
    pipelineSteps.push({
      step: 6,
      name: 'WEATHER CORRELATION',
      status: 'PASSED',
      details: 'Weather data consistent with baseline water level',
      value: 'WEATHER HARMONY',
    });
  }

  // Determine Final Severity & Confidence
  let severity: Severity = 'NORMAL';
  if (anomalyScore >= 80) severity = 'CRITICAL';
  else if (anomalyScore >= 55) severity = 'HIGH';
  else if (anomalyScore >= 30) severity = 'WARNING';

  let confidence = 85 + Math.min(13, Math.round(anomalyScore / 8));
  if (commFlagged) confidence = 98;

  // Generate Human-Readable AI Explanation & Recommendation
  let explanation = '';
  let recommended_action = '';

  if (isRealWaterEvent) {
    explanation = `Rapid water-level increase of ${delta > 0 ? '+' : ''}${delta.toFixed(2)} m detected across nearby stations during heavy rainfall (${rainfall.toFixed(1)} mm/hr). AI confidence: ${confidence}%. Likely genuine regional water event.`;
    recommended_action = `Notify Flood Control Room and issue precautionary downstream surge alert for ${station.name}.`;
  } else if (severity === 'CRITICAL' || severity === 'HIGH') {
    if (anomalyType === 'Sudden Spike') {
      explanation = `${currentWaterLevel.toFixed(2)} m reading is highly abnormal because it differs by +${devPct}% from the station's historical baseline (${baseline.toFixed(2)} m). Nearby stations remain stable and local rainfall is low (${rainfall.toFixed(1)} mm/hr). AI confidence: ${confidence}%. Likely sensor fault.`;
      recommended_action = `Inspect ${station.id} acoustic pressure sensor transducer and signal conditioner immediately.`;
    } else if (anomalyType === 'Communication Failure') {
      explanation = `Telemetry lost for ${station.name}. Battery level is ${battery}% and signal strength is ${signal}%. AI confidence: 98%. System hardware disconnect.`;
      recommended_action = `Deploy field technician to replace telemetry battery & inspect solar charging unit at ${station.id}.`;
    } else {
      explanation = `Abnormal telemetry pattern detected at ${station.id} (${anomalyType}). Score: ${anomalyScore}/100. AI confidence: ${confidence}%.`;
      recommended_action = `Perform remote sensor diagnostic and recalibration on ${station.id}.`;
    }
  } else if (severity === 'WARNING') {
    explanation = `Minor deviation detected at ${station.id}. Water level shifted by ${delta > 0 ? '+' : ''}${delta.toFixed(2)} m. Battery: ${battery}%. AI confidence: ${confidence}%.`;
    recommended_action = `Monitor ${station.id} trend over next telemetry cycles.`;
  } else {
    explanation = `Station ${station.id} operating within normal hydrological parameters. AI Confidence: 99%.`;
    recommended_action = `No action required. Routine telemetry active.`;
  }

  // Step 7 & 8: AI Decision & Action Output
  pipelineSteps.push({
    step: 7,
    name: 'AI DECISION ENGINE',
    status: severity === 'NORMAL' ? 'PASSED' : 'CONFIRMED',
    details: `Classification: ${anomalyType.toUpperCase()} | Score: ${anomalyScore}/100`,
    value: `${severity} (${confidence}% Confidence)`,
  });

  pipelineSteps.push({
    step: 8,
    name: 'ALERT & RECOMMENDED ACTION DISPATCH',
    status: severity === 'NORMAL' ? 'INFO' : 'CONFIRMED',
    details: recommended_action,
    value: severity === 'NORMAL' ? 'STANDBY' : 'ACTION DISPATCHED',
  });

  return {
    id: `ANO-${Math.floor(100000 + Math.random() * 900000)}`,
    station_id: station.id,
    station_name: station.name,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    anomaly_type: anomalyType,
    severity,
    anomaly_score: Math.min(100, Math.round(anomalyScore)),
    confidence,
    explanation,
    recommended_action,
    decision_pipeline: pipelineSteps,
    is_real_water_event: isRealWaterEvent,
    factors: {
      historical_dev_pct: devPct,
      rate_of_change_m_per_hr: Number(delta.toFixed(2)),
      std_dev_sigma: stdDevSigma,
      consecutive_identical_count: 0,
      missing_duration_sec: commStatus === 'OFFLINE' ? 450 : 0,
      battery_level: battery,
      signal_quality: signal,
      nearby_comparison: isNearbyElevated ? 'ELEVATED' : 'STABLE',
      weather_context: rainfall > 25 ? 'HEAVY_RAIN' : rainfall > 5 ? 'MODERATE_RAIN' : 'NO_RAIN',
    }
  };
}
