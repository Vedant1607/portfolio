import type { ProjectVisual as ProjectVisualId } from "@/data/projects";

type ProjectVisualProps = {
  visual: ProjectVisualId;
  featured?: boolean;
  archived?: boolean;
};

function NetworkMotif() {
  return (
    <svg viewBox="0 0 480 320" className="absolute inset-0 size-full" fill="none">
      <path
        d="M70 218 154 112l92 68 80-104 88 82M154 112l35 132 57-64 49 96 31-200M70 218l119 26 127-58 98-28"
        stroke="rgb(103 232 249 / 0.3)"
        strokeWidth="1"
      />
      <path
        d="m154 112 116-38m-81 170 143-74m-143 74 93 46"
        stroke="rgb(167 139 250 / 0.3)"
        strokeDasharray="3 6"
        strokeWidth="1"
      />
      <circle cx="70" cy="218" r="5" fill="#0b1119" stroke="#67e8f9" />
      <circle cx="154" cy="112" r="7" fill="#0b1119" stroke="#a78bfa" />
      <circle cx="189" cy="244" r="4" fill="#67e8f9" />
      <circle cx="246" cy="180" r="8" fill="#0b1119" stroke="#67e8f9" />
      <circle cx="270" cy="74" r="4" fill="#a78bfa" />
      <circle cx="295" cy="276" r="5" fill="#0b1119" stroke="#a78bfa" />
      <circle cx="326" cy="76" r="6" fill="#0b1119" stroke="#67e8f9" />
      <circle cx="414" cy="158" r="5" fill="#67e8f9" />
    </svg>
  );
}

function InterviewMotif() {
  return (
    <div className="absolute inset-[14%_13%] border border-violet-300/30 bg-[#0b0b14]/80 p-3">
      <div className="flex items-center gap-2 border-b border-white/10 pb-2">
        <span className="size-2 rounded-full bg-violet-300/70" />
        <span className="h-1.5 w-2/5 bg-white/15" />
      </div>
      <div className="mt-3 space-y-2.5">
        <div className="h-1.5 w-4/5 bg-slate-400/30" />
        <div className="h-1.5 w-3/5 bg-slate-500/20" />
        <div className="grid grid-cols-[1fr_1fr] gap-2 pt-1">
          <div className="space-y-1.5 border border-white/10 p-2">
            <span className="block h-1 w-4/5 bg-violet-300/50" />
            <span className="block h-1 w-3/5 bg-white/15" />
          </div>
          <div className="space-y-1.5 border border-white/10 p-2">
            <span className="block h-1 w-3/4 bg-cyan-300/50" />
            <span className="block h-1 w-1/2 bg-white/15" />
          </div>
        </div>
        <div className="flex items-center gap-2 pt-1">
          <span className="h-1.5 w-1/4 bg-white/15" />
          <span className="h-1.5 flex-1 bg-slate-800">
            <span className="block h-full w-2/3 bg-violet-300/70" />
          </span>
        </div>
      </div>
    </div>
  );
}

function ChatMotif() {
  return (
    <>
      <svg viewBox="0 0 240 160" className="absolute inset-0 size-full" fill="none">
        <path
          d="M50 48c28 0 28 64 58 64s30-64 60-64"
          stroke="rgb(103 232 249 / 0.4)"
          strokeWidth="1.5"
        />
      </svg>
      <div className="absolute left-[12%] top-[21%] h-7 w-12 rounded-sm border border-cyan-300/35 bg-cyan-300/[0.06] sm:h-8 sm:w-14">
        <span className="absolute left-2 top-2 h-1 w-6 bg-cyan-200/40" />
        <span className="absolute left-2 top-4 h-1 w-4 bg-cyan-200/20" />
      </div>
      <div className="absolute right-[12%] top-[53%] h-7 w-12 rounded-sm border border-violet-300/35 bg-violet-300/[0.06] sm:h-8 sm:w-14">
        <span className="absolute left-2 top-2 h-1 w-5 bg-violet-200/40" />
        <span className="absolute left-2 top-4 h-1 w-7 bg-violet-200/20" />
      </div>
      <span className="absolute left-1/2 top-[68%] size-2 rounded-full bg-cyan-300/80 shadow-[0_0_10px_rgb(103_232_249_/_0.25)]" />
    </>
  );
}

