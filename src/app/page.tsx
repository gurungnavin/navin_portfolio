import type { Metadata } from "next";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Skills } from "@/components/sections/skills";
import { Works } from "@/components/sections/works";
import { BlogPreview } from "@/components/sections/blog-preview";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/layout/footer";
import { StoryProvider } from "@/components/mascot/story";
import { WorksModalProvider } from "@/components/sections/works-modal-context";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <StoryProvider>
        <main>
          <Hero />
          <About />
          <Skills />
          <WorksModalProvider>
            <Works />
          </WorksModalProvider>
          {siteConfig.showBlog && <BlogPreview />}
          <Contact />
        </main>
      </StoryProvider>
      <Footer />
    </>
  );
}