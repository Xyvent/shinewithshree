import PageMeta from "../components/PageMeta";
import CtaPanel from "../components/CtaPanel";
import profileImage from "../assets/profile.jpeg";
import { siteConfig } from "../config/site";
import { career, values } from "../data/siteContent";

export default function AboutPage() {
  return (
    <>
      <PageMeta
        title={`About | ${siteConfig.name}`}
        description="Shree Sharma has spent 15 years helping companies win business. Today she helps founders and leadership teams grow through strategy, marketing and personal branding."
        path="/about"
      />

      <section className="container-site pt-22 pb-18 flex flex-wrap items-center gap-14">
        <div className="flex-[999_1_520px] min-w-0 flex flex-col gap-5">
          <span className="accent-bar" />
          <p className="eyebrow">About Shree Sharma</p>
          <h1 className="font-display font-extrabold text-[clamp(40px,5.2vw,66px)] leading-[1.02] tracking-[-0.04em]">
            I've spent 15 years helping companies win business.
          </h1>
          <p className="text-[19px] leading-relaxed text-muted max-w-[600px]">
            Now I help founders and leadership teams grow, through growth strategy, marketing and personal branding.
          </p>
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

      <section className="container-site pt-8 pb-22 flex flex-wrap gap-12">
        <h2 className="flex-[1_1_320px] min-w-0 font-display font-extrabold text-[clamp(28px,3.2vw,38px)] leading-[1.1] tracking-[-0.03em]">
          My story
        </h2>
        <div className="flex-[2_1_560px] min-w-0 flex flex-col gap-5 text-lg leading-[1.7] text-muted">
          <p>
            Most of those years were at technology companies including Accenture and Wipro, working with buyers in the
            USA, UAE, GCC, UK, Europe and India. I saw what makes a buyer say yes, and how often a good company loses
            because its story is unclear.
          </p>
          <p>
            Alongside that work I coached more than 200 professionals and delivered over 60 workshops on executive
            communication, business storytelling and leadership presence.
          </p>
        </div>
      </section>

      <section className="bg-haze">
        <div className="container-site py-22">
          <h2 className="font-display font-extrabold text-[clamp(28px,3.2vw,38px)] tracking-[-0.03em] mb-9">Career</h2>
          <ol className="flex flex-col gap-3">
            {career.map((c) => (
              <li
                key={c.org}
                className={`rounded-2xl px-7 py-6 flex flex-col gap-1 ${
                  "current" in c && c.current ? "bg-midnight text-white" : "bg-white"
                }`}
              >
                <b className="block font-display text-xl tracking-[-0.02em]">{c.org}</b>
                <span className={`text-[15px] ${"current" in c && c.current ? "text-glow" : "text-muted"}`}>{c.role}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-site py-22">
        <h2 className="font-display font-extrabold text-[clamp(28px,3.2vw,38px)] tracking-[-0.03em] mb-9">
          How I like to work
        </h2>
        <div className="grid gap-8 grid-cols-[repeat(auto-fit,minmax(260px,1fr))]">
          {values.map((v) => (
            <div key={v.title} className="border-t-[3px] border-midnight pt-4 flex flex-col gap-2">
              <h3 className="font-display font-extrabold text-[22px] tracking-[-0.02em]">{v.title}</h3>
              <p className="text-base leading-relaxed text-muted">{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      <CtaPanel title="Let's talk about your next stage of growth." />
    </>
  );
}
