"use client";

import Image from "next/image";
import Link from "next/link";
import emailjs from "@emailjs/browser";
import {
  ArrowUpRight,
  BadgeCheck,
  Brain,
  Briefcase,
  Code,
  DollarSign,
  Gauge,
  Github,
  GitBranch,
  Linkedin,
  LineChart,
  Mail,
  Shield,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import { useState } from "react";
import SiteNav from "./components/SiteNav";
import LeadershipGallery from "./components/LeadershipGallery";
import ProjectExplorer from "./components/ProjectExplorer";
import ExperienceImpact from "./components/ExperienceImpact";
import {studyProjects} from "./lib/case-studies";
import {
  experiences,
  focusTags,
  leadershipRoles,
  opportunityAreas,
  proofMetrics,
  skillGroups,
} from "./data";

const focusIcons = [Shield, LineChart, Brain, Gauge, GitBranch, Target];
const metricIcons = [Briefcase, Users, TrendingUp, Code, DollarSign, Users];

const accentStyles = {
  green: {
    border: "hover:border-green-400/35",
    text: "group-hover:text-green-300",
    shadow: "group-hover:shadow-[0_0_28px_rgba(74,222,128,0.22)]",
  },
  blue: {
    border: "hover:border-blue-400/35",
    text: "group-hover:text-blue-300",
    shadow: "group-hover:shadow-[0_0_28px_rgba(96,165,250,0.22)]",
  },
  red: {
    border: "hover:border-red-400/35",
    text: "group-hover:text-red-300",
    shadow: "group-hover:shadow-[0_0_28px_rgba(248,113,113,0.2)]",
  },
  slate: {
    border: "hover:border-slate-300/25",
    text: "group-hover:text-slate-200",
    shadow: "group-hover:shadow-[0_0_28px_rgba(148,163,184,0.16)]",
  },
};

export default function Home() {
  const [formStatus, setFormStatus] = useState({ type: "idle", message: "" });
  const [isSending, setIsSending] = useState(false);

  const sendEmail = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    setIsSending(true);
    setFormStatus({ type: "idle", message: "" });

    try {
      await emailjs.sendForm(
        "service_rdf1y8z",
        "template_2em9bla",
        form,
        "x3uO77Ckyycga9JaE"
      );
      form.reset();
      setFormStatus({
        type: "success",
        message: "Thanks. Your message was sent successfully.",
      });
    } catch {
      setFormStatus({
        type: "error",
        message: "Something went wrong. Please try again or reach out on LinkedIn.",
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <>
      <SiteNav active="home" />
      <main id="main-content" className="min-h-screen bg-black text-white">

      <section className="section-shell grid gap-12 pt-6 pb-18 md:grid-cols-[1.05fr_0.95fr] md:items-center md:pb-24 lg:pt-1.5">
        <div className="hero-reveal">
          <p className="eyebrow mb-4">Finance / Data Science / Risk & Operations</p>
          <h1 className="max-w-3xl text-5xl font-bold tracking-tight text-white md:text-7xl">
            Abubakr Jallow
          </h1>

          <p className="mt-6 max-w-xl text-xl leading-relaxed text-slate-200 md:text-2xl">
            Finance and Data Science student at Canisius University.
          </p>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-400">
            I build analytical tools and intelligent systems to help organizations understand uncertainty,
            strengthen controls, and make informed financial decisions.
          </p>
          <div className="mt-6 max-w-2xl rounded-lg border border-emerald-400/20 bg-emerald-400/[0.035] p-4">
            <p className="text-sm font-semibold leading-6 text-emerald-300">
              Incoming Corporate Finance Summer Analyst · CVS Health · 2027
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {opportunityAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-full border border-white/10 px-2.5 py-1 text-xs font-medium text-slate-300"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              href="#projects"
              className="rounded-md bg-white px-5 py-3 font-semibold text-black transition hover:-translate-y-0.5 hover:bg-slate-200"
            >
              Explore My Work
            </Link>
            <Link href="/risk-lab" className="rounded-md border border-emerald-400/60 px-5 py-3 font-semibold text-emerald-300 transition hover:bg-emerald-400/10">
              Explore Risk Lab
            </Link>
            <Link
              href="#contact"
              className="rounded-md border border-white/70 px-5 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white hover:text-black"
            >
              Contact
            </Link>
            <a className="rounded-md border border-white/20 px-5 py-3 font-semibold text-slate-200 hover:border-white/70" href="/resume.pdf" target="_blank" rel="noreferrer">Resume <span className="sr-only">(opens in new tab)</span></a>
            <a
              href="https://www.linkedin.com/in/abubakr1/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Abubakr Jallow on LinkedIn"
              className="rounded-md border border-white/15 p-3 text-slate-200 transition hover:-translate-y-0.5 hover:bg-white hover:text-black"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="https://github.com/abujallow"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Abubakr Jallow on GitHub"
              className="rounded-md border border-white/15 p-3 text-slate-200 transition hover:-translate-y-0.5 hover:bg-white hover:text-black"
            >
              <Github size={20} />
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md hero-reveal">
          <div className="absolute -inset-4 lg:top-0 rounded-3xl border border-white/10 bg-white/[0.03]" />
          <Image
            src="/Canisius_Headshots-155.jpg"
            alt="Portrait of Abubakr Jallow"
            width={720}
            height={900}
            priority
            sizes="(max-width: 768px) 90vw, 420px"
            className="relative aspect-[4/5] w-full rounded-2xl object-cover shadow-2xl lg:mx-auto lg:mt-6 lg:w-[calc(100%-1rem)]"
          />
          <div className="relative mt-4 rounded-lg border border-white/10 bg-white/[0.04] p-4 text-sm text-slate-300">
            <div className="flex flex-wrap justify-between gap-3">
              <span><strong className="text-white">3.78</strong> cumulative GPA</span>
              <span><strong className="text-white">May 2028</strong> graduation</span>
            </div>
          </div>
        </div>
      </section>

      <Section id="about" eyebrow="Background" title="Philosophy & Background">
        <div className="grid gap-12 md:grid-cols-[0.95fr_1.05fr] md:items-start">
          <div>
            <blockquote className="text-2xl italic leading-relaxed text-slate-100 md:text-3xl">
              &quot;I approach finance and data through risk and uncertainty, building adaptive
              systems and leading to serve others through decisions that create long-term impact.&quot;
            </blockquote>
            <div className="mt-7 flex flex-wrap gap-2">
              {focusTags.map((tag, index) => {
                const Icon = focusIcons[index];
                return (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-white/40 hover:text-white"
                  >
                    <Icon size={14} />
                    {tag}
                  </span>
                );
              })}
            </div>
          </div>

          <div className="space-y-5 text-base leading-8 text-slate-400">
            <p>
              I am pursuing a double major in Finance and Data Science at Canisius University,
              where I focus on building practical, data-driven systems for financial markets,
              operations, and risk management.
            </p>
            <p>
              Beyond technical work, I am deeply engaged in campus life, where I have developed a
              strong foundation in servant leadership. I currently serve as President of the
              Residence Hall Association, Executive Vice President of Alpha Kappa Psi, Resident
              Assistant, and Academic Tutor supporting quantitative, analytical, and writing-focused
              coursework.
            </p>
          <p>
            Through these roles, I focus on empowering others, building strong communities, and
            creating environments where people can grow.
          </p>
        </div>
      </div>
    </Section>

      <Section id="education" eyebrow="Academic profile" title="Education">
        <div className="grid gap-6 rounded-xl border border-white/10 bg-white/[0.025] p-6 md:grid-cols-[1fr_1fr] md:p-8">
          <div>
            <p className="text-sm font-medium text-emerald-300">Buffalo, New York</p>
            <h3 className="mt-2 text-2xl font-semibold">Canisius University</h3>
            <p className="mt-3 text-lg text-slate-300">B.S. Finance &amp; B.S. Data Science</p>
            <div className="mt-6 flex flex-wrap gap-6"><div><p className="text-3xl font-semibold text-white">3.78<span className="text-base text-slate-400"> / 4.00</span></p><p className="mt-1 text-sm text-slate-400">Cumulative GPA</p></div><div><p className="text-3xl font-semibold text-white">May 2028</p><p className="mt-1 text-sm text-slate-400">Expected graduation</p></div></div>
          </div>
          <div className="md:border-l md:border-white/10 md:pl-8">
            <h4 className="font-semibold">Selected completed coursework</h4>
            <ul className="mt-4 grid gap-3 text-slate-300 sm:grid-cols-2">{["Data Structures","Algorithms","Large Scale Programming","Linear Algebra","Business Statistics","Financial Analysis","Calculus II","Calculus III"].map(course=><li className="flex items-center gap-2" key={course}><BadgeCheck size={16} className="shrink-0 text-emerald-300"/>{course}</li>)}</ul>
          </div>
        </div>
      </Section>

      <Section id="experience" eyebrow="Professional Proof" title="Experience">
        <div className="space-y-5">
          {experiences.map((experience) => {
            const accent = accentStyles[experience.accent];
            return (
              <article
                key={experience.company}
                className={`group grid gap-6 rounded-lg border border-white/10 bg-white/[0.025] p-5 transition hover:-translate-y-0.5 hover:bg-white/[0.045] ${accent.border} md:grid-cols-[8rem_1fr] md:p-6`}
              >
                <div
                  className={`flex h-28 w-28 items-center justify-center rounded-lg bg-white/[0.04] p-4 transition ${accent.shadow} md:h-32 md:w-32`}
                >
                  <Image
                    src={experience.logo}
                    alt={`${experience.company} logo`}
                    width={128}
                    height={128}
                    className="max-h-full w-auto object-contain"
                  />
                </div>
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h3 className={`text-xl font-semibold transition ${accent.text}`}>
                      {experience.company} - {experience.role}
                    </h3>
                    <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-400">
                      {experience.date}
                    </span>
                  </div>
                  {experience.impact && <ExperienceImpact impact={experience.impact} />}
                  <ul className="mt-4 grid gap-2 text-slate-400">
                    {experience.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-3">
                        <BadgeCheck className="mt-1 shrink-0 text-green-300" size={16} />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </Section>

      <Section id="leadership" eyebrow="Campus Impact" title="Leadership">
        <div className="grid gap-5 md:grid-cols-2">
          {leadershipRoles.map((role) => (
            <article key={`${role.title}-${role.organization}`} className="rounded-lg border border-white/10 bg-white/[0.025] p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-xl font-semibold text-white">{role.title}</h3>
                  <p className="mt-1 text-sm font-medium text-green-300">{role.organization}</p>
                </div>
                <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-400">
                  {role.tag}
                </span>
              </div>
              <p className="mt-4 leading-7 text-slate-400">{role.context}</p>
              <p className="mt-4 text-sm leading-6 text-slate-300">
                {role.proof}
              </p>
            </article>
          ))}
        </div>
        <LeadershipGallery photos={[]}/>
      </Section>

      <Section id="skills" eyebrow="Capabilities" title="Skills">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group) => (
            <article key={group.title} className="rounded-lg border border-white/10 bg-white/[0.035] p-6">
              <h3 className="text-lg font-semibold">{group.title}</h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-white/10 px-2.5 py-1.5 text-sm text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </Section>

      <section aria-label="Professional impact metrics" className="border-t border-white/10 py-14">
        <div className="section-shell grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {proofMetrics.map((metric, index) => {
            const Icon = metricIcons[index];
            return (
              <article key={metric.label} className="rounded-lg border border-white/10 bg-white/[0.025] p-5">
                <Icon className="mb-3 text-emerald-300" size={22} aria-hidden />
                <p className="text-3xl font-bold tracking-tight tabular-nums">{metric.value}</p>
                <p className="mt-1 text-sm font-medium text-slate-200">{metric.label}</p>
                <p className="mt-2 text-xs leading-5 text-slate-400">{metric.detail}</p>
              </article>
            );
          })}
        </div>
      </section>

      <Section id="varyn" eyebrow="Flagship Project" title="Varyn">
        <div className="grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-12">
          <div className="overflow-hidden rounded-lg border border-white/10 bg-white/[0.025]">
            <Image
              src="/varyn-lockup.png"
              alt="Varyn AI Risk Intelligence Command System interface"
              width={2048}
              height={1536}
              sizes="(max-width: 1024px) 100vw, 56vw"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>

          <div>
            <h3 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">
              AI Risk Intelligence Command System
            </h3>
            <p className="mt-5 leading-8 text-slate-400">
              Varyn AI brings conversational intelligence, structured research and market monitoring into a single financial research platform. It integrates public market, company, macroeconomic and regulatory sources, provides voice interaction, and supports source-backed risk memos with review and report export. Built end to end with operational resilience, privacy and transparent sourcing in mind.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {[
                "Streaming AI & Adaptive Voice",
                "Source-Backed Research",
                "Market Monitoring",
                "Private Owner Memory",
                "Operational Resilience",
              ].map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-white/40 hover:text-white"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/projects/varyn" className="rounded-md bg-white px-5 py-3 font-semibold text-black transition hover:bg-slate-200">Read case study</Link>
              <a
                href="https://varyn-ai.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-white/70 px-5 py-3 font-semibold text-white transition hover:bg-white hover:text-black"
              >
                Try Varyn Live <ArrowUpRight size={17} />
              </a>
              <a
                href="https://github.com/abujallow/varyn"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-white/70 px-5 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white hover:text-black"
              >
                View Source <Github size={17} />
              </a>
            </div>
          </div>
        </div>
      </Section>

      <Section id="projects" eyebrow="Selected work" title="Projects">
        <ProjectExplorer projects={studyProjects} compact />
        <div className="mt-8 text-center"><Link href="/projects" className="lab-button secondary">Browse all case studies <ArrowUpRight size={15}/></Link></div>
      </Section>

      <Section id="risk-lab" eyebrow="Interactive analytics" title="Risk Lab">
        <div className="grid items-center gap-8 rounded-xl border border-emerald-400/20 bg-[#0b120e] p-6 md:grid-cols-2 md:p-8">
          <div><h3 className="text-2xl font-semibold">Explore risk in practice</h3><p className="mt-3 text-slate-400 leading-7">Work through synthetic operational scenarios, assess controls, monitor indicators and simulate losses. Seven interactive tools demonstrate enterprise risk management and quantitative analysis.</p><Link href="/risk-lab" className="lab-button primary mt-6">Open Risk Lab <ArrowUpRight size={16}/></Link></div>
          <div className="grid grid-cols-2 gap-3">{["Risk heat map","RCSA","Key risk indicators","Monte Carlo","Loss events","Scenario analysis","Internal controls"].map(name=><div key={name} className="rounded-lg border border-white/10 bg-white/[0.03] p-3 text-sm text-slate-200">{name}</div>)}</div>
        </div>
      </Section>

      <Section id="contact" eyebrow="Next Step" title="Contact">
        <div className="mx-auto max-w-3xl">
          <p className="mx-auto mb-9 max-w-2xl text-center leading-7 text-slate-400">
            I welcome conversations about enterprise and operational risk, corporate finance,
            financial analytics, and opportunities aligned with my May 2028 graduation.
          </p>
          <div className="mb-5 text-center">
            <a
              href="https://www.linkedin.com/in/abubakr1/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-white/20 px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-white hover:text-black"
            >
              <Linkedin size={16} />
              Connect on LinkedIn
            </a>
          </div>
          <form onSubmit={sendEmail} className="grid gap-5 rounded-lg border border-white/10 bg-white/[0.025] p-5 md:p-6">
            <label className="grid gap-2 text-sm font-medium text-slate-200">
              Name
              <input
                type="text"
                name="name"
                required
                autoComplete="name"
                className="rounded-md border border-white/10 bg-black px-3 py-3 text-white placeholder:text-slate-600"
                placeholder="Your name"
              />
            </label>
            <label className="grid gap-2 text-sm font-medium text-slate-200">
              Email
              <input
                type="email"
                name="email"
                required
                autoComplete="email"
                className="rounded-md border border-white/10 bg-black px-3 py-3 text-white placeholder:text-slate-600"
                placeholder="you@example.com"
              />
            </label>
            <label className="grid gap-2 text-sm font-medium text-slate-200">
              Message
              <textarea
                name="message"
                required
                rows={5}
                className="resize-y rounded-md border border-white/10 bg-black px-3 py-3 text-white placeholder:text-slate-600"
                placeholder="Tell me what you are working on."
              />
            </label>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="submit"
                disabled={isSending}
                className="inline-flex items-center gap-2 rounded-md bg-white px-5 py-3 font-semibold text-black transition hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Mail size={18} />
                {isSending ? "Sending..." : "Send Message"}
              </button>
              {formStatus.message && (
                <p
                  role="status"
                  className={`text-sm ${
                    formStatus.type === "success" ? "text-green-300" : "text-red-300"
                  }`}
                >
                  {formStatus.message}
                </p>
              )}
            </div>
          </form>
        </div>
      </Section>
    <footer className="section-shell border-t border-white/10 py-8 text-sm text-slate-400">Abubakr Jallow · Finance &amp; Data Science</footer>
    </main>
    </>
  );
}

function Section({ id, eyebrow, title, children }) {
  return (
    <section id={id} className="border-t border-white/10 py-16 md:py-20">
      <div className="section-shell">
        <div className="mb-10 text-center">
          <p className="eyebrow mb-3">{eyebrow}</p>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">{title}</h2>
        </div>
        {children}
      </div>
    </section>
  );
}
