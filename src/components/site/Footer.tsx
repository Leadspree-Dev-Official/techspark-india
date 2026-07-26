import { Link } from "@tanstack/react-router";
import { Mail, Phone, MapPin, Instagram, Linkedin, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-ink text-cream">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-saffron text-ink font-display text-lg font-semibold">
              V
            </span>
            <div className="leading-tight">
              <div className="font-display text-lg" data-brand-text="business-name">Vidya Tech</div>
              <div className="text-[11px] uppercase tracking-[0.18em] text-cream/60">Institute of Computing</div>
            </div>
          </div>
          <p className="mt-4 max-w-sm text-sm text-cream/70">
            Empowering Bharat's next generation of engineers, designers, and data scientists with industry-grade
            training since 2011.
          </p>
          <div className="mt-6 flex gap-3">
            <a className="grid h-9 w-9 place-items-center rounded-full border border-cream/20 hover:bg-saffron hover:text-ink" href="#"><Instagram className="h-4 w-4" /></a>
            <a className="grid h-9 w-9 place-items-center rounded-full border border-cream/20 hover:bg-saffron hover:text-ink" href="#"><Linkedin className="h-4 w-4" /></a>
            <a className="grid h-9 w-9 place-items-center rounded-full border border-cream/20 hover:bg-saffron hover:text-ink" href="#"><Youtube className="h-4 w-4" /></a>
          </div>
        </div>
        <div>
          <div className="mb-4 text-xs uppercase tracking-widest text-cream/50">Programs</div>
          <ul className="space-y-2 text-sm text-cream/80">
            <li><Link to="/courses">Full Stack Development</Link></li>
            <li><Link to="/courses">Data Science & AI</Link></li>
            <li><Link to="/courses">Digital Marketing</Link></li>
            <li><Link to="/courses">Cloud & DevOps</Link></li>
          </ul>
        </div>
        <div>
          <div className="mb-4 text-xs uppercase tracking-widest text-cream/50">Reach us</div>
          <ul className="space-y-3 text-sm text-cream/80">
            <li className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 text-saffron" /><span data-brand-text="address">Sector 18, Noida, UP 201301</span></li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-saffron" /><span data-brand-text="phone">+91 98765 43210</span></li>
            <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-saffron" />hello@vidyatech.in</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 px-6 py-5 text-xs text-cream/60 md:flex-row">
          <div>© {new Date().getFullYear()} Vidya Tech Institute. All rights reserved.</div>
          <div>
            <a href="/admin" className="text-sm hover:underline transition">🔑 Admin Console</a>
          </div>
          <div>Made with care in India · ISO 9001:2015 Certified</div>
        </div>
        <div className="mx-auto max-w-7xl px-6 pb-5 text-center text-xs text-cream/60">
          Developer: Aniruddha Das | Developed by LeadSpree Business Solutions
        </div>
      </div>
    </footer>
  );
}