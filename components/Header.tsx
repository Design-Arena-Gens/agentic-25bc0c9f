"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { navigation, socialLinks } from "@/content/data/site";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { Dialog } from "@headlessui/react";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 16);
    handler();
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <motion.header
      className={
        "sticky top-0 z-50 mx-auto flex w-full max-w-6xl items-center justify-between rounded-full px-6 py-4 transition-colors" +
        (scrolled ? " bg-slate-900/80 backdrop-blur-xl" : " bg-transparent")
      }
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <Link href="#top" className="font-display text-lg font-semibold text-white">
        Ava Morgan
      </Link>
      <nav className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
        {navigation.map((item) => (
          <Link key={item.name} href={item.href} className="transition hover:text-white">
            {item.name}
          </Link>
        ))}
      </nav>
      <div className="hidden items-center gap-4 md:flex">
        {socialLinks.map((item) => (
          <Link key={item.name} href={item.href} className="text-sm text-slate-400 transition hover:text-white">
            {item.name}
          </Link>
        ))}
      </div>
      <button className="md:hidden" onClick={() => setOpen(true)} aria-label="Open menu">
        <Bars3Icon className="h-6 w-6" />
      </button>
      <Dialog open={open} onClose={setOpen} className="relative z-50 md:hidden">
        <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
        <Dialog.Panel className="fixed inset-y-0 right-0 w-72 bg-slate-900/95 p-6 backdrop-blur-xl">
          <div className="flex items-center justify-between">
            <Dialog.Title className="font-display text-white">Ava Morgan</Dialog.Title>
            <button onClick={() => setOpen(false)} aria-label="Close menu">
              <XMarkIcon className="h-6 w-6" />
            </button>
          </div>
          <div className="mt-8 flex flex-col gap-4 text-sm text-slate-200">
            {navigation.map((item) => (
              <Link key={item.name} href={item.href} onClick={() => setOpen(false)}>
                {item.name}
              </Link>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3 text-sm text-slate-400">
            {socialLinks.map((item) => (
              <Link key={item.name} href={item.href} className="transition hover:text-white">
                {item.name}
              </Link>
            ))}
          </div>
        </Dialog.Panel>
      </Dialog>
    </motion.header>
  );
}
