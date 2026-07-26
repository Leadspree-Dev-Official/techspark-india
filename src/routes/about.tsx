import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import campus from "@/assets/campus.jpg";
import { stats } from "@/lib/site-data";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Vidya Tech Institute" },
      { name: "description", content: "Founded in 2011 in Noida, Vidya Tech has trained 12,000+ students in job-ready computer skills with a 94% placement rate." },
      { property: "og:title", content: "About Vidya Tech Institute" },
      { property: "og:description", content: "Meet the faculty, campus and values behind India's modern computer training institute." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

const faculty = [
  { name: "Dr. Meera Iyer", role: "Director, Curriculum", bio: "Ex-IIT Madras researcher · 18 years in CS education." },
  { name: "Arjun Kapoor", role: "Head, Full Stack", bio: "Ex-Zoho engineer · Built payments infra used by 50M users." },
  { name: "Sana Qureshi", role: "Head, Data Science", bio: "Ex-Flipkart senior data scientist · IIIT Hyderabad." },
  { name: "Vikram Rao", role: "Head, Placements", bio: "12+ years of tech recruiting across Bengaluru and NCR." },
];

function About() {
  return (
    <div className="min-h-screen bg-background font-sans text-ink">
      <Nav />
      <section className="mx-auto max-w-7xl px-6 pt-16 md:pt-24">
        <div className="text-xs uppercase tracking-[0.22em] text-saffron">About Vidya Tech</div>
        <h1 className="mt-3 max-w-3xl font-display text-5xl tracking-tight md:text-6xl">
          A modern computer training institute rooted in Indian values.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          We started in a single classroom in Noida in 2011 with one belief — that every ambitious Indian deserves access to
          world-class technology training, without moving abroad or paying lakhs in fees. Fourteen years on, 12,000 alumni
          later, that belief still guides everything we do.
        </p>
      </section>

      <section className="mx-auto mt-16 max-w-7xl px-6">
        <div className="overflow-hidden rounded-3xl border border-border">
          <img src={campus} alt="Vidya Tech Noida campus" width={1200} height={900} loading="lazy" className="h-[420px] w-full object-cover" />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-6 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-2xl border border-border bg-card p-6">
              <div className="font-display text-4xl text-ink">{s.value}</div>
              <div className="mt-1 text-sm text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-cream/60 py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-2">
          <div>
            <div className="text-xs uppercase tracking-[0.22em] text-saffron">Our mission</div>
            <h2 className="mt-3 font-display text-4xl tracking-tight">Skills that lift families, not just resumes.</h2>
          </div>
          <p className="text-muted-foreground md:text-lg">
            Most of our students are first-generation learners. We treat every enrollment as a responsibility — offering
            scholarships, hostel referrals, no-cost EMI, and free retakes until each student is confidently hired. Our
            faculty comes from top Indian technology companies and continues to build production systems while teaching.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="text-xs uppercase tracking-[0.22em] text-saffron">Faculty</div>
        <h2 className="mt-3 font-display text-4xl tracking-tight md:text-5xl">Mentors who've shipped for millions.</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {faculty.map((f) => (
            <div key={f.name} className="rounded-2xl border border-border bg-card p-6">
              <div className="grid h-14 w-14 place-items-center rounded-full bg-saffron/15 font-display text-xl text-saffron">
                {f.name.split(" ").map((p) => p[0]).slice(0, 2).join("")}
              </div>
              <div className="mt-5 font-display text-xl">{f.name}</div>
              <div className="text-sm text-saffron">{f.role}</div>
              <p className="mt-3 text-sm text-muted-foreground">{f.bio}</p>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
}