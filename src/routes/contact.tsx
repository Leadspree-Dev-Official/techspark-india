import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { courses } from "@/lib/site-data";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Admissions — Vidya Tech Institute" },
      { name: "description", content: "Talk to a career counsellor. Visit our Noida campus or book a free demo class. Admissions open for the August 2026 batch." },
      { property: "og:title", content: "Contact Vidya Tech Institute" },
      { property: "og:description", content: "Book a free counselling call or visit our Noida campus. Admissions open." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <div className="min-h-screen bg-background font-sans text-ink">
      <Nav />
      <section className="mx-auto grid max-w-7xl gap-12 px-6 pb-24 pt-16 md:grid-cols-12 md:pt-24">
        <div className="md:col-span-5">
          <div className="text-xs uppercase tracking-[0.22em] text-saffron">Admissions open</div>
          <h1 className="mt-3 font-display text-5xl tracking-tight md:text-6xl">Namaste. Let's find the right program for you.</h1>
          <p className="mt-5 text-muted-foreground">
            Fill in the form and a career counsellor will reach out within 24 hours. Prefer to talk now? Call us on the number below.
          </p>

          <div className="mt-10 space-y-5 text-sm">
            <div className="flex items-start gap-3">
              <div className="grid h-10 w-10 flex-none place-items-center rounded-full bg-saffron/15 text-saffron">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <div className="font-semibold">Vidya Tech Campus</div>
                <div className="text-muted-foreground">A-42, Sector 18, Noida, Uttar Pradesh 201301</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="grid h-10 w-10 flex-none place-items-center rounded-full bg-saffron/15 text-saffron">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <div className="font-semibold">+91 98765 43210</div>
                <div className="text-muted-foreground">Mon – Sat, 9:00 AM – 8:00 PM IST</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="grid h-10 w-10 flex-none place-items-center rounded-full bg-saffron/15 text-saffron">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <div className="font-semibold">hello@vidyatech.in</div>
                <div className="text-muted-foreground">We reply within one working day.</div>
              </div>
            </div>
          </div>
        </div>

        <div className="md:col-span-7">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="rounded-3xl border border-border bg-card p-8 md:p-10"
          >
            {sent ? (
              <div className="py-12 text-center">
                <div className="font-display text-3xl">Dhanyavaad! 🙏</div>
                <p className="mt-3 text-muted-foreground">
                  Your enquiry has been received. A counsellor will call you within 24 hours.
                </p>
              </div>
            ) : (
              <div className="grid gap-5">
                <div className="grid gap-5 md:grid-cols-2">
                  <Field label="Full name" name="name" placeholder="Aarav Sharma" required />
                  <Field label="Phone" name="phone" type="tel" placeholder="+91 98xxxxxxxx" required />
                </div>
                <Field label="Email" name="email" type="email" placeholder="you@example.com" required />
                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Interested in
                  </label>
                  <select
                    name="course"
                    className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-saffron"
                  >
                    {courses.map((c) => (
                      <option key={c.slug}>{c.title}</option>
                    ))}
                    <option>Not sure yet — please advise</option>
                  </select>
                </div>
                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    placeholder="Tell us about your goals..."
                    className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-saffron"
                  />
                </div>
                <button
                  type="submit"
                  className="mt-2 inline-flex items-center justify-center rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-cream hover:bg-primary"
                >
                  Request callback
                </button>
                <p className="text-xs text-muted-foreground">
                  By submitting, you agree to be contacted by our admissions team. We respect your privacy.
                </p>
              </div>
            )}
          </form>
        </div>
      </section>
      <Footer />
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</label>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-saffron"
      />
    </div>
  );
}