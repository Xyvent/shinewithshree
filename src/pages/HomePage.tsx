import { Link } from "react-router-dom";
import PageMeta from "../components/PageMeta";
import CtaPanel from "../components/CtaPanel";
import profileImage from "../assets/profile.jpeg";
import { insights } from "../data/content.generated";
import { career, industries, services, stats, steps, speakingTopics } from "../data/siteContent";

const stepStyles = [
  { card: "bg-white", label: "text-iris", text: "text-muted" },
  { card: "bg-glow", label: "text-midnight", text: "text-midnight" },
  { card: "bg-midnight text-white", label: "text-spark", text: "text-glow" },
];

export default function HomePage() {
  const latest = insights.slice(0, 3);

  return (
    <>
      <PageMeta />

      {/* Hero */}
      <section className="container-site pt-20 pb-18 md:pt-24 md:pb-20 flex flex-wrap items-center gap-14">
        <div className="flex-[999_1_520px] min-w-0 flex flex-col gap-6">
          <span className="accent-bar" />
          <p className="eyebrow">Business Growth &amp; Marketing Consultant</p>
          <h1 className="font-display font-extrabold text-[clamp(44px,6vw,76px)] leading-none tracking-[-0.04em]">
            I help businesses win more customers.
          </h1>
          <p className="text-[19px] leading-relaxed text-muted max-w-[560px]">
            Growth strategy, lead generation, marketing and personal branding for founders and leadership teams, in
            any industry and anywhere in the world.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link to="/contact" className="btn-primary">Book a growth call</Link>
            <Link to="/services" className="btn-outline">See services</Link>
          </div>
        </div>
        <div className="flex-[1_1_360px] min-w-0">
          <img
            src={profileImage}
            alt="Shree Sharma"
            width={800}
            height={800}
            className="w-full aspect-[4/5] object-cover object-top rounded-3xl bg-glow"
          />
        </div>
      </section>

      {/* Proof strip */}
      <section className="bg-midnight text-white">
        <div className="container-site py-10 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <div key={s.label} className="flex flex-col gap-1">
              <span
                className={`font-display font-extrabold text-[44px] tracking-[-0.04em] ${i === 0 ? "text-spark" : ""}`}
              >
                {s.value}
              </span>
              <span className="text-[15px] text-glow">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Problem */}
      <section className="container-site pt-26 pb-10 flex flex-wrap gap-12">
        <h2 className="flex-[1_1_380px] min-w-0 font-display font-extrabold text-[clamp(34px,4vw,48px)] leading-[1.05] tracking-[-0.035em]">
          Good businesses often lose to better-marketed ones.
        </h2>
        <div className="flex-[1_1_480px] min-w-0 flex flex-col gap-5 text-lg leading-relaxed text-muted">
          <p>
            You have a strong product, a capable team and real expertise. But leads come in waves, prospects compare
            you on price, and the people who should know your name don't.
          </p>
          <p>
            For 15+ years I have helped companies win business by positioning complex offers and shaping the story
            buyers say yes to. Now I do that work directly with founders and leadership teams.
          </p>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="container-site pt-14 pb-26">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3 mb-8">
          <h2 className="font-display font-extrabold text-[clamp(30px,3.4vw,40px)] tracking-[-0.03em]">How I can help</h2>
          <Link to="/services" className="font-bold text-iris hover:text-ink">All services →</Link>
        </div>
        <div className="grid gap-4 grid-cols-[repeat(auto-fit,minmax(260px,1fr))]">
          {services.map((s) => (
            <Link key={s.slug} to={`/services#${s.slug}`} className="card flex flex-col gap-3 hover:border-iris transition-colors">
              <h3 className="font-display font-bold text-[23px] leading-tight tracking-[-0.02em]">{s.title}</h3>
              <p className="text-[15px] leading-relaxed text-muted">{s.summary}</p>
            </Link>
          ))}
          <Link to="/speaking" className="card flex flex-col gap-3 hover:border-iris transition-colors">
            <h3 className="font-display font-bold text-[23px] leading-tight tracking-[-0.02em]">Keynotes &amp; workshops</h3>
            <p className="text-[15px] leading-relaxed text-muted">
              Sessions on business growth, personal branding and leadership communication for teams and events.
            </p>
          </Link>
        </div>
      </section>

      {/* Approach */}
      <section id="approach" className="bg-haze">
        <div className="container-site py-24">
          <h2 className="font-display font-extrabold text-[clamp(30px,3.4vw,40px)] tracking-[-0.03em] mb-3">How I work</h2>
          <p className="text-lg leading-relaxed text-muted max-w-[640px] mb-10">
            Three steps, in this order. Most businesses skip the first one and wonder why the marketing doesn't work.
          </p>
          <div className="grid gap-4 grid-cols-[repeat(auto-fit,minmax(260px,1fr))]">
            {steps.map((step, i) => (
              <div key={step.title} className={`${stepStyles[i].card} rounded-3xl p-8 flex flex-col gap-3`}>
                <span className={`text-[13px] font-extrabold tracking-[0.14em] uppercase ${stepStyles[i].label}`}>
                  {step.label}
                </span>
                <h3 className="font-display font-extrabold text-[30px] tracking-[-0.03em]">{step.title}</h3>
                <p className={`text-base leading-relaxed ${stepStyles[i].text}`}>{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="container-site pt-22 pb-8">
        <h2 className="font-display font-extrabold text-[clamp(26px,3vw,34px)] tracking-[-0.03em] mb-6">
          Industries I work with
        </h2>
        <ul className="flex flex-wrap gap-2.5">
          {industries.map((name) => (
            <li key={name} className="pill border-[1.5px] border-midnight">{name}</li>
          ))}
        </ul>
      </section>

      {/* About teaser */}
      <section className="container-site pt-18 pb-26 flex flex-wrap gap-14 items-start">
        <div className="flex-[999_1_480px] min-w-0 flex flex-col gap-5">
          <p className="eyebrow">About Shree</p>
          <h2 className="font-display font-extrabold text-[clamp(30px,3.4vw,42px)] leading-[1.08] tracking-[-0.035em]">
            15 years on the side of the table where deals are won.
          </h2>
          <p className="text-lg leading-relaxed text-muted">
            I spent my career in business development, presales and bid management, positioning complex offers for
            enterprise buyers across the USA, UAE, GCC, UK, Europe and India. Today I bring that experience to
            businesses of every size, working independently.
          </p>
          <Link to="/about" className="self-start font-bold text-iris hover:text-ink">Read my story →</Link>
        </div>
        <ol className="flex-[1_1_340px] min-w-0 flex flex-col gap-2.5">
          {career.slice(1).map((c) => (
            <li key={c.role} className="bg-white border border-line rounded-2xl px-5 py-4 flex justify-between gap-4">
              <span className="font-display font-bold tracking-[-0.02em]">{c.role}</span>
              <span className="text-sm text-muted whitespace-nowrap">{c.years}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Speaking */}
      <section className="bg-midnight text-white">
        <div className="container-site py-24 flex flex-wrap items-center justify-between gap-12">
          <div className="flex-[999_1_520px] min-w-0 flex flex-col gap-5">
            <p className="text-[13px] font-extrabold tracking-[0.14em] uppercase text-spark">Speaking</p>
            <h2 className="font-display font-extrabold text-[clamp(30px,3.4vw,44px)] leading-[1.08] tracking-[-0.035em]">
              Keynotes and workshops that leave teams with something to do on Monday.
            </h2>
            <ul className="flex flex-wrap gap-2.5">
              {speakingTopics.map((t) => (
                <li key={t.title} className="inline-flex items-center h-10 px-4 rounded-full bg-[#2a1a7a] text-sm font-bold">
                  {t.title}
                </li>
              ))}
            </ul>
          </div>
          <Link to="/speaking" className="btn-spark">Invite Shree to speak</Link>
        </div>
      </section>

      {/* Insights (published articles only) */}
      {latest.length > 0 ? (
        <section id="insights" className="container-site py-26">
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3 mb-8">
            <h2 className="font-display font-extrabold text-[clamp(30px,3.4vw,40px)] tracking-[-0.03em]">Insights</h2>
            <Link to="/insights" className="font-bold text-iris hover:text-ink">All insights →</Link>
          </div>
          <div className="grid gap-4 grid-cols-[repeat(auto-fit,minmax(280px,1fr))]">
            {latest.map((post) => (
              <Link key={post.slug} to={`/insights/${post.slug}`} className="card flex flex-col gap-3.5 hover:border-iris transition-colors">
                {post.tag ? (
                  <span className="text-[13px] font-extrabold tracking-[0.12em] uppercase text-iris">{post.tag}</span>
                ) : null}
                <h3 className="font-display font-bold text-[22px] leading-snug tracking-[-0.02em]">{post.title}</h3>
                {post.description ? <p className="text-[15px] leading-relaxed text-muted">{post.description}</p> : null}
              </Link>
            ))}
          </div>
        </section>
      ) : (
        <div className="h-26" />
      )}

      <CtaPanel
        title="Your business deserves more attention than it's getting."
        text="Book a free 30-minute growth call. We'll find where buyers lose sight of you, and what to fix first."
      />
    </>
  );
}
