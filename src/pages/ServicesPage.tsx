import { Link } from "react-router-dom";
import PageMeta from "../components/PageMeta";
import CtaPanel from "../components/CtaPanel";
import { siteConfig } from "../config/site";
import { engagements, services } from "../data/siteContent";

export default function ServicesPage() {

  return (
    <>
      <PageMeta
        title={`Services | ${siteConfig.name}`}
        description="Growth and go-to-market strategy, lead generation and marketing, personal and founder branding, keynotes and workshops."
        path="/services"
      />

      <section className="container-site pt-22 pb-14 flex flex-col gap-5">
        <span className="accent-bar" />
        <p className="eyebrow">Services</p>
        <h1 className="font-display font-extrabold text-[clamp(40px,5.4vw,68px)] leading-[1.02] tracking-[-0.04em] max-w-[900px]">
          Strategy, marketing and branding that bring in customers.
        </h1>
        <p className="text-[19px] leading-relaxed text-muted max-w-[680px]">
          Work with me on one piece or the whole picture. Every engagement starts with a free 30-minute call to see
          where the biggest gap is.
        </p>
      </section>

      <section className="container-site pb-24 flex flex-col gap-4">
        {services.map((s) => (
          <article id={s.slug} key={s.slug} className="card p-10! flex flex-wrap gap-x-14 gap-y-6 scroll-mt-28">
            <div className="flex-[1_1_320px] min-w-0 flex flex-col gap-3.5">
              <h2 className="font-display font-extrabold text-[32px] leading-[1.1] tracking-[-0.03em]">{s.title}</h2>
              <p className="text-[17px] leading-relaxed text-muted">{s.audience}</p>
            </div>
            <dl className="flex-[1_1_420px] min-w-0 grid gap-x-8 gap-y-4 grid-cols-[repeat(auto-fit,minmax(200px,1fr))] text-base leading-normal">
              {s.items.map((item) => (
                <div key={item.title}>
                  <dt className="font-bold mb-1">{item.title}</dt>
                  <dd className="text-muted">{item.text}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}

        <article className="bg-midnight text-white rounded-3xl p-10 flex flex-wrap gap-x-14 gap-y-6">
          <div className="flex-[1_1_320px] min-w-0 flex flex-col gap-3.5">
            <h2 className="font-display font-extrabold text-[32px] leading-[1.1] tracking-[-0.03em]">Keynotes &amp; workshops</h2>
            <p className="text-[17px] leading-relaxed text-glow">For conferences, leadership offsites and sales teams.</p>
          </div>
          <div className="flex-[1_1_420px] min-w-0 flex flex-col justify-center gap-5">
            <p className="text-[17px] leading-relaxed">
              Practical sessions on business growth, personal branding, storytelling and leadership communication,
              built around your audience.
            </p>
            <Link to="/speaking" className="btn-spark self-start min-h-12">See speaking topics</Link>
          </div>
        </article>
      </section>

      <section className="bg-haze">
        <div className="container-site py-22">
          <h2 className="font-display font-extrabold text-[clamp(30px,3.4vw,40px)] tracking-[-0.03em] mb-9">
            Ways to work together
          </h2>
          <div className="grid gap-4 grid-cols-[repeat(auto-fit,minmax(260px,1fr))]">
            {engagements.map((e) => (
              <div key={e.title} className="bg-white rounded-3xl p-8 flex flex-col gap-2.5">
                <h3 className="font-display font-extrabold text-2xl tracking-[-0.02em]">{e.title}</h3>
                <p className="text-[15px] leading-relaxed text-muted">{e.text}</p>
                <span className="text-sm font-bold text-iris">{e.duration}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="h-24" />
      <CtaPanel title="Not sure where to start? Let's find the biggest gap first." />
    </>
  );
}
