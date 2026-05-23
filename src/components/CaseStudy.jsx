import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Cpu, Activity, BarChart2, Shield, Heart, Smile, Brain } from 'lucide-react';

const GithubIcon = ({ size = 20, ...props }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);


export default function CaseStudy({ project, onBack }) {
  // Scroll to top of case study when opened
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [project]);

  if (!project) return null;

  return (
    <motion.div
      className="case-study-overlay"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 30 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="case-study-back">
        <button onClick={onBack} className="btn-back">
          <ArrowLeft size={16} />
          Back to Portfolio
        </button>
      </div>

      <div className="case-study-container">
        {/* Header */}
        <div className="case-study-header">
          <span className="section-label">{project.category}</span>
          <h1 className="case-study-title">{project.title}</h1>
          <p className="about-introduction">{project.description}</p>
          
          <div className="case-study-meta">
            <div className="meta-item">
              <h5>Role</h5>
              <p>{project.meta.role}</p>
            </div>
            <div className="meta-item">
              <h5>Timeline</h5>
              <p>{project.meta.timeline}</p>
            </div>
            <div className="meta-item">
              <h5>Core Stack</h5>
              <p>{project.meta.stack}</p>
            </div>
          </div>
        </div>

        {/* Hero Visual / Interactive Screenshot */}
        <div className="case-study-hero-img-wrapper">
          <div className="schematic-canvas">
            {project.id === 'server-monitor' ? (
              <ServerMonitorVisual active={true} />
            ) : (
              <FaceEmotionVisual active={true} />
            )}
          </div>
        </div>

        {/* Project Overview */}
        <div className="case-study-section">
          <h3>Project Overview</h3>
          <p>{project.overview}</p>
        </div>

        {/* Problem Statement */}
        <div className="case-study-section">
          <h3>Problem Statement</h3>
          <p>{project.problem}</p>
        </div>

        {/* Workflow */}
        <div className="case-study-section">
          <h3>Workflow & Architecture</h3>
          <p>{project.workflowDesc}</p>
          <ul>
            {project.workflow.map((step, index) => (
              <li key={index}>
                <strong>{step.title}</strong>: {step.description}
              </li>
            ))}
          </ul>
        </div>

        {/* Implementation */}
        <div className="case-study-section">
          <h3>Implementation Details</h3>
          <p>{project.implementation}</p>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '1rem' }}>
            {project.tags.map((tag) => (
              <span key={tag} className="tag">{tag}</span>
            ))}
          </div>
        </div>

        {/* Results */}
        <div className="case-study-section">
          <h3>Key Results & Metrics</h3>
          <p>{project.results}</p>
        </div>

        {/* GitHub Call to Action */}
        <div className="case-study-footer">
          <h4>Explore the Source Code</h4>
          <p style={{ marginBottom: '2rem' }}>Check out the repository on GitHub for full codebase details, including scripts, pipeline setup, and configuration.</p>
          <a 
            href={project.github} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn btn-primary"
            style={{ gap: '0.5rem' }}
          >
            <GithubIcon size={18} />
            View Repository
          </a>
        </div>
      </div>
    </motion.div>
  );
}

// -------------------------------------------------------------
// Interactive Schematic Visuals (avoiding dead images)
// -------------------------------------------------------------

