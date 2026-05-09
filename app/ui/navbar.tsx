"use client";

import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = ["Home", "About", "Rooms", "Amenities", "Gallery", "Contact"];
const whatsappUrl =
  "https://wa.me/916001978179?text=Hello%20MADHAB%20LODGE%2C%20I%20would%20like%20to%20book%20a%20room.";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const storedTheme = window.localStorage.getItem("madhab-lodge-theme");
    const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
    const initialTheme = storedTheme === "light" || storedTheme === "dark"
      ? storedTheme
      : prefersLight
        ? "light"
        : "dark";

    setTheme(initialTheme);
    document.documentElement.dataset.theme = initialTheme;
  }, []);

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem("madhab-lodge-theme", nextTheme);
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-4 sm:px-4">
      <nav className="glass mx-auto flex h-16 max-w-7xl items-center justify-between rounded-full px-4 sm:px-6">
        <a href="#home" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="grid h-10 w-10 place-items-center overflow-hidden rounded-full border border-white/15 bg-white/90 shadow-lg">
            <img
              src="/madhab-lodge-logo.jpeg"
              alt="MADHAB LODGE logo"
              className="h-full w-full object-cover"
              decoding="async"
            />
          </span>
          <span className="text-xs font-bold tracking-[0.2em] text-white sm:text-sm">
            MADHAB LODGE
          </span>
        </a>
        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-sm font-medium text-slate-200 transition hover:text-white"
            >
              {link}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/10 text-white transition hover:bg-white/15"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            onClick={toggleTheme}
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a
            href={whatsappUrl}
            className="glow-button hidden rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-100 sm:inline-flex"
          >
            Book Now
          </a>
          <button
            className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/10 text-white lg:hidden"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            onClick={() => setOpen((current) => !current)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <div
        className={`glass mx-auto mt-3 max-w-7xl overflow-hidden rounded-[1.5rem] transition-all duration-300 lg:hidden ${
          open ? "max-h-96 opacity-100" : "max-h-0 border-transparent opacity-0"
        }`}
      >
        <div className="grid gap-1 p-3">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="rounded-2xl px-4 py-3 text-sm font-medium text-slate-100 transition hover:bg-white/10"
            >
              {link}
            </a>
          ))}
          <a
            href={whatsappUrl}
            className="glow-button mt-2 rounded-2xl bg-white px-4 py-3 text-center text-sm font-semibold text-slate-950"
          >
            Book Now
          </a>
        </div>
      </div>
    </header>
  );
}
