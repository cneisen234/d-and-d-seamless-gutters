import type { Metadata } from "next";
import { ButtonLink } from "@/components/button";
import { Message } from "@/components/message";
import { Page } from "@/components/page";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Page>
      <Message isPage title="Page not found">
        <p>The page may have moved, or the address has a typo.</p>
        <ButtonLink look="main" href="/">Go to the home page</ButtonLink>
      </Message>
    </Page>
  );
}
