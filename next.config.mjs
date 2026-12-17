/** @type {import('next').NextConfig} */
const isGithubActions = process.env.GITHUB_ACTIONS === 'true';

const nextConfig = {
  env: { NEXT_PUBLIC_BASE_PATH: isGithubActions ? '/aftercare-finance' : '' },
  reactStrictMode: true,
  output: isGithubActions ? 'export' : undefined,
  basePath: isGithubActions ? '/aftercare-finance' : '',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
