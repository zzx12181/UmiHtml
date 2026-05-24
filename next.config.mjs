import path from 'path';
/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir: process.env.NODE_ENV === "production" ? ".next-prod" : ".next",
  typescript: {
    ignoreBuildErrors: true
  },
  output: "standalone",
  // 图像优化配置
  images: {
    unoptimized: true // 在standalone模式下禁用图像优化以避免sharp依赖问题
  }
  // 暂时注释掉重定向配置，直到HTTPS证书配置完成
  /*
  async redirects() {
    return [
      {
        source: '/(.*)',
        has: [
          {
            type: 'header',
            key: 'x-forwarded-proto',
            value: 'http',
          },
        ],
        destination: 'https://umiudi.cn/:path*',
        permanent: true,
      },
    ]
  },
  */
  // 暂时注释掉实验性配置，避免部署环境路径问题
  /*
  experimental: {
    outputFileTracingRoot: path.join(process.cwd(), '../../'),
  },
  */
};
export default nextConfig;