import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
    title: '南通灵西智码科技有限公司 - 全链路UDI合规管理专家系统',
    description:
        '专业的UDI合规管理解决方案，支持申报/下载DI数据，GS1标准兼容，全流程追溯能力，助力医疗器械企业实现合规管理',
    icons: {
        icon: [
            {
                url: '/favicon-16x16.ico',
                sizes: '16x16',
                type: 'image/x-icon',
            },
            {
                url: '/favicon-32x32.ico',
                sizes: '32x32',
                type: 'image/x-icon',
            },
        ],

        shortcut: '/favicon-32x32.ico',
        apple: '/logo.png',
    },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="en" data-oid="_qirt9m">
            <body className="" data-oid="el-8lj8">
                {children}
            </body>
        </html>
    );
}
