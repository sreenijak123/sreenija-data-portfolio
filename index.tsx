import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  Download,
  Mail,
  Linkedin,
  Github,
  Database,
  BarChart3,
  Code2,
  Cloud,
  Briefcase,
  GraduationCap,
  ExternalLink,
  Sparkles,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sreenija Karnati — Data Analyst Portfolio" },
      {
        name: "description",
        content:
          "Sreenija Karnati — Data Analyst with 3+ years of experience in BI, healthcare, and sales analytics. SQL, Power BI, Python, Tableau.",
      },
      { property: "og:title", content: "Sreenija Karnati — Data Analyst" },
      {
        property: "og:description",
        content:
          "Portfolio of Sreenija Karnati, Data Analyst specialising in SQL, Power BI, Python, and Tableau.",
      },
    ],
  }),
  component: Portfolio,
});

const RESUME_URL = "/resume.pdf";
const LINKEDIN_URL = "https://www.linkedin.com/in/sreenija-karnati";
const GITHUB_URL = "https://github.com/sreenija-karnati";
const EMAIL = "sreenija.karnati@example.com";

const skills = [
  { name: "SQL", icon: Database },
  { name: "Python", icon: Code2 },
  { name: "Power BI", icon: BarChart3 },
  { name: "Tableau", icon: BarChart3 },
  { name: "Excel", icon: BarChart3 },
  { name: "Snowflake", icon: Cloud },
  { name: "Databricks", icon: Cloud },
  { name: "AWS", icon: Cloud },
  { name: "Salesforce", icon: Database },
  { name: "Power Apps", icon: Code2 },
  { name: "Power Automate", icon: Code2 },
];

const experience = [
  {
    company: "UnitedHealth Group",
    role: "Data Analyst",
    period: "2023 — Present",
    points: [
      "Built healthcare cost and utilization dashboards in Power BI, surfacing insights across 2M+ member records.",
      "Authored complex SQL on Snowflake to power claims, eligibility, and provider performance reporting.",
      "Partnered with clinical and ops stakeholders to translate KPIs into recurring executive scorecards.",
    ],
  },
  {
    company: "Cognizant",
    role: "Data Analyst",
    period: "2020 — 2022",
    points: [
      "Designed Tableau dashboards for sales, pipeline, and quota attainment across global business units.",
      "Built ETL workflows with Python and SQL to consolidate Salesforce and ERP data into a unified mart.",
      "Automated weekly reporting with Power Automate, eliminating 15+ hours of manual work per week.",
    ],
  },
];

const projects = [
  {
    title: "Healthcare Cost Analysis Dashboard",
    desc: "Interactive Power BI dashboard tracking per-member-per-month cost, utilization, and high-cost claimants.",
    tags: ["Power BI", "SQL", "Snowflake"],
  },
  {
    title: "Sales Performance Dashboard",
    desc: "Tableau workbook visualizing pipeline health, win-rate, and quota attainment by region and rep.",
    tags: ["Tableau", "Salesforce", "SQL"],
  },
  {
    title: "ETL Pipeline with Snowflake & Databricks",
    desc: "Python + PySpark pipeline ingesting multi-source data into Snowflake with quality checks and lineage.",
    tags: ["Python", "Databricks", "Snowflake", "AWS"],
  },
  {
    title: "Inventory Analytics Dashboard",
    desc: "Power BI model tracking stock turnover, reorder triggers, and supplier lead-time variance.",
    tags: ["Power BI", "Excel", "SQL"],
  },
  {
    title: "Customer Churn Analysis",
    desc: "Python logistic regression model surfacing top churn drivers, served through a Power BI report.",
    tags: ["Python", "Power BI", "ML"],
  },
];

function Portfolio() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Resume />
      <Contact />
      <Footer />
    </div>
  );
}

