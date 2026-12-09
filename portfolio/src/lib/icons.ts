import type { ComponentType, SVGProps } from "react";
import { Sparkles } from "lucide-react";
import {
  SiClerk,
  SiCursor,
  SiDocker,
  SiDotnet,
  SiDrizzle,
  SiFirebase,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiGooglecloud,
  SiLaravel,
  SiLinux,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPhp,
  SiPostgresql,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTrpc,
  SiTurborepo,
  SiTypescript,
  SiVercel,
  SiVuedotjs,
} from "@icons-pack/react-simple-icons";
import type { SkillIcon } from "@/data/site";

type IconComponent = ComponentType<
  SVGProps<SVGSVGElement> & { size?: number | string; color?: string; title?: string }
>;

const map: Record<SkillIcon, IconComponent> = {
  laravel: SiLaravel,
  php: SiPhp,
  nextdotjs: SiNextdotjs,
  react: SiReact,
  vuedotjs: SiVuedotjs,
  nodedotjs: SiNodedotjs,
  dotnet: SiDotnet,
  trpc: SiTrpc,
  postgresql: SiPostgresql,
  mysql: SiMysql,
  docker: SiDocker,
  googlecloud: SiGooglecloud,
  firebase: SiFirebase,
  github: SiGithub,
  githubactions: SiGithubactions,
  linux: SiLinux,
  vercel: SiVercel,
  supabase: SiSupabase,
  openai: Sparkles as IconComponent,
  cursor: SiCursor,
  git: SiGit,
  tailwindcss: SiTailwindcss,
  typescript: SiTypescript,
  clerk: SiClerk,
  turborepo: SiTurborepo,
  drizzle: SiDrizzle,
};

export function getSkillIcon(key: SkillIcon): IconComponent {
  return map[key];
}
