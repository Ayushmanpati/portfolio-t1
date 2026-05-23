import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, ExternalLink, ArrowRight, BookOpen, Award, CheckCircle } from 'lucide-react';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import VisualOrb from './components/VisualOrb';
import CaseStudy from './components/CaseStudy';

// Clean SVG Fallback Icons for Github and Linkedin (lucide-react compat)
const GithubIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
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

const LinkedinIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);


export default function App() {
  const [loading, setLoading] = useState(true);
  const [currentView, setCurrentView] = useState('home'); // 'home' or project ID
  const [activeSection, setActiveSection] = useState('');

  // -------------------------------------------------------------
  // Project Case Study Data
  // -------------------------------------------------------------
  const projects = [
    {
      id: 'server-monitor',
      title: 'Real-Time Server Monitoring Dashboard',
      category: 'System Performance & AI Telemetry',
      description: 'A lightweight, locally hosted dashboard that provides real-time system metrics (CPU, Memory, Disk, Network) and triggers alerts on threshold breaches.',
      overview: 'This project is a lightweight, responsive server monitoring system designed for developers who need to keep tabs on server resource telemetry without deploying bloated enterprise agents. It actively collects OS kernel statistics, buffers data in-memory, and provides interactive, live-updating charts.',
      problem: 'Headless server tracking often forces developers to choose between low-level terminal CLI utilities (like top/htop) or complex, heavy external monitoring systems. There is a need for a lightweight dashboard that installs instantly, incurs minimal CPU overhead, runs locally, and offers a clear graphical interface.',
      workflowDesc: 'The system runs a background gathering process that feeds local telemetry metrics into a data dashboard via simple, robust pipelines.',
      workflow: [
        { title: 'Data Extraction', description: 'Leverages the Python psutil library to poll native kernel telemetry metrics including multi-core CPU loads, RAM paging state, disk reads/writes, and network packet speeds.' },
        { title: 'In-Memory Buffering', description: 'Buffers the raw metrics in Pandas dataframes with sliding-window size limits to maintain a lightweight history for graphing.' },
        { title: 'Reactive Presentation', description: 'Uses Streamlit to render reactive, fast-loading visual components. Built-in caching ensures telemetry processing does not block main system threads.' },
        { title: 'Threshold Alerting', description: 'Includes custom threshold checkers. If memory or CPU levels exceed user-defined limits, the system triggers desktop notification logs or sends webhook updates.' }
      ],
      implementation: 'Built entirely in Python, utilizing standard OS libraries to achieve maximum cross-platform compatibility. The dashboard avoids high-cost canvas libraries in favor of optimized charts, ensuring the interface remains smooth even on single-core development servers.',
      results: 'Operates with a memory footprint of less than 45MB RAM and uses under 1.5% CPU resources. Provides sub-second refresh rates and maintains stability during long-running headless sessions.',
      tags: ['Python', 'Streamlit', 'Pandas', 'NumPy', 'Scikit-Learn', 'psutil'],
      github: 'https://github.com/NPatnaik14',
      meta: {
        role: 'Lead Developer',
        timeline: '3 Weeks',
        stack: 'Python, Streamlit, Pandas'
      }
    },
    {
      id: 'emotion-recognition',
      title: 'Face Emotion Recognition System',
      category: 'Computer Vision & Affective Computing',
      description: 'A computer vision model that processes live camera feeds to identify facial contours, map facial landmarks, and classify emotions in real-time.',
      overview: 'This system captures live camera input, performs frame-by-frame face alignment, detects key coordinate landmarks, and passes feature vectors to a trained classifier. It displays a real-time face tracking mesh and predicted emotional states overlay.',
      problem: 'Affective computing applications on edge devices require high-frequency, low-latency face processing. Neural networks often require heavy GPU acceleration. This project aims to demonstrate that highly accurate real-time classification can be done locally on standard CPUs using classical ML and computer vision methods.',
      workflowDesc: 'A frame passes through a sequential pipeline from camera capture to sentiment classification.',
      workflow: [
        { title: 'Camera Streaming', description: 'Captures video frames using OpenCV stream bindings, handling latency with buffered double-threading.' },
        { title: 'Face Detection & Alignment', description: 'Applies Haar-Cascade classifiers to detect face bounding boxes, and performs affine transformations to keep faces aligned.' },
        { title: 'Landmark Extraction', description: 'Extracts coordinate vectors representing high-salience features (brows, eyes, nose, mouth contour distances).' },
        { title: 'Emotion Classification', description: 'Normalizes landmark distances and runs classification via a Scikit-Learn Support Vector Machine (SVM) model to output probabilities.' }
      ],
      implementation: 'Developed in Python using OpenCV for frame manipulation and landmark operations. The classifier is an SVM model with a Radial Basis Function (RBF) kernel, trained and serialized using Scikit-Learn. Features are standard-scaled dynamically to handle variation in face distances.',
      results: 'Runs stably at 32-35 FPS on standard CPU threads. Achieves an 89.2% classification accuracy across five core emotions (Neutral, Happy, Surprise, Sad, Angry) on validation test sets.',
      tags: ['Python', 'OpenCV', 'Scikit-Learn', 'NumPy', 'Pandas'],
      github: 'https://github.com/NPatnaik14',
      meta: {
        role: 'ML Developer',
        timeline: '4 Weeks',
        stack: 'Python, OpenCV, Scikit-Learn'
      }
    }
  ];

  const currentProject = projects.find(p => p.id === currentView);

  // -------------------------------------------------------------
  // Routing & Navigation Listeners
  // -------------------------------------------------------------
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#/project/')) {
        const projectId = hash.replace('#/project/', '');
        setCurrentView(projectId);
      } else {
        setCurrentView('home');
        // Scroll to hash element if on home
        const sectionId = hash.replace('#', '');
        if (sectionId && sectionId !== '/' && sectionId !== 'top') {
          setTimeout(() => {
            const el = document.getElementById(sectionId);
            if (el) {
              el.scrollIntoView({ behavior: 'smooth' });
            }
          }, 100);
        } else if (sectionId === 'top' || !sectionId) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Run on mount

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // -------------------------------------------------------------
  // Intersection Observer for Navbar active class
  // -------------------------------------------------------------
  useEffect(() => {
    if (currentView !== 'home' || loading) return;

    const sections = ['about', 'projects', 'experience', 'contact'];
    
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -50% 0px',
      threshold: 0,
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [currentView, loading]);

  const handleViewHome = (targetId) => {
    if (targetId === 'top') {
      window.location.hash = '/';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.location.hash = `#${targetId}`;
    }
  };

  const handleProjectSelect = (projectId) => {
    window.location.hash = `#/project/${projectId}`;
  };

  const handleBackToHome = () => {
    window.location.hash = '#projects';
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && (
          <Preloader key="preloader" onComplete={() => setLoading(false)} />
        )}
      </AnimatePresence>

      {!loading && (
        <div style={{ position: 'relative', width: '100%', minHeight: '100vh' }}>
          {/* Sticky Navbar */}
          <Navbar 
            activeSection={activeSection} 
            currentView={currentView}
            onViewHome={handleViewHome}
          />

          <AnimatePresence mode="wait">
            {currentView === 'home' ? (
              <motion.main
                key="home-view"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                {/* Hero Section */}
                <section id="top" className="hero-section">
                  <div className="container">
                    <div className="grid hero-grid">
                      <motion.div 
                        className="hero-left"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                      >
                        <div className="hero-title-group">
                          <h1 className="hero-name">
                            <span>Nikhila</span>
                            <span>Patnaik</span>
                          </h1>
                          <p className="hero-role">Machine Learning Engineer • AI & ML Student</p>
                        </div>
                        <p className="hero-desc">
                          AI & ML student focused on computer vision, machine learning pipelines, real-time systems, and intelligent automation.
                        </p>
                        <div className="hero-actions">
                          <a href="#projects" className="btn btn-primary">View Projects</a>
                          <a href="#contact" className="btn btn-secondary">Contact</a>
                        </div>
                      </motion.div>
                      
                      <motion.div 
                        className="hero-right"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
                      >
                        <VisualOrb />
                      </motion.div>
                    </div>
                  </div>
                </section>

                {/* About Section */}
                <section id="about">
                  <div className="container">
                    <div className="grid about-grid">
                      <div className="about-left">
                        <span className="section-label">01 / PROFILE</span>
                        <h2 className="section-title">About Me</h2>
                      </div>
                      <div className="about-right">
                        <p className="about-introduction">
                          I build intelligent computer vision models, data pipelines, and responsive software tools that bridge the gap between machine learning research and practical engineering.
                        </p>
                        <p className="about-details">
                          As an AI & ML student, I focus on creating clean, resource-efficient implementations that run reliably. My work centers on building modular systems that ingest telemetry or camera feeds, process data locally, and output structured analytics that enable smart decision-making.
                        </p>
                        
                        <div className="about-focus-grid">
                          <div className="focus-card">
                            <h4>ML Foundations</h4>
                            <p>Training robust models, preprocessing noisy datasets, and optimizing decision boundaries.</p>
                          </div>
                          <div className="focus-card">
                            <h4>Computer Vision</h4>
                            <p>Detecting objects, segmenting frames, and mapping facial contours in real-time.</p>
                          </div>
                          <div className="focus-card">
                            <h4>Practical Engineering</h4>
                            <p>Packaging machine learning algorithms into fast, accessible micro-interfaces and lightweight APIs.</p>
                          </div>
                          <div className="focus-card">
                            <h4>Intelligent Automation</h4>
                            <p>Writing smart background tasks, schedulers, and monitoring loops to automate analytics.</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Projects Section */}
                <section id="projects" style={{ background: '#ffffff', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
                  <div className="container">
                    <div style={{ marginBottom: '4rem' }}>
                      <span className="section-label">02 / WORK</span>
                      <h2 className="section-title">Selected Projects</h2>
                    </div>

                    <div className="grid projects-grid">
                      {projects.map((proj) => (
                        <div 
                          key={proj.id} 
                          className="project-card"
                          onClick={() => handleProjectSelect(proj.id)}
                        >
                          <div className="project-image-wrapper">
                            {proj.id === 'server-monitor' ? (
                              <ServerMonitorVisualMini />
                            ) : (
                              <FaceEmotionVisualMini />
                            )}
                          </div>
                          <div className="project-content">
                            <h3 className="project-title">
                              {proj.title}
                              <span className="project-card-arrow">↗</span>
                            </h3>
                            <p className="project-desc">{proj.description}</p>
                            <div className="project-tags">
                              {proj.tags.slice(0, 4).map((tag) => (
                                <span key={tag} className="tag">{tag}</span>
                              ))}
                            </div>
                            <div className="project-links">
                              <span className="project-link" style={{ cursor: 'pointer' }}>
                                View Case Study <ArrowRight size={14} />
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>

                {/* Experience Section */}
                <section id="experience">
                  <div className="container">
                    <div style={{ marginBottom: '4rem', textAlign: 'center' }}>
                      <span className="section-label">03 / PATH</span>
                      <h2 className="section-title" style={{ marginBottom: '1rem' }}>Work Experience</h2>
                    </div>

                    <div className="experience-layout">
                      <div className="timeline">
                        {/* Experience 1 */}
                        <div className="timeline-item">
                          <div className="timeline-dot" />
                          <div className="experience-card">
                            <div className="exp-header">
                              <div className="exp-title-group">
                                <h3>Machine Learning Intern</h3>
                                <div className="exp-company">Bhilai Steel Plant (BSP)</div>
                              </div>
                              <span className="exp-date">Jun 2024 – Jul 2024</span>
                            </div>
                            <p className="exp-desc">
                              Gained practical industrial experience analyzing heavy equipment telemetry and optimizing preventive maintenance workflows using ML models.
                            </p>
                            <ul className="exp-bullets">
                              <li>Analyzed operational telemetry data to model machinery health parameters.</li>
                              <li>Built regression models using Scikit-Learn to predict maintenance schedules, minimizing industrial downtime.</li>
                              <li>Created interactive data analytics dashboards to present anomaly statistics to floor managers.</li>
                            </ul>
                          </div>
                        </div>

                        {/* Experience 2 */}
                        <div className="timeline-item">
                          <div className="timeline-dot" />
                          <div className="experience-card">
                            <div className="exp-header">
                              <div className="exp-title-group">
                                <h3>Machine Learning Trainee</h3>
                                <div className="exp-company">Central Tool Room & Training Centre (CTTC)</div>
                              </div>
                              <span className="exp-date">Dec 2023 – Jan 2024</span>
                            </div>
                            <p className="exp-desc">
                              Learned core computer vision systems and model validation workflows, building pipelines to classify datasets and process real-time feeds.
                            </p>
                            <ul className="exp-bullets">
                              <li>Implemented OpenCV pipelines for automated object sorting and threshold detection.</li>
                              <li>Trained and evaluated classification models (SVM, Random Forests, XGBoost) on tabular datasets.</li>
                              <li>Authored model validation reports, benchmarking accuracy, latency, and resource footprints.</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Skills Section */}
                <section id="skills" style={{ background: '#ffffff', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
                  <div className="container">
                    <div style={{ marginBottom: '4rem', textAlign: 'center' }}>
                      <span className="section-label">04 / STACK</span>
                      <h2 className="section-title">Core Competencies</h2>
                    </div>

                    <div className="skills-layout">
                      <div className="grid skills-grid">
                        
                        {/* Machine Learning */}
                        <div className="skills-category">
                          <h3>Machine Learning</h3>
                          <div className="skills-list">
                            <span className="skill-pill">Scikit-Learn</span>
                            <span className="skill-pill">XGBoost</span>
                            <span className="skill-pill">Predictive Modeling</span>
                            <span className="skill-pill">Regression Analysis</span>
                            <span className="skill-pill">Supervised Learning</span>
                          </div>
                        </div>

                        {/* Computer Vision */}
                        <div className="skills-category">
                          <h3>Computer Vision</h3>
                          <div className="skills-list">
                            <span className="skill-pill">OpenCV</span>
                            <span className="skill-pill">Haar-Cascades</span>
                            <span className="skill-pill">Landmark Mapping</span>
                            <span className="skill-pill">Image Processing</span>
                            <span className="skill-pill">Feature Extraction</span>
                          </div>
                        </div>

                        {/* Data Analytics */}
                        <div className="skills-category">
                          <h3>Data Analytics</h3>
                          <div className="skills-list">
                            <span className="skill-pill">Pandas</span>
                            <span className="skill-pill">NumPy</span>
                            <span className="skill-pill">Data Pipelines</span>
                            <span className="skill-pill">Telemetry Analysis</span>
                            <span className="skill-pill">Data Cleaning</span>
                          </div>
                        </div>

                        {/* Development & Tools */}
                        <div className="skills-category">
                          <h3>Tools & Libraries</h3>
                          <div className="skills-list">
                            <span className="skill-pill">Python</span>
                            <span className="skill-pill">Streamlit</span>
                            <span className="skill-pill">Git & GitHub</span>
                            <span className="skill-pill">VS Code</span>
                            <span className="skill-pill">Jupyter Notebooks</span>
                          </div>
                        </div>

                      </div>
                    </div>
                  </div>
                </section>

                {/* Certifications Section */}
                <section id="certifications">
                  <div className="container">
                    <div style={{ marginBottom: '4rem', textAlign: 'center' }}>
                      <span className="section-label">05 / MERIT</span>
                      <h2 className="section-title">Certifications</h2>
                    </div>

                    <div className="grid certs-grid">
                      
                      <div className="cert-card">
                        <div className="cert-icon-wrapper">
                          <Award size={20} />
                        </div>
                        <h4 className="cert-name">AI & ML using Python</h4>
                        <div className="cert-issuer">Technical Training Certificate</div>
                      </div>

                      <div className="cert-card">
                        <div className="cert-icon-wrapper">
                          <Award size={20} />
                        </div>
                        <h4 className="cert-name">Data Analytics Certification</h4>
                        <div className="cert-issuer">Deloitte</div>
                      </div>

                      <div className="cert-card">
                        <div className="cert-icon-wrapper">
                          <Award size={20} />
                        </div>
                        <h4 className="cert-name">Google Analytics</h4>
                        <div className="cert-issuer">Google</div>
                      </div>

                      <div className="cert-card">
                        <div className="cert-icon-wrapper">
                          <Award size={20} />
                        </div>
                        <h4 className="cert-name">Google UX Design</h4>
                        <div className="cert-issuer">Google</div>
                      </div>

                    </div>
                  </div>
                </section>

                {/* Contact Section */}
                <section id="contact" className="contact-section">
                  <div className="container">
                    <div className="contact-container">
                      <span className="section-label">06 / INQUIRIES</span>
                      <h2 className="contact-headline">Let's Connect</h2>
                      <p>
                        I am always interested in discussing machine learning internships, research collaborations, or real-time system architectures.
                      </p>
                      
                      <div className="contact-links">
                        <a 
                          href="https://github.com/NPatnaik14" 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="contact-btn"
                        >
                          <GithubIcon />
                          GitHub
                        </a>
                        <a 
                          href="https://www.linkedin.com/in/nikhila-patnaik-253458282/" 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="contact-btn"
                        >
                          <LinkedinIcon />
                          LinkedIn
                        </a>
                      </div>

                      <div className="contact-email-wrapper">
                        <a 
                          href="mailto:nikhilarpatnaik@gmail.com" 
                          className="contact-email-link"
                        >
                          <Mail size={16} />
                          <span>nikhilarpatnaik@gmail.com</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Footnotes */}
                <footer className="footer-text">
                  <p>© {new Date().getFullYear()} Nikhila Patnaik. Built with React & Vanilla CSS.</p>
                </footer>
              </motion.main>
            ) : (
              <CaseStudy 
                key="case-study-view" 
                project={currentProject} 
                onBack={handleBackToHome} 
              />
            )}
          </AnimatePresence>
        </div>
      )}
    </>
  );
}

// -------------------------------------------------------------
// Miniature Previews for Project Cards (avoiding dead images)
// -------------------------------------------------------------

function ServerMonitorVisualMini() {
  return (
    <div style={{ width: '100%', height: '100%', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontFamily: 'monospace', fontSize: '0.6rem', color: '#111', width: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border)', paddingBottom: '0.25rem', color: 'var(--text-muted)' }}>
        <span>SYS_MONITOR // INBOUND</span>
        <span>42.6% CPU</span>
      </div>
      <div style={{ display: 'flex', gap: '0.5rem', flexGrow: 1, alignItems: 'flex-end', paddingBottom: '0.5rem' }}>
        <div style={{ height: '30%', width: '12%', background: 'var(--border)' }} />
        <div style={{ height: '45%', width: '12%', background: 'var(--border)' }} />
        <div style={{ height: '35%', width: '12%', background: 'var(--border)' }} />
        <div style={{ height: '60%', width: '12%', background: 'var(--border)' }} />
        <div style={{ height: '80%', width: '12%', background: 'var(--accent)' }} />
        <div style={{ height: '42%', width: '12%', background: 'var(--accent)' }} />
        <div style={{ height: '55%', width: '12%', background: 'var(--accent)' }} />
      </div>
    </div>
  );
}

function FaceEmotionVisualMini() {
  return (
    <div style={{ width: '100%', height: '100%', padding: '1rem', display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative' }}>
      <div style={{ width: '60px', height: '60px', borderRadius: '50%', border: '1px dashed var(--accent)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <svg width="40" height="40" viewBox="0 0 100 100">
          <circle cx="35" cy="40" r="4" fill="var(--accent)" />
          <circle cx="65" cy="40" r="4" fill="var(--accent)" />
          <path d="M 30 70 Q 50 82 70 70" fill="none" stroke="var(--accent)" strokeWidth="3" />
        </svg>
      </div>
      <div style={{ position: 'absolute', bottom: '10px', right: '10px', fontSize: '0.55rem', fontFamily: 'monospace', padding: '0.15rem 0.35rem', background: 'rgba(74, 93, 110, 0.08)', borderRadius: '4px', border: '1px solid var(--border)' }}>
        DETECTION: TRUE
      </div>
    </div>
  );
}