function CodeReviewMotif() {
  return (
    <div className="absolute inset-[14%_10%] border border-cyan-300/25 bg-[#090d14]/85 p-2.5 sm:p-3">
      <div className="flex items-center gap-1.5 border-b border-white/10 pb-2">
        <span className="size-1.5 rounded-full bg-slate-500/50" />
        <span className="size-1.5 rounded-full bg-slate-500/50" />
        <span className="ml-1 h-1 w-1/3 bg-white/15" />
      </div>
      <div className="mt-2.5 grid grid-cols-[1fr_auto] gap-2">
        <div className="space-y-2">
          <div className="h-1 w-4/5 bg-violet-300/40" />
          <div className="h-1 w-3/5 bg-slate-400/30" />
          <div className="h-1 w-2/3 bg-cyan-300/45" />
          <div className="h-1 w-1/2 bg-slate-400/20" />
          <div className="h-1 w-3/4 bg-violet-300/30" />
        </div>
        <div className="flex flex-col justify-between border-l border-white/10 pl-2">
          <span className="size-2 rounded-full border border-cyan-300/60" />
          <span className="size-2 rounded-full border border-violet-300/60" />
          <span className="size-2 rounded-full border border-slate-400/50" />
        </div>
      </div>
    </div>
  );
}

function TerminalMotif() {
  return (
    <div className="absolute inset-[14%_10%] border border-emerald-300/25 bg-[#080e0c]/90 p-2.5 sm:p-3">
      <div className="flex items-center gap-1.5 border-b border-white/10 pb-2">
        <span className="size-1.5 rounded-full bg-emerald-300/55" />
        <span className="size-1.5 rounded-full bg-slate-500/40" />
        <span className="ml-1 h-1 w-1/3 bg-white/15" />
      </div>
      <div className="mt-2.5 space-y-2">
        {["w-4/5", "w-3/5", "w-2/3"].map((width, index) => (
          <div key={width} className="flex items-center gap-2">
            <span
              className={`size-2 shrink-0 border ${
                index === 0 ? "border-emerald-300/60 bg-emerald-300/20" : "border-slate-500/50"
              }`}
            />
            <span
              className={`h-1 ${width} ${
                index === 0 ? "bg-emerald-100/40" : "bg-emerald-100/20"
              }`}
            />
          </div>
        ))}
      </div>
      <span className="absolute bottom-2.5 right-3 font-mono text-[8px] text-emerald-200/50">↵</span>
    </div>
  );
}

function VaultMotif() {
  return (
    <>
      <div className="absolute left-1/2 top-1/2 flex h-[68%] w-[42%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center border border-dashed border-slate-300/25 bg-slate-500/[0.04]">
        <span className="size-5 rounded-full border border-slate-300/35" />
        <span className="mt-2 h-2 w-9 rounded-t-full border border-slate-300/30" />
        <span className="mt-3 h-px w-2/3 bg-slate-300/20" />
        <span className="mt-2 h-px w-1/2 bg-slate-300/15" />
      </div>
      <svg viewBox="0 0 240 160" className="absolute inset-0 size-full" fill="none">
        <path d="M38 80h42m80 0h42" stroke="rgb(148 163 184 / 0.3)" strokeDasharray="4 5" />
        <path d="m112 73 8 14 8-14" stroke="rgb(148 163 184 / 0.45)" strokeWidth="1.5" />
      </svg>
      <span className="absolute bottom-2 right-2 border border-dashed border-slate-300/25 px-1.5 py-0.5 font-mono text-[7px] uppercase tracking-[0.12em] text-slate-400/60">
        Archived
      </span>
    </>
  );
}

export function ProjectVisual({ visual, featured = false, archived = false }: ProjectVisualProps) {
  const size = featured
    ? "min-h-44 sm:min-h-52 md:min-h-full"
    : "h-28 w-full sm:h-32";

  return (
    <div
      aria-hidden="true"
      className={`relative isolate overflow-hidden border bg-[#090b12] ${
        archived ? "border-dashed border-slate-400/20 opacity-65 grayscale-[0.3]" : "border-white/10"
      } ${size} ${featured ? "md:border-y-0 md:border-l-0 md:border-r" : ""}`}
    >
      <div className="absolute inset-0 bg-[linear-gradient(rgb(255_255_255_/_0.025)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255_/_0.025)_1px,transparent_1px)] bg-[size:20px_20px]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgb(7_7_11_/_0.65)_100%)]" />
      <div className="absolute inset-0">
        {visual === "network" && <NetworkMotif />}
        {visual === "interview" && <InterviewMotif />}
        {visual === "chat" && <ChatMotif />}
        {visual === "code-review" && <CodeReviewMotif />}
        {visual === "terminal" && <TerminalMotif />}
        {visual === "vault" && <VaultMotif />}
      </div>
    </div>
  );
}
