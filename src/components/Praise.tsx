/** "Alhamdulillah" in Arabic, with its English meaning, shown above the thank-you on order confirmations. */
export function Praise() {
  return (
    <div className="mb-8">
      <p lang="ar" dir="rtl" className="quran text-4xl leading-[1.6] sm:text-5xl">
        الْحَمْدُ لِلَّهِ
      </p>
      <p className="eyebrow eyebrow-gold mt-1 !tracking-[0.34em]">Praise be to God</p>
    </div>
  );
}
