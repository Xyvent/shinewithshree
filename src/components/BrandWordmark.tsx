import { siteConfig } from "../config/site";

/** Type-only wordmark: the name in Bricolage Grotesque, ending in a round dot. */
export function BrandWordmark({
  className = "",
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  return (
    <span
      className={`font-display font-extrabold tracking-[-0.04em] whitespace-nowrap ${
        light ? "text-white" : "text-ink"
      } ${className}`}
    >
      {siteConfig.brandName}
      <span
        aria-hidden
        className={`inline-block w-[0.24em] h-[0.24em] rounded-full ml-[0.06em] ${
          light ? "bg-spark" : "bg-iris"
        }`}
      />
    </span>
  );
}
