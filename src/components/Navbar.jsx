"use client";
import { useEffect, useState } from "react";

const links = [
  ["About", "#about"],
  ["Services", "#services"],
  ["Video", "#video"],
  ["Process", "#process"],
  ["Why me", "#why"],
  ["FAQ", "#faq"],
  ["Contact", "#contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);

  const apply = (value) => {
    setDark(value);
    document.documentElement.dataset.theme = value ? "dark" : "light";
  };

  useEffect(() => {
    let saved = null;
    try { saved = localStorage.getItem("theme"); } catch {}
    apply(saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches);
  }, []);

  const toggle = () => {
    apply(!dark);
    try { localStorage.setItem("theme", dark ? "light" : "dark"); } catch {}
  };

  return (
    <header className="nav">
      <a href="#top" className="logo">sahazadi<span>designs</span></a>

      <div className="flex items-center gap-3">
        <nav className={open ? "open" : ""}>
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a className="btn" href="https://www.fiverr.com/kaziaklima" target="_blank" rel="noreferrer">Hire me</a>
        </nav>

        <button type="button" onClick={toggle} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} className="cursor-pointer border-0 bg-transparent p-1 text-xl transition hover:scale-125">
          {dark ? "☀️" : "🌙"}
        </button>

        <button type="button" className="menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
      </div>
    </header>
  );
}