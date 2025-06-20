/** @type {import('next').NextConfig} */
const nextConfig = {
    output: 'standalone',
    distDir: '.next-prod',
    typescript: {
        ignoreBuildErrors: true,
    },
    // IIS部署优化
    trailingSlash: false,
    compress: true,
    poweredByHeader: false,
    // 静态文件优化
    assetPrefix: '',
    basePath: '',
    // 图片优化
    images: {
        unoptimized: true, // IIS环境下禁用图片优化
    },
};

export default nextConfig;
