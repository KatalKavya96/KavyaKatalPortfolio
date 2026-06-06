export type Social = {
  name: string;
  url: string;
  icon: "github" | "linkedin" | "leetcode" | "codeforces" | "twitter" | "globe" | "mail";
  detail?: string;
};

export const socials: Social[] = [
  { name: "GitHub", url: "https://github.com/KatalKavya96", icon: "github", detail: "Open-source work and projects" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/kavya-katal-64260a318/", icon: "linkedin", detail: "Profile, experience, and activity" },
  { name: "LeetCode", url: "https://leetcode.com/u/KavyaKatal96/", icon: "leetcode", detail: "DSA practice and contests" },
  { name: "Portfolio Repo", url: "https://github.com/KatalKavya96/KavyaKatalPortfolio", icon: "globe", detail: "Source for this site" }
];
