/**
 * Footer Component
 * 
 * Minimalistic footer
 */

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border-color bg-bg-secondary">
      <div className="container mx-auto px-6 max-w-4xl py-12 md:py-16">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Left - About */}
          <div>
            <h3 className="font-bold text-text-primary mb-3">Tim Štimac</h3>
            <p className="text-text-secondary text-sm">
              Performer & Dance Artist based in Arnhem, Netherlands
            </p>
          </div>

          {/* Center - Quick Links */}
          <nav aria-label="Footer navigation">
            <h4 className="font-semibold text-text-primary mb-3">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#experience" className="text-cyber hover:text-cyber-dark">Experience</a></li>
              <li><a href="#education" className="text-cyber hover:text-cyber-dark">Education</a></li>
              <li><a href="#projects" className="text-cyber hover:text-cyber-dark">Projects</a></li>
              <li><a href="#contact" className="text-cyber hover:text-cyber-dark">Contact</a></li>
            </ul>
          </nav>

          {/* Right - Social */}
          <div>
            <h4 className="font-semibold text-text-primary mb-3">Social</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="https://instagram.com/tim.stimac" target="_blank" rel="noopener noreferrer" className="text-cyber hover:text-cyber-dark">Instagram</a></li>
              <li><a href="mailto:timstimacxy@gmail.com" className="text-cyber hover:text-cyber-dark">Email</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border-color mt-8 pt-6 text-center text-text-muted text-sm">
          <p>&copy; {currentYear} Tim Štimac. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
