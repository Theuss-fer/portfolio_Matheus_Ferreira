"use client";

import Link from "next/link";

const links = [
  {
    name: "Projetos",
    href: "#projects",
  },
  {
    name: "Stack",
    href: "#stack",
  },
  {
    name: "Sobre",
    href: "#about",
  },
  {
    name: "Contato",
    href: "#contact",
  },
];

export function Navbar() {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-black/40 backdrop-blur-xl">
      <div className="container-custom">
        <div className="flex h-20 items-center justify-between">
          {/* LOGO */}
          <Link
            href="/"
            className="text-xl font-semibold tracking-tight text-white"
          >
            Matheus Ferreira 
          </Link>

          {/* LINKS */}
          <nav className="hidden items-center gap-8 md:flex">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm text-zinc-400 transition hover:text-white"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* BUTTON */}
          <a
            href="https://github.com/Theuss-fer"
            target="_blank"
            className="rounded-2xl border border-white/10 bg-white/5 px-5 py-2 text-sm font-medium text-white transition hover:bg-white/10"
          >
            GitHub
          </a>
        </div>
      </div>
    </header>
  );
}