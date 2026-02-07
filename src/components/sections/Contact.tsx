/**
 * Contact Section
 */

import { Section, SectionHeader } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

// Contact information
const contactInfo = {
  email: "timstimacxy@gmail.com",
  phone: "+385 99 346 8678",
  instagram: "https://instagram.com/tim.stimac",
  location: "Arnhem, Netherlands",
};

export function Contact() {
  return (
    <Section id="contact">
      <SectionHeader
        sectionNumber="03"
        title="Get In Touch"
        subtitle="I'm open to opportunities, collaborations, and creative projects."
      />

      <div className="max-w-2xl">
        <p className="text-lg text-text-secondary leading-relaxed mb-8">
          Whether you're interested in artistic collaborations, performance opportunities, or want to discuss movement practice and somatic awareness, I'd love to hear from you.
        </p>

        <div className="space-y-4 mb-10">
          <div>
            <p className="text-text-muted text-sm font-semibold mb-1">Email</p>
            <a href={`mailto:${contactInfo.email}`} className="text-cyber hover:text-cyber-dark">
              {contactInfo.email}
            </a>
          </div>
          <div>
            <p className="text-text-muted text-sm font-semibold mb-1">Phone</p>
            <a href={`tel:${contactInfo.phone}`} className="text-cyber hover:text-cyber-dark">
              {contactInfo.phone}
            </a>
          </div>
          <div>
            <p className="text-text-muted text-sm font-semibold mb-1">Social</p>
            <a href={contactInfo.instagram} target="_blank" rel="noopener noreferrer" className="text-cyber hover:text-cyber-dark">
              Instagram @tim.stimac
            </a>
          </div>
          <div>
            <p className="text-text-muted text-sm font-semibold mb-1">Location</p>
            <p className="text-text-secondary">{contactInfo.location}</p>
          </div>
        </div>

        <Button as="a" href={`mailto:${contactInfo.email}`} variant="primary">
          Send Email
        </Button>
      </div>
    </Section>
  );
}
