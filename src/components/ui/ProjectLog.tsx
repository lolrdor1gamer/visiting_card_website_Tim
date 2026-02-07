/**
 * ProjectLog Component
 * 
 * CHAOS ENGINEERED project cards.
 * Mission report style with Jinx-inspired asymmetry.
 * Glitch effects, broken frames, aggressive accents.
 */

interface ProjectLogProps {
  /** Project title */
  title: string;
  /** Project context (course, company, personal, etc.) */
  context: string;
  /** Problem that was solved */
  problem: string;
  /** Solution implemented */
  solution: string;
  /** Technologies used */
  technologies: string[];
  /** Project status */
  status?: "completed" | "in-progress" | "archived";
  /** Optional project date/year */
  year?: string;
  /** Optional link to project */
  link?: string;
}

export function ProjectLog({
  title,
  context,
  problem,
  solution,
  technologies,
  status = "completed",
  year,
  link,
}: ProjectLogProps) {
  // Status styling - more aggressive
  const statusStyles = {
    completed: { 
      color: "text-cyber", 
      label: "MISSION_COMPLETE", 
      dot: "bg-cyber",
      glow: "shadow-[0_0_10px_rgba(0,240,255,0.5)]"
    },
    "in-progress": { 
      color: "text-punk", 
      label: "IN_PROGRESS", 
      dot: "bg-punk animate-pulse",
      glow: "shadow-[0_0_10px_rgba(255,20,147,0.5)]"
    },
    archived: { 
      color: "text-text-muted", 
      label: "ARCHIVED", 
      dot: "bg-text-muted",
      glow: ""
    },
  }[status];

  const ContentWrapper = link ? "a" : "div";
  const wrapperProps = link
    ? { href: link, target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <ContentWrapper
      {...wrapperProps}
      className={`
        block
        relative
        bg-linear-to-br from-base-800 via-base-800 to-base-900
        border border-base-700
        p-5 md:p-6
        transition-all duration-300
        group
        overflow-hidden
        [clip-path:polygon(0_0,100%_0,100%_calc(100%-16px),calc(100%-16px)_100%,0_100%)]
        hover:border-punk/50
        hover:shadow-[0_0_30px_rgba(255,20,147,0.15)]
        ${link ? "cursor-pointer" : ""}
      `}
    >
      {/* Chaotic corner frames */}
      <div
        className="absolute top-0 left-0 w-16 h-16 border-l-3 border-t-3 border-punk/70 transition-all duration-300 group-hover:border-punk group-hover:w-20 group-hover:h-20"
        aria-hidden="true"
      />
      <div
        className="absolute top-2 left-2 w-3 h-3 border border-cyber rotate-45 opacity-50 group-hover:opacity-100 group-hover:scale-110 transition-all"
        aria-hidden="true"
      />
      
      <div
        className="absolute bottom-0 right-4 w-12 h-12 border-r-2 border-b-2 border-cyber/40 transition-all duration-300 group-hover:border-cyber/80"
        aria-hidden="true"
      />
      <div
        className="absolute top-0 right-0 w-8 h-8 border-r-2 border-t-2 border-base-600 group-hover:border-punk/50 transition-colors"
        aria-hidden="true"
      />

      {/* Glitch line decoration */}
      <div 
        className="absolute top-0 left-16 right-0 h-px bg-linear-to-r from-punk via-transparent to-cyber opacity-30 group-hover:opacity-60 transition-opacity"
        aria-hidden="true"
      />

      {/* Header with status */}
      <header className="mb-4 relative">
        <div className="flex items-start justify-between gap-4 mb-2">
          {/* Status indicator - more dramatic */}
          <div className="flex items-center gap-3">
            <div className={`w-2 h-2 ${statusStyles.dot} ${statusStyles.glow}`} style={{clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)'}} aria-hidden="true" />
            <span className={`font-mono text-xs font-bold tracking-wider ${statusStyles.color}`}>
              {statusStyles.label}
            </span>
            {year && (
              <>
                <span className="text-punk">//</span>
                <span className="font-mono text-xs text-text-muted">
                  {year}
                </span>
              </>
            )}
          </div>
          
          {/* Link indicator - animated */}
          {link && (
            <span 
              className="font-mono text-sm text-text-muted group-hover:text-cyber group-hover:translate-x-1 group-hover:-translate-y-1 transition-all"
              aria-hidden="true"
            >
              ↗
            </span>
          )}
        </div>

        {/* Project title - glitch effect on hover */}
        <h3 className="font-mono text-xl text-text-primary font-black tracking-tight group-hover:text-transparent group-hover:bg-linear-to-r group-hover:from-cyber group-hover:to-punk group-hover:bg-clip-text transition-all duration-300">
          {title}
        </h3>
        
        {/* Context with bracket styling */}
        <p className="font-mono text-xs text-text-secondary mt-1">
          <span className="text-punk">[</span>
          {context}
          <span className="text-punk">]</span>
        </p>
      </header>

      {/* Problem → Solution - terminal style */}
      <div className="space-y-4 mb-5">
        <div className="relative pl-4 border-l-2 border-punk/50">
          <span className="font-mono text-xs font-bold text-punk block mb-1">
            &gt;&gt; PROBLEM_
          </span>
          <p className="text-text-secondary text-sm leading-relaxed">
            {problem}
          </p>
        </div>
        
        <div className="relative pl-4 border-l-2 border-cyber/50">
          <span className="font-mono text-xs font-bold text-cyber block mb-1">
            &gt;&gt; SOLUTION_
          </span>
          <p className="text-text-secondary text-sm leading-relaxed">
            {solution}
          </p>
        </div>
      </div>

      {/* Technologies - punk styled tags */}
      <footer className="relative">
        <span className="font-mono text-xs text-text-muted block mb-2">
          <span className="text-cyber">&lt;</span>STACK<span className="text-cyber">&gt;</span>
        </span>
        <div className="flex flex-wrap gap-2">
          {technologies.map((tech, index) => (
            <span
              key={tech}
              className={`
                font-mono text-xs font-medium
                px-2 py-1
                border
                transition-all duration-200
                group-hover:translate-y-[-1px]
                ${index % 2 === 0 
                  ? 'bg-cyber/5 border-cyber/30 text-cyber hover:bg-cyber/20' 
                  : 'bg-punk/5 border-punk/30 text-punk hover:bg-punk/20'
                }
              `}
              style={{
                clipPath: index % 2 === 0 
                  ? 'polygon(0 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%)'
                  : 'polygon(4px 0, 100% 0, 100% 100%, 0 100%, 0 4px)'
              }}
            >
              {tech}
            </span>
          ))}
        </div>
      </footer>

      {/* Bottom glitch line */}
      <div
        className="absolute bottom-0 left-0 w-0 h-1 bg-linear-to-r from-punk via-cyber to-punk group-hover:w-full transition-all duration-500"
        aria-hidden="true"
      />
      
      {/* Data stream decoration */}
      <div 
        className="absolute bottom-2 right-16 font-mono text-[8px] text-base-600 opacity-0 group-hover:opacity-40 transition-opacity select-none"
        aria-hidden="true"
      >
        0x{Math.random().toString(16).slice(2, 8).toUpperCase()}
      </div>
    </ContentWrapper>
  );
}
