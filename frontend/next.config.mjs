/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: process.env.DOCKER_BUILD === "1" ? "standalone" : undefined,
  allowedDevOrigins: [
    "ais-dev-apijuouf64jyflkssp2qpj-546151832224.europe-west1.run.app",
    "ais-pre-apijuouf64jyflkssp2qpj-546151832224.europe-west1.run.app",
    "*.run.app",
  ],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
