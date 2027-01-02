import Hero from "@/components/section/Hero";
import About from "@/components/section/About";
import Experience from "@/components/section/Experience";
import Contact from "@/components/section/Contact";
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
  const messages = getDictionary(params.lang);
  return {
    title: messages.meta.title,
    description: messages.meta.description,
    alternates: metadataAlternates(params.lang, "/"),
  };
}

export default function Home() {
  return (
    <>
      <Hero></Hero>
      <About></About>
      <Experience></Experience>
      <Contact></Contact>
    </>
  );
}
