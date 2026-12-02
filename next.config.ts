import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  experimental: {
    // Run PostCSS without opening a local socket for child processes.
    turbopackPluginRuntimeStrategy: 'workerThreads',
    // Use the TypeScript 6 API for config loading and build-time type checking.
    useTypeScriptCli: false,
  },
  turbopack: {
    root: process.cwd(),
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
