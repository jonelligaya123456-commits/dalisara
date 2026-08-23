import Link from "next/link";

const routes = [
  { href: "/__phase10b/home", mode: "T4 → T1", title: "Home", question: "Where am I—and what does the coast feel like?" },
  { href: "/__phase10b/stays", mode: "T4 → T3", title: "Stays", question: "Where is each stay, and how is it meaningfully different?" },
  { href: "/__phase10b/experiences", mode: "T2", title: "Experiences", question: "What does time here feel like?" },
  { href: "/__phase10b/shore-pavilion", mode: "T1 → T4", title: "Shore Pavilion", question: "How does this room open toward the coast?" },
] as const;

export default function Phase10BIndexPage() {
  return (
    <main id="main-content" style={{ padding: "clamp(72px, 10vw, 150px) var(--p10-gutter)" }}>
      <p style={{ margin: 0, textTransform: "uppercase", letterSpacing: ".12em", fontSize: ".72rem", fontWeight: 600 }}>Private local review directory</p>
      <h1 style={{ maxWidth: "950px", margin: "24px 0 56px", fontFamily: "var(--font-display)", fontSize: "clamp(3.5rem, 9vw, 8.5rem)", fontWeight: 400, lineHeight: ".9", letterSpacing: "-.045em" }}>One Dalisara.<br />Four ways of knowing it.</h1>
      <ol style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))", gap: "1px", margin: 0, padding: 0, background: "var(--p10-line)", listStyle: "none" }}>
        {routes.map((route) => (
          <li key={route.href} style={{ padding: "32px", background: "var(--p10-paper)" }}>
            <p style={{ margin: 0, fontSize: ".72rem", fontWeight: 600, letterSpacing: ".1em", textTransform: "uppercase" }}>{route.mode}</p>
            <h2 style={{ margin: "48px 0 16px", fontSize: "1.6rem" }}>{route.title}</h2>
            <p>{route.question}</p>
            <Link href={route.href} prefetch={false}>Open prototype</Link>
          </li>
        ))}
      </ol>
    </main>
  );
}
