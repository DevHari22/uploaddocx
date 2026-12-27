import type { NextConfig } from "next";

const config: NextConfig = {
  serverExternalPackages: ["@libsql/client", "libsql"],
  turbopack: { root: import.meta.dirname },
};
export default config;
