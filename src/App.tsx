import { useState } from "react";

type Color = {
  name: string;
  value: string;
  note: string;
  text?: "dark" | "light";
};

const colors: Color[] = [
  { name: "Darkness", value: "#17160F", note: "The deepest neutral" },
  { name: "Black Powder", value: "#33332A", note: "Structure and contrast" },
  { name: "Chocolate Chunk", value: "#6A594A", note: "Warm secondary text" },
  { name: "Prune", value: "#6E1D09", note: "Deep brand emphasis" },
  { name: "Orange Wood", value: "#B6481D", note: "Primary action color" },
  { name: "Warm Taupe", value: "#AB937D", note: "A softer natural tone", text: "dark" },
];

const roles = [
  "background/canvas",
  "surface/default",
  "surface/subtle",
  "text/primary",
  "text/secondary",
  "border/default",
  "action/primary",
  "feedback/critical",
];

const lightRoleColors = [
  "#F6F2EC",
  "#FFFFFF",
  "#E5DBD0",
  "#17160F",
  "#6A594A",
  "#AB937D",
  "#B6481D",
  "#6E1D09",
];
const darkRoleColors = [
  "#17160F",
  "#33332A",
  "#17160F",
  "#F6F2EC",
  "#AB937D",
  "#6A594A",
  "#AB937D",
  "#E5DBD0",
];

const typeSpecimens = [
  ["Display", "64 / 72", "Make room for the important.", "text-[64px] leading-[72px]"],
  ["Heading 1", "48 / 56", "Purpose, with presence.", "text-[48px] leading-[56px]"],
  ["Heading 2", "40 / 48", "A natural hierarchy", "text-[40px] leading-[48px]"],
  ["Heading 3", "32 / 40", "Clarity in every detail", "text-[32px] leading-[40px]"],
  ["Heading 4", "24 / 32", "Everything in its place", "text-[24px] leading-[32px]"],
  ["Title", "20 / 28", "A considered starting point", "text-[20px] leading-[28px]"],
];

const spacing = [4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96];

const radii = [
  [0, "Sharp edges"],
  [4, "Controls"],
  [8, "Controls"],
  [12, "Cards & banners"],
  [16, "Cards & banners"],
  [24, "Large surfaces"],
];

function SectionHeading({ number, children }: { number: string; children: React.ReactNode }) {
  return (
    <h2 className="font-semibold text-[32px] leading-[40px] text-[#F6F2EC]">
      {number} / {children}
    </h2>
  );
}

function TokenPanel({
  mode,
  colors,
  active,
  onSelect,
  onCopy,
}: {
  mode: "Light" | "Dark";
  colors: string[];
  active: boolean;
  onSelect: () => void;
  onCopy: (label: string, value: string) => void;
}) {
  const dark = mode === "Dark";
  return (
    <div
      className={`token-panel flex min-w-0 flex-1 flex-col gap-4 rounded-xl p-6 transition-[box-shadow,transform] ${
        dark ? "border border-[#3D3933] bg-[#24221F] text-[#F6F2EC]" : "bg-white text-[#17160F]"
      } ${active ? "ring-2 ring-[#D98B61] ring-offset-2 ring-offset-[#141311]" : ""}`}
      onClick={onSelect}
      role="group"
      aria-label={`${mode} semantic token roles`}
    >
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-[20px] leading-7">{mode}</h3>
        <span
          className={`text-[12px] leading-4 transition-opacity ${active ? "opacity-70" : "opacity-0"}`}
        >
          Selected
        </span>
      </div>
      {roles.map((role, index) => (
        <button
          className="group flex w-full items-center gap-4 text-left text-[14px] leading-5"
          key={role}
          onClick={(event) => {
            event.stopPropagation();
            onCopy(role, colors[index]);
          }}
          title={`Copy ${role}: ${colors[index]}`}
        >
          <span
            className="size-6 shrink-0 rounded transition-transform group-hover:scale-110"
            style={{ backgroundColor: colors[index] }}
          />
          <span>{role}</span>
          <span className="ml-auto font-medium opacity-0 transition-opacity group-hover:opacity-60">
            {colors[index]}
          </span>
        </button>
      ))}
    </div>
  );
}

