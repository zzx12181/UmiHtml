'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const downloadResources = [
    {
        id: 'udi-guide',
        title: '药监局UDI数据库对接指南',
        description: '详细介绍如何与国家药监局UDI数据库进行对接，包括API文档、数据格式说明等',
        fileSize: '2.5MB',
        format: 'PDF',
        downloadCount: '1,234',
        category: '技术文档',
        icon: '📋',
    },
    {
        id: 'gs1-manual',
        title: 'GS1赋码操作手册',
        description: 'GS1标准编码规则详解，包含实际操作步骤和常见问题解答',
        fileSize: '1.8MB',
        format: 'PDF',
        downloadCount: '987',
        category: '操作手册',
        icon: '📖',
    },
    {
        id: 'regulation-2025',
        title: '2025年UDI新规解读',
        description: '最新政策解读，帮助企业理解合规要求和实施路径',
        fileSize: '1.2MB',
        format: 'PDF',
        downloadCount: '2,156',
        category: '政策解读',
        icon: '📄',
    },
    {
        id: 'implementation-plan',
        title: 'UDI实施方案模板',
        description: '企业UDI实施的标准化方案模板，可直接使用或参考',
        fileSize: '3.1MB',
        format: 'DOCX',
        downloadCount: '756',
        category: '方案模板',
        icon: '📝',
    },
    {
        id: 'case-study',
        title: '成功案例分析报告',
        description: '真实客户案例分析，展示UDI系统实施效果和ROI数据',
        fileSize: '4.2MB',
        format: 'PDF',
        downloadCount: '1,543',
        category: '案例分析',
        icon: '📊',
    },
    {
        id: 'training-video',
        title: '系统操作培训视频',
        description: '完整的系统操作培训视频，从基础设置到高级功能应用',
        fileSize: '125MB',
        format: 'MP4',
        downloadCount: '432',
        category: '培训资料',
        icon: '🎥',
    },
];

const categories = ['全部', '技术文档', '操作手册', '政策解读', '方案模板', '案例分析', '培训资料'];

