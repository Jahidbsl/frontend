"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { RiSunFoggyFill } from "react-icons/ri";
import { RiMoonFoggyFill } from "react-icons/ri";

const links = [
  ["About", "/about"],

  ["Mockups", "/mocup"],
  ["Videos", "/video"],

  ["Contact", "/contact"],
];

function NavLinks({ pathname, onClick }) {
  return links.map(([label, href]) => {
    const active = pathname === href || pathname?.startsWith(`${href}/`);
    return (
      <Link
        key={href}
        href={href}
        onClick={onClick}
        aria-current={active ? "page" : undefined}
        style={
          active
            ? { color: "#0057FF", fontWeight: 700, borderBottom: "3px solid #0057FF", paddingBottom: 4 }
            : undefined
        }
      >
        {label}
      </Link>
    );
  });
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const pathname = usePathname();

  const apply = (value) => {
    setDark(value);
    document.documentElement.dataset.theme = value ? "dark" : "light";
  };

  useEffect(() => {
    let saved = null;
    try { saved = localStorage.getItem("theme"); } catch { }
    apply(saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches);
  }, []);

  const toggle = () => {
    apply(!dark);
    try { localStorage.setItem("theme", dark ? "light" : "dark"); } catch { }
  };

  return (
    <header className="nav">
      <Link href="/" className="logo">sahazadi<span>designs</span></Link>

      <div className="flex items-center gap-3">
        <nav className={open ? "open" : ""}>
          <NavLinks pathname={pathname} onClick={() => setOpen(false)} />
          <a className="btn" href="https://www.fiverr.com/kaziaklima" target="_blank" rel="noreferrer">Hire me</a>
        </nav>

        <button
          type="button"
          onClick={toggle}
          aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
          className="cursor-pointer border-0 bg-transparent p-1 text-xl transition hover:scale-125"
        >
          {dark ? <RiSunFoggyFill size={30} />
            : <RiMoonFoggyFill size={30} />
}
        </button>

        <button type="button" className="menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
      </div>
    </header>
  );
}