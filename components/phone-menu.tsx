"use client";

import { useEffect, useState, type CSSProperties } from "react";
import type { Link, MenuItem } from "@/lib/pages";
import { ButtonLink } from "./button";
import { Logo } from "./logo";
import { MenuButton } from "./menu-button";
import { CategoryButton, CategoryLinks, MenuLink } from "./menu-link";
import { useDialog } from "./use-dialog";

// Opening a category, and closing it backward. The times are the ones in app/frame.css.
const NEXT = {
  fading: { then: "sliding", after: 300 },
  sliding: { then: "open", after: 380 },
  hiding: { then: "back", after: 240 },
  back: { then: null, after: 380 },
} as const;

type Step = keyof typeof NEXT | "open";
/** `needs`: how tall it is with its links, so they never cover what's under the menu. */
type Opened = { label: string; fromTop: number; needs: number; step: Step };

const LESS_MOTION = "(prefers-reduced-motion: reduce)";

function useCategory() {
  const [opened, setOpened] = useState<Opened | null>(null);

  useEffect(() => {
    if (!opened || opened.step === "open") return;
    const { then, after } = NEXT[opened.step];
    const timer = setTimeout(() => setOpened(then && { ...opened, step: then }), matchMedia(LESS_MOTION).matches ? 0 : after);
    return () => clearTimeout(timer);
  }, [opened]);

  return {
    opened,
    reset: () => setOpened(null),
    press(label: string, button: HTMLElement) {
      const item = button.parentElement;
      const links = button.nextElementSibling;
      if (!opened) setOpened({ label, fromTop: item?.offsetTop ?? 0, needs: button.offsetHeight + (links?.scrollHeight ?? 0), step: "fading" });
      else if (opened.step === "open") setOpened({ ...opened, step: "hiding" });
    },
  };
}

type Shown = { menu: MenuItem[]; button: Link | null; open: boolean; onClose: () => void; here: string };

export function PhoneMenu({ menu, button, open, onClose, here }: Shown) {
  const { opened, press, reset } = useCategory();
  const close = () => {
    reset();
    onClose();
  };
  const dialog = useDialog(open, close);

  const atTop = opened && opened.step !== "fading" && opened.step !== "back";

  return (
    <dialog {...dialog} aria-label="Menu" aria-modal="true" data-phone-menu data-phone-only>
      <div data-bar>
        <Logo onClick={close} />
        <MenuButton does="close" onClick={close} />
      </div>
      <nav aria-label="Menu">
        <ul data-phone-links style={{ minHeight: opened?.needs }}>
          {menu.map((item) => {
            if (item.kind === "link") {
              return (
                <li key={item.link.href} data-away={opened !== null}>
                  <MenuLink link={item.link} here={here} onClick={close} />
                </li>
              );
            }
            const mine = opened?.label === item.label;
            const shown = mine && opened.step === "open";
            return (
              <li key={item.label} data-category data-away={opened !== null && !mine} data-top={mine && atTop} style={{ "--from-top": mine ? opened.fromTop : 0 } as CSSProperties}>
                <CategoryButton item={item} here={here} open={shown} onClick={(e) => press(item.label, e.currentTarget)} />
                <CategoryLinks item={item} here={here} shown={shown} onClick={close} />
              </li>
            );
          })}
        </ul>
      </nav>
      {button && (
        <div data-phone-main>
          <ButtonLink look="main" href={button.href} onClick={close}>
            {button.label}
          </ButtonLink>
        </div>
      )}
    </dialog>
  );
}
