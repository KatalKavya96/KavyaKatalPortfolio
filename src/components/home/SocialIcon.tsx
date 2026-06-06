import { Code2, Github, Globe2, Linkedin, Mail, Trophy, Twitter } from "lucide-react";
import type { Social } from "@/data/socials";
import { cn } from "@/lib/utils";

type SocialIconProps = {
  icon: Social["icon"];
  className?: string;
};

export function SocialIcon({ icon, className }: SocialIconProps) {
  const classes = cn("h-5 w-5", className);

  if (icon === "github") return <Github className={classes} aria-hidden="true" />;
  if (icon === "linkedin") return <Linkedin className={classes} aria-hidden="true" />;
  if (icon === "twitter") return <Twitter className={classes} aria-hidden="true" />;
  if (icon === "globe") return <Globe2 className={classes} aria-hidden="true" />;
  if (icon === "mail") return <Mail className={classes} aria-hidden="true" />;
  if (icon === "leetcode") return <Trophy className={classes} aria-hidden="true" />;
  return <Code2 className={classes} aria-hidden="true" />;
}
