import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Award, BookOpen, Briefcase, CheckCircle2, GraduationCap, Sparkles, Users } from "lucide-react";
import heroImg from "@/assets/hero-classroom.jpg";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { courses, stats, testimonials, recruiters } from "@/lib/site-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vidya Tech Institute — Modern Computer Training in India" },
      { name: "description", content: "Job-ready computer training in Full Stack, Data Science, Cloud, UI/UX and more. 94% placement rate, 350+ hiring partners across India." },
      { property: "og:title", content: "Vidya Tech Institute — Modern Computer Training in India" },
      { property: "og:description", content: "Job-ready computer courses with live projects, mentors from top Indian tech firms and dedicated placement support." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background font-sans text-ink">
      <Nav />
      <Hero />
      <Marquee />
      <Stats />
      <Programs />
      <Why />
      <Path />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(1200px 500px at 85% 0%, oklch(0.72 0.19 55 / 0.18), transparent 60%), radial-gradient(900px 400px at 0% 30%, oklch(0.32 0.11 265 / 0.14), transparent 60%)",
        }}
      />
      <div className="mx-auto grid max-w-7xl gap-12 px-6 pb-16 pt-14 md:grid-cols-12 md:pt-20">
        <div className="md:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-saffron/40 bg-saffron/10 px-3 py-1 text-xs font-medium text-ink">
            <Sparkles className="h-3.5 w-3.5 text-saffron" />
            New batch starting 1st August 2026
          </div>
          <h1 className="mt-5 font-display text-5xl leading-[1.05] tracking-tight text-ink md:text-7xl">
            Learn the skills{" "}
            <span className="italic text-saffron">Bharat</span>
            <br />
            is hiring for.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            A modern computer training institute for students, graduates and working professionals. Live mentors from Zoho, Freshworks,
            Flipkart and TCS. Real projects. Real placements.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to="/courses"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-cream transition hover:bg-primary"
            >
              Explore courses
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-background px-6 py-3.5 text-sm font-semibold text-ink hover:border-ink/40"
            >
              Book a free demo class
            </Link>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-muted-foreground">
            {["ISO 9001:2015 Certified", "NSDC Aligned Curriculum", "EMI & Scholarships"].map((t) => (
              <div key={t} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-saffron" /> {t}
              </div>
            ))}
          </div>
        </div>
        <div className="md:col-span-5">
          <div className="relative">
            <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-saffron/25 via-marigold/15 to-primary/25 blur-2xl" />
            <div className="overflow-hidden rounded-[1.75rem] border border-border shadow-2xl">
              <img
                src={heroImg}
                alt="Students learning coding at Vidya Tech Institute"
                width={1600}
                height={1200}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 hidden rounded-2xl border border-border bg-background/95 p-4 shadow-xl backdrop-blur md:block">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-saffron/15 text-saffron">
                  <Users className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-display text-lg leading-none">12,000+</div>
                  <div className="text-xs text-muted-foreground">Alumni placed across India</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  return (
    <section className="border-y border-border/70 bg-cream/60 py-6">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center text-xs uppercase tracking-[0.25em] text-muted-foreground">
          Our alumni work at
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-10 gap-y-3">
          {recruiters.map((r) => (
            <span key={r} className="font-display text-xl text-ink/70">
              {r}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="grid gap-6 rounded-3xl border border-border bg-card p-8 shadow-sm md:grid-cols-4 md:p-12">
        {stats.map((s) => (
          <div key={s.label} className="text-center md:text-left">
            <div className="font-display text-5xl text-ink">{s.value}</div>
            <div className="mt-1 text-sm text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Programs() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <div className="text-xs uppercase tracking-[0.22em] text-saffron">Programs</div>
          <h2 className="mt-3 font-display text-4xl tracking-tight md:text-5xl">Courses designed with hiring managers</h2>
          <p className="mt-3 text-muted-foreground">
            Every syllabus is co-created with engineering leaders from Indian tech companies and refreshed every quarter.
          </p>
        </div>
        <Link to="/courses" className="inline-flex items-center gap-1 text-sm font-semibold text-ink hover:text-saffron">
          View all courses <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {courses.slice(0, 6).map((c) => (
          <article
            key={c.slug}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 transition hover:-translate-y-0.5 hover:border-saffron hover:shadow-lg"
          >
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-saffron/12 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-ink">
                {c.tag}
              </span>
              <span className="text-xs text-muted-foreground">{c.duration}</span>
            </div>
            <h3 className="mt-5 font-display text-2xl tracking-tight">{c.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{c.summary}</p>
            <div className="mt-6 flex items-end justify-between border-t border-dashed border-border pt-4">
              <div>
                <div className="text-[11px] uppercase tracking-wider text-muted-foreground">Fee</div>
                <div className="font-display text-xl">{c.fee}</div>
              </div>
              <Link to="/courses" className="inline-flex items-center gap-1 text-sm font-semibold text-ink group-hover:text-saffron">
                Details <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Why() {
  const items = [
    { icon: GraduationCap, title: "Industry mentors", body: "Learn from senior engineers currently working at Zoho, Flipkart, Razorpay and Freshworks." },
    { icon: BookOpen, title: "Project-first curriculum", body: "Every module ends with a real-world project reviewed by hiring managers." },
    { icon: Briefcase, title: "Placement guarantee", body: "Dedicated placement cell with mock interviews, referrals and a 94% placement rate." },
    { icon: Award, title: "Recognised certification", body: "Certificates aligned with NSDC and accepted by leading employers pan-India." },
  ];
  return (
    <section className="bg-cream/60 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <div className="text-xs uppercase tracking-[0.22em] text-saffron">Why Vidya Tech</div>
          <h2 className="mt-3 font-display text-4xl tracking-tight md:text-5xl">Built for the Indian learner</h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {items.map((i) => (
            <div key={i.title} className="rounded-2xl border border-border bg-background p-6">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-saffron/15 text-saffron">
                <i.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-xl">{i.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{i.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Path() {
  const steps = [
    { n: "01", title: "Free counselling", body: "Talk to a career advisor to pick the right course based on your goals." },
    { n: "02", title: "Attend a demo class", body: "Sit in a live class with real mentors — online or at our Noida campus." },
    { n: "03", title: "Enroll & learn", body: "Small batches, live projects, weekly assessments and 1:1 mentorship." },
    { n: "04", title: "Get placed", body: "Portfolio, interview prep and referrals until you land your first job." },
  ];
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="max-w-2xl">
        <div className="text-xs uppercase tracking-[0.22em] text-saffron">Your journey</div>
        <h2 className="mt-3 font-display text-4xl tracking-tight md:text-5xl">From curious to career-ready</h2>
      </div>
      <ol className="mt-12 grid gap-6 md:grid-cols-4">
        {steps.map((s) => (
          <li key={s.n} className="rounded-2xl border border-border bg-card p-6">
            <div className="font-display text-3xl text-saffron">{s.n}</div>
            <div className="mt-3 font-display text-xl">{s.title}</div>
            <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="bg-ink py-20 text-cream">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <div className="text-xs uppercase tracking-[0.22em] text-saffron">Alumni stories</div>
          <h2 className="mt-3 font-display text-4xl tracking-tight md:text-5xl">Careers, not just certificates</h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.name} className="rounded-2xl border border-cream/10 bg-cream/[0.04] p-7">
              <blockquote className="font-display text-lg leading-relaxed text-cream">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-6 border-t border-cream/10 pt-4">
                <div className="font-semibold">{t.name}</div>
                <div className="text-sm text-cream/60">{t.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="relative overflow-hidden rounded-3xl bg-saffron px-8 py-14 text-ink md:px-14 md:py-20">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-marigold/50 blur-3xl"
        />
        <div className="relative max-w-2xl">
          <h2 className="font-display text-4xl leading-tight tracking-tight md:text-5xl">
            Ready to start? The next batch fills up fast.
          </h2>
          <p className="mt-4 text-ink/80">
            Book a free 30-minute counselling call. We'll help you pick the right program and share fee and scholarship options.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-cream hover:opacity-90">
              Book free counselling <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/courses" className="inline-flex items-center gap-2 rounded-full border border-ink/25 px-6 py-3.5 text-sm font-semibold text-ink hover:bg-ink/5">
              See all courses
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
