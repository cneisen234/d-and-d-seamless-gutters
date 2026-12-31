"use client";

import { useEffect, useTransition } from "react";
import { Button } from "@/components/button";
import { Message } from "@/components/message";
import { Page } from "@/components/page";

export default function PageError({ error, retry }: { error: unknown; retry: () => void }) {
  const [trying, start] = useTransition();

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Page>
      <Message isPage arrives title="This page didn’t load">
        <p>Please try again in a moment.</p>
        <Button look="main" off={trying} onClick={() => start(retry)}>
          {trying ? "Trying…" : "Try again"}
        </Button>
      </Message>
    </Page>
  );
}
