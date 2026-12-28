import type { NextConfig } from "next";

import { BASE_PATH } from "./src/lib/paths.ts";

const config: NextConfig = {
  output: "export",
  basePath: BASE_PATH,
  trailingSlash: true,
};

export default config;
