import { TypePageBlogPostSkeleton } from "@/types";
import { client } from "@/lib/contentful/client";
import ListPosts from "@/components/post/ListPosts";
import { Metadata } from "next";
import { getDictionary } from "@/lib/dictionary";
import { isLocale, metadataAlternates } from "@/lib/locale";

type Props = {
  params: { lang: string };
};

export function generateMetadata({ params }: Props): Metadata {
  if (!isLocale(params.lang)) {
    return {};
  }
  return {
    alternates: metadataAlternates(params.lang, "/blog"),
  };
}

export default async function Blog() {
  if (!client) {
    return <ListPosts entries={[]}></ListPosts>;
  }

  const res = await client.withoutUnresolvableLinks.getEntries<TypePageBlogPostSkeleton>({
    content_type: "pageBlogPost",
  });

  const items = res.items.map((item) => {
    return {
      ...item,
      fields: {
        ...item.fields,
        relatedBlogPosts: [],
      },
    };
  });

  return <ListPosts entries={items}></ListPosts>;
}
