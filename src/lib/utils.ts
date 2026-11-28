import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        {
          text: [
            "display-xl",
            "display-xl-mobile",
            "display-lg",
            "display-lg-mobile",
            "headline-lg",
            "headline-lg-mobile",
            "headline-md",
            "headline-sm",
            "body-lg",
            "body-md",
            "body-sm",
            "label-md",
            "eyebrow",
            "code-lg",
            "code-md",
            "code-sm",
          ],
        },
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Extracts and validates a GitHub username from raw input:
 * supports "username", "@username", or "https://github.com/username[/...]".
 */
const GITHUB_USERNAME_REGEX = /^[a-zA-Z0-9](?:[a-zA-Z0-9]|-(?=[a-zA-Z0-9])){0,38}$/;

export function parseGitHubUsername(raw: string): {
  valid: boolean;
  username: string;
  error?: string;
} {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { valid: false, username: "", error: "Please enter a GitHub username." };
  }

  let candidate = trimmed;

  // Handle full github.com URL
  if (/^(https?:\/\/)?(www\.)?github\.com\//i.test(candidate)) {
    const cleaned = candidate
      .replace(/^(https?:\/\/)?(www\.)?github\.com\//i, "")
      .split(/[/?#]/)[0];
    candidate = cleaned;
  } else if (candidate.startsWith("@")) {
    candidate = candidate.slice(1);
  }

  if (!GITHUB_USERNAME_REGEX.test(candidate)) {
    return {
      valid: false,
      username: candidate,
      error:
        "Invalid GitHub username. Use 1-39 alphanumeric characters or single hyphens (cannot start/end with hyphen).",
    };
  }

  return { valid: true, username: candidate };
}
