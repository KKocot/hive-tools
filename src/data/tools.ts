export type HiveToolCategory =
  | "Infrastructure"
  | "APIs & Data"
  | "Developer Libraries"
  | "Wallets & Identity";

export type HiveTool = {
  name: string;
  description: string;
  url: string;
  category: HiveToolCategory;
};

export const categoryOrder: HiveToolCategory[] = [
  "Infrastructure",
  "APIs & Data",
  "Developer Libraries",
  "Wallets & Identity",
];

export const tools: HiveTool[] = [
  {
    name: "Beekeeper",
    description: "Hive node management tool",
    url: "https://beekeeper-website.vercel.app",
    category: "Infrastructure",
  },
  {
    name: "HAF",
    description: "Hive Application Framework",
    url: "https://haf-website-nine.vercel.app",
    category: "Infrastructure",
  },
  {
    name: "WorkerBee",
    description: "Hive blockchain bot framework",
    url: "https://workerbee-landing.vercel.app",
    category: "Infrastructure",
  },
  {
    name: "Balance Tracker",
    description: "Hive account balance tracking API",
    url: "https://balance-tracker-landing.vercel.app",
    category: "APIs & Data",
  },
  {
    name: "HAfAH",
    description: "HAF Account History API",
    url: "https://hafah-website.vercel.app",
    category: "APIs & Data",
  },
  {
    name: "HAF Block Explorer",
    description: "HAF-based Hive block explorer",
    url: "https://hafbe-website.vercel.app",
    category: "APIs & Data",
  },
  {
    name: "HiveSense",
    description: "Hive data analytics",
    url: "https://hivesense-website-nine.vercel.app",
    category: "APIs & Data",
  },
  {
    name: "Wax",
    description: "TypeScript library for Hive",
    url: "https://wax-website.vercel.app",
    category: "Developer Libraries",
  },
  {
    name: "HB Auth",
    description: "Hive authentication library",
    url: "https://hb-auth-website.vercel.app",
    category: "Developer Libraries",
  },
  {
    name: "Clive",
    description: "CLI/TUI wallet for Hive blockchain",
    url: "https://clive-website-alpha.vercel.app",
    category: "Wallets & Identity",
  },
  {
    name: "Hive Snap",
    description: "MetaMask Snap for Hive",
    url: "https://hive-snap-landing.vercel.app",
    category: "Wallets & Identity",
  },
  {
    name: "TX Inspector",
    description: "Hive transaction inspector",
    url: "https://tx-inspector-website.vercel.app",
    category: "Wallets & Identity",
  },
];
