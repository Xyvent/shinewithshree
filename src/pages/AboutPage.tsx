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
        description="Shree Sharma has spent 15+ years helping companies win business. Today she helps founders and leadership teams grow, independently."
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
            Now I help founders and leadership teams do the same for themselves: get seen by the right buyers, earn
            their trust and close the deal.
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
            I trained as a computer science engineer and started my career in business development. Within a year I
            had moved into presales, the part of a company that turns a client's problem into a winning proposal.
          </p>
          <p>
            Over the next decade, working with global technology and consulting firms, I led enterprise pursuits for clients across
            the USA, UAE, GCC, UK, Europe and India. I learned what makes a buyer say yes, and how often good companies
            lose because their story is unclear.
          </p>
          <p>
            Alongside that work I coached more than 200 professionals and delivered over 60 workshops on executive
            communication, business storytelling and leadership presence.
          </p>
          <p>
            Today I work independently with businesses of every size and industry, bringing that same discipline to
            growth strategy, marketing and personal branding.
          </p>
        </div>
      </section>

      <section className="bg-haze">
        <div className="container-site py-22">
          <h2 className="font-display font-extrabold text-[clamp(28px,3.2vw,38px)] tracking-[-0.03em] mb-9">Experience</h2>
          <ol className="flex flex-col gap-3">
            {career.map((c) => (
              <li
                key={c.role}
                className={`rounded-2xl px-7 py-6 flex flex-wrap items-baseline gap-x-8 gap-y-2 ${
                  "current" in c && c.current ? "bg-midnight text-white" : "bg-white"
                }`}
              >
                <span
                  className={`basis-40 shrink-0 font-extrabold ${"current" in c && c.current ? "text-spark" : "text-iris"}`}
                >
                  {c.years}
                </span>
                <span className="flex-[1_1_300px] min-w-0">
                  <b className="block font-display text-xl tracking-[-0.02em]">{c.role}</b>
                  <span className={`text-[15px] ${"current" in c && c.current ? "text-glow" : "text-muted"}`}>{c.text}</span>
                </span>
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
