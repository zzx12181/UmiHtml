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
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white" data-oid="kae.w.p">
            {/* Header */}
            <header className="bg-white shadow-sm border-b border-blue-100" data-oid="w-akxwe">
                <div className="max-w-7xl mx-auto px-6 py-4" data-oid="xfaie1v">
                    <nav className="flex justify-between items-center" data-oid="_qpbp4v">
                        <Link href="/" className="flex items-center space-x-3" data-oid="wbisrhp">
                            <Image
                                src="/logo.png"
                                alt="南通灵西智码科技有限公司"
                                width={40}
                                height={40}
                                className="w-10 h-10"
                                data-oid="ultg55z"
                            />

                            <span
                                className="text-xl font-semibold text-gray-800"
                                data-oid="zvwbkkb"
                            >
                                南通灵西智码科技有限公司
                            </span>
                        </Link>
                        <Link
                            href="/"
                            className="px-4 py-2 text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
                            data-oid="tk-v_5q"
                        >
                            返回首页
                        </Link>
                    </nav>
                </div>
            </header>

            {/* Hero Section */}
            <section className="py-16 px-6" data-oid="-1cboaz">
                <div className="max-w-7xl mx-auto text-center" data-oid="3_:lcbh">
                    <h1
                        className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6"
                        data-oid="_zlfi26"
                    >
                        UDI解决方案
                        <span className="text-blue-600" data-oid="ssq117h">
                            资源下载中心
                        </span>
                    </h1>
                    <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto" data-oid="mnui93_">
                        免费获取UDI合规管理相关的技术文档、操作手册、政策解读等专业资料，
                        助力您的企业快速实现合规管理目标
                    </p>

                    {/* Search Bar */}
                    <div className="max-w-md mx-auto mb-8" data-oid=".7xxy.h">
                        <div className="relative" data-oid="lst1bho">
                            <input
                                type="text"
                                placeholder="搜索资源..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                data-oid="1_irsyz"
                            />

                            <div
                                className="absolute left-4 top-1/2 transform -translate-y-1/2"
                                data-oid="rkg5bxz"
                            >
                                <span className="text-gray-400" data-oid="jhfdmx5">
                                    🔍
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Category Filter */}
            <section className="py-8 px-6 bg-white border-y border-gray-200" data-oid="464:8_o">
                <div className="max-w-7xl mx-auto" data-oid="5rmqmqc">
                    <div className="flex flex-wrap justify-center gap-4" data-oid="vp2u5j3">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setSelectedCategory(category)}
                                className={`px-6 py-2 rounded-full font-medium transition-colors ${
                                    selectedCategory === category
                                        ? 'bg-blue-600 text-white'
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                }`}
                                data-oid="m48oa-d"
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Resources Grid */}
            <section className="py-16 px-6" data-oid="op1m:sg">
                <div className="max-w-7xl mx-auto" data-oid="_ret:4m">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" data-oid="x:t6gze">
                        {filteredResources.map((resource) => (
                            <div
                                key={resource.id}
                                className="bg-white rounded-2xl p-6 shadow-lg border border-blue-100 hover:shadow-xl transition-all duration-300"
                                data-oid="4f0d.y6"
                            >
                                <div
                                    className="flex items-start justify-between mb-4"
                                    data-oid="e0f:sk2"
                                >
                                    <div className="text-3xl" data-oid="h23585s">
                                        {resource.icon}
                                    </div>
                                    <span
                                        className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                                        data-oid="i.ql3j3"
                                    >
                                        {resource.category}
                                    </span>
                                </div>

                                <h3
                                    className="text-xl font-semibold text-gray-900 mb-3"
                                    data-oid="5xrxwz0"
                                >
                                    {resource.title}
                                </h3>

                                <p className="text-gray-600 mb-4 line-clamp-3" data-oid="bk8g703">
                                    {resource.description}
                                </p>

                                <div
                                    className="flex items-center justify-between text-sm text-gray-500 mb-6"
                                    data-oid="rn13ia4"
                                >
                                    <span data-oid="vkzt3e_">📁 {resource.format}</span>
                                    <span data-oid="_0we09p">📏 {resource.fileSize}</span>
                                    <span data-oid=":ra0nwn">⬇️ {resource.downloadCount}</span>
                                </div>

                                <button
                                    onClick={() => handleDownload(resource.id, resource.title)}
                                    disabled={downloadedItems.includes(resource.id)}
                                    className={`w-full py-3 rounded-lg font-semibold transition-colors ${
                                        downloadedItems.includes(resource.id)
                                            ? 'bg-green-100 text-green-800 cursor-not-allowed'
                                            : 'bg-blue-600 text-white hover:bg-blue-700'
                                    }`}
                                    data-oid="cml24ly"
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
                        <div className="text-center py-16" data-oid="hfognsb">
                            <div className="text-6xl mb-4" data-oid="si2m4fo">
                                📭
                            </div>
                            <h3
                                className="text-xl font-semibold text-gray-900 mb-2"
                                data-oid="92e3eqy"
                            >
                                未找到相关资源
                            </h3>
                            <p className="text-gray-600" data-oid="rr9e2qr">
                                请尝试其他搜索关键词或选择不同的分类
                            </p>
                        </div>
                    )}
                </div>
            </section>

            {/* Contact Section */}
            <section
                className="py-16 bg-gradient-to-r from-blue-600 to-indigo-700"
                data-oid="yke_6hm"
            >
                <div className="max-w-4xl mx-auto text-center px-6" data-oid="9nuvq1v">
                    <h2 className="text-3xl font-bold text-white mb-6" data-oid="h2ciuq7">
                        需要更多技术支持？
                    </h2>
                    <p className="text-xl text-blue-100 mb-8" data-oid="a1ujh53">
                        我们的专家团队随时为您提供专业的UDI合规管理咨询服务
                    </p>
                    <div
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                        data-oid="jwmm512"
                    >
                        <button
                            className="px-8 py-4 bg-white text-blue-600 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors"
                            data-oid="uy183e4"
                        >
                            在线咨询
                        </button>
                        <button
                            className="px-8 py-4 border-2 border-white text-white rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
                            data-oid="9z644ob"
                        >
                            预约演示
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12" data-oid="0ai5:by">
                <div className="max-w-7xl mx-auto px-6" data-oid="l-5sv-e">
                    <div className="text-center" data-oid="7wfaclb">
                        <div
                            className="flex items-center justify-center space-x-3 mb-4"
                            data-oid="rfil92k"
                        >
                            <Image
                                src="/logo.png"
                                alt="南通灵西智码科技有限公司"
                                width={32}
                                height={32}
                                className="w-8 h-8"
                                data-oid="fkob-no"
                            />

                            <span className="text-lg font-semibold" data-oid="pi--xr0">
                                南通灵西智码科技有限公司
                            </span>
                        </div>
                        <p className="text-gray-400 mb-4" data-oid="fd1z_g5">
                            全链路UDI合规管理解决方案提供商
                        </p>
                        <p className="text-gray-500" data-oid="h4f32:1">
                            © 2025 南通灵西智码科技有限公司. 保留所有权利.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
