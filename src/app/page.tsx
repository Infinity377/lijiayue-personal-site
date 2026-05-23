import {
  BarChart3,
  GraduationCap,
  Mail,
  Phone,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";
import { profile, type Education, type Experience } from "@/data/profile";

const navItems = [
  { label: "教育", href: "#education" },
  { label: "实习", href: "#internships" },
  { label: "科研", href: "#research" },
  { label: "校园", href: "#campus" },
  { label: "技能", href: "#skills" },
];

function SectionTitle({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

function StatRail() {
  return (
    <section className="stat-rail" aria-label="核心数据">
      {profile.quickStats.map((stat) => (
        <div className="stat-item" key={stat.label}>
          <strong>{stat.value}</strong>
          <span>{stat.label}</span>
          <em>{stat.note}</em>
        </div>
      ))}
    </section>
  );
}

function EducationCard({ item }: { item: Education }) {
  return (
    <article className="glass-panel p-6 md:p-7">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="time">{item.period}</p>
          <h3 className="mt-3 text-xl font-semibold text-white">{item.school}</h3>
          <p className="mt-1 text-sm text-cyan-100/80">{item.program}</p>
        </div>
        <GraduationCap className="h-6 w-6 shrink-0 text-cyan-200" aria-hidden="true" />
      </div>
      <p className="mt-5 inline-flex rounded-full border border-white/12 px-3 py-1 text-xs text-white/85">
        {item.highlight}
      </p>
      <ul className="mt-5 space-y-3 text-sm leading-7 text-white/68">
        {item.details.map((detail) => (
          <li key={detail}>{detail}</li>
        ))}
      </ul>
    </article>
  );
}

function ExperienceCard({ item }: { item: Experience }) {
  return (
    <article className="timeline-card">
      <div className="timeline-dot" aria-hidden="true" />
      <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="time">{item.period}</p>
          <h3 className="mt-2 text-xl font-semibold text-white">
            {item.organization} <span className="text-white/35">|</span> {item.role}
          </h3>
          {item.group ? <p className="mt-2 text-sm text-cyan-100/75">{item.group}</p> : null}
        </div>
        {item.signal ? <p className="signal-pill">{item.signal}</p> : null}
      </div>
      <ul className="mt-6 space-y-4 text-sm leading-7 text-white/66">
        {item.bullets.map((bullet) => (
          <li key={bullet} className="detail-line">
            {bullet}
          </li>
        ))}
      </ul>
    </article>
  );
}

function SkillCluster({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <article className="glass-panel p-5">
      <h3 className="text-base font-semibold text-white">{title}</h3>
      <div className="mt-4 flex flex-wrap gap-2">
        {items.map((item) => (
          <span className="skill-chip" key={item}>
            {item}
          </span>
        ))}
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-ink text-white">
      <div className="ambient-layer" aria-hidden="true" />
      <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/72 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
          <a className="brand-mark" href="#top" aria-label="回到顶部">
            <span>JY</span>
            <b>李嘉悦</b>
          </a>
          <div className="hidden items-center gap-6 text-sm text-white/62 md:flex">
            {navItems.map((item) => (
              <a className="transition hover:text-white" href={item.href} key={item.href}>
                {item.label}
              </a>
            ))}
          </div>
          <a className="icon-link" href={`mailto:${profile.contacts.email}`}>
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>联系</span>
          </a>
        </nav>
      </header>

      <section id="top" className="hero-shell">
        <div className="hero-visual" aria-hidden="true" />
        <div className="relative z-10 mx-auto grid max-w-7xl gap-5 px-5 pb-12 pt-10 md:px-8 md:pb-20 md:pt-16 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="hero-copy">
            <p className="eyebrow">RUC Business School · MPAcc</p>
            <h1>{profile.name}</h1>
            <p className="headline">{profile.headline}</p>
            <p className="thesis">{profile.thesis}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className="primary-action" href={`mailto:${profile.contacts.email}`}>
                <Mail className="h-4 w-4" aria-hidden="true" />
                {profile.contacts.email}
              </a>
              <a className="secondary-action" href={`tel:${profile.contacts.phone.split("（")[0].replace(/\s/g, "")}`}>
                <Phone className="h-4 w-4" aria-hidden="true" />
                {profile.contacts.phone}
              </a>
            </div>
          </div>

          <aside className="glass-panel hero-card p-6 md:p-8">
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="eyebrow">At A Glance</p>
                <h2 className="mt-3 text-2xl font-semibold text-white">会计底盘 + 行研表达 + AI 提效</h2>
              </div>
              <Sparkles className="h-7 w-7 text-lime-200" aria-hidden="true" />
            </div>
            <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-7">
              {profile.strengths.map((strength, index) => (
                <div className="strength-row" key={strength}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{strength}</strong>
                </div>
              ))}
            </div>
            <p className="mt-8 border-t border-white/10 pt-5 text-sm leading-7 text-white/58">
              {profile.contacts.identity}；正在美团无人机业务部参与具身智能与商业分析相关工作。
            </p>
          </aside>
        </div>
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <StatRail />
        </div>
      </section>

      <section id="education" className="content-section">
        <SectionTitle
          eyebrow="Education & Honors"
          title="人大商学院连续高排名表现"
          description="研究生阶段专业第 1，本科阶段专业前 2%，核心奖项覆盖学业、科研、学生骨干与英语竞赛。"
        />
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {profile.education.map((item) => (
            <EducationCard item={item} key={`${item.school}-${item.program}`} />
          ))}
        </div>
        <div className="bento-grid mt-5">
          <article className="glass-panel bento-large p-6 md:p-7">
            <div className="flex items-center gap-3">
              <Trophy className="h-6 w-6 text-amber-200" aria-hidden="true" />
              <h3 className="text-xl font-semibold text-white">代表性荣誉</h3>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {profile.awards.map((award) => (
                <p className="award-line" key={award}>
                  {award}
                </p>
              ))}
            </div>
          </article>
          <article className="glass-panel p-6 md:p-7">
            <BarChart3 className="h-7 w-7 text-cyan-200" aria-hidden="true" />
            <h3 className="mt-5 text-xl font-semibold text-white">成绩信号</h3>
            <p className="mt-4 text-sm leading-7 text-white/64">
              研究生 GPA 4.0 / 4.0，本科 GPA 3.9 / 4.0；两个阶段均保持班级第 1，适合快速建立专业可信度。
            </p>
          </article>
        </div>
      </section>

      <section id="internships" className="content-section">
        <SectionTitle
          eyebrow="Internship Experience"
          title="从战略行研到财务尽调的复合实习经历"
          description="经历横跨互联网商业分析、VC 投前投后财务分析、卖方新能源行研，兼具信息处理、数据分析与报告产出能力。"
        />
        <div className="timeline mt-10">
          {profile.internships.map((item) => (
            <ExperienceCard item={item} key={`${item.organization}-${item.period}`} />
          ))}
        </div>
      </section>

      <section id="research" className="content-section">
        <SectionTitle
          eyebrow="Research"
          title="学术科技竞赛特等奖项目"
          description="围绕管理者短视主义、企业绩效与 ESG 表现做实证研究，承担项目负责人、模型设计与回归分析职责。"
        />
        <div className="timeline mt-10">
          {profile.research.map((item) => (
            <ExperienceCard item={item} key={`${item.organization}-${item.period}`} />
          ))}
        </div>
      </section>

      <section id="campus" className="content-section">
        <SectionTitle
          eyebrow="Campus Leadership"
          title="组织管理、校企沟通与内容传播"
          description="校园经历覆盖学生会权益项目、党支部管理和学院官方公众号运营，体现组织推进与公共表达能力。"
        />
        <div className="grid gap-5 lg:grid-cols-3">
          {profile.campus.map((item) => (
            <article className="glass-panel flex min-h-[360px] flex-col p-6" key={`${item.organization}-${item.period}`}>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="time">{item.period}</p>
                  <h3 className="mt-3 text-lg font-semibold text-white">{item.organization}</h3>
                  <p className="mt-2 text-sm text-cyan-100/75">{item.role}</p>
                  {item.group ? <p className="mt-2 text-xs text-white/45">{item.group}</p> : null}
                </div>
                <Users className="h-6 w-6 shrink-0 text-rose-200" aria-hidden="true" />
              </div>
              <p className="signal-pill mt-5 w-fit">{item.signal}</p>
              <ul className="mt-5 space-y-3 text-sm leading-7 text-white/62">
                {item.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section id="skills" className="content-section pb-20 md:pb-28">
        <SectionTitle
          eyebrow="Skills & Interests"
          title="能直接上手的工具箱"
          description="英语、财务分析、数据处理、可视化、AI Coding 与内容生产工具共同构成工作能力底座。"
        />
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {profile.skills.map((cluster) => (
            <SkillCluster items={cluster.items} key={cluster.title} title={cluster.title} />
          ))}
        </div>
        <div className="contact-band mt-8">
          <div>
            <p className="eyebrow">Contact</p>
            <h2>期待在商业分析、战略研究、财务分析相关岗位继续创造价值。</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <a className="secondary-action" href={`tel:${profile.contacts.phone.split("（")[0].replace(/\s/g, "")}`}>
              <Phone className="h-4 w-4" aria-hidden="true" />
              {profile.contacts.phone}
            </a>
            <a className="primary-action" href={`mailto:${profile.contacts.email}`}>
              <Mail className="h-4 w-4" aria-hidden="true" />
              {profile.contacts.email}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
