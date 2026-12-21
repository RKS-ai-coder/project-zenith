import { SectionEyebrow } from "@/components/ui/SectionHeader";
import { ACHIEVEMENTS } from "@/data/achievements";
import { AchievementCardInner } from "./AchievementCorridor";

export { default as AchievementCorridor, AchievementCardInner } from "./AchievementCorridor";
export { default as SiliconVaultGate } from "./SiliconVaultGate";

export default function Achievements() {
  return (
    <div id="achievements" className="mt-24 scroll-mt-24">
      <div className="mb-12">
        <SectionEyebrow index="05" eyebrow="ACHIEVEMENTS" />
        <div className="mt-6 flex items-stretch gap-4 sm:gap-5">
          <span
            aria-hidden="true"
            className="w-[3px] shrink-0 rounded-full bg-gradient-to-b from-[#ffc93c] via-[#4a73ff] to-transparent"
          />
          <h2 className="font-display text-4xl font-bold tracking-[-0.03em] text-[#f4f7fa] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.04]">
            Club Milestones &amp; Honours
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 min-[600px]:grid-cols-2 min-[900px]:grid-cols-3">
        {ACHIEVEMENTS.map((item) => (
          <article
            key={item.id}
            className={`rounded-[24px] p-6 ${
              item.theme === "cobalt"
                ? "border border-[#8fb8ff]/35 bg-[#2f5bff] text-white"
                : item.theme === "gold"
                  ? "border border-[#ffe28a]/70 bg-[#ffc93c] text-[#0b1020]"
                  : "border border-[#8fb8ff]/45 bg-[#f1f5ff] text-[#0b1020]"
            }`}
          >
            <AchievementCardInner item={item} />
          </article>
        ))}
      </div>
    </div>
  );
}
