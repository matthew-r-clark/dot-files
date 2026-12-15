import type { FinickyConfig } from "/Applications/Finicky.app/Contents/Resources/finicky.d.ts";

const CHROME = "Google Chrome";

const ChromeProfile = {
  WORK: "Work",
  PERSONAL: "Personal",
} as const;

type ChromeProfileName = (typeof ChromeProfile)[keyof typeof ChromeProfile];

const WORK_URL_KEYWORDS = ["taillight", "bouncie"];
const PERSONAL_URL_KEYWORDS: string[] = [];

const urlContainsAny = (keywords: string[]) => (url: URL) => {
  const href = url.href.toLowerCase();
  return keywords.some((keyword) => href.includes(keyword));
};

const chromeWithProfile = (profile: ChromeProfileName) => ({ name: CHROME, profile });

export default {
  defaultBrowser: CHROME,
  handlers: [
    {
      match: urlContainsAny(WORK_URL_KEYWORDS),
      browser: chromeWithProfile(ChromeProfile.WORK),
    },
    {
      match: urlContainsAny(PERSONAL_URL_KEYWORDS),
      browser: chromeWithProfile(ChromeProfile.PERSONAL),
    },
  ],
} satisfies FinickyConfig;
