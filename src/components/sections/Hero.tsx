/**
 * Hero Section
 * 
 * Minimalistic and elegant introduction
 */

import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <Section isHero>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left - Text content */}
        <div>
          {/* Main heading */}
          <div className="mb-8">
            <h1 className="text-5xl md:text-6xl font-bold text-text-primary mb-4">
              Tim Štimac
            </h1>
            <p className="text-xl md:text-2xl text-cyber font-medium">
              Performer & Dance Artist
            </p>
          </div>

          {/* Bio */}
          <div className="mb-10">
            <p className="text-lg text-text-secondary leading-relaxed mb-4">
              I am a performer and dance artist based in Arnhem, Netherlands, with training in contemporary dance, somatic practices, and a background in contortion and acrobatics. My work explores the relationship between body and mind, integrating somatic awareness with imaginative research. I am driven by a fascination with the body's capacities and the complexity of personality.
            </p>
            <p className="text-lg text-text-secondary leading-relaxed">
              My practice navigates the tension between lived reality and surreal or imagined states. I examine how internal and external influences, including music, are processed through the body and expressed as movement, atmosphere, and vocalisation.
            </p>
          </div>

          {/* Quick info */}
          <div className="mb-10 space-y-2 text-text-secondary">
            <p><span className="font-semibold text-text-primary">Location:</span> Arnhem, Netherlands (willing to relocate)</p>
            <p><span className="font-semibold text-text-primary">Born:</span> Rijeka, Croatia, 2004</p>
            <p><span className="font-semibold text-text-primary">Languages:</span> C1 English, Croatian</p>
            <p><span className="font-semibold text-text-primary">Contact:</span> <a href="tel:+385993468678" className="text-cyber">+385 99 346 8678</a> · <a href="mailto:timstimacxy@gmail.com" className="text-cyber">timstimacxy@gmail.com</a></p>
            <p><span className="font-semibold text-text-primary">Social:</span> <a href="https://instagram.com/tim.stimac" className="text-cyber">@tim.stimac</a></p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button as="a" href="#experience" variant="primary">
              View Experience
            </Button>
            <Button as="a" href="#education" variant="secondary">
              Education & Intensives
            </Button>
            <Button as="a" href="#contact" variant="ghost">
              Get In Touch
            </Button>
          </div>
        </div>

        {/* Right - Photo */}
        <div className="flex justify-center lg:justify-end">
          <div className="relative w-full max-w-sm">
            <Image
              src="/avatar.png"
              alt="Tim Štimac"
              width={400}
              height={500}
              priority
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>
    </Section>
  );
}
