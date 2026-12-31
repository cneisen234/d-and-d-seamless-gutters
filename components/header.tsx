"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import type { Link, MenuItem } from "@/lib/pages";
import { ButtonLink } from "./button";
import { Logo } from "./logo";
import { MenuButton } from "./menu-button";
import { CategoryButton, CategoryLinks, MenuLink, type Category } from "./menu-link";
import { MAIN } from "./page";
import { PhoneMenu } from "./phone-menu";

function WideCategory({ item, here }: { item: Category; here: string }) {
  const [open, setOpen] = useState(false);
  const all = useRef<HTMLLIElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const outside = (e: Event) => {
      if (!all.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [open]);

  return (
    <li
      ref={all}
      data-category
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !open) return;
        setOpen(false);
        button.current?.focus();
      }}
    >
      <CategoryButton ref={button} item={item} here={here} open={open} onClick={() => setOpen(!open)} />
      {open && <CategoryLinks item={item} here={here} onClick={() => setOpen(false)} />}
    </li>
  );
}

export function Header({ menu, button }: { menu: MenuItem[]; button: Link | null }) {
  const here = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header data-header>
      <a href={`#${MAIN}`} data-skip>
        Skip to content
      </a>
      <div data-bar>
        <Logo />
        <nav aria-label="Main" data-wide-only>
          <ul data-menu>
            {menu.map((item) =>
              item.kind === "category" ? (
                <WideCategory key={item.label} item={item} here={here} />
              ) : (
                <li key={item.link.href}>
                  <MenuLink link={item.link} here={here} />
                </li>
              ),
            )}
          </ul>
        </nav>
        {button && (
          <div data-wide-only>
            <ButtonLink look="main" href={button.href}>{button.label}</ButtonLink>
          </div>
        )}
        <div data-phone-only>
          <MenuButton does="open" onClick={() => setOpen(true)} />
        </div>
      </div>
      <PhoneMenu menu={menu} button={button} open={open} onClose={() => setOpen(false)} here={here} />
    </header>
  );
}
