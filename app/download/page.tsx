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
        // 模拟下载过程
        setDownloadedItems((prev) => [...prev, resourceId]);

        if (resourceId === 'gs1-manual') {
            // GS1赋码操作手册 - 跳转到GS1指南页面
            window.open('/gs1-guide', '_blank');
        } else if (resourceId === 'regulation-2025') {
            // 2025年UDI新规解读跳转到指定页面
            window.open('https://udi.nmpa.gov.cn/toMessageList.html?flag=2', '_blank');
        } else if (resourceId === 'implementation-plan') {
            // UDI实施方案模板 - 跳转到实施方案页面
            window.open('/udi-implementation-plan', '_blank');
        } else if (resourceId === 'case-study') {
            // 成功案例分析报告 - 跳转到药监局UDI首页
            window.open('https://udi.nmpa.gov.cn/', '_blank');
        } else {
            // 其他资源跳转到国家药监局UDI数据库首页
            window.open('https://udi.nmpa.gov.cn/', '_blank');
        }

        // 这里可以添加实际的下载逻辑
        console.log(`访问资源: ${title}`);

        // 模拟访问完成后移除下载状态
        setTimeout(() => {
            setDownloadedItems((prev) => prev.filter((id) => id !== resourceId));
        }, 2000);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white" data-oid="-4878za">
            {/* Header */}
            <header className="bg-white shadow-sm border-b border-blue-100" data-oid="d7q9zvf">
                <div className="max-w-7xl mx-auto px-6 py-4" data-oid="g0lwpnb">
                    <nav className="flex justify-between items-center" data-oid="qam40cz">
                        <Link href="/" className="flex items-center space-x-3" data-oid=".r_.ff_">
                            <Image
                                src="/logo.png"
                                alt="南通灵西智码科技有限公司"
                                width={40}
                                height={40}
                                className="w-10 h-10"
                                data-oid="o9fouyf"
                            />

                            <span
                                className="text-xl font-semibold text-gray-800"
                                data-oid="ggd9z.g"
                            >
                                南通灵西智码科技有限公司
                            </span>
                        </Link>
                        <Link
                            href="/"
                            className="px-4 py-2 text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
                            data-oid="i7emi9p"
                        >
                            返回首页
                        </Link>
                    </nav>
                </div>
            </header>

            {/* Hero Section */}
            <section className="py-16 px-6" data-oid="w0co_7c">
                <div className="max-w-7xl mx-auto text-center" data-oid="smsy2du">
                    <h1
                        className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6"
                        data-oid="v_ccexk"
                    >
                        UDI解决方案
                        <span className="text-blue-600" data-oid="buj8fqa">
                            资源下载中心
                        </span>
                    </h1>
                    <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto" data-oid="_mp.3xb">
                        免费获取UDI合规管理相关的技术文档、操作手册、政策解读等专业资料，
                        助力您的企业快速实现合规管理目标
                    </p>

                    {/* Search Bar */}
                    <div className="max-w-md mx-auto mb-8" data-oid="shtjqa0">
                        <div className="relative" data-oid="ff-.pb7">
                            <input
                                type="text"
                                placeholder="搜索资源..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                data-oid="l2-61kd"
                            />

                            <div
                                className="absolute left-4 top-1/2 transform -translate-y-1/2"
                                data-oid="8kz3dav"
                            >
                                <span className="text-gray-400" data-oid="y7vr76e">
                                    🔍
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Category Filter */}
            <section className="py-8 px-6 bg-white border-y border-gray-200" data-oid="qesqfam">
                <div className="max-w-7xl mx-auto" data-oid="95-m0-n">
                    <div className="flex flex-wrap justify-center gap-4" data-oid="2lxdpi1">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setSelectedCategory(category)}
                                className={`px-6 py-2 rounded-full font-medium transition-colors ${
                                    selectedCategory === category
                                        ? 'bg-blue-600 text-white'
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                }`}
                                data-oid="sd3fi2i"
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Resources Grid */}

            {/* Contact Section */}

            <section className="py-16 px-6" data-oid="32l.q-8">
                <div className="max-w-7xl mx-auto" data-oid="6x08:r4">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" data-oid=":dc7d.8">
                        {filteredResources.map((resource) => (
                            <div
                                key={resource.id}
                                className="bg-white rounded-2xl p-6 shadow-lg border border-blue-100 hover:shadow-xl transition-all duration-300"
                                data-oid="mpwq1gm"
                            >
                                <div
                                    className="flex items-start justify-between mb-4"
                                    data-oid=".kasnik"
                                >
                                    <div className="text-3xl" data-oid="zcbvkjv">
                                        {resource.icon}
                                    </div>
                                    <span
                                        className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                                        data-oid="6_.5d1g"
                                    >
                                        {resource.category}
                                    </span>
                                </div>

                                <h3
                                    className="text-xl font-semibold text-gray-900 mb-3"
                                    data-oid="j19:sqt"
                                >
                                    {resource.title}
                                </h3>

                                <p className="text-gray-600 mb-4 line-clamp-3" data-oid="1jg8283">
                                    {resource.description}
                                </p>

                                <div
                                    className="flex items-center justify-between text-sm text-gray-500 mb-6"
                                    data-oid="jdeg2b-"
                                >
                                    <span data-oid="g.gf1b5">📁 {resource.format}</span>
                                    <span data-oid="uztbybc">📏 {resource.fileSize}</span>
                                    <span data-oid=".0n1w5-">⬇️ {resource.downloadCount}</span>
                                </div>

                                <button
                                    onClick={() => handleDownload(resource.id, resource.title)}
                                    disabled={downloadedItems.includes(resource.id)}
                                    className={`w-full py-3 rounded-lg font-semibold transition-colors ${downloadedItems.includes(resource.id) ? 'bg-green-100 text-green-800 cursor-not-allowed' : 'bg-blue-600 text-white hover:bg-blue-700'}`}
                                    data-oid="88s1si5"
                                >
                                    {downloadedItems.includes(resource.id)
                                        ? '✓ 访问中...'
                                        : resource.id === 'udi-guide' ||
                                            resource.id === 'regulation-2025'
                                          ? '访问官网'
                                          : resource.id === 'gs1-manual'
                                            ? '在线阅读'
                                            : resource.id === 'implementation-plan'
                                              ? '查看方案'
                                              : '免费下载'}
                                </button>
                            </div>
                        ))}
                    </div>

                    {filteredResources.length === 0 && (
                        <div className="text-center py-16" data-oid="b_8pl8b">
                            <div className="text-6xl mb-4" data-oid="wu6hc9l">
                                📭
                            </div>
                            <h3
                                className="text-xl font-semibold text-gray-900 mb-2"
                                data-oid="j4mdby1"
                            >
                                未找到相关资源
                            </h3>
                            <p className="text-gray-600" data-oid="fy:ioiq">
                                请尝试其他搜索关键词或选择不同的分类
                            </p>
                        </div>
                    )}
                </div>
            </section>
            <section
                className="py-16 bg-gradient-to-r from-blue-600 to-indigo-700"
                data-oid="7sdctyp"
            >
                <div className="max-w-4xl mx-auto text-center px-6" data-oid="lk6jv7m">
                    <h2 className="text-3xl font-bold text-white mb-6" data-oid="2rfs:me">
                        需要更多技术支持？
                    </h2>
                    <p className="text-xl text-blue-100 mb-8" data-oid="wpzz:5:">
                        我们的专家团队随时为您提供专业的UDI合规管理咨询服务
                    </p>
                    <div
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                        data-oid="fpy9kdv"
                    >
                        <button
                            className="px-8 py-4 bg-white text-blue-600 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors"
                            data-oid="12::esz"
                        >
                            在线咨询
                        </button>
                        <button
                            className="px-8 py-4 border-2 border-white text-white rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
                            data-oid="vpewm1z"
                        >
                            预约演示
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12" data-oid="kzjihl6">
                <div className="max-w-7xl mx-auto px-6" data-oid=":2ylgn0">
                    <div className="text-center" data-oid="imw6vt4">
                        <div
                            className="flex items-center justify-center space-x-3 mb-4"
                            data-oid="6k25rv2"
                        >
                            <Image
                                src="/logo.png"
                                alt="南通灵西智码科技有限公司"
                                width={32}
                                height={32}
                                className="w-8 h-8"
                                data-oid="cg8ulsn"
                            />

                            <span className="text-lg font-semibold" data-oid="2:picxr">
                                南通灵西智码科技有限公司
                            </span>
                        </div>
                        <p className="text-gray-400 mb-4" data-oid="sa3e7wv">
                            全链路UDI合规管理解决方案提供商
                        </p>
                        <p className="text-gray-500" data-oid="0oqqh22">
                            © 2025 南通灵西智码科技有限公司. 保留所有权利.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
