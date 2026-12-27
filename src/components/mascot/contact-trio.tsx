"use client";

import { Bubble } from "@/components/mascot/bubble";
import { Mascot } from "@/components/mascot/mascot";
import { StoryMascot, useStoryTogether } from "@/components/mascot/story";

// Boxi waits here. Kiki and Pochi join when the glider lands.
export function ContactTrio({ className }: { className?: string }) {
  const together = useStoryTogether();

  return (
    <div aria-hidden className={className}>
      <Bubble visible={together}>Thank you for visiting.</Bubble>
      <Mascot name="boxi" mood={together ? "happy" : "default"} className="w-24 xl:w-28" />
      <StoryMascot slot="contactKiki" name="kiki" mood="happy" className="w-24 xl:w-28" />
      <StoryMascot slot="contactPochi" name="pochi" mood="happy" className="w-24 xl:w-28" />
    </div>
  );
}
