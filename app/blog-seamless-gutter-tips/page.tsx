import type { Metadata } from "next";
import { Message } from "@/components/message";
import { Page } from "@/components/page";
import { NewestPost, Posts } from "@/components/posts";
import { Section } from "@/components/section";
import { PageTitle } from "@/components/title";
import { postsNow } from "@/data/posts";

export const metadata: Metadata = {
  title: "Seamless Gutter Tips for Northern Michigan",
  description: "Gutter tips for homeowners in Lewiston, Hubbard Lake, Alpena and across Northern Michigan: ice dams, snow bars, leaf guards, cabin winterizing and more.",
};

export default async function BlogPage() {
  const [newest, ...others] = await postsNow();
  return (
    <Page>
      <Section tone="page" spout={others.length ? "right" : "left"}>
        <PageTitle>
          Expert Seamless Gutter Tips <span>For Mio & Northern Michigan Properties</span>
        </PageTitle>
        {newest ? <NewestPost post={newest} /> : <Message title="There's nothing here yet" />}
      </Section>
      {others.length > 0 && (
        <Section tone="wall" spout="left">
          <Posts posts={others} />
        </Section>
      )}
    </Page>
  );
}
