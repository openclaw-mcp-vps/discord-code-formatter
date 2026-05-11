export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#161b22] border border-[#30363d] rounded-full px-4 py-1 text-sm text-[#58a6ff] mb-6">
          For Discord Programming Communities
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Auto-format code blocks<br />in Discord messages
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          A Discord bot that detects unformatted code, identifies the language, and replies with properly syntax-highlighted versions — automatically.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors"
        >
          Get Started — $3/mo
        </a>
        <div className="mt-10 bg-[#161b22] border border-[#30363d] rounded-xl p-6 text-left">
          <div className="text-[#8b949e] text-sm mb-2">Before (raw message)</div>
          <pre className="text-[#f85149] text-sm mb-4 font-mono">def greet(name): print(f"Hello, {'{name}'}")</pre>
          <div className="text-[#8b949e] text-sm mb-2">After (bot reply)</div>
          <pre className="bg-[#0d1117] border border-[#30363d] rounded-lg p-4 text-sm font-mono text-[#c9d1d9] overflow-x-auto">{"```python\ndef greet(name):\n    print(f\"Hello, {'{name}'}\")\n```"}</pre>
        </div>
      </section>

      {/* Features strip */}
      <section className="grid grid-cols-3 gap-4 mb-20">
        {[
          { icon: "⚡", title: "Instant Detection", desc: "Spots unformatted code in real time" },
          { icon: "🔍", title: "Language Detection", desc: "Identifies 30+ programming languages" },
          { icon: "⚙️", title: "Web Dashboard", desc: "Configure per-server settings easily" }
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5 text-center">
            <div className="text-2xl mb-2">{f.icon}</div>
            <div className="text-white font-semibold text-sm mb-1">{f.title}</div>
            <div className="text-[#8b949e] text-xs">{f.desc}</div>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto text-center">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-wide mb-2">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$3</div>
          <div className="text-[#8b949e] text-sm mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited Discord servers",
              "30+ language detection",
              "Custom bot prefix & settings",
              "Web dashboard access",
              "Priority support"
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm">
                <span className="text-[#3fb950]">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors"
          >
            Subscribe Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "How does the bot detect unformatted code?",
              a: "The bot uses pattern matching and heuristics to identify code-like content — things like indentation patterns, keywords, brackets, and semicolons — then checks if it's wrapped in Discord code blocks."
            },
            {
              q: "Which programming languages are supported?",
              a: "The bot supports 30+ languages including Python, JavaScript, TypeScript, Java, C++, Go, Rust, Ruby, PHP, and more. Language detection is automatic based on syntax patterns."
            },
            {
              q: "Can I control which channels the bot monitors?",
              a: "Yes. The web dashboard lets you configure exactly which channels the bot watches, set a minimum code length threshold, and customize the bot's reply format per server."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <div className="text-white font-semibold mb-2">{item.q}</div>
              <div className="text-[#8b949e] text-sm leading-relaxed">{item.a}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center text-[#8b949e] text-sm border-t border-[#30363d] pt-8">
        <p>© {new Date().getFullYear()} Discord Code Formatter. Built for developers.</p>
      </footer>
    </main>
  );
}
