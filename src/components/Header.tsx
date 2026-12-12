import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import type { To } from "react-router-dom";
import { BrandWordmark } from "./BrandWordmark";

const navLinks: { name: string; to: To }[] = [
  { name: "Services", to: "/services" },
  { name: "Approach", to: { pathname: "/", hash: "#approach" } },
  { name: "Speaking", to: "/speaking" },
  { name: "About", to: "/about" },
  { name: "Insights", to: "/insights" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-[15px] font-bold transition-colors ${
      isActive ? "text-iris" : "text-ink hover:text-iris"
    }`;

  return (
    <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur border-b border-line">
      <nav
        aria-label="Primary"
        className="container-site h-20 flex items-center justify-between gap-6"
      >
        <Link to="/" onClick={close} className="text-[26px] leading-none">
          <BrandWordmark />
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.to}
              end={typeof link.to !== "string"}
              className={typeof link.to === "string" ? linkClass : () => linkClass({ isActive: false })}
            >
              {link.name}
            </NavLink>
          ))}
          <Link
            to="/contact"
            className="inline-flex items-center min-h-11 px-5 rounded-full bg-midnight text-white font-bold text-[15px] hover:bg-iris transition-colors"
          >
            Book a call
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="md:hidden p-2 -mr-2 text-ink"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-label={isOpen ? "Close menu" : "Open menu"}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden border-t border-line bg-cream px-6 py-8 flex flex-col gap-5">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.to}
              onClick={close}
              className="font-display text-2xl font-bold text-ink"
            >
              {link.name}
            </Link>
          ))}
          <Link to="/contact" onClick={close} className="btn-primary self-start mt-2">
            Book a call
          </Link>
        </div>
      )}
    </header>
  );
}