export default function DownloadPage() {
    const [selectedCategory, setSelectedCategory] = useState('全部');
    const [searchTerm, setSearchTerm] = useState('');
    const [downloadedItems, setDownloadedItems] = useState<string[]>([]);

    const filteredResources = downloadResources.filter((resource) => {
        // 隐藏"系统操作培训视频"
        if (resource.id === 'training-video') {
            return false;
        }

        const matchesCategory =
            selectedCategory === '全部' || resource.category === selectedCategory;
        const matchesSearch =
            resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            resource.description.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const handleDownload = (resourceId: string, title: string) => {
        if (resourceId === 'gs1-manual') {
            // 下载GS1赋码操作手册PDF文件
            const link = document.createElement('a');
            link.href = '/docs/GS1通用规范.pdf';
            link.download = 'GS1赋码操作手册.pdf';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } else if (resourceId === 'regulation-2025') {
            // 2025年UDI新规解读跳转到指定页面
            window.open('https://udi.nmpa.gov.cn/toMessageList.html?flag=2', '_blank');
        } else {
            // 其他资源跳转到国家药监局UDI数据库首页
            window.open('https://udi.nmpa.gov.cn/', '_blank');
        }

        // 模拟下载过程
        setDownloadedItems((prev) => [...prev, resourceId]);

        // 这里可以添加实际的下载逻辑
        console.log(`下载资源: ${title}`);

        // 模拟下载完成后移除下载状态
        setTimeout(() => {
            setDownloadedItems((prev) => prev.filter((id) => id !== resourceId));
        }, 2000);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white" data-oid="jjxoupp">
            {/* Header */}
            <header className="bg-white shadow-sm border-b border-blue-100" data-oid="khfh8zf">
                <div className="max-w-7xl mx-auto px-6 py-4" data-oid="44w9jaw">
                    <nav className="flex justify-between items-center" data-oid="2:yinz3">
                        <Link href="/" className="flex items-center space-x-3" data-oid="c4yogja">
                            <Image
                                src="/logo.png"
                                alt="南通灵西智码科技有限公司"
                                width={40}
                                height={40}
                                className="w-10 h-10"
                                data-oid="o9n5:2s"
                            />

                            <span
                                className="text-xl font-semibold text-gray-800"
                                data-oid="jqerxrg"
                            >
                                南通灵西智码科技有限公司
                            </span>
                        </Link>
                        <Link
                            href="/"
                            className="px-4 py-2 text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
                            data-oid="4ju0wh-"
                        >
                            返回首页
                        </Link>
                    </nav>
                </div>
            </header>

            {/* Hero Section */}
            <section className="py-16 px-6" data-oid="rylnbuh">
                <div className="max-w-7xl mx-auto text-center" data-oid="u1rfxgl">
                    <h1
                        className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6"
                        data-oid=":6pkr_x"
                    >
                        UDI解决方案
                        <span className="text-blue-600" data-oid="-u9t0qo">
                            资源下载中心
                        </span>
                    </h1>
                    <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto" data-oid="mcvey7a">
                        免费获取UDI合规管理相关的技术文档、操作手册、政策解读等专业资料，
                        助力您的企业快速实现合规管理目标
                    </p>

                    {/* Search Bar */}
                    <div className="max-w-md mx-auto mb-8" data-oid=".-_fjvd">
                        <div className="relative" data-oid="w4a5.6:">
                            <input
                                type="text"
                                placeholder="搜索资源..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                data-oid="ay9xu6r"
                            />

                            <div
                                className="absolute left-4 top-1/2 transform -translate-y-1/2"
                                data-oid="dp8u3ml"
                            >
                                <span className="text-gray-400" data-oid="5cq8.p3">
                                    🔍
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Category Filter */}
            <section className="py-8 px-6 bg-white border-y border-gray-200" data-oid="-tnu:sc">
                <div className="max-w-7xl mx-auto" data-oid="jw:v0bv">
                    <div className="flex flex-wrap justify-center gap-4" data-oid="gsjxn_7">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setSelectedCategory(category)}
                                className={`px-6 py-2 rounded-full font-medium transition-colors ${
                                    selectedCategory === category
                                        ? 'bg-blue-600 text-white'
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                }`}
                                data-oid="mzfk4hh"
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Resources Grid */}
            <section className="py-16 px-6" data-oid="-rvh9fh">
                <div className="max-w-7xl mx-auto" data-oid="1rh0qjr">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" data-oid="7a64g59">
                        {filteredResources.map((resource) => (
                            <div
                                key={resource.id}
                                className="bg-white rounded-2xl p-6 shadow-lg border border-blue-100 hover:shadow-xl transition-all duration-300"
                                data-oid="dcobg79"
                            >
                                <div
                                    className="flex items-start justify-between mb-4"
                                    data-oid=".3-fd2x"
                                >
                                    <div className="text-3xl" data-oid="3n2k8--">
                                        {resource.icon}
                                    </div>
                                    <span
                                        className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                                        data-oid="w2976oc"
                                    >
                                        {resource.category}
                                    </span>
                                </div>

                                <h3
                                    className="text-xl font-semibold text-gray-900 mb-3"
                                    data-oid="_8xr-8a"
                                >
                                    {resource.title}
                                </h3>

                                <p className="text-gray-600 mb-4 line-clamp-3" data-oid="9mbn96m">
                                    {resource.description}
                                </p>

                                <div
                                    className="flex items-center justify-between text-sm text-gray-500 mb-6"
                                    data-oid="7dw1ubq"
                                >
                                    <span data-oid="i39hc6k">📁 {resource.format}</span>
                                    <span data-oid="i93ie-q">📏 {resource.fileSize}</span>
                                    <span data-oid="lmsams2">⬇️ {resource.downloadCount}</span>
                                </div>

                                <button
                                    onClick={() => handleDownload(resource.id, resource.title)}
                                    disabled={downloadedItems.includes(resource.id)}
                                    className={`w-full py-3 rounded-lg font-semibold transition-colors ${
                                        downloadedItems.includes(resource.id)
                                            ? 'bg-green-100 text-green-800 cursor-not-allowed'
                                            : 'bg-blue-600 text-white hover:bg-blue-700'
                                    }`}
                                    data-oid="8hh9lsk"
                                >
                                    {downloadedItems.includes(resource.id)
                                        ? '✓ 访问中...'
                                        : resource.id === 'udi-guide' ||
                                            resource.id === 'regulation-2025'
                                          ? '访问官网'
                                          : '免费下载'}
                                </button>
                            </div>
                        ))}
                    </div>

                    {filteredResources.length === 0 && (
                        <div className="text-center py-16" data-oid="y.wf4p.">
                            <div className="text-6xl mb-4" data-oid="q3y81ii">
                                📭
                            </div>
                            <h3
                                className="text-xl font-semibold text-gray-900 mb-2"
                                data-oid="bomrlz7"
                            >
                                未找到相关资源
                            </h3>
                            <p className="text-gray-600" data-oid="z_.j13n">
                                请尝试其他搜索关键词或选择不同的分类
                            </p>
                        </div>
                    )}
                </div>
            </section>

            {/* Contact Section */}
            <section
                className="py-16 bg-gradient-to-r from-blue-600 to-indigo-700"
                data-oid="ffk-29d"
            >
                <div className="max-w-4xl mx-auto text-center px-6" data-oid="e.d9_cr">
                    <h2 className="text-3xl font-bold text-white mb-6" data-oid="xj93k23">
                        需要更多技术支持？
                    </h2>
                    <p className="text-xl text-blue-100 mb-8" data-oid="e8mb-4q">
                        我们的专家团队随时为您提供专业的UDI合规管理咨询服务
                    </p>
                    <div
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                        data-oid="-yak0vi"
                    >
                        <button
                            className="px-8 py-4 bg-white text-blue-600 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors"
                            data-oid="fm_a7uc"
                        >
                            在线咨询
                        </button>
                        <button
                            className="px-8 py-4 border-2 border-white text-white rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
                            data-oid="ki9:b-t"
                        >
                            预约演示
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12" data-oid="lrtcscz">
                <div className="max-w-7xl mx-auto px-6" data-oid="-qn08kf">
                    <div className="text-center" data-oid="ruqqbrp">
                        <div
                            className="flex items-center justify-center space-x-3 mb-4"
                            data-oid="9-d95f5"
                        >
                            <Image
                                src="/logo.png"
                                alt="南通灵西智码科技有限公司"
                                width={32}
                                height={32}
                                className="w-8 h-8"
                                data-oid="3vi:m0:"
                            />

                            <span className="text-lg font-semibold" data-oid="7hy7:tj">
                                南通灵西智码科技有限公司
                            </span>
                        </div>
                        <p className="text-gray-400 mb-4" data-oid="napyhtg">
                            全链路UDI合规管理解决方案提供商
                        </p>
                        <p className="text-gray-500" data-oid="vc81-0b">
                            © 2025 南通灵西智码科技有限公司. 保留所有权利.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
