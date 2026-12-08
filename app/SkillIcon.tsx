import {
  siCodeigniter,
  siGit,
  siLaravel,
  siMysql,
  siNextdotjs,
  siNumpy,
  siPandas,
  siPhp,
  siPython,
  siReact,
  type SimpleIcon,
} from "simple-icons";
import {
  BarChart3,
  Brain,
  Database,
  PenLine,
  PieChart,
  Sparkles,
  Target,
  Webhook,
  type LucideIcon,
} from "lucide-react";

/** Brand logos from simple-icons (CC0). Very dark brand colours switch to white in dark mode. */
const brand: Record<string, { icon: SimpleIcon; darkInvert?: boolean }> = {
  PHP: { icon: siPhp },
  Laravel: { icon: siLaravel },
  CodeIgniter: { icon: siCodeigniter },
  "Next.js": { icon: siNextdotjs, darkInvert: true },
  React: { icon: siReact },
  MySQL: { icon: siMysql },
  Git: { icon: siGit },
  Python: { icon: siPython },
  Pandas: { icon: siPandas, darkInvert: true },
  NumPy: { icon: siNumpy, darkInvert: true },
};

/** Adobe apps are not in simple-icons, so they get the familiar two-letter tile. */
const adobe: Record<string, { label: string; bg: string; fg: string }> = {
  Illustrator: { label: "Ai", bg: "#330000", fg: "#FF9A00" },
  Photoshop: { label: "Ps", bg: "#001E36", fg: "#31A8FF" },
  "Premiere Pro": { label: "Pr", bg: "#00005B", fg: "#9999FF" },
  "After Effects": { label: "Ae", bg: "#00005B", fg: "#9999FF" },
};

/** Concepts and tools without a usable logo fall back to a coloured line icon. */
const generic: Record<string, { icon: LucideIcon; color: string }> = {
  "REST API": { icon: Webhook, color: "#0EA5E9" },
  "Machine Learning": { icon: Brain, color: "#8B5CF6" },
  "Recommendation Systems": { icon: Sparkles, color: "#D946EF" },
  Tableau: { icon: BarChart3, color: "#E97627" },
  "Looker Studio": { icon: PieChart, color: "#4285F4" },
  SQL: { icon: Database, color: "#0284C7" },
  "Content Strategy": { icon: Target, color: "#F43F5E" },
  Copywriting: { icon: PenLine, color: "#F59E0B" },
};

export function SkillIcon({ name, size = 16 }: { name: string; size?: number }) {
  const b = brand[name];
  if (b) {
    return (
      <svg
        role="img"
        aria-hidden="true"
        viewBox="0 0 24 24"
        width={size}
        height={size}
        className={b.darkInvert ? "shrink-0 dark:fill-white!" : "shrink-0"}
        style={{ fill: `#${b.icon.hex}` }}
      >
        <path d={b.icon.path} />
      </svg>
    );
  }
  const a = adobe[name];
  if (a) {
    return (
      <span
        aria-hidden="true"
        className="grid shrink-0 place-items-center rounded-[4px] font-bold leading-none"
        style={{ width: size, height: size, background: a.bg, color: a.fg, fontSize: size * 0.55 }}
      >
        {a.label}
      </span>
    );
  }
  const g = generic[name];
  if (g) {
    const Icon = g.icon;
    return <Icon aria-hidden="true" size={size} strokeWidth={2.25} className="shrink-0" style={{ color: g.color }} />;
  }
  return null;
}
