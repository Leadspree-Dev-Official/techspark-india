import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { recruiters, testimonials } from "@/lib/site-data";

export const Route = createFileRoute("/placements")({
  head: () => ({
    meta: [
      { title: "Placements — Vidya Tech Institute" },
      { name: "description", content: "94% placement rate, 350+ hiring partners, average package ₹6.2 LPA. See where our alumni work and how our placement cell prepares you." },
      { property: "og:title", content: "Placements at Vidya Tech Institute" },
      { property: "og:description", content: "See our alumni outcomes, hiring partners and the placement process that gets students hired." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Placements,
});

const highlights = [
  { value: "₹ 6.2 LPA", label: "Average package" },
  { value: "₹ 24 LPA", label: "Highest package" },
  { value: "94%", label: "Placement rate" },
  { value: "350+", label: "Hiring partners" },
];

const hires = [
  { name: "Ankit Yadav", role: "Frontend Engineer, Razorpay", batch: "Full Stack · 2025", pkg: "₹ 11.5 LPA" },
  { name: "Divya Menon", role: "ML Engineer, Freshworks", batch: "Data Science · 2025", pkg: "₹ 14 LPA" },
  { name: "Karan Bhatia", role: "SDE, Paytm", batch: "Full Stack · 2024", pkg: "₹ 9 LPA" },
  { name: "Sneha Reddy", role: "Cloud Engineer, TCS", batch: "Cloud & DevOps · 2025", pkg: "₹ 7.5 LPA" },
  { name: "Ishaan Gupta", role: "UI Designer, Zomato", batch: "UI/UX · 2024", pkg: "₹ 8 LPA" },
  { name: "Neha Joshi", role: "Analyst, PhonePe", batch: "Data Science · 2025", pkg: "₹ 10 LPA" },
];

function Placements() {
  return (
    <div className="min-h-screen bg-background font-sans text-ink">
      <Nav />
      <section className="mx-auto max-w-7xl px-6 pt-16 md:pt-24">
        <div className="text-xs uppercase tracking-[0.22em] text-saffron">Placements 2024 – 2025</div>
        <h1 className="mt-3 max-w-3xl font-display text-5xl tracking-tight md:text-6xl">
          Real jobs. Real packages. Real Indian companies.
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
          Our placement cell works from day one — resume reviews, LinkedIn optimisation, weekly mock interviews and warm
          referrals into 350+ partner companies.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-6 md:grid-cols-4">
          {highlights.map((h) => (
            <div key={h.label} className="rounded-2xl border border-border bg-card p-6">
              <div className="font-display text-4xl">{h.value}</div>
              <div className="mt-1 text-sm text-muted-foreground">{h.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-cream/60 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="font-display text-3xl tracking-tight md:text-4xl">Recent placements</h2>
          <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-background">
            <table className="w-full text-left text-sm">
              <thead className="bg-secondary/60 text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-6 py-4">Alumni</th>
                  <th className="px-6 py-4">Role & Company</th>
                  <th className="px-6 py-4 hidden md:table-cell">Batch</th>
                  <th className="px-6 py-4 text-right">Package</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {hires.map((h) => (
                  <tr key={h.name} className="hover:bg-secondary/30">
                    <td className="px-6 py-4 font-semibold">{h.name}</td>
                    <td className="px-6 py-4">{h.role}</td>
                    <td className="px-6 py-4 hidden text-muted-foreground md:table-cell">{h.batch}</td>
                    <td className="px-6 py-4 text-right font-display text-lg">{h.pkg}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <h2 className="font-display text-3xl tracking-tight md:text-4xl">Trusted by 350+ hiring partners</h2>
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {recruiters.map((r) => (
            <div key={r} className="grid h-20 place-items-center rounded-xl border border-border bg-card font-display text-lg text-ink/80">
              {r}
            </div>
          ))}
        </div>
      </section>

      <section className="bg-ink py-20 text-cream">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-xs uppercase tracking-[0.22em] text-saffron">Voices</div>
          <h2 className="mt-3 font-display text-4xl tracking-tight md:text-5xl">In our alumni's words</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.name} className="rounded-2xl border border-cream/10 bg-cream/[0.04] p-7">
                <blockquote className="font-display text-lg leading-relaxed">“{t.quote}”</blockquote>
                <figcaption className="mt-6 border-t border-cream/10 pt-4">
                  <div className="font-semibold">{t.name}</div>
                  <div className="text-sm text-cream/60">{t.role}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}