import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CallForQuote } from "@/components/call-for-quote";
import { Page } from "@/components/page";
import { PostDay, Posts } from "@/components/posts";
import { RoofPhoto } from "@/components/roof-photo";
import { Section } from "@/components/section";
import { PageTitle, Title } from "@/components/title";
import { Written } from "@/components/written";
import { postsNow } from "@/data/posts";

type Asked = { params: Promise<{ slug: string }> };

const OTHERS = 3;

async function asked({ params }: Asked) {
  const { slug } = await params;
  const posts = await postsNow();
  const post = posts.find((p) => p.slug === slug) ?? notFound();
  return { post, others: posts.filter((p) => p !== post).slice(0, OTHERS) };
}

export async function generateMetadata(props: Asked): Promise<Metadata> {
  const { title, summary } = (await asked(props)).post;
  return { title, description: summary };
}

export const generateStaticParams = async () => (await postsNow()).map(({ slug }) => ({ slug }));

export default async function PostPage(props: Asked) {
  const { post, others } = await asked(props);
  const { title, day, photo, html } = post;
  return (
    <Page>
      <Section tone="page" spout="right">
        <div className="beside items-center">
          <div className="stack">
            <PageTitle>{title}</PageTitle>
            <PostDay day={day} />
          </div>
          {photo && <RoofPhoto photo={photo} shape={4 / 3} />}
        </div>
      </Section>
      <Section tone="wall" spout="left">
        <Written html={html} />
      </Section>
      {others.length > 0 && (
        <Section tone="page" spout="right">
          <Title>More From the Blog</Title>
          <Posts posts={others} />
        </Section>
      )}
      <Section tone="wall" spout="left">
        <CallForQuote />
      </Section>
    </Page>
  );
}
