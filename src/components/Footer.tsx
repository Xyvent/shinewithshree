import { Link } from "react-router-dom";
import { siteConfig } from "../config/site";
import { BrandWordmark } from "./BrandWordmark";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-site py-12 flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div className="flex flex-col gap-3">
          <Link to="/" className="text-[22px] leading-none">
            <BrandWordmark />
          </Link>
          <p className="text-sm text-muted max-w-xs">
            Business growth &amp; marketing consulting for founders and leadership teams, worldwide.
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-bold">
          <Link to="/services" className="hover:text-iris">Services</Link>
          <Link to="/speaking" className="hover:text-iris">Speaking</Link>
          <Link to="/about" className="hover:text-iris">About</Link>
          <Link to="/insights" className="hover:text-iris">Insights</Link>
          <Link to="/contact" className="hover:text-iris">Contact</Link>
        </nav>

        <div className="flex flex-col gap-1 text-sm">
          <a href={`mailto:${siteConfig.email}`} className="font-bold hover:text-iris">
            {siteConfig.email}
          </a>
          <a
            href={siteConfig.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-iris hover:text-ink"
          >
            LinkedIn
          </a>
        </div>
      </div>
      <div className="container-site pb-10 text-xs text-muted">{siteConfig.footer.copyright}</div>
    </footer>
  );
}
