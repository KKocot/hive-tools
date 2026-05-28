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
    url: "/beekeeper",
    category: "Infrastructure",
  },
  {
    name: "HAF",
    description: "Hive Application Framework",
    url: "/haf",
    category: "Infrastructure",
  },
  {
    name: "WorkerBee",
    description: "Hive blockchain bot framework",
    url: "/workerbee",
    category: "Infrastructure",
  },
  {
    name: "Balance Tracker",
    description: "Hive account balance tracking API",
    url: "/balance-tracker",
    category: "APIs & Data",
  },
  {
    name: "HAfAH",
    description: "HAF Account History API",
    url: "/hafah",
    category: "APIs & Data",
  },
  {
    name: "HAfBE",
    description: "HAF-based Hive block explorer",
    url: "/hafbe",
    category: "APIs & Data",
  },
  {
    name: "HiveSense",
    description: "Hive data analytics",
    url: "/hivesense",
    category: "APIs & Data",
  },
  {
    name: "Wax",
    description: "TypeScript library for Hive",
    url: "/wax",
    category: "Developer Libraries",
  },
  {
    name: "HB Auth",
    description: "Hive authentication library",
    url: "/hb-auth",
    category: "Developer Libraries",
  },
  {
    name: "Clive",
    description: "CLI/TUI wallet for Hive blockchain",
    url: "/clive",
    category: "Wallets & Identity",
  },
  {
    name: "Hive Snap",
    description: "MetaMask Snap for Hive",
    url: "/hive-snap",
    category: "Wallets & Identity",
  },
  {
    name: "TX Inspector",
    description: "Hive transaction inspector",
    url: "/tx-inspector",
    category: "Wallets & Identity",
  },
];
