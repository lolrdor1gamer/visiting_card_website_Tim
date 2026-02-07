/**
 * Skills Section - Dance and Performance Skills
 */

import { Section, SectionHeader } from "@/components/ui/Section";

const skillModules = [
  {
    title: "Dance Techniques",
    skills: ["Contemporary Dance", "Ballet Fundamentals", "Show Dance", "Jazz", "Floorwork", "Contortion", "Gymnastics", "Acrobatics"],
  },
  {
    title: "Somatic Practices",
    skills: ["Ilan Lev Method", "Feldenkrais Awareness", "Body-Mind Centering", "Embodied Movement", "Proprioceptive Awareness", "Movement Improvisation"],
  },
  {
    title: "Performance Skills",
    skills: ["Stage Performance", "Choreography", "Movement Direction", "Solo & Group Work", "Live Adaptation", "Audience Engagement", "Character Development"],
  },
  {
    title: "Technical & Creative",
    skills: ["Lighting Cues", "Sound Integration", "Video Collaboration", "Digital Modeling", "Costume & Makeup Work", "Performance Filming", "Movement Documentation"],
  },
  {
    title: "Physical Disciplines",
    skills: ["Flexibility Training", "Strength & Conditioning", "Body Awareness", "Injury Prevention", "Recovery Techniques", "Nutritional Awareness"],
  },
  {
    title: "Professional Experience",
    skills: ["Runway Modeling", "Commercial Performance", "Experimental Theatre", "Music Video Production", "Fashion Shows", "Corporate Events", "Teaching & Mentoring"],
  },
];

export function Skills() {
  return (
    <Section id="skills">
      <SectionHeader
        sectionNumber="03"
        title="Skills & Practice"
        subtitle="Dance techniques, somatic practices, and performance expertise."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {skillModules.map((module, index) => (
          <div 
            key={module.title} 
            className="relative bg-white border border-border-color p-4 md:p-6 group hover:shadow-md hover:border-cyber transition-all duration-300 overflow-hidden"
          >
            <h3 className="font-semibold text-text-primary mb-4 text-base md:text-lg">
              {module.title}
            </h3>
            
            <ul className="space-y-2 md:space-y-3">
              {module.skills.map((skill) => (
                <li key={skill} className="text-text-secondary text-sm md:text-base flex items-start gap-3">
                  <span className="w-2 h-2 bg-cyber rounded-full shrink-0 mt-1.5" />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
