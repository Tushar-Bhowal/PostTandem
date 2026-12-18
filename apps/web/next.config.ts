import type { NextConfig } from "next";
import { withWorkflow } from "workflow/next";

const config: NextConfig = {
  async rewrites() {
    return process.env.NODE_ENV === "development"
      ? [
          {
            source: "/api/health",
            destination: "http://127.0.0.1:8000/api/health",
          },
        ]
      : [];
  },
};

export default withWorkflow(config);
