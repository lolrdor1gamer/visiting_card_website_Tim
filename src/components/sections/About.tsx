/**
 * About Section
 */

import { Section, SectionHeader } from "@/components/ui/Section";

export function About() {
  return (
    <Section id="about">
      <div className="max-w-3xl">
        <div className="prose prose-lg">
          <p className="text-lg text-text-secondary leading-relaxed mb-6">
            Tim Štimac is a performer and dance artist with a background in contortion, ballet, floorwork, show dance, jazz, acrobatics, and gymnastics, as well as somatic practices such as Ilan Lev and Feldenkrais. He is based in Arnhem, Netherlands, and holds a position as a 3rd year student in the BA Dance Artist program at ArtEZ University of the Arts.
          </p>
          
          <p className="text-lg text-text-secondary leading-relaxed mb-6">
            His work explores the relationship between body and mind, integrating somatic awareness with imaginative research. Driven by a fascination with the body's capacities and the complexity of personality, his practice navigates the tension between lived reality and surreal or imagined states that resist it.
          </p>
          
          <p className="text-lg text-text-secondary leading-relaxed">
            His work examines how internal and external influences, including music, are processed through the body and expressed as movement, atmosphere, and vocalisation.
          </p>
        </div>

        <div className="mt-12 grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-4">Training & Skills</h3>
            <ul className="space-y-2 text-text-secondary">
              <li className="flex items-start gap-2">
                <span className="text-cyber mt-1">·</span>
                <span>Contemporary Dance</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyber mt-1">·</span>
                <span>Somatic Practices (Ilan Lev, Feldenkrais)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyber mt-1">·</span>
                <span>Contortion & Acrobatics</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyber mt-1">·</span>
                <span>Ballet & Floorwork</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyber mt-1">·</span>
                <span>Show Dance, Jazz, Gymnastics</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-4">Personal Details</h3>
            <dl className="space-y-3 text-text-secondary text-sm">
              <div>
                <dt className="font-semibold text-text-primary">Height</dt>
                <dd>181 cm</dd>
              </div>
              <div>
                <dt className="font-semibold text-text-primary">Languages</dt>
                <dd>C1 English, Croatian, Fluent in movement</dd>
              </div>
              <div>
                <dt className="font-semibold text-text-primary">Driver's License</dt>
                <dd>Valid</dd>
              </div>
              <div>
                <dt className="font-semibold text-text-primary">Appearance</dt>
                <dd>Adaptable to project requirements</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </Section>
  );
}
