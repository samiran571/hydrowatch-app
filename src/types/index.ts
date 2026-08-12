export type Severity = 'NORMAL' | 'WARNING' | 'HIGH' | 'CRITICAL';
export type CommunicationStatus = 'ONLINE' | 'OFFLINE';
export type UserRole = 'ADMIN' | 'OPERATOR' | 'ENGINEER';

export type AnomalyType =
  | 'Sudden Spike'
  | 'Sudden Drop'
  | 'Stuck Reading'
  | 'Missing Data'
  | 'Communication Failure'
  | 'Low Battery'
  | 'Possible Flood Event'
  | 'Sensor Degradation'
  | 'Impossible Value'
  | 'Rapid Oscillation';

export interface Station {
  id: string;
  name: string;
  location: string;
  lat: number;
  lng: number;
  station_type: 'Groundwater' | 'Surface River' | 'Reservoir' | 'Canal';
  water_level: number; // in meters (m)
  previous_water_level: number;
  baseline_level: number;
  change_val: number;
  battery_percentage: number;
  signal_strength: number; // 0-100%
  communication_status: CommunicationStatus;
  ai_status: Severity;
  sensor_health: number; // 0-100%
  last_updated: string;
  installation_date: string;
  maintenance_recommended: boolean;
  predicted_failure_risk: number; // 0-100%
  temperature: number; // °C
  rainfall: number; // mm/hr
}

export interface TelemetryReading {
  station_id: string;
  timestamp: string;
  water_level: number;
  previous_level: number;
  delta: number;
  battery_percentage: number;
  signal_strength: number;
  communication_status: CommunicationStatus;
  temperature: number;
  rainfall: number;
  sensor_status: 'HEALTHY' | 'DEGRADED' | 'FAULTY' | 'DISCONNECTED';
}

export interface PipelineStep {
  step: number;
  name: string;
  status: 'PASSED' | 'FLAGGED' | 'CONFIRMED' | 'INFO';
  details: string;
  value: string;
}

export interface AnomalyFactorBreakdown {
  historical_dev_pct: number;
  rate_of_change_m_per_hr: number;
  std_dev_sigma: number;
  consecutive_identical_count: number;
  missing_duration_sec: number;
  battery_level: number;
  signal_quality: number;
  nearby_comparison: 'STABLE' | 'ELEVATED' | 'CORRELATED';
  weather_context: 'NO_RAIN' | 'MODERATE_RAIN' | 'HEAVY_RAIN';
}

export interface AnomalyResult {
  id: string;
  station_id: string;
  station_name: string;
  timestamp: string;
  anomaly_type: AnomalyType;
  severity: Severity;
  anomaly_score: number; // 0 - 100
  confidence: number; // e.g. 96%
  explanation: string;
  recommended_action: string;
  decision_pipeline: PipelineStep[];
  factors: AnomalyFactorBreakdown;
  is_real_water_event: boolean;
}

export interface Alert {
  id: string;
  station_id: string;
  station_name: string;
  timestamp: string;
  type: AnomalyType;
  severity: Severity;
  description: string;
  ai_confidence: number;
  status: 'ACTIVE' | 'ACKNOWLEDGED' | 'RESOLVED';
  recommended_action: string;
  assigned_engineer?: string;
}

export interface MaintenanceTicket {
  id: string;
  station_id: string;
  station_name: string;
  issue: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  assigned_engineer: string;
  status: 'OPEN' | 'ASSIGNED' | 'IN_PROGRESS' | 'RESOLVED';
  created_at: string;
  resolved_at?: string;
  notes: string[];
  predicted_failure_risk: number;
}

export interface DataQualityMetric {
  station_id: string;
  station_name: string;
  missing_readings: number;
  duplicate_readings: number;
  invalid_values: number;
  sensor_spikes: number;
  comm_gaps: number;
  completeness_pct: number;
  quality_score: number; // 0-100
}

export interface RegionalWaterEvent {
  id: string;
  region_name: string;
  affected_stations: string[];
  avg_water_increase: number;
  rainfall_mm: number;
  severity: Severity;
  confidence: number;
  classification: 'POSSIBLE_REAL_WATER_EVENT' | 'SENSOR_FAULT_CONTAINED';
  timestamp: string;
  summary: string;
}

export interface EventFeedItem {
  id: string;
  timestamp: string;
  station_id: string;
  station_name: string;
  message: string;
  severity: Severity;
  category: 'TELEMETRY' | 'AI_VALIDATION' | 'ALERT' | 'MAINTENANCE' | 'COMMUNICATION';
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department: string;
  avatarUrl: string;
}

export type DemoScenario =
  | 'NORMAL'
  | 'SENSOR_SPIKE'
  | 'SENSOR_FAILURE'
  | 'COMM_FAILURE'
  | 'HEAVY_RAINFALL'
  | 'REGIONAL_RISE';
