/**
 * Praise at the top of the order pages.
 * Default: "Alhamdulillah" (successful orders).
 * "always": "Alhamdulillah 'ala kulli hal" (pending, failed or not-found pages).
 */
export function Praise({ variant = "default" }: { variant?: "default" | "always" }) {
  const always = variant === "always";
  return (
    <div className="mb-8">
      <p lang="ar" dir="rtl" className="quran text-4xl leading-[1.6] sm:text-5xl">
        {always ? "الْحَمْدُ لِلَّهِ عَلَى كُلِّ حَالٍ" : "الْحَمْدُ لِلَّهِ"}
      </p>
      <p className="eyebrow eyebrow-gold mt-1 !tracking-[0.34em]">
        {always ? "Praise be to God at all times" : "Praise be to God"}
      </p>
    </div>
  );
}
