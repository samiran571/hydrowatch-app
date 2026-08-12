import React, { useState } from 'react';
import { Presentation, ChevronLeft, ChevronRight, X, Sparkles, CheckCircle2 } from 'lucide-react';

interface DeckModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PresentationDeckModal: React.FC<DeckModalProps> = ({ isOpen, onClose }) => {
  const [slideIndex, setSlideIndex] = useState(0);

  if (!isOpen) return null;

  const slides = [
    {
      slideNum: 1,
      title: 'Digital Water Level Recorder: AI-Based DWLR Monitoring & Anomaly Detection',
      subtitle: 'An advanced, real-time analytics and predictive maintenance platform for modern hydrological networks.',
      type: 'COVER',
      highlights: [
        'Central Water Commission & State Irrigation Authorities',
        'Real-Time IoT Telemetry & ML Validation',
        'Context-Aware Anomaly Classification'
      ]
    },
    {
      slideNum: 2,
      title: 'Understanding the Problems & Scale of Challenge',
      subtitle: '1,000 Active Stations × 96 Readings/Day = 96,000 Total Daily Readings',
      type: 'PROBLEM',
      highlights: [
        '01. Massive Volume: Millions of records impossible to monitor manually.',
        '02. Data Quality: Acoustic spikes, stuck transducers & comm dropouts.',
        '03. Delayed Detection: Manual identification delays maintenance & flood response.'
      ]
    },
    {
      slideNum: 3,
      title: 'Effectiveness & Competitive Edge',
      subtitle: 'Transforming Hydrological Network Operations with Context-Aware AI',
      type: 'SOLUTION',
      highlights: [
        '01. Real-Time AI Monitoring: Detects sensor faults & comm dropouts in seconds.',
        '02. Faster Decision Making: Instant alerts eliminate manual screening.',
        '03. Context-Aware Detection: Cross-checks nearby stations & weather.',
        '04. Predictive Maintenance: Identifies sensor zero-drift before failure.'
      ]
    },
    {
      slideNum: 4,
      title: 'Traditional vs. Proposed AI System & Expected Pilot Outcomes',
      subtitle: 'Quantitative Performance Improvements',
      type: 'COMPARISON',
      highlights: [
        '70% Faster Anomaly Detection',
        '60% Reduction in False Alarms',
        '30% Lower Maintenance & Field Operations Cost',
        'Manual Monitoring → Automated AI Validation',
        'Fixed Thresholds → Intelligent Contextual Engine'
      ]
    },
    {
      slideNum: 5,
      title: 'Core Platform Features',
      subtitle: 'Advanced Monitoring, Analytics & Intelligent Anomaly Detection',
      type: 'FEATURES',
      highlights: [
        'Real-Time DWLR Monitoring: Live water levels, battery status, RF health.',
        'AI-Powered Detection: Automatic spike, drop & stuck value detection.',
        'Intelligent Alert System: Multi-channel SMS/Email/Dashboard dispatch.',
        'Interactive GIS Control Center: Geospatial Leaflet mapping & trend charts.'
      ]
    },
    {
      slideNum: 6,
      title: 'Technical Approach & Production Tech Stack',
      subtitle: 'Modular End-to-End Enterprise Architecture',
      type: 'STACK',
      highlights: [
        'Frontend: React.js, Tailwind CSS, Recharts, Leaflet GIS',
        'Backend API: FastAPI (Python REST & WebSockets)',
        'Database: PostgreSQL + TimescaleDB Time-Series Engine',
        'AI/ML: Scikit-Learn, NumPy, Pandas, Isolation Forest, 5-Sigma Rules'
      ]
    },
    {
      slideNum: 7,
      title: 'Sample Data & AI Analysis Demonstration',
      subtitle: 'Cross-Referencing Telemetry with Historical & Weather Context',
      type: 'DEMO',
      highlights: [
        '10:00 — 4.32 m — NORMAL',
        '10:15 — 4.34 m — NORMAL',
        '10:30 — 17.80 m — ANOMALY (Sensor Spike Confirmed)',
        '10:45 — 4.33 m — NORMAL',
        'AI Decision: 17.80m differs by +312% from baseline. Nearby stations stable, zero rainfall. 96% Confidence: Sensor Fault.'
      ]
    },
    {
      slideNum: 8,
      title: 'AI Analysis Flow & Live Output Alert',
      subtitle: 'Multi-Stage Automated Validation Pipeline',
      type: 'FLOW',
      highlights: [
        'Step 01: DWLR Telemetry Ingestion & Boundary Cleaning',
        'Step 02: AI Comparison (Historical + Spatial + Weather)',
        'Step 03: Fault Detection & Alert Dispatch',
        'Live Output: Station DWLR-102 | Spike Detected | Action: Inspect transducer immediately'
      ]
    },
    {
      slideNum: 9,
      title: 'Scalability, Audience & Cost Breakdown',
      subtitle: 'Projected Sustainability & Operational Cost Efficiency',
      type: 'BUSINESS',
      highlights: [
        'Target Stakeholders: Central Water Commission, State Irrigation Depts, Dam Authorities, Smart Cities',
        'Scalability: Cloud-Native architecture supporting 10,000+ DWLR stations',
        'Operational Savings: Reduced field dispatch trips & emergency repairs'
      ]
    },
    {
      slideNum: 10,
      title: 'Strategic Future Roadmap',
      subtitle: 'Milestones & Key Initiatives for System Expansion',
      type: 'ROADMAP',
      highlights: [
        '01. Advanced Flood Forecasting: Satellite SAR & Doppler Radar integration.',
        '02. Mobile App: Field engineer mobile app for geo-tagged work orders.',
        '03. Digital Twin: Real-time network digital twin simulation.',
        '04. Large-Scale Nationwide Deployment: Unified river, reservoir & groundwater monitoring.'
      ]
    }
  ];

