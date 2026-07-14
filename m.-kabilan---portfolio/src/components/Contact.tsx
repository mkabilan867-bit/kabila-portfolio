import { Phone, Mail, FileText, Copy, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

interface ContactProps {
  onOpenResume: () => void;
}

export default function Contact({ onOpenResume }: ContactProps) {
  const [showPhonePopup, setShowPhonePopup] = useState(false);
  const [copied, setCopied] = useState(false);
  const simulatedPhone = '+91 86700 00000'; // Beautifully formatted simulated Indian mobile

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(simulatedPhone);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-24 mb-16 relative">
      <div className="max-w-4xl mx-auto px-6 md:px-8">
        
        {/* Contact Glass Card */}
        <div id="contact-glass-card" className="glass-card rounded-2xl p-8 md:p-16 text-center relative overflow-hidden shadow-[0_30px_60px_rgba(107,56,212,0.06)] border border-white/60">
          
          {/* Decorative Purple Blur behind card */}
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-72 h-72 bg-primary/10 blur-[100px] opacity-60 rounded-full -z-10" />

          {/* Heading */}
          <h2 id="contact-heading" className="font-display text-4xl md:text-5xl font-extrabold text-on-background mb-6">
            Let's Build Something <span className="text-gradient">Great</span>
          </h2>

          {/* Description */}
          <p id="contact-desc" className="font-sans text-base md:text-lg text-on-surface-variant mb-10 max-w-xl mx-auto leading-relaxed">
            I'm currently open for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>

          {/* Buttons Group */}
          <div id="contact-buttons-group" className="flex flex-col sm:flex-row justify-center items-center gap-4">
            
            {/* Call Me Button */}
            <button
              id="contact-call-btn"
              onClick={() => setShowPhonePopup(true)}
              className="w-full sm:w-auto px-8 py-4 glass-card text-on-background rounded-xl font-semibold text-sm hover:border-primary/40 hover:text-primary hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Phone size={16} />
              Call Me
            </button>

            {/* Email Me Button */}
            <a
              id="contact-email-btn"
              href="mailto:mkabilan867@gmail.com"
              className="w-full sm:w-auto px-8 py-4 glass-card text-on-background rounded-xl font-semibold text-sm hover:border-primary/40 hover:text-primary hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <Mail size={16} />
              Email Me
            </a>

            {/* Resume Button */}
            <button
              id="contact-resume-btn"
              onClick={onOpenResume}
              className="w-full sm:w-auto px-8 py-4 bg-accent-gradient text-white rounded-xl font-semibold text-sm hover:scale-[1.02] hover:shadow-[0_10px_20px_rgba(107,56,212,0.25)] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
            >
              <FileText size={16} />
              Resume
            </button>

          </div>

        </div>

      </div>

      {/* Phone Number Modal Dialog */}
      <AnimatePresence>
        {showPhonePopup && (
          <div id="phone-popup-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-xs">
            <div className="absolute inset-0" onClick={() => setShowPhonePopup(false)}></div>
            <motion.div
              id="phone-popup-box"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative bg-white rounded-xl p-6 max-w-sm w-full border border-white/50 shadow-xl z-10"
            >
              <h3 className="font-display font-bold text-lg text-on-background mb-2">Simulated Call Option</h3>
              <p className="font-sans text-sm text-on-surface-variant mb-6">
                You can copy the simulated contact number to dial or verify Kabilan's profile:
              </p>
              
              <div className="flex items-center justify-between p-3.5 bg-surface-container rounded-lg border border-outline-variant/20 mb-6">
                <span className="font-mono text-base font-bold text-primary">{simulatedPhone}</span>
                <button 
                  id="phone-copy-btn"
                  onClick={handleCopyPhone} 
                  className="p-2 hover:bg-primary/5 text-primary rounded-lg transition-colors cursor-pointer"
                  title="Copy to clipboard"
                >
                  {copied ? <Check size={18} className="text-green-600" /> : <Copy size={18} />}
                </button>
              </div>

              <div className="flex justify-end">
                <button
                  id="phone-close-btn"
                  onClick={() => setShowPhonePopup(false)}
                  className="px-5 py-2.5 bg-accent-gradient text-white rounded-lg text-xs font-semibold cursor-pointer"
                >
                  Dismiss
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
