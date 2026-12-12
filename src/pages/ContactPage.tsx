import { useState, type FormEvent } from "react";
import PageMeta from "../components/PageMeta";
import { siteConfig } from "../config/site";
import { contactInterests } from "../data/siteContent";

const fieldClass =
  "h-12 border-[1.5px] border-line rounded-xl px-3.5 text-base font-medium text-ink bg-cream focus:border-iris outline-none";

export default function ContactPage() {
  const [opened, setOpened] = useState(false);

  // No form backend: compose an email in the visitor's mail app.
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "");
    const company = String(data.get("company") ?? "");
    const interest = String(data.get("interest") ?? "");
    const message = String(data.get("message") ?? "");
    const subject = `Growth call request${company ? ` from ${company}` : ""}`;
    const body = `Name: ${name}\nCompany: ${company}\nInterested in: ${interest}\n\n${message}`;
    window.location.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  return (
    <>
      <PageMeta
        title={`Contact | ${siteConfig.name}`}
        description="Book a free 30-minute growth call with Shree Sharma, or send an enquiry about consulting, keynotes and workshops."
        path="/contact"
      />

      <section className="container-site pt-22 pb-24 flex flex-wrap gap-14">
        <div className="flex-[1_1_380px] min-w-0 flex flex-col gap-5">
          <span className="accent-bar" />
          <p className="eyebrow">Contact</p>
          <h1 className="font-display font-extrabold text-[clamp(40px,5vw,60px)] leading-[1.02] tracking-[-0.04em]">
            Let's talk about growing your business.
          </h1>
          <p className="text-lg leading-relaxed text-muted">
            Tell me a little about where you are and what you want to achieve. I reply to every message within two
            working days.
          </p>
          <div className="bg-haze rounded-2xl px-6 py-5 flex flex-col gap-1 mt-3">
            <b>Free 30-minute growth call</b>
            <span className="text-muted">
              We'll look at your positioning, marketing and pipeline, and agree the first thing to fix.
            </span>
          </div>
          <dl className="flex flex-col gap-2 text-base">
            <div className="flex flex-wrap gap-x-2">
              <dt className="font-bold">Email</dt>
              <dd>
                <a href={`mailto:${siteConfig.email}`} className="text-iris font-bold hover:text-ink">
                  {siteConfig.email}
                </a>
              </dd>
            </div>
            <div className="flex flex-wrap gap-x-2">
              <dt className="font-bold">Phone</dt>
              <dd className="text-muted">{siteConfig.phone}</dd>
            </div>
            <div className="flex flex-wrap gap-x-2">
              <dt className="font-bold">LinkedIn</dt>
              <dd>
                <a href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer" className="text-iris font-bold hover:text-ink">
                  linkedin.com/in/shinewithshree
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex-[1_1_480px] min-w-0 bg-white border border-line rounded-[1.75rem] p-9 flex flex-col gap-4.5"
        >
          <h2 className="font-display font-extrabold text-[26px] tracking-[-0.03em]">Send a message</h2>
          <div className="grid gap-4 grid-cols-[repeat(auto-fit,minmax(200px,1fr))]">
            <label className="flex flex-col gap-1.5 text-sm font-bold">
              Name
              <input name="name" type="text" required autoComplete="name" className={fieldClass} />
            </label>
            <label className="flex flex-col gap-1.5 text-sm font-bold">
              Company
              <input name="company" type="text" autoComplete="organization" className={fieldClass} />
            </label>
          </div>
          <label className="flex flex-col gap-1.5 text-sm font-bold">
            I'm interested in
            <select name="interest" className={`${fieldClass} px-3`}>
              {contactInterests.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-bold">
            What would you like to achieve?
            <textarea
              name="message"
              rows={5}
              required
              className="border-[1.5px] border-line rounded-xl px-3.5 py-3 text-base font-medium text-ink bg-cream focus:border-iris outline-none resize-y"
            />
          </label>
          <button type="submit" className="btn-primary self-start">
            Send message
          </button>
          <p className="text-sm text-muted" aria-live="polite">
            {opened
              ? `Your email app should now be open with the message ready to send. If it didn't open, email ${siteConfig.email}.`
              : "This opens your email app with the message ready to send."}
          </p>
        </form>
      </section>
    </>
  );
}
