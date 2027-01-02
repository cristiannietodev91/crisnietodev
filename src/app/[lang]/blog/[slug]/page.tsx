import React from "react";
import { client } from "@/lib/contentful/client";
import { TypePageBlogPostSkeleton } from "@/types";
import { notFound } from "next/navigation";
import Post from "@/components/post/Post";
import { Metadata } from "next";
import { LOCALES, isLocale, metadataAlternates } from "@/lib/locale";

type Props = {
  params: {
    lang: string;
    slug: string;
  };
};

export function generateMetadata({ params }: Props): Metadata {
  if (!isLocale(params.lang)) {
    return {};
  }
  return {
    alternates: metadataAlternates(params.lang, `/blog/${params.slug}`),
  };
}

export async function generateStaticParams() {
  if (!client) {
    return [];
  }

  const res = await client.withoutLinkResolution.getEntries<TypePageBlogPostSkeleton>({
    content_type: "pageBlogPost",
  });

  const slugs = res.items.map((item) => item.fields.slug);
  return LOCALES.flatMap((lang) => slugs.map((slug) => ({ lang, slug })));
}

async function getPost({ params: { slug } }: Props) {
  if (!client) {
    return null;
  }

  const res = await client.withoutUnresolvableLinks.getEntries<TypePageBlogPostSkeleton>({
    content_type: "pageBlogPost",
    "fields.slug": slug,
  });

  if (!res || !res.items || !res.items.length) {
    return null;
  }

  return res.items[0];
}

export default async function PagePost(props: Props) {
  if (!isLocale(props.params.lang)) {
    return notFound();
  }

  let post = await getPost(props);

  if (!post) {
    return notFound();
  }

  post = {
    ...post,
    fields: {
      ...post.fields,
      relatedBlogPosts: [],
    },
  };

  return <Post post={post}></Post>;
}
