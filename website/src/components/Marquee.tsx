const WORDS = ['AI solutions', 'AI agents', 'Custom software', 'Web applications', 'Mobile apps', 'SaaS products', 'MVP engineering', 'Enterprise platforms', 'APIs & integrations', 'Data & analytics', 'Digital transformation', 'Government technology']

export function Marquee() {
  const row = [...WORDS, ...WORDS]
  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-midnight-900 py-5" aria-label="Capabilities: AI solutions, custom software, web and mobile applications, SaaS, enterprise and government technology">
      <div className="flex w-max gap-10 [animation:marquee_45s_linear_infinite] motion-reduce:[animation:none]" aria-hidden>
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap font-display text-lg text-white/45">
            {w}<span className="size-1.5 rounded-full bg-ultra-500/70" />
          </span>
        ))}
      </div>
      <style>{`@keyframes marquee{to{transform:translateX(-50%)}}`}</style>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-midnight-900" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-midnight-900" />
    </div>
  )
}