export default function App() {
  const [copied, setCopied] = useState("");
  const [theme, setTheme] = useState<"Light" | "Dark">("Dark");

  const copyValue = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(`${label} · ${value}`);
      window.setTimeout(() => setCopied(""), 1800);
    } catch {
      setCopied(value);
    }
  };

  return (
    <main className="min-h-screen bg-[#141311] p-5 text-[#F6F2EC] sm:p-8 xl:p-12 [&>div>p]:text-[#C2B5A8] [&_section>p]:text-[#C2B5A8] [&_.type-row>div]:text-[#C2B5A8]">
      <div className="mx-auto flex w-full max-w-[1344px] flex-col gap-8">
        <p className="font-semibold text-[14px] leading-5">EARTH / DESIGN SYSTEM · DARK</p>
        <h1 className="font-semibold text-[40px] leading-[48px] sm:text-[48px] sm:leading-[56px]">
          Grounded in color.
          <br />
          Built for consistency.
        </h1>
        <p className="text-[16px] leading-6 text-[#6A594A]">
          01 — Foundations <span className="mx-4">/</span> Named palette · 4-point rhythm ·
          Typography · Light &amp; dark tokens
        </p>

        <section className="flex flex-col gap-6" aria-labelledby="palette-title">
          <SectionHeading number="01">
            <span id="palette-title">The source palette</span>
          </SectionHeading>
          <p className="text-[16px] leading-6 text-[#6A594A]">
            Six colors. Exact names and hex values from your reference.
          </p>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {colors.map((color) => (
              <button
                key={color.name}
                className={`color-card flex min-h-36 flex-col items-start gap-2 rounded-xl p-6 text-left transition-transform hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B6481D] ${
                  color.text === "dark" ? "text-[#17160F]" : "text-white"
                }`}
                style={{ backgroundColor: color.value }}
                onClick={() => copyValue(color.name, color.value)}
                title={`Copy ${color.value}`}
              >
                <strong className="text-[20px] leading-7">{color.name}</strong>
                <span className="text-[16px] leading-6">{color.value}</span>
                <span className="text-[14px] leading-5">{color.note}</span>
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              ["Ivory", "#F6F2EC"],
              ["White", "#FFFFFF"],
              ["Sand", "#E5DBD0"],
            ].map(([name, value]) => (
              <button
                key={name}
                className="p-4 text-left font-semibold text-[14px] leading-5 text-[#17160F] hover:ring-2 hover:ring-[#B6481D]"
                style={{ backgroundColor: value }}
                onClick={() => copyValue(name, value)}
              >
                {name}&nbsp;&nbsp;{value}
              </button>
            ))}
          </div>
          <p className="text-[14px] leading-5 text-[#6A594A]">
            Supporting neutrals are additions for readable text, layered surfaces, and disabled
            states. The original six colors remain unchanged.
          </p>
        </section>

        <section className="flex flex-col gap-6" aria-labelledby="roles-title">
          <SectionHeading number="02">
            <span id="roles-title">Roles, not raw values</span>
          </SectionHeading>
          <p className="text-[16px] leading-6 text-[#6A594A]">
            Use semantic tokens in UI. Switch Earth · Semantic modes to theme a frame or instance.
          </p>
          <div className="flex flex-col gap-6 md:flex-row">
            <TokenPanel
              mode="Light"
              colors={lightRoleColors}
              active={theme === "Light"}
              onSelect={() => setTheme("Light")}
              onCopy={copyValue}
            />
            <TokenPanel
              mode="Dark"
              colors={darkRoleColors}
              active={theme === "Dark"}
              onSelect={() => setTheme("Dark")}
              onCopy={copyValue}
            />
          </div>
        </section>

        <section className="flex flex-col gap-6" aria-labelledby="type-title">
          <SectionHeading number="03">
            <span id="type-title">A clear type hierarchy</span>
          </SectionHeading>
          <p className="text-[16px] leading-6 text-[#6A594A]">
            Inter · Ten reusable text styles · Font family, weight, size, and line height are
            variable-bound.
          </p>
          <div className="flex flex-col gap-6">
            {typeSpecimens.map(([name, size, sample, className]) => (
              <div
                className="type-row grid items-center gap-4 sm:grid-cols-[192px_1fr] sm:gap-8"
                key={name}
              >
                <div className="text-[14px] leading-5 text-[#6A594A]">
                  <p>{name}</p>
                  <p>{size}</p>
                </div>
                <p className={`font-semibold ${className}`}>{sample}</p>
              </div>
            ))}
            <div className="type-row grid items-center gap-4 sm:grid-cols-[192px_1fr] sm:gap-8">
              <div className="text-[14px] leading-5 text-[#6A594A]">
                <p>Body</p>
                <p>16 / 24</p>
              </div>
              <p className="text-[16px] leading-6">
                Use body text for comfortable reading and clear product communication.
              </p>
            </div>
            <div className="type-row grid items-center gap-4 sm:grid-cols-[192px_1fr] sm:gap-8">
              <div className="text-[14px] leading-5 text-[#6A594A]">
                <p>Body small</p>
                <p>14 / 20</p>
              </div>
              <p className="text-[14px] leading-5">
                Supporting information that stays easy to read.
              </p>
            </div>
            <div className="type-row grid items-center gap-4 sm:grid-cols-[192px_1fr] sm:gap-8">
              <div className="text-[14px] leading-5 text-[#6A594A]">
                <p>Caption</p>
                <p>12 / 16</p>
              </div>
              <p className="font-['Inter:Medium'] text-[12px] font-medium leading-4">
                A little context goes a long way.
              </p>
            </div>
            <div className="type-row grid items-center gap-4 sm:grid-cols-[192px_1fr] sm:gap-8">
              <div className="text-[14px] leading-5 text-[#6A594A]">
                <p>Label</p>
                <p>14 / 20</p>
              </div>
              <p className="font-semibold text-[14px] leading-5">Continue to next step</p>
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-6" aria-labelledby="rhythm-title">
          <SectionHeading number="04">
            <span id="rhythm-title">A rhythm of four</span>
          </SectionHeading>
          <p className="text-[16px] leading-6 text-[#6A594A]">
            Every spacing step is a multiple of 4. Use 8–16 inside controls, 24–32 inside cards, and
            48–96 between sections.
          </p>
          <div className="grid grid-cols-4 gap-6 sm:grid-cols-6 xl:grid-cols-12">
            {spacing.map((space) => (
              <button
                className="flex min-w-0 flex-col items-start gap-3"
                key={space}
                onClick={() => copyValue(`Space ${space}`, `${space}px`)}
              >
                <span
                  className="h-8 max-w-full bg-[#B6481D] transition-opacity hover:opacity-75"
                  style={{ width: `${space}px` }}
                />
                <span className="font-semibold text-[14px] leading-5">{space}</span>
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-6 md:grid-cols-3 xl:grid-cols-6">
            {radii.map(([radius, note]) => (
              <button
                className="flex min-h-28 flex-col items-start gap-4 border border-[#3D3933] bg-[#24221F] p-6 text-left text-[#F6F2EC] transition-colors hover:bg-[#302D28]"
                key={radius}
                style={{ borderRadius: `${radius}px` }}
                onClick={() => copyValue(`Radius ${radius}`, `${radius}px`)}
              >
                <strong className="text-[14px] leading-5">Radius {radius}</strong>
                <span className="text-[14px] leading-5 text-[#C2B5A8]">{note}</span>
              </button>
            ))}
          </div>
          <p className="text-[14px] leading-5 text-[#6A594A]">
            Controls&nbsp; 32 / 40 / 48 px <span className="mx-4">·</span> Borders&nbsp; 1 / 2 px{" "}
            <span className="mx-4">·</span> Pill radius&nbsp; 999 px <span className="mx-4">·</span>{" "}
            Desktop grid&nbsp; 12 columns / 24 px gutter / 48 px margins
          </p>
        </section>

        <section className="flex flex-col gap-6" aria-labelledby="build-title">
          <SectionHeading number="05">
            <span id="build-title">Ready to build with</span>
          </SectionHeading>
          <p className="text-[16px] leading-6 text-[#6A594A]">
            A practical token architecture, not just a visual reference.
          </p>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              [
                "01 · Choose roles",
                "Primitives hold the source colors and number scales. Semantic aliases map those values to interface roles in Light and Dark.",
              ],
              [
                "02 · Use assets",
                "Insert components from local Assets. Change variant properties, edit exposed text, and resize using auto layout.",
              ],
              [
                "03 · Stay consistent",
                "Use Earth text and paint styles. Bind spacing and radius variables instead of typing one-off values. Publish this file to share the library.",
              ],
            ].map(([title, body]) => (
              <article className="rounded-xl border border-[#3D3933] bg-[#24221F] p-6 text-[#F6F2EC]" key={title}>
                <h3 className="mb-3 font-semibold text-[20px] leading-7">{title}</h3>
                <p className="text-[16px] leading-6 text-[#C2B5A8]">{body}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
      <div
        className={`fixed bottom-6 left-1/2 z-10 -translate-x-1/2 rounded-full border border-[#5B5249] bg-[#302D28] px-5 py-3 text-[14px] font-semibold text-white shadow-lg transition-all ${
          copied ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
        }`}
        role="status"
        aria-live="polite"
      >
        Copied {copied}
      </div>
    </main>
  );
}
