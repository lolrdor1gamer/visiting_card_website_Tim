/**
 * Projects Section - Performance and Dance Projects
 */

import { Section, SectionHeader } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

const projects = [
  {
    title: "Nothing More Than Less",
    type: "Performance",
    year: "2024",
    description: "A contemporary dance performance exploring minimalism and essential movement. Co-created with choreographer, this piece investigates what remains when everything unnecessary is stripped away. Showcased at multiple venues in the Netherlands.",
    highlight: true,
  },
  {
    title: "Nano and King",
    type: "Performance",
    year: "2023-2024",
    description: "Experimental theater performance blending movement, sound, and projection. A physical exploration of duality and contrast, featuring intricate choreography and somatic practice integration.",
  },
  {
    title: "Amsterdam Fashion Week Runway",
    type: "Model / Performer",
    year: "2023-2024",
    description: "Multiple runway performances for emerging designers at Amsterdam Fashion Week. Demonstrated advanced movement quality, stage presence, and ability to embody diverse design visions while maintaining control and expressivity.",
  },
  {
    title: "Pina Bausch Intensives",
    type: "Training & Performance",
    year: "2023-2024",
    description: "Intensive workshops with reconstructors of Pina Bausch's iconic works. Applied authentic techniques to studio and performance contexts, deepening understanding of theatrical contemporary dance and emotional authenticity in movement.",
  },
  {
    title: "Sharon Eyal Workshop Series",
    type: "Training & Performance",
    year: "2023-2024",
    description: "Intensive movement research with internationally renowned choreographer Sharon Eyal. Explored contemporary choreographic language, improvisation within structure, and the intersection of personal movement vocabulary with artistic vision.",
  },
  {
    title: "Gaga Language Intensive",
    type: "Training",
    year: "2023-2024",
    description: "Deep study of Gaga movement language developed by Ohad Naharin. Explored gravity, weight transfer, and organic movement patterns. Integrated these principles into personal practice and teaching methodology.",
  },
];

export function Projects() {
  return (
    <Section id="projects">
      <SectionHeader
        sectionNumber="04"
        title="Performance & Projects"
        subtitle="Selected dance performances, artistic collaborations, and training experiences."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        {projects.map((project) => (
          <article 
            key={project.title} 
            className={`
              relative bg-white border p-4 md:p-6 transition-all duration-300 group overflow-hidden
              ${project.highlight 
                ? "border-cyber hover:shadow-lg" 
                : "border-border-color hover:border-cyber hover:shadow-md"
              }
            `}
          >
            <div className="flex items-start justify-between mb-3 md:mb-4 gap-2">
              <span className="text-xs md:text-sm font-semibold text-cyber bg-cyber/10 px-3 py-1 rounded shrink-0">
                {project.year}
              </span>
              <span className="text-xs md:text-sm text-text-secondary">
                {project.type}
              </span>
            </div>
            
            <h3 className="font-semibold text-base md:text-lg text-text-primary mb-3 group-hover:text-cyber transition-colors">
              {project.title}
            </h3>
            
            <p className="text-text-secondary text-sm md:text-base leading-relaxed mb-4 border-l-2 border-cyber/30 pl-3 md:pl-4">
              {project.description}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-12 text-center">
        <Button as="a" href="https://instagram.com/tim.stimac" target="_blank" rel="noopener noreferrer" variant="primary">
          View More on Instagram
        </Button>
      </div>
    </Section>
  );
}
