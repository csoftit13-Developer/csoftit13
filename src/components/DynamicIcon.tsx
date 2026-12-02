import {
  Award,
  BookOpen,
  CheckCircle2,
  Code2,
  Compass,
  Cpu,
  Database,
  FileSpreadsheet,
  Globe,
  GraduationCap,
  Layers,
  Layout,
  Linkedin,
  Link2,
  Mail,
  Network,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Terminal,
  Wrench,
} from "lucide-react";

const ICON_MAP = {
  Globe,
  Code2,
  Layers,
  Network,
  Database,
  Sparkles,
  Smartphone,
  GraduationCap,
  ShieldCheck,
  Layout,
  Server,
  Compass,
  FileSpreadsheet,
  Linkedin,
  Mail,
  Link2,
  CheckCircle2,
  Award,
  BookOpen,
  Cpu,
  Terminal,
  Wrench,
} as const;

export type IconName = keyof typeof ICON_MAP;

export function DynamicIcon({
  name,
  className = "w-5 h-5",
}: {
  name: string;
  className?: string;
}) {
  const Component =
    ICON_MAP[(name as IconName) in ICON_MAP ? (name as IconName) : "Code2"];
  return <Component className={className} aria-hidden="true" />;
}
