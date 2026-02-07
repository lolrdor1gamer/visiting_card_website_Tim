/**
 * Timeline Component
 * 
 * CHAOS ENGINEERED - Punk styled timeline
 * System boot log aesthetic with glitch effects
 */

interface TimelineEntry {
  /** Entry title */
  title: string;
  /** Organization/institution */
  organization: string;
  /** Date range */
  period: string;
  /** Description or details */
  description?: string;
  /** Location (optional) */
  location?: string;
  /** Status indicator */
  current?: boolean;
}

interface TimelineProps {
  /** Timeline entries */
  entries: TimelineEntry[];
}

export function Timeline({ entries }: TimelineProps) {
  return (
    <div className="relative">
      {/* Vertical line - punk styled with breaks */}
      <div className="absolute left-4 top-0 bottom-0 w-px" aria-hidden="true">
        <div className="absolute top-0 w-full h-1/3 bg-cyber" />
        <div className="absolute top-1/3 w-full h-1/3 bg-punk" />
        <div className="absolute top-2/3 w-full h-1/3 bg-acid opacity-50" />
      </div>
      
      <ol className="space-y-8">
        {entries.map((entry, index) => (
          <li 
            key={index} 
            className="relative pl-12 group"
            style={{ transform: `rotate(${(index % 2 === 0 ? -0.3 : 0.3)}deg)` }}
          >
            {/* Node indicator - enhanced punk style */}
            <div className="absolute left-3 top-1 transform -translate-x-1/2" aria-hidden="true">
              {/* Outer glow for current */}
              {entry.current && (
                <div className="absolute inset-0 w-4 h-4 -translate-x-0.5 -translate-y-0.5 bg-cyber/30 animate-pulse" />
              )}
              {/* Main node */}
              <div
                className={`
                  relative w-3 h-3 rotate-45
                  border-2
                  ${entry.current 
                    ? "border-acid bg-acid" 
                    : index === 0 
                      ? "border-cyber bg-base-800"
                      : "border-punk/50 bg-base-800"
                  }
                  transition-all group-hover:scale-110
                `}
              />
            </div>
            
            {/* Entry content */}
            <article className="bg-base-800/30 p-4 border-l-2 border-transparent group-hover:border-cyber/50 transition-all">
              {/* Period - punk tag style */}
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="font-mono text-[10px] px-2 py-0.5 bg-punk/10 border border-punk/30 text-punk tracking-widest">
                  {entry.period}
                </span>
                {entry.current && (
                  <span className="flex items-center gap-1.5 font-mono text-[10px] px-2 py-0.5 bg-acid/10 border border-acid/30 text-acid">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-acid opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-acid"></span>
                    </span>
                    ACTIVE
                  </span>
                )}
              </div>
              
              {/* Title */}
              <h3 className="font-mono text-base text-text-primary font-semibold group-hover:text-cyber transition-colors">
                {entry.title}
              </h3>
              
              {/* Organization & Location */}
              <p className="text-text-secondary text-sm mt-1">
                <span className="text-cyber">→</span> {entry.organization}
                {entry.location && (
                  <span className="text-text-muted text-xs"> [{entry.location}]</span>
                )}
              </p>
              
              {/* Description */}
              {entry.description && (
                <p className="mt-3 text-text-muted text-xs leading-relaxed border-l border-base-600 pl-3">
                  {entry.description}
                </p>
              )}
            </article>
          </li>
        ))}
      </ol>
    </div>
  );
}

/**
 * TerminalOutput Component
 * 
 * Alternative display format - pure terminal/console style.
 */
interface TerminalOutputProps {
  /** Lines to display */
  lines: Array<{
    prefix?: string;
    content: string;
    highlight?: boolean;
  }>;
}

export function TerminalOutput({ lines }: TerminalOutputProps) {
  return (
    <div className="bg-base-900 border border-base-700 p-4 font-mono text-sm overflow-x-auto">
      {/* Terminal header */}
      <div className="flex items-center gap-2 mb-4 pb-2 border-b border-base-700">
        <span className="w-3 h-3 rounded-full bg-error" />
        <span className="w-3 h-3 rounded-full bg-acid" />
        <span className="w-3 h-3 rounded-full bg-cyber" />
        <span className="ml-4 text-text-muted text-xs">education.log</span>
      </div>
      
      {/* Terminal content */}
      <div className="space-y-1">
        {lines.map((line, index) => (
          <div key={index} className="flex">
            {line.prefix && (
              <span className="text-cyber mr-2 select-none">{line.prefix}</span>
            )}
            <span className={line.highlight ? "text-cyber" : "text-text-secondary"}>
              {line.content}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
