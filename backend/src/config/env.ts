import "dotenv/config";

export const env = {
  PORT: parseInt(process.env.PORT || "3000", 10),
  JWT_SECRET: process.env.JWT_SECRET || "change-me-in-production",
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || "8h",
  NODE_ENV: process.env.NODE_ENV || "development",
} as const;
