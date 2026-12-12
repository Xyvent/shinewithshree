import { Link } from "react-router-dom";
import PageMeta from "../components/PageMeta";
import CtaPanel from "../components/CtaPanel";
import { siteConfig } from "../config/site";
import { speakingAudiences, speakingFormats, speakingTopics, stats } from "../data/siteContent";

export default function SpeakingPage() {
  const proof = [stats[2], stats[3], stats[0]];

  return (
    <>
      <PageMeta
        title={`Speaking | ${siteConfig.name}`}
        description="Keynotes and workshops on business growth, personal branding and leadership communication for conferences, leadership teams and sales teams."
        path="/speaking"
      />

      <section className="bg-midnight text-white">
        <div className="container-site pt-24 pb-22 flex flex-col gap-5 max-w-[1240px]">
          <span className="accent-bar" />
          <p className="text-[13px] font-extrabold tracking-[0.14em] uppercase text-glow">Speaking &amp; workshops</p>
          <h1 className="font-display font-extrabold text-[clamp(40px,5.2vw,66px)] leading-[1.02] tracking-[-0.04em] max-w-[960px]">
            Practical talks on growth, branding and leadership communication.
          </h1>
          <p className="text-[19px] leading-relaxed text-glow max-w-[640px]">
            For conferences, leadership offsites, sales kick-offs and corporate learning programs. Every session ends
            with actions the audience can use the next day.
          </p>
          <Link to="/contact" className="btn-spark self-start mt-1">Check availability</Link>
        </div>
      </section>

      <section className="container-site py-24">
        <h2 className="font-display font-extrabold text-[clamp(30px,3.4vw,40px)] tracking-[-0.03em] mb-9">
          Signature topics
        </h2>
        <div className="grid gap-4 grid-cols-[repeat(auto-fit,minmax(280px,1fr))]">
          {speakingTopics.map((t) => (
            <article key={t.title} className="card p-8! flex flex-col gap-3">
              <span className="text-[13px] font-extrabold tracking-[0.12em] uppercase text-iris">{t.format}</span>
              <h3 className="font-display font-extrabold text-2xl leading-tight tracking-[-0.02em]">{t.title}</h3>
              <p className="text-[15px] leading-relaxed text-muted">{t.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-haze">
        <div className="container-site py-22 flex flex-wrap gap-12">
          {[
            { title: "Formats", items: speakingFormats },
            { title: "Audiences", items: speakingAudiences },
          ].map((group) => (
            <div key={group.title} className="flex-[1_1_360px] min-w-0 flex flex-col gap-4">
              <h2 className="font-display font-extrabold text-[clamp(26px,3vw,34px)] tracking-[-0.03em]">{group.title}</h2>
              <ul className="flex flex-wrap gap-2.5">
                {group.items.map((item) => (
                  <li key={item} className="pill bg-white">{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="container-site py-22 grid gap-6 grid-cols-[repeat(auto-fit,minmax(220px,1fr))]">
        {proof.map((s) => (
          <div key={s.label} className="flex flex-col gap-1">
            <span className="font-display font-extrabold text-[56px] tracking-[-0.04em]">{s.value}</span>
            <span className="text-base text-muted">{s.label}</span>
          </div>
        ))}
      </section>

      <CtaPanel
        title="Planning an event?"
        text="Share the date, audience and theme, and I'll suggest a session that fits."
        buttonLabel="Send an enquiry"
      />
    </>
  );
}