function ServerMonitorVisual({ active }) {
  return (
    <div style={{ width: '100%', height: '100%', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', fontFamily: 'monospace', fontSize: '0.8rem', color: '#111' }}>
      {/* Header bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Activity size={16} className="text-accent" style={{ animation: 'pulse 2s infinite' }} />
          <span style={{ fontWeight: 600, letterSpacing: '0.05em' }}>SERVER_MONITOR_V1 // STATUS: ACTIVE</span>
        </div>
        <div style={{ display: 'flex', gap: '1rem', color: 'var(--text-muted)' }}>
          <span>IP: 192.168.1.104</span>
          <span>UPTIME: 142h 15m</span>
        </div>
      </div>

      {/* Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1.2fr', gap: '1rem', flexGrow: 1 }}>
        {/* CPU Util Card */}
        <div style={{ background: '#ffffff', border: '1px solid var(--border)', borderRadius: '12px', padding: '1rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', boxShadow: 'var(--shadow-sm)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--text-muted)' }}>
            <span>CPU UTILIZATION</span>
            <Cpu size={14} />
          </div>
          <div>
            <div style={{ fontSize: '1.8rem', fontWeight: 600 }}>42.6%</div>
            <div style={{ width: '100%', height: '4px', background: 'var(--border)', borderRadius: '2px', overflow: 'hidden', marginTop: '0.5rem' }}>
              <div style={{ width: '42.6%', height: '100%', background: 'var(--accent)' }}></div>
            </div>
          </div>
          <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>4 Cores // ThreadPool active</span>
        </div>

        {/* Memory Util Card */}
        <div style={{ background: '#ffffff', border: '1px solid var(--border)', borderRadius: '12px', padding: '1rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', boxShadow: 'var(--shadow-sm)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--text-muted)' }}>
            <span>MEMORY USAGE</span>
            <BarChart2 size={14} />
          </div>
          <div>
            <div style={{ fontSize: '1.8rem', fontWeight: 600 }}>6.1 / 16 GB</div>
            <div style={{ width: '100%', height: '4px', background: 'var(--border)', borderRadius: '2px', overflow: 'hidden', marginTop: '0.5rem' }}>
              <div style={{ width: '38%', height: '100%', background: 'var(--accent)' }}></div>
            </div>
          </div>
          <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Swap usage: 0%</span>
        </div>

        {/* Services Status */}
        <div style={{ background: '#ffffff', border: '1px solid var(--border)', borderRadius: '12px', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', boxShadow: 'var(--shadow-sm)' }}>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 600 }}>SERVICE REGISTRY</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', marginTop: '0.25rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.25rem 0', borderBottom: '1px solid #f3f4f6' }}>
              <span>nginx.service</span>
              <span style={{ color: '#22c55e', fontSize: '0.7rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>● running</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.25rem 0', borderBottom: '1px solid #f3f4f6' }}>
              <span>postgresql.db</span>
              <span style={{ color: '#22c55e', fontSize: '0.7rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>● running</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.25rem 0' }}>
              <span>ml-inference-api</span>
              <span style={{ color: '#22c55e', fontSize: '0.7rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>● running</span>
            </div>
          </div>
        </div>
      </div>

      {/* Real-time terminal log feed */}
      <div style={{ background: '#f8fafc', border: '1px solid var(--border)', borderRadius: '8px', padding: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.25rem', color: 'var(--text-muted)', fontSize: '0.7rem' }}>
        <div>[19:36:12] [INFO] ML model pipeline loaded. Inference ready on :8000</div>
        <div>[19:36:20] [INFO] Nginx client request: GET /api/v1/metrics - 200 OK (12ms)</div>
        <div>[19:36:31] [INFO] CPU usage stabilized at 42.6%. Temperature 46C. All systems normal.</div>
      </div>
    </div>
  );
}

function FaceEmotionVisual({ active }) {
  return (
    <div style={{ width: '100%', height: '100%', padding: '2rem', display: 'flex', gap: '2rem', alignItems: 'center', color: '#111' }}>
      {/* Face Contour Grid Rendering */}
      <div style={{ flex: 1.1, height: '100%', border: '1px solid var(--border)', background: '#ffffff', borderRadius: '16px', display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
        
        {/* Grid lines representing OpenCV camera overlay */}
        <div style={{ position: 'absolute', top: 0, bottom: 0, left: '33%', width: '1px', borderLeft: '1px dashed rgba(74, 93, 110, 0.08)' }} />
        <div style={{ position: 'absolute', top: 0, bottom: 0, left: '66%', width: '1px', borderLeft: '1px dashed rgba(74, 93, 110, 0.08)' }} />
        <div style={{ position: 'absolute', left: 0, right: 0, top: '33%', height: '1px', borderTop: '1px dashed rgba(74, 93, 110, 0.08)' }} />
        <div style={{ position: 'absolute', left: 0, right: 0, top: '66%', height: '1px', borderTop: '1px dashed rgba(74, 93, 110, 0.08)' }} />
        
        {/* Subtle camera frame bounds */}
        <div style={{ position: 'absolute', top: '15px', left: '15px', width: '15px', height: '15px', borderLeft: '2px solid var(--accent)', borderTop: '2px solid var(--accent)' }} />
        <div style={{ position: 'absolute', top: '15px', right: '15px', width: '15px', height: '15px', borderRight: '2px solid var(--accent)', borderTop: '2px solid var(--accent)' }} />
        <div style={{ position: 'absolute', bottom: '15px', left: '15px', width: '15px', height: '15px', borderLeft: '2px solid var(--accent)', borderBottom: '2px solid var(--accent)' }} />
        <div style={{ position: 'absolute', bottom: '15px', right: '15px', width: '15px', height: '15px', borderRight: '2px solid var(--accent)', borderBottom: '2px solid var(--accent)' }} />

        {/* SVG Face landmarker mapping representation */}
        <svg width="180" height="180" viewBox="0 0 100 100" style={{ overflow: 'visible', zIndex: 1 }}>
          {/* Facial contour path */}
          <path 
            d="M 20 30 C 20 65, 30 90, 50 90 C 70 90, 80 65, 80 30" 
            fill="none" 
            stroke="var(--accent)" 
            strokeWidth="1" 
            strokeDasharray="2, 2" 
          />
          {/* Eyes & Eyebrows */}
          <ellipse cx="35" cy="40" rx="6" ry="3" fill="none" stroke="var(--accent)" strokeWidth="1" />
          <circle cx="35" cy="40" r="1.5" fill="var(--accent)" />
          <path d="M 28 34 Q 35 32 40 35" fill="none" stroke="var(--accent)" strokeWidth="1" />

          <ellipse cx="65" cy="40" rx="6" ry="3" fill="none" stroke="var(--accent)" strokeWidth="1" />
          <circle cx="65" cy="40" r="1.5" fill="var(--accent)" />
          <path d="M 60 35 Q 65 32 72 34" fill="none" stroke="var(--accent)" strokeWidth="1" />

          {/* Nose */}
          <path d="M 50 38 L 50 58 Q 50 62 46 62" fill="none" stroke="var(--accent)" strokeWidth="1.2" />

          {/* Mouth (Calm / Slight smile curve) */}
          <path d="M 36 72 Q 50 78 64 72" fill="none" stroke="var(--accent)" strokeWidth="1.5" />

          {/* Key landmark nodes */}
          <circle cx="20" cy="30" r="1" fill="#4a5d6e" />
          <circle cx="80" cy="30" r="1" fill="#4a5d6e" />
          <circle cx="50" cy="90" r="1" fill="#4a5d6e" />
          <circle cx="36" cy="72" r="1.2" fill="#4a5d6e" />
          <circle cx="64" cy="72" r="1.2" fill="#4a5d6e" />
          <circle cx="50" cy="75" r="1" fill="#4a5d6e" />
        </svg>

        {/* Live status label tag */}
        <div style={{ position: 'absolute', bottom: '15px', background: 'rgba(74, 93, 110, 0.08)', border: '1px solid var(--border)', borderRadius: '6px', padding: '0.25rem 0.5rem', display: 'flex', alignItems: 'center', gap: '0.25rem', fontFamily: 'monospace', fontSize: '0.65rem' }}>
          <Brain size={10} />
          <span>INFERENCE: CALM (93.4%)</span>
        </div>
      </div>

      {/* Model confidence scores info */}
      <div style={{ flex: 0.9, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <h4 style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '0.05em', fontFamily: 'monospace' }}>CLASSIFIER METRICS</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          
          {/* Neutral / Calm */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '0.25rem' }}>
              <span>Neutral / Calm</span>
              <span style={{ fontWeight: 600 }}>93.4%</span>
            </div>
            <div style={{ width: '100%', height: '6px', background: 'var(--border)', borderRadius: '3px' }}>
              <div style={{ width: '93.4%', height: '100%', background: 'var(--accent)', borderRadius: '3px' }}></div>
            </div>
          </div>

          {/* Happy */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '0.25rem' }}>
              <span>Happiness</span>
              <span style={{ fontWeight: 600 }}>4.1%</span>
            </div>
            <div style={{ width: '100%', height: '6px', background: 'var(--border)', borderRadius: '3px' }}>
              <div style={{ width: '4.1%', height: '100%', background: 'var(--accent)', opacity: 0.5, borderRadius: '3px' }}></div>
            </div>
          </div>

          {/* Surprise */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '0.25rem' }}>
              <span>Surprise</span>
              <span style={{ fontWeight: 600 }}>1.8%</span>
            </div>
            <div style={{ width: '100%', height: '6px', background: 'var(--border)', borderRadius: '3px' }}>
              <div style={{ width: '1.8%', height: '100%', background: 'var(--accent)', opacity: 0.5, borderRadius: '3px' }}></div>
            </div>
          </div>

        </div>
        <div style={{ borderTop: '1px solid var(--border)', paddingTop: '0.75rem', fontSize: '0.7rem', color: 'var(--text-muted)', lineHeight: '1.4' }}>
          <strong>Feature Extractor</strong>: OpenCV Haar-Cascade / HOG<br />
          <strong>Classifier</strong>: Scikit-Learn SVM (Radial Kernel)<br />
          <strong>FPS</strong>: ~32 FPS (local CPU thread)
        </div>
      </div>
    </div>
  );
}
