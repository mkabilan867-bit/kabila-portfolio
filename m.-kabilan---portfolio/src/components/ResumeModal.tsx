import { X, Printer, Mail, Phone, MapPin, Award, GraduationCap, Briefcase } from 'lucide-react';
import { motion } from 'motion/react';

interface ResumeModalProps {
  onClose: () => void;
}

export default function ResumeModal({ onClose }: ResumeModalProps) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div id="resume-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-md overflow-y-auto">
      {/* Backdrop */}
      <div className="absolute inset-0" onClick={onClose}></div>
      
      {/* Modal Container */}
      <motion.div
        id="resume-modal-container"
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-white/50 z-10 my-8 print:shadow-none print:border-none print:my-0"
      >
        {/* Actions Header (hidden in print) */}
        <div id="resume-modal-actions" className="flex items-center justify-between px-6 py-4 bg-surface-container border-b border-outline-variant/30 print:hidden">
          <div className="flex items-center gap-2">
            <Award className="text-primary" size={20} />
            <span className="font-display font-bold text-on-surface">Curriculum Vitae</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              id="resume-print-btn"
              onClick={handlePrint}
              className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-primary bg-white hover:bg-primary/5 rounded-full border border-primary/20 transition-all cursor-pointer"
            >
              <Printer size={16} />
              Print / Save PDF
            </button>
            <button
              id="resume-close-btn"
              onClick={onClose}
              className="p-2 text-on-surface-variant hover:text-primary hover:bg-primary/5 rounded-full transition-all cursor-pointer"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Resume Content Area */}
        <div id="resume-printable-content" className="p-8 md:p-12 text-on-surface bg-white print:p-0">
          
          {/* Header */}
          <div className="border-b-2 border-primary/20 pb-6 mb-8 text-center md:text-left flex flex-col md:flex-row justify-between items-start gap-4">
            <div>
              <h1 className="font-display text-4xl font-extrabold tracking-tight text-primary">M. KABILAN</h1>
              <p className="font-sans text-lg font-medium text-secondary mt-1">Full Stack Java Developer &amp; AI Engineering Student</p>
            </div>
            
            <div className="flex flex-col gap-2 text-sm text-on-surface-variant text-left">
              <span className="flex items-center gap-2">
                <Mail size={14} className="text-primary" />
                mkabilan867@gmail.com
              </span>
              <span className="flex items-center gap-2">
                <Phone size={14} className="text-primary" />
                +91 (Simulated)
              </span>
              <span className="flex items-center gap-2">
                <MapPin size={14} className="text-primary" />
                Madurai, Tamil Nadu, India
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Left Column (Metadata/Skills) */}
            <div className="md:col-span-1 flex flex-col gap-6">
              <div>
                <h3 className="font-display font-bold text-base text-primary uppercase tracking-wider mb-3 pb-1 border-b border-outline-variant/30">Education</h3>
                <div className="flex gap-2">
                  <GraduationCap className="text-secondary shrink-0 mt-1" size={16} />
                  <div>
                    <h4 className="font-sans font-semibold text-sm">Sethu Institute of Technology</h4>
                    <p className="text-xs text-on-surface-variant">B.E. Computer Science Engineering (AI &amp; ML)</p>
                    <p className="text-xs text-primary font-semibold mt-1">CGPA: 8.01 / 10</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-display font-bold text-base text-primary uppercase tracking-wider mb-3 pb-1 border-b border-outline-variant/30">Technical Arsenal</h3>
                <div className="flex flex-col gap-3 text-xs">
                  <div>
                    <span className="font-semibold text-secondary">Programming:</span>
                    <p className="text-on-surface-variant">Java, HTML/CSS, JavaScript</p>
                  </div>
                  <div>
                    <span className="font-semibold text-secondary">Frontend:</span>
                    <p className="text-on-surface-variant">React.js, Tailwind CSS</p>
                  </div>
                  <div>
                    <span className="font-semibold text-secondary">Backend:</span>
                    <p className="text-on-surface-variant">Java, Spring Boot</p>
                  </div>
                  <div>
                    <span className="font-semibold text-secondary">Database:</span>
                    <p className="text-on-surface-variant">MySQL</p>
                  </div>
                  <div>
                    <span className="font-semibold text-secondary">AI &amp; ML:</span>
                    <p className="text-on-surface-variant">Prompt Engineering, LLM Integration</p>
                  </div>
                  <div>
                    <span className="font-semibold text-secondary">Tools:</span>
                    <p className="text-on-surface-variant">Git, Figma, IntelliJ IDEA</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-display font-bold text-base text-primary uppercase tracking-wider mb-3 pb-1 border-b border-outline-variant/30">Honors</h3>
                <ul className="text-xs text-on-surface-variant space-y-2 list-disc pl-4">
                  <li><strong>NIT Programs:</strong> Advanced computing workshop certifications.</li>
                  <li><strong>Hackathon Winner:</strong> 1st place in the annual innovation challenge.</li>
                  <li><strong>Athlete Honors:</strong> Outstanding state-level leadership.</li>
                </ul>
              </div>
            </div>

            {/* Right Column (Experience/Projects) */}
            <div className="md:col-span-2 flex flex-col gap-6 border-t md:border-t-0 md:border-l border-outline-variant/30 pt-6 md:pt-0 md:pl-8">
              <div>
                <h3 className="font-display font-bold text-lg text-primary uppercase tracking-wider mb-4 pb-1 border-b border-outline-variant/30">Professional Summary</h3>
                <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
                  Highly motivated Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning, paired with solid Full Stack Java Development expertise. Proficient in crafting robust web architectures, integrating intelligent models, and applying professional engineering standards to deliver lightweight, performant web applications.
                </p>
              </div>

              <div>
                <h3 className="font-display font-bold text-lg text-primary uppercase tracking-wider mb-4 pb-1 border-b border-outline-variant/30 flex items-center gap-2">
                  <Briefcase size={18} />
                  Featured Projects
                </h3>
                
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between items-start">
                      <h4 className="font-sans font-bold text-sm text-secondary">Tourism Web App</h4>
                      <span className="text-xs bg-primary-fixed text-primary px-2 py-0.5 rounded-full font-medium">Java • MySQL</span>
                    </div>
                    <p className="text-xs text-on-surface-variant mt-1">
                      Designed and engineered a full-featured travel exploration platform. Features dynamic destination mapping, custom itinerary planners, and integrated search algorithms to provide seamless client-facing web flows.
                    </p>
                  </div>

                  <div>
                    <div className="flex justify-between items-start">
                      <h4 className="font-sans font-bold text-sm text-secondary">Personal Portfolio</h4>
                      <span className="text-xs bg-primary-fixed text-primary px-2 py-0.5 rounded-full font-medium">React • Tailwind</span>
                    </div>
                    <p className="text-xs text-on-surface-variant mt-1">
                      Developed a premium, highly fluid portfolio utilizing modern state management and glassmorphic designs. Leverages canvas/webgl layers and responsive layout structures to exhibit absolute craft.
                    </p>
                  </div>

                  <div>
                    <div className="flex justify-between items-start">
                      <h4 className="font-sans font-bold text-sm text-secondary">Robotic Arm Project</h4>
                      <span className="text-xs bg-primary-fixed text-primary px-2 py-0.5 rounded-full font-medium">Arduino • C++</span>
                    </div>
                    <p className="text-xs text-on-surface-variant mt-1">
                      Constructed a 3D-printed modular robotic manipulator programmed via Arduino. Applied inverse kinematics calculations to enable fluid physical manipulation and absolute path-finding precision.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-display font-bold text-lg text-primary uppercase tracking-wider mb-3 pb-1 border-b border-outline-variant/30">Current Pursuits</h3>
                <p className="font-sans text-xs text-on-surface-variant leading-relaxed">
                  Currently expanding technical depth in <strong>Spring Boot Microservices</strong> and advanced <strong>AI Orchestration Orchestras</strong>, exploring multi-agent architectures and LLM prompt patterns to optimize real-world software engineering outputs.
                </p>
              </div>
            </div>

          </div>
        </div>
      </motion.div>
    </div>
  );
}
