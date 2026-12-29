export default function SectionDivider({ tone = "teal" }) {
  const toneVar =
    tone === "violet"
      ? "var(--accent-violet)"
      : tone === "cyan"
        ? "var(--accent-cyan)"
        : "var(--accent-primary)";

  return (
    <div
      aria-hidden="true"
      className="relative flex w-full justify-center py-1"
    >
      <div
        className="h-px w-3/4 max-w-4xl opacity-65"
        style={{
          backgroundImage: `linear-gradient(to right, transparent, ${toneVar}, transparent)`,
        }}
      />
    </div>
  );
}
