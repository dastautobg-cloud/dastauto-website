const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, Phone, X } from "lucide-react";
import { contact } from "./siteData";

const links = [
  { label: "Начало", path: "/" },
  { label: "Услуги", path: "/uslugi" },
  { label: "Галерия", path: "/galeriya" },
  { label: "За нас", path: "/za-nas" },
  { label: "Контакти", path: "/kontakti" },
];

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const progressRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    setOpen(false);
    window.scrollTo({ top: 0 });
  }, [location.pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/70 backdrop-blur-2xl">
      <div ref={progressRef} className="h-0.5 origin-left bg-primary transition-transform" style={{ transform: "scaleX(0)" }} />
      <nav className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-4 lg:px-10">
        <Link to="/" className="group flex items-center gap-3">
          <img src="/images/logo-white.webp" width="256" height="256" alt="" className="h-14 w-auto object-contain" />
          <span className="font-heading text-sm font-black uppercase tracking-[-0.04em] text-foreground">DastAuto</span>
        </Link>
        <div className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`font-mono text-xs uppercase transition hover:text-primary ${location.pathname === link.path ? "text-primary" : "text-muted-foreground"}`}
            >
              {link.label}
            </Link>
          ))}
        </div>
        <a href={`tel:${contact.phoneHref}`} className="hidden min-h-12 items-center gap-2 rounded-full bg-primary px-5 font-mono text-xs font-bold uppercase text-primary-foreground transition hover:scale-105 lg:flex">
          <Phone className="h-4 w-4" /> Обади се
        </a>
        <button onClick={() => setOpen(!open)} className="grid h-12 w-12 place-items-center rounded-full border border-border lg:hidden" aria-label="Меню" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <div className="border-t border-border bg-background px-5 py-5 lg:hidden">
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`block py-3 font-mono text-sm ${location.pathname === link.path ? "text-primary" : "text-muted-foreground"}`}
            >
              {link.label}
            </Link>
          ))}
          <a href={`tel:${contact.phoneHref}`} className="mt-4 flex items-center gap-2 font-mono text-sm text-primary">
            <Phone className="h-4 w-4" /> {contact.phone}
          </a>
        </div>
      )}
    </header>
  );
}