  const currentSlide = slides[slideIndex];

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6">
      <div className="bg-slate-900 border border-slate-700 rounded-3xl w-full max-w-4xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Presentation className="w-5 h-5 text-hydro-400" />
            <span className="font-extrabold text-sm text-white">Official Platform Presentation Slide Deck</span>
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-hydro-500/20 text-hydro-300 border border-hydro-500/30">
              Slide {slideIndex + 1} of {slides.length}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Slide Canvas Area */}
        <div className="flex-1 p-6 sm:p-10 overflow-y-auto bg-gradient-to-br from-slate-900 via-slate-950 to-hydro-950 flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <div className="text-xs font-mono font-bold text-teal-400 uppercase tracking-widest">
              SLIDE 0{currentSlide.slideNum} • {currentSlide.type}
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-snug">
              {currentSlide.title}
            </h2>
            <p className="text-sm text-slate-300 font-medium">
              {currentSlide.subtitle}
            </p>
          </div>

          <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-6 shadow-inner space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-hydro-300 mb-2">Key Takeaways & Details</div>
            {currentSlide.highlights.map((item, idx) => (
              <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-200 leading-relaxed font-medium">
                <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Modal Controls Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between">
          <button
            disabled={slideIndex === 0}
            onClick={() => setSlideIndex(prev => Math.max(0, prev - 1))}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 text-xs font-bold flex items-center gap-1.5 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous Slide</span>
          </button>

          <div className="flex items-center gap-1.5">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setSlideIndex(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${i === slideIndex ? 'bg-hydro-400 w-6' : 'bg-slate-700 hover:bg-slate-500'}`}
              />
            ))}
          </div>

          <button
            disabled={slideIndex === slides.length - 1}
            onClick={() => setSlideIndex(prev => Math.min(slides.length - 1, prev + 1))}
            className="px-4 py-2 rounded-xl bg-hydro-500 hover:bg-hydro-400 disabled:opacity-40 text-white text-xs font-bold flex items-center gap-1.5 transition-colors"
          >
            <span>Next Slide</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
