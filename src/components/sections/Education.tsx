/**
 * Education Section
 */

import { Section, SectionHeader } from "@/components/ui/Section";

const education = [
  {
    degree: "BA Dance Artist",
    institution: "ArtEZ University of the Arts",
    location: "Arnhem, Netherlands",
    period: "2023–present",
  },
  {
    degree: "General Higher Education (Humanities, Social Sciences, Sciences, Languages)",
    institution: "Gymnasia Andrije Ljudevita Adamića",
    location: "Zagreb, Croatia",
    period: "2018–2022",
  },
];

const intensives = [
  {
    title: '"Not Standing" - Intensive',
    instructors: "Alexander Vantournhout, with Emmi Väisänen and Chia-Hung Chung",
    year: "2025",
  },
  {
    title: '"Motus Sonus" - Music and Improvisation Workshop',
    instructors: "Xenia Sairento and Max Frimout",
    year: "2025",
  },
  {
    title: 'Butoh Intensive "Embodying the spirit"',
    instructors: "Maruska Ronchi and Joan Laage",
    year: "2025",
  },
  {
    title: "Gaga Language Intensive",
    instructors: "Gianni Notarnicola",
    year: "2025",
  },
  {
    title: "Sharon Eyal Intensive",
    instructors: "Keren Lurie Pardes",
    year: "2025",
  },
  {
    title: "Pina Bausch Intensives (two)",
    instructors: "Fernando Suels Mendoza, Azusa Seyama, Silvia Farias Heredia, Bénédicte Billiet",
    year: "Summer & Fall 2025",
  },
  {
    title: "Site-specific Workshop",
    instructors: "Sjoerd Wagenaar",
    year: "2024",
  },
  {
    title: "WArd/waRD Ann van den Broek Intensive",
    instructors: "Ann van den Broek",
    year: "2023",
  },
  {
    title: "Music & Composition Intensive",
    instructors: "Silvia Borzelli and Hillary Blake Firestone",
    year: "2023",
  },
];

const awards = [
  {
    title: "Croatian National Champion in Sport Dance",
    organization: "Hrvatski Sportski Plesni Savez",
    period: "2017–2022",
  },
  {
    title: 'Awarded "Most Prosperous Male Athlete" in PG',
    organization: "Croatia",
    period: "2017–2019",
  },
];

export function Education() {
  return (
    <Section id="education">
      <SectionHeader
        sectionNumber="02"
        title="Education & Intensives"
        subtitle="Academic training and professional development"
      />

      {/* Formal Education */}
      <div className="mb-16">
        <h3 className="text-xl font-semibold text-text-primary mb-6">Formal Education</h3>
        <div className="space-y-4">
          {education.map((edu) => (
            <article key={edu.degree} className="border-b border-border-color pb-4 last:border-b-0">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-1">
                <h4 className="font-semibold text-text-primary">{edu.degree}</h4>
                <p className="text-text-muted text-sm">{edu.period}</p>
              </div>
              <p className="text-cyber font-medium">{edu.institution}</p>
              <p className="text-text-muted text-sm">📍 {edu.location}</p>
            </article>
          ))}
        </div>
      </div>

      {/* Intensives & Workshops */}
      <div className="mb-16">
        <h3 className="text-xl font-semibold text-text-primary mb-6">Intensives & Workshops</h3>
        <div className="space-y-4">
          {intensives.map((intensive) => (
            <article key={intensive.title} className="border-b border-border-color pb-4 last:border-b-0">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-1">
                <h4 className="font-semibold text-text-primary">{intensive.title}</h4>
                <p className="text-text-muted text-sm shrink-0">{intensive.year}</p>
              </div>
              <p className="text-text-secondary text-sm">with {intensive.instructors}</p>
            </article>
          ))}
        </div>
      </div>

      {/* Awards */}
      <div>
        <h3 className="text-xl font-semibold text-text-primary mb-6">Awards & Recognition</h3>
        <div className="space-y-4">
          {awards.map((award) => (
            <article key={award.title} className="border-b border-border-color pb-4 last:border-b-0">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-1">
                <h4 className="font-semibold text-text-primary">{award.title}</h4>
                <p className="text-text-muted text-sm">{award.period}</p>
              </div>
              <p className="text-cyber font-medium">{award.organization}</p>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}
