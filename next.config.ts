import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    const rawApiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";
    const apiUrl = rawApiUrl.replace(/\/+$/, "");
    const wsUrl = apiUrl.replace(/^http/, "ws");

    const connectSources = Array.from(
      new Set([
        "'self'",
        apiUrl,
        wsUrl,
        `${wsUrl}/ws/websocket`,
        "https://carecircleapi.yashn.me",
        "wss://carecircleapi.yashn.me",
        "wss://carecircleapi.yashn.me/ws/websocket",
      ])
    ).join(" ");

    const contentSecurityPolicy = [
      "default-src 'self'",
      "base-uri 'self'",
      "object-src 'none'",
      "frame-ancestors 'none'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: https://lh3.googleusercontent.com",
      "font-src 'self' data:",
      `connect-src ${connectSources}`,
      "frame-src 'none'",
      "form-action 'self'",
      "upgrade-insecure-requests",
    ].join("; ");

    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=()",
          },
          {
            key: "Content-Security-Policy",
            value: contentSecurityPolicy,
          },
        ],
      },
    ];
  },
};

export default nextConfig;