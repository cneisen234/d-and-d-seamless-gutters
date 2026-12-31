"use client";

import { useLayoutEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { TOWNS } from "@/data/towns";
import { contact } from "@/lib/contact";
import { CONTACT } from "@/lib/pages";
import { ChoiceBox, TextBox } from "./boxes";
import { Button } from "./button";
import { Form, FormFoot, useForm } from "./form";
import { Message } from "./message";
import { Title } from "./title";
import { takeAlong } from "./use-kept";

/** Where the town's box stood on the screen, on the way to the page of a town just picked. */
let boxTop: number | null = null;

/** The one form on the site. Picking a town opens that town's page around it, and what's typed stays. */
export function ContactForm({ title, town = "" }: { title?: string; town?: string }) {
  const form = useForm(contact, { start: { town } });
  const box = form.box("town");
  const router = useRouter();
  const here = usePathname();
  const { id } = box;

  useLayoutEffect(() => {
    const found = document.getElementById(id);
    if (boxTop === null || !found) return;
    window.scrollBy({ top: found.getBoundingClientRect().top - boxTop, behavior: "instant" });
    found.focus({ preventScroll: true });
    boxTop = null;
  }, [id]);

  function pick(next: string) {
    box.onType(next);
    const to = TOWNS.find(({ name }) => name === next)?.href ?? CONTACT;
    if (to === here) return;
    boxTop = document.getElementById(id)?.getBoundingClientRect().top ?? null;
    takeAlong(to);
    router.push(to, { scroll: false });
  }

  return (
    <div data-form-card>
      {form.done ? (
        <Message arrives title="Your message is sent">
          <p>Thank you for writing.</p>
          <Button look="line" onClick={form.again}>
            Send another
          </Button>
        </Message>
      ) : (
        <>
          {title && <Title>{title}</Title>}
          <Form form={form}>
            <TextBox box={form.box("name")} label="Full Name" fills="name" />
            <TextBox box={form.box("email")} label="Email" />
            <TextBox box={form.box("phone")} label="Phone" />
            <ChoiceBox box={{ ...box, onType: pick }} label="Town" fills="address-level2" help="Pick yours, and this page changes to your town." />
            <ChoiceBox box={form.box("heard")} label="How Did You Hear About Us?" />
            <TextBox box={form.box("message")} label="Comments" help="Please let us know what's on your mind. Have a question for us? Ask away." />
            <FormFoot form={form} sending="Sending…">
              Submit
            </FormFoot>
          </Form>
        </>
      )}
    </div>
  );
}
