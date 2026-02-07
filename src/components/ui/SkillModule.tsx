/**
 * SkillModule Component
 * 
 * CHAOS ENGINEERED skill display.
 * Industrial subsystem panels with punk accents.
 * Glowing indicators, asymmetric borders, aggressive hover states.
 */

interface Skill {
  /** Skill name */
  name: string;
  /** Optional proficiency indicator (not percentage-based for accessibility) */
  level?: "core" | "proficient" | "familiar";
}

interface SkillModuleProps {
  /** Module/category title */
  title: string;
  /** Module identifier (e.g., "SYS.01") */
  moduleId: string;
  /** Skills in this module */
  skills: Skill[];
  /** Optional icon or symbol */
  icon?: string;
}

export function SkillModule({
  title,
  moduleId,
  skills,
  icon,
}: SkillModuleProps) {
  // Map level to visual indicator - more aggressive styling
  const levelIndicator = {
    core: { bars: "███", color: "text-cyber", glow: "shadow-[0_0_8px_rgba(0,240,255,0.5)]" },
    proficient: { bars: "██░", color: "text-punk", glow: "" },
    familiar: { bars: "█░░", color: "text-text-muted", glow: "" },
  };

  return (
    <article 
      className="
        relative
        bg-linear-to-br from-base-800 to-base-900
        border border-base-700
        p-5 md:p-6
        overflow-hidden
        group
        transition-all duration-300
        hover:border-punk/50
        hover:shadow-[0_0_25px_rgba(255,20,147,0.1)]
        [clip-path:polygon(0_0,100%_0,100%_calc(100%-12px),calc(100%-12px)_100%,0_100%)]
      "
    >
      {/* Top gradient bar */}
      <div 
        className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-punk via-cyber to-transparent"
        aria-hidden="true"
      />
      
      {/* Corner accents */}
      <div 
        className="absolute top-0 left-0 w-8 h-8 border-l-2 border-t-2 border-punk/60 group-hover:border-punk transition-colors"
        aria-hidden="true"
      />
      <div 
        className="absolute bottom-3 right-3 w-4 h-4 border border-cyber/30 rotate-45 group-hover:border-cyber/60 group-hover:scale-110 transition-all"
        aria-hidden="true"
      />
      
      {/* Module header */}
      <header className="flex items-start justify-between mb-5">
        <div>
          <span className="font-mono text-[10px] text-punk font-bold tracking-widest block mb-1">
            [{moduleId}]
          </span>
          <h3 className="font-mono text-lg text-text-primary font-black flex items-center gap-2 tracking-tight">
            {icon && <span className="text-cyber" aria-hidden="true">{icon}</span>}
            {title}
          </h3>
        </div>
        
        {/* Status indicator - diamond shape */}
        <div className="relative">
          <div 
            className="w-3 h-3 bg-base-600 group-hover:bg-cyber transition-all duration-300 rotate-45"
            style={{ boxShadow: 'var(--cyber-glow)' }}
            aria-hidden="true"
          />
          <div 
            className="absolute inset-0 w-3 h-3 bg-cyber opacity-0 group-hover:opacity-50 rotate-45 animate-ping"
            aria-hidden="true"
          />
        </div>
      </header>
      
      {/* Skills list */}
      <ul className="space-y-2.5">
        {skills.map((skill, index) => {
          const level = skill.level ? levelIndicator[skill.level] : null;
          return (
            <li
              key={skill.name}
              className="flex items-center justify-between text-sm group/item"
            >
              <span className="text-text-secondary group-hover/item:text-text-primary transition-colors flex items-center gap-2">
                <span className={`text-xs ${index % 2 === 0 ? 'text-punk' : 'text-cyber'} opacity-40`}>›</span>
                {skill.name}
              </span>
              {level && (
                <span 
                  className={`font-mono text-[10px] tracking-[0.15em] ${level.color} ${level.glow}`}
                  aria-label={`Skill level: ${skill.level}`}
                >
                  {level.bars}
                </span>
              )}
            </li>
          );
        })}
      </ul>
      
      {/* Bottom scan line */}
      <div 
        className="absolute bottom-0 left-0 w-0 h-0.5 bg-linear-to-r from-cyber to-punk group-hover:w-2/3 transition-all duration-500"
        aria-hidden="true"
      />
      
      {/* Hex code decoration */}
      <div 
        className="absolute bottom-2 right-12 font-mono text-[8px] text-base-600 opacity-0 group-hover:opacity-30 transition-opacity"
        aria-hidden="true"
      >
        0x{moduleId.replace(/[^0-9]/g, '').padStart(4, '0')}
      </div>
    </article>
  );
}
