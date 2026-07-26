import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { courses } from "@/lib/site-data";

export const Route = createFileRoute("/courses")({
  head: () => ({
    meta: [
      { title: "Courses — Vidya Tech Institute" },
      { name: "description", content: "Explore 6+ industry-aligned computer courses: Full Stack, Data Science, Cloud & DevOps, UI/UX, Digital Marketing and Tally & GST." },
      { property: "og:title", content: "Courses — Vidya Tech Institute" },
      { property: "og:description", content: "Job-ready computer courses with live projects, industry mentors and placement support." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Courses,
});

function Courses() {
  return (
    <div className="min-h-screen bg-background font-sans text-ink">
      <Nav />
      <section className="mx-auto max-w-7xl px-6 pb-8 pt-16 md:pt-24">
        <div className="text-xs uppercase tracking-[0.22em] text-saffron">Programs & fees</div>
        <h1 className="mt-3 max-w-3xl font-display text-5xl tracking-tight md:text-6xl">
          Choose a program that turns you into a hire-ready professional.
        </h1>
        <p className="mt-5 max-w-2xl text-muted-foreground">
          Small batches, live projects, weekly assessments and dedicated 1:1 mentorship. All courses include placement assistance,
          scholarships for merit students and easy no-cost EMI options.
        </p>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-6 pb-24">
        {courses.map((c, i) => (
          <article
            key={c.slug}
            className="grid gap-8 rounded-3xl border border-border bg-card p-8 md:grid-cols-12 md:p-10"
          >
            <div className="md:col-span-4">
              <div className="text-xs uppercase tracking-wider text-muted-foreground">Program {String(i + 1).padStart(2, "0")}</div>
              <h2 className="mt-2 font-display text-3xl tracking-tight md:text-4xl">{c.title}</h2>
              <div className="mt-4 flex flex-wrap gap-2 text-xs">
                <span className="rounded-full bg-saffron/12 px-2.5 py-1 font-semibold text-ink">{c.tag}</span>
                <span className="rounded-full border border-border px-2.5 py-1 text-muted-foreground">{c.duration}</span>
                <span className="rounded-full border border-border px-2.5 py-1 text-muted-foreground">{c.level}</span>
              </div>
              <div className="mt-6">
                <div className="text-[11px] uppercase tracking-wider text-muted-foreground">Course fee</div>
                <div className="font-display text-3xl">{c.fee}</div>
                <div className="mt-1 text-xs text-muted-foreground">EMI from ₹ 2,999 / month</div>
              </div>
            </div>
            <div className="md:col-span-8">
              <p className="text-muted-foreground">{c.summary}</p>
              <div className="mt-6 text-xs uppercase tracking-wider text-muted-foreground">What you'll learn</div>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {c.modules.map((m) => (
                  <li key={m} className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-saffron" />
                    {m}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-cream hover:bg-primary">
                  Enroll now <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/contact" className="inline-flex items-center rounded-full border border-ink/15 px-5 py-3 text-sm font-semibold text-ink hover:border-ink/40">
                  Download syllabus
                </Link>
              </div>
            </div>
          </article>
        ))}
      </section>
      <Footer />
    </div>
  );
}