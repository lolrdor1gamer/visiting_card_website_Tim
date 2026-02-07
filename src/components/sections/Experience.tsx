/**
 * Experience Section
 * 
 * Professional dance and performance experience
 */

import { Section, SectionHeader } from "@/components/ui/Section";

const experiences = [
  {
    title: "Runway Model - Amsterdam Fashion Week",
    organization: "Jamie Airmountain",
    period: "2025",
    description: "Featured in 'Lichting' collection presentation",
  },
  {
    title: "Performer - Nano and King",
    organization: "Museum Arnhem Museumnacht",
    period: "2025",
    description: "Performer and choreographer collaboration with Fynn Wyat & Antonio Faustino",
  },
  {
    title: "Performer - Scalabor x Introdans x ArtEZ Collaboration",
    organization: "Neurodiverse Inclusive Performance Project",
    period: "2024–2025",
    description: "Creating and performing in accessible, inclusive dance performance",
  },
  {
    title: "Performer/Dancer - Nothing More Than Less",
    organization: "Choreography by Lihi Maslo",
    period: "2024–2025",
    description: "Duet with Nika Marčec, Dutch tour with 12 reprises",
  },
  {
    title: "Performer - Joy Enjoy Joy",
    organization: "Choreography by Ann van den Broek",
    period: "2024–2026",
    description: "School reprise reworked by Nik Rajšnik (WArd/waRD), toured in Netherlands and Germany",
  },
  {
    title: "Digital Model",
    organization: "Various photographers and artists",
    period: "2021–present",
    description: "Worked with Dark Indigox, Filip Koludrović, Jon Arizq de Miguel and others",
  },
  {
    title: "Choreographer",
    organization: "Professional competitive dancers",
    period: "2021–2024",
    description: "Created over a dozen pieces for dancers ages 5–16, performed internationally",
  },
  {
    title: "Performer – Eurovision Qualifiers Dora",
    organization: "For Mia Negovetić, Croatia",
    period: "2021",
    description: "Professional performance at national Eurovision qualifiers",
  },
  {
    title: "Performer/Choreographer",
    organization: "Walamar Holiday Hotels & Resorts",
    period: "2018–2022",
    description: "Entertainment productions and choreography for resort performances",
  },
];

export function Experience() {
  return (
    <Section id="experience">
      <SectionHeader
        sectionNumber="01"
        title="Experience"
        subtitle="Professional dance and performance work"
      />

      <div className="space-y-6">
        {experiences.map((exp) => (
          <article 
            key={`${exp.organization}-${exp.title}`}
            className="border-b border-border-color pb-6 last:border-b-0"
          >
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-text-primary">
                  {exp.title}
                </h3>
                <p className="text-cyber font-medium">
                  {exp.organization}
                </p>
              </div>
              <p className="text-text-muted text-sm shrink-0">
                {exp.period}
              </p>
            </div>
            <p className="text-text-secondary">
              {exp.description}
            </p>
          </article>
        ))}
      </div>
    </Section>
  );
}
