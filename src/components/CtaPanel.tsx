import { Link } from "react-router-dom";

type CtaPanelProps = {
  title: string;
  text?: string;
  buttonLabel?: string;
  to?: string;
};

/** Midnight call-to-action panel used at the end of each page. */
export default function CtaPanel({
  title,
  text,
  buttonLabel = "Book a growth call",
  to = "/contact",
}: CtaPanelProps) {
  return (
    <section className="container-site pb-24">
      <div className="bg-midnight text-white rounded-[2rem] px-8 py-12 md:px-12 md:py-16 flex flex-wrap items-center justify-between gap-8">
        <div className="flex-[999_1_420px] min-w-0 flex flex-col gap-3">
          <h2 className="font-display font-extrabold text-[clamp(28px,3.6vw,46px)] leading-[1.05] tracking-[-0.035em]">
            {title}
          </h2>
          {text ? <p className="text-lg leading-relaxed text-glow">{text}</p> : null}
        </div>
        <Link to={to} className="btn-spark min-h-14 px-8 text-[17px]">
          {buttonLabel}
        </Link>
      </div>
    </section>
  );
}