function Nav() {
  const links = [
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Experience", "#experience"],
    ["Projects", "#projects"],
    ["Contact", "#contact"],
  ];
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between">
        <a href="#top" className="flex items-center gap-2 font-display text-lg font-bold">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-hero text-primary-foreground shadow-soft">
            SK
          </span>
          <span className="hidden sm:inline">Sreenija Karnati</span>
        </a>
        <nav className="hidden items-center gap-7 md:flex">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {label}
            </a>
          ))}
        </nav>
        <a
          href={RESUME_URL}
          className="inline-flex items-center gap-2 rounded-md bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground shadow-soft transition-transform hover:scale-[1.03] sm:text-sm"
        >
          <Download className="h-4 w-4" />
          Resume
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: "var(--gradient-soft)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 right-[-10%] -z-10 h-[420px] w-[420px] rounded-full bg-gradient-hero opacity-20 blur-3xl"
      />
      <div className="container-page grid items-center gap-12 py-20 md:grid-cols-[1.2fr_1fr] md:py-28">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            Available for new opportunities
          </span>
          <h1 className="mt-5 text-4xl font-bold leading-[1.05] sm:text-5xl md:text-6xl">
            Hi, I'm <span className="text-gradient">Sreenija Karnati</span>
          </h1>
          <p className="mt-5 text-lg text-muted-foreground sm:text-xl">
            Data Analyst <span className="text-primary">·</span> SQL{" "}
            <span className="text-primary">·</span> Power BI{" "}
            <span className="text-primary">·</span> Python{" "}
            <span className="text-primary">·</span> Tableau
          </p>
          <p className="mt-5 max-w-xl text-base text-muted-foreground">
            I turn messy data into clear, decision-ready dashboards. 3+ years across
            healthcare, sales, and operational analytics.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={RESUME_URL}
              className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.03]"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-5 py-3 text-sm font-semibold text-foreground shadow-soft transition-colors hover:border-primary hover:text-primary"
            >
              <Mail className="h-4 w-4" />
              Contact Me
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md animate-fade-up">
          <div className="animate-float rounded-2xl border border-border bg-card p-6 shadow-glow">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">
                Q3 — Healthcare KPIs
              </span>
              <span className="rounded-full bg-accent px-2 py-0.5 text-[10px] font-semibold text-accent-foreground">
                LIVE
              </span>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-3">
              {[
                { l: "PMPM", v: "$412" },
                { l: "Members", v: "2.1M" },
                { l: "Δ YoY", v: "-3.4%" },
              ].map((m) => (
                <div key={m.l} className="rounded-lg bg-secondary p-3">
                  <div className="text-[10px] uppercase tracking-wide text-muted-foreground">
                    {m.l}
                  </div>
                  <div className="mt-1 font-display text-lg font-bold text-foreground">
                    {m.v}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-5 flex h-28 items-end gap-2">
              {[40, 65, 50, 78, 62, 88, 72, 95, 80, 70, 92, 84].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t-md bg-gradient-hero"
                  style={{ height: `${h}%`, opacity: 0.55 + (i % 4) * 0.1 }}
                />
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between text-[11px] text-muted-foreground">
              <span>Jan</span>
              <span>Trend ↑ 12%</span>
              <span>Dec</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="py-20 md:py-24">
      <div className="container-page">
        <div className="mb-12 max-w-2xl">
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            {eyebrow}
          </div>
          <h2 className="mt-2 text-3xl font-bold sm:text-4xl">{title}</h2>
        </div>
        {children}
      </div>
    </section>
  );
}

function About() {
  return (
    <Section id="about" eyebrow="About" title="A data analyst who ships clarity.">
      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2 space-y-4 text-base leading-relaxed text-muted-foreground">
          <p>
            I'm a Data Analyst with a Master's in Computer Science from the{" "}
            <span className="font-semibold text-foreground">
              University of North Texas
            </span>{" "}
            and 3+ years of professional experience building BI and analytics
            solutions.
          </p>
          <p>
            My work spans healthcare analytics, sales analytics, and operational
            reporting — turning raw, multi-source data into dashboards and pipelines
            that stakeholders actually use. I care about clean models, honest metrics,
            and reports that load fast.
          </p>
        </div>
        <div className="rounded-xl border border-border bg-card p-6 shadow-soft">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-accent text-accent-foreground">
              <GraduationCap className="h-5 w-5" />
            </span>
            <div>
              <div className="text-sm font-semibold">Education</div>
              <div className="text-xs text-muted-foreground">M.S. Computer Science</div>
            </div>
          </div>
          <div className="mt-4 text-sm text-foreground">
            University of North Texas
          </div>
          <div className="mt-6 flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-accent text-accent-foreground">
              <Briefcase className="h-5 w-5" />
            </span>
            <div>
              <div className="text-sm font-semibold">Experience</div>
              <div className="text-xs text-muted-foreground">
                3+ years · BI & Analytics
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

function Skills() {
  return (
    <Section id="skills" eyebrow="Toolkit" title="Skills & technologies">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
        {skills.map(({ name, icon: Icon }) => (
          <div
            key={name}
            className="group flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 shadow-soft transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-glow"
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-accent text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              <Icon className="h-4.5 w-4.5" />
            </span>
            <span className="font-medium text-foreground">{name}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I've worked">
      <div className="relative space-y-6 md:pl-6">
        <div
          aria-hidden
          className="pointer-events-none absolute left-2 top-2 hidden h-[calc(100%-1rem)] w-px bg-border md:block"
        />
        {experience.map((job) => (
          <div
            key={job.company}
            className="relative rounded-2xl border border-border bg-card p-6 shadow-soft transition-all hover:border-primary md:p-8"
          >
            <span
              aria-hidden
              className="absolute -left-[1.65rem] top-9 hidden h-3 w-3 rounded-full bg-primary ring-4 ring-background md:block"
            />
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4 sm:flex sm:items-center sm:justify-between">
              <div className="min-w-0">
                <h3 className="truncate text-xl font-bold">{job.company}</h3>
                <div className="text-sm font-medium text-primary">{job.role}</div>
              </div>
              <span className="shrink-0 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
                {job.period}
              </span>
            </div>
            <ul className="mt-5 space-y-2 text-sm leading-relaxed text-muted-foreground">
              {job.points.map((p) => (
                <li key={p} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Projects() {
  return (
    <Section id="projects" eyebrow="Selected work" title="Projects">
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((p) => (
          <article
            key={p.title}
            className="group flex flex-col rounded-2xl border border-border bg-card p-6 shadow-soft transition-all hover:-translate-y-1 hover:border-primary hover:shadow-glow"
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-lg font-bold leading-snug">{p.title}</h3>
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-accent text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <BarChart3 className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {p.desc}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-secondary px-2.5 py-1 text-[11px] font-medium text-secondary-foreground"
                >
                  {t}
                </span>
              ))}
            </div>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary opacity-0 transition-opacity group-hover:opacity-100"
            >
              View details <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </article>
        ))}
      </div>
    </Section>
  );
}

function Resume() {
  return (
    <section className="py-16">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-hero p-10 text-primary-foreground shadow-glow md:p-14">
          <div
            aria-hidden
            className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl"
          />
          <div className="relative grid items-center gap-6 md:grid-cols-[1.4fr_1fr]">
            <div>
              <h3 className="text-3xl font-bold sm:text-4xl">Grab the full resume</h3>
              <p className="mt-3 max-w-xl text-primary-foreground/85">
                A one-page PDF with experience, projects, certifications, and
                technical stack.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <a
                href={RESUME_URL}
                className="inline-flex items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold text-primary shadow-soft transition-transform hover:scale-[1.03]"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-md border border-white/30 px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-white/10"
              >
                Contact Me <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <Section id="contact" eyebrow="Contact" title="Let's build something with data.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <ContactCard icon={Mail} label="Email" value="Send a message" href={`mailto:${EMAIL}`} />
        <ContactCard icon={Linkedin} label="LinkedIn" value="Connect with me" href={LINKEDIN_URL} />
        <ContactCard icon={Github} label="GitHub" value="See my code" href={GITHUB_URL} />
        <ContactCard icon={Download} label="Resume" value="Download PDF" href={RESUME_URL} />
      </div>
    </Section>
  );
}

function ContactCard({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof Mail;
  label: string;
  value: string;
  href: string;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer"
      className="group flex items-center gap-4 rounded-xl border border-border bg-card p-5 shadow-soft transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-glow"
    >
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-gradient-hero text-primary-foreground">
        <Icon className="h-5 w-5" />
      </span>
      <div className="min-w-0">
        <div className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {label}
        </div>
        <div className="truncate text-sm font-semibold text-foreground group-hover:text-primary">
          {value}
        </div>
      </div>
    </a>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/40">
      <div className="container-page flex flex-col items-center justify-between gap-3 py-8 text-sm text-muted-foreground sm:flex-row">
        <div>© {new Date().getFullYear()} Sreenija Karnati. All rights reserved.</div>
        <div className="flex items-center gap-4">
          <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className="hover:text-primary">
            LinkedIn
          </a>
          <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="hover:text-primary">
            GitHub
          </a>
          <a href={`mailto:${EMAIL}`} className="hover:text-primary">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
