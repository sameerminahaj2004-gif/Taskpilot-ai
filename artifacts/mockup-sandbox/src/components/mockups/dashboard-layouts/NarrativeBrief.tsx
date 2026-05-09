import './_group.css';

export function NarrativeBrief() {
  return (
    <div className="min-h-screen bg-[#fafaf8] text-[#2c2c2c] font-sans selection:bg-[#2c2c2c] selection:text-[#fafaf8]" style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}>
      <header className="border-b border-[#eae8e0] px-6 py-4 flex items-center justify-between sticky top-0 bg-[#fafaf8]/80 backdrop-blur-md">
        <div className="font-serif font-bold text-xl tracking-tight" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
          Brief.
        </div>
        <div className="h-8 w-8 rounded-full bg-[#eae8e0] text-[#2c2c2c] font-serif flex items-center justify-center text-sm font-medium">
          A
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-6 py-16 md:py-24 space-y-16">
        <section className="space-y-6">
          <h1 className="font-serif text-4xl md:text-5xl font-medium tracking-tight text-[#1a1a1a]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Good morning, Alex.
          </h1>
          <p className="text-lg md:text-xl leading-relaxed text-[#4a4a4a]">
            You're managing <span className="text-[#1a1a1a] font-medium">3 active projects</span> with <span className="text-[#1a1a1a] font-medium">13 tasks in total</span>. So far, <span className="text-[#1a1a1a] font-medium">7 tasks have been completed</span> — that's 54% of the work done. There's 1 task actively in progress and 5 still waiting to be picked up.
          </p>
        </section>

        <section className="space-y-6">
          <h2 className="font-serif text-2xl font-medium text-[#1a1a1a]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            What happened recently
          </h2>
          <ul className="space-y-4 text-base md:text-lg text-[#4a4a4a] leading-relaxed">
            <li className="pl-4 border-l-2 border-[#eae8e0]">
              The task '<span className="text-[#1a1a1a] font-medium">Build React dashboard UI</span>' was moved to In Progress on May 8.
            </li>
            <li className="pl-4 border-l-2 border-[#eae8e0]">
              '<span className="text-[#1a1a1a] font-medium">JWT authentication</span>' was completed on May 7.
            </li>
            <li className="pl-4 border-l-2 border-[#eae8e0]">
              '<span className="text-[#1a1a1a] font-medium">DB Schema</span>' was completed on May 7.
            </li>
            <li className="pl-4 border-l-2 border-[#eae8e0]">
              '<span className="text-[#1a1a1a] font-medium">Deploy to production</span>' is pending as of May 9.
            </li>
          </ul>
        </section>

        <section className="space-y-6">
          <h2 className="font-serif text-2xl font-medium text-[#1a1a1a]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Where the work stands
          </h2>
          <div className="flex flex-col gap-3 text-base md:text-lg">
            <div className="flex items-center pl-4 border-l-2 border-[#1a1a1a] py-1">
              <span className="w-32 text-[#4a4a4a]">Completed</span>
              <span className="font-serif text-[#1a1a1a]">7</span>
            </div>
            <div className="flex items-center pl-4 border-l-2 border-[#1a1a1a]/40 py-1">
              <span className="w-32 text-[#4a4a4a]">In Progress</span>
              <span className="font-serif text-[#1a1a1a]">1</span>
            </div>
            <div className="flex items-center pl-4 border-l-2 border-[#eae8e0] py-1">
              <span className="w-32 text-[#4a4a4a]">Pending</span>
              <span className="font-serif text-[#1a1a1a]">5</span>
            </div>
          </div>
        </section>

        <section className="space-y-6 pt-4 border-t border-[#eae8e0]">
          <h2 className="font-serif text-2xl font-medium text-[#1a1a1a]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Priority spread
          </h2>
          <p className="text-base md:text-lg leading-relaxed text-[#4a4a4a]">
            Most of your open work is <span className="text-[#1a1a1a] font-medium">High priority</span> (5 tasks), followed by <span className="text-[#1a1a1a] font-medium">Medium</span> (4), <span className="text-[#1a1a1a] font-medium">Critical</span> (2), and <span className="text-[#1a1a1a] font-medium">Low</span> (2).
          </p>
        </section>
      </main>
    </div>
  );
}
