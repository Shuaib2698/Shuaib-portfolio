// src/app/utils/dataStorage.js
import fs from "fs";
import path from "path";
import { portfolioData as defaultPortfolioData } from "@/app/data/portfolioData";

const DATA_DIR = path.join(process.cwd(), "data");
const PASSWORD_FILE = path.join(DATA_DIR, "admin_password.json");
const TOKENS_FILE = path.join(DATA_DIR, "tokens.json");
const PORTFOLIO_FILE = path.join(DATA_DIR, "portfolio.json");

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

function initializeFile(filePath, defaultValue = {}) {
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify(defaultValue, null, 2));
  }
}

initializeFile(PASSWORD_FILE, {
  hash: "$2b$10$AOW7OwCrY.ZF8T.3TXU32ePa.AiQonEQWvog.tIYsEqmIKmivIGTy",
  updatedAt: new Date().toISOString(),
});
initializeFile(TOKENS_FILE, {});
initializeFile(PORTFOLIO_FILE, defaultPortfolioData);

export const passwordStore = {
  get: () => {
    try {
      const data = JSON.parse(fs.readFileSync(PASSWORD_FILE, "utf8"));
      return data.hash;
    } catch (error) {
      console.error("Error reading password:", error);
      return (
        process.env.ADMIN_PASSWORD_HASH ||
        "$2b$10$AOW7OwCrY.ZF8T.3TXU32ePa.AiQonEQWvog.tIYsEqmIKmivIGTy"
      );
    }
  },
  set: (newHash) => {
    try {
      fs.writeFileSync(
        PASSWORD_FILE,
        JSON.stringify({ hash: newHash, updatedAt: new Date().toISOString() }, null, 2)
      );
      process.env.ADMIN_PASSWORD_HASH = newHash;
      return true;
    } catch (error) {
      console.error("Error saving password:", error);
      return false;
    }
  },
};

export const tokenStore = {
  set: (token, data) => {
    const tokens = JSON.parse(fs.readFileSync(TOKENS_FILE, "utf8"));
    tokens[token] = data;
    fs.writeFileSync(TOKENS_FILE, JSON.stringify(tokens, null, 2));
  },
  get: (token) => {
    const tokens = JSON.parse(fs.readFileSync(TOKENS_FILE, "utf8"));
    return tokens[token] || null;
  },
  delete: (token) => {
    const tokens = JSON.parse(fs.readFileSync(TOKENS_FILE, "utf8"));
    delete tokens[token];
    fs.writeFileSync(TOKENS_FILE, JSON.stringify(tokens, null, 2));
  },
};

export const portfolioStore = {
  get: () => {
    try {
      const raw = JSON.parse(fs.readFileSync(PORTFOLIO_FILE, "utf8"));
      return {
        ...defaultPortfolioData,
        ...raw,
        hero: { ...defaultPortfolioData.hero, ...(raw.hero || {}) },
        about: { ...defaultPortfolioData.about, ...(raw.about || {}) },
        skills: { ...defaultPortfolioData.skills, ...(raw.skills || {}) },
        contact: { ...defaultPortfolioData.contact, ...(raw.contact || {}) },
      };
    } catch (error) {
      console.error("Error reading portfolio.json:", error);
      return defaultPortfolioData;
    }
  },
  updateSection: (section, value) => {
    try {
      const current = portfolioStore.get();
      const updated = { ...current, [section]: value };
      fs.writeFileSync(PORTFOLIO_FILE, JSON.stringify(updated, null, 2));
      return updated;
    } catch (error) {
      console.error("Error saving portfolio.json:", error);
      return null;
    }
  },
};