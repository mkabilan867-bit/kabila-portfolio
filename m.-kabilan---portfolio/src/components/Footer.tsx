import { motion } from 'motion/react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (platform: string) => {
    // Elegant toast or log for portfolio social interaction
    console.log(`Navigating to Kabilan's ${platform}`);
  };

  return (
    <footer id="footer" className="bg-white border-t border-outline-variant/30 py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
        
        {/* Left Info Column */}
        <div className="text-center md:text-left flex flex-col gap-2">
          <p className="font-display text-2xl font-black text-primary tracking-tighter">
            M. KABILAN
          </p>
          <p className="font-sans text-sm text-on-surface-variant/80">
            &copy; {currentYear} M. Kabilan. Crafted with digital weightlessness.
          </p>
        </div>

        {/* Right Socials Links */}
        <div className="flex gap-8">
          <a
            id="footer-social-linkedin"
            href="https://www.linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => handleLinkClick('LinkedIn')}
            className="font-sans text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors duration-300"
          >
            LinkedIn
          </a>
          <a
            id="footer-social-github"
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => handleLinkClick('GitHub')}
            className="font-sans text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors duration-300"
          >
            GitHub
          </a>
          <a
            id="footer-social-twitter"
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => handleLinkClick('Twitter')}
            className="font-sans text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors duration-300"
          >
            Twitter
          </a>
        </div>

      </div>
    </footer>
  );
}
