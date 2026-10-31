export const PLATFORMS = [
  {
    id: "striver",
    name: "Striver (takeuforward)",
    shortName: "TUF",
    domain: "takeuforward.org",
    urlPattern: /takeuforward\.org/i,
    defaultUrlPlaceholder: "https://takeuforward.org/data-structure/...",
    color: "#FF5722",
    bgColor: "rgba(255, 87, 34, 0.12)",
    borderColor: "rgba(255, 87, 34, 0.35)",
    textColor: "#FF7043",
    badgeText: "TUF",
    label: "Striver (takeuforward)",
    isDefault: true
  },
  {
    id: "leetcode",
    name: "LeetCode",
    shortName: "LeetCode",
    domain: "leetcode.com",
    urlPattern: /leetcode\.com/i,
    defaultUrlPlaceholder: "https://leetcode.com/problems/...",
    color: "#FFA116",
    bgColor: "rgba(255, 161, 22, 0.12)",
    borderColor: "rgba(255, 161, 22, 0.35)",
    textColor: "#FFA116",
    badgeText: "LC",
    label: "LeetCode",
    isDefault: false
  },
  {
    id: "gfg",
    name: "GeeksforGeeks",
    shortName: "GFG",
    domain: "geeksforgeeks.org",
    urlPattern: /geeksforgeeks\.org/i,
    defaultUrlPlaceholder: "https://www.geeksforgeeks.org/problems/...",
    color: "#22C55E",
    bgColor: "rgba(34, 197, 94, 0.12)",
    borderColor: "rgba(34, 197, 94, 0.35)",
    textColor: "#4ADE80",
    badgeText: "GFG",
    label: "GeeksforGeeks",
    isDefault: false
  },
  {
    id: "codestudio",
    name: "CodeStudio / Coding Ninjas",
    shortName: "CodeStudio",
    domain: "codingninjas.com",
    urlPattern: /(naukri\.com\/code360|codingninjas\.com)/i,
    defaultUrlPlaceholder: "https://www.naukri.com/code360/problems/...",
    color: "#F97316",
    bgColor: "rgba(249, 115, 22, 0.12)",
    borderColor: "rgba(249, 115, 22, 0.35)",
    textColor: "#FB923C",
    badgeText: "CN",
    label: "CodeStudio (Coding Ninjas)",
    isDefault: false
  },
  {
    id: "hackerrank",
    name: "HackerRank",
    shortName: "HackerRank",
    domain: "hackerrank.com",
    urlPattern: /hackerrank\.com/i,
    defaultUrlPlaceholder: "https://www.hackerrank.com/challenges/...",
    color: "#10B981",
    bgColor: "rgba(16, 185, 129, 0.12)",
    borderColor: "rgba(16, 185, 129, 0.35)",
    textColor: "#34D399",
    badgeText: "HR",
    label: "HackerRank",
    isDefault: false
  },
  {
    id: "other",
    name: "Other Platform",
    shortName: "Other",
    domain: "",
    urlPattern: null,
    defaultUrlPlaceholder: "https://...",
    color: "#8B5CF6",
    bgColor: "rgba(139, 92, 246, 0.12)",
    borderColor: "rgba(139, 92, 246, 0.35)",
    textColor: "#A78BFA",
    badgeText: "EXT",
    label: "Other / Custom",
    isDefault: false
  }
];

export const DEFAULT_PLATFORM = "Striver (takeuforward)";

export const detectPlatform = (url = "", explicitPlatform = null) => {
  if (explicitPlatform) {
    const ep = String(explicitPlatform).toLowerCase().trim();
    const match = PLATFORMS.find(
      (p) =>
        p.name.toLowerCase() === ep ||
        p.id === ep ||
        p.shortName.toLowerCase() === ep ||
        p.badgeText.toLowerCase() === ep
    );
    if (match) return match;
  }

  if (url && typeof url === "string") {
    for (const p of PLATFORMS) {
      if (p.urlPattern && p.urlPattern.test(url)) {
        return p;
      }
    }
  }

  return PLATFORMS[0];
};

export const getPlatformActionTitle = (platformNameOrUrl) => {
  const p = detectPlatform(
    typeof platformNameOrUrl === "string" && platformNameOrUrl.startsWith("http")
      ? platformNameOrUrl
      : "",
    platformNameOrUrl
  );
  if (p.id === "striver") {
    return "Open problem on takeuforward";
  }
  return `Open problem on ${p.shortName}`;
};
