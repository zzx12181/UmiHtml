'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const downloadResources = [
    {
        id: 'udi-guide',
        title: '药监局UDI数据库对接指南',
        description: '详细介绍如何与国家药监局UDI数据库进行对接，包括API文档、数据格式说明等',
        accessCount: '1,234',
        category: '技术文档',
        icon: '📋',
        type: 'external', // 外部链接
        badge: '官方权威',
    },
    {
        id: 'gs1-manual',
        title: 'GS1赋码操作手册',
        description: 'GS1标准编码规则详解，包含实际操作步骤和常见问题解答',
        accessCount: '987',
        category: '操作手册',
        icon: '📖',
        type: 'internal', // 内部页面
        badge: '实用指南',
    },
    {
        id: 'regulation-2025',
        title: '2025年UDI新规解读',
        description: '最新政策解读，帮助企业理解合规要求和实施路径',
        accessCount: '2,156',
        category: '政策解读',
        icon: '📄',
        type: 'external', // 外部链接
        badge: '最新政策',
    },
    {
        id: 'implementation-plan',
        title: 'UDI实施方案模板',
        description: '企业UDI实施的标准化方案模板，可直接使用或参考',
        accessCount: '756',
        category: '方案模板',
        icon: '📝',
        type: 'internal', // 内部页面
        badge: '实施模板',
    },
    {
        id: 'case-study',
        title: '成功案例分析报告',
        description: '真实客户案例分析，展示UDI系统实施效果和ROI数据',
        accessCount: '1,543',
        category: '案例分析',
        icon: '📊',
        type: 'internal', // 内部页面
        badge: '真实案例',
    },
    {
        id: 'training-video',
        title: '系统操作培训视频',
        description: '完整的系统操作培训视频，从基础设置到高级功能应用',
        accessCount: '432',
        category: '培训资料',
        icon: '🎥',
        type: 'internal', // 内部页面
        badge: '视频教程',
    },
    {
        id: 'umi-pc-client',
        title: 'UDI 全链路合规系统 - PC客户端',
        description: '适用于 Windows 操作系统的桌面客户端，支持 DI 申报、多级包装管理、标签打印等核心功能',
        accessCount: '3,856',
        category: '软件下载',
        icon: '💻',
        type: 'external',
        badge: '正式版 v1.0',
    },
    {
        id: 'umi-pda-app',
        title: 'UDI 全链路合规系统 - PDA端 (Android)',
        description: '适用于专业 PDA 及安卓手机端，支持扫码入库、扫码出库、三码融合校验及实时追溯',
        accessCount: '2,942',
        category: '软件下载',
        icon: '📱',
        type: 'external',
        badge: '稳定版 v1.0',
    },
];

const categories = ['全部', '软件下载', '技术文档', '操作手册', '政策解读', '方案模板', '案例分析', '培训资料'];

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
        // 模拟跳转过程
        setDownloadedItems((prev) => [...prev, resourceId]);

        if (resourceId === 'udi-guide') {
            // 药监局UDI数据库对接指南 - 跳转到官方数据库
            window.open('https://udi.nmpa.gov.cn/', '_blank');
        } else if (resourceId === 'gs1-manual') {
            // GS1赋码操作手册 - 跳转到GS1学习页面
            window.open('/gs1-guide', '_blank');
        } else if (resourceId === 'regulation-2025') {
            // 2025年UDI新规解读 - 跳转到政策页面
            window.open('https://udi.nmpa.gov.cn/toMessageList.html?flag=2', '_blank');
        } else if (resourceId === 'implementation-plan') {
            // UDI实施方案模板 - 跳转到实施方案页面
            window.open('/udi-implementation-plan', '_blank');
        } else if (resourceId === 'case-study') {
            // 成功案例分析报告 - 跳转到案例分析页面
            window.open('/case-study-report', '_blank');
        } else if (resourceId === 'training-video') {
            // 系统操作培训视频 - 跳转到培训页面
            window.open('/training-videos', '_blank');
        } else if (resourceId === 'umi-pc-client') {
            // PC 客户端下载
            window.open('http://umiudi.cn:1030/download/UmiInstaller.zip', '_blank');
        } else if (resourceId === 'umi-pda-app') {
            // PDA 安卓版下载
            window.open('http://umiudi.cn:1030/download/UmiAppInstaller.apk', '_blank');
        }

        // 记录用户访问行为
        console.log(`用户访问资源: ${title}`);

        // 模拟跳转完成后移除加载状态
        setTimeout(() => {
            setDownloadedItems((prev) => prev.filter((id) => id !== resourceId));
        }, 2000);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white" data-oid="0z9kjsb">
            {/* Header */}
            <header className="bg-white shadow-sm border-b border-blue-100" data-oid="yavrqwl">
                <div className="max-w-7xl mx-auto px-6 py-4" data-oid=":qk_oo5">
                    <nav className="flex justify-between items-center" data-oid="zu7aotk">
                        <Link href="/" className="flex items-center space-x-3" data-oid="9jk5wcp">
                            <Image
                                src="/logo.png"
                                alt="南通南联软件有限公司"
                                width={40}
                                height={40}
                                className="w-10 h-10"
                                data-oid="2u4vv-4"
                            />

                            <span
                                className="text-xl font-semibold text-gray-800"
                                data-oid="hp3dc0b"
                            >
                                南通南联软件有限公司
                            </span>
                        </Link>
                        <Link
                            href="/"
                            className="px-4 py-2 text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
                            data-oid="vr3dm7-"
                        >
                            返回首页
                        </Link>
                    </nav>
                </div>
            </header>

            {/* Hero Section */}
            <section className="py-16 px-6" data-oid="42b.gig">
                <div className="max-w-7xl mx-auto text-center" data-oid="n7o3:7-">
                    <h1
                        className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6"
                        data-oid="5zgyr.b"
                    >
                        UDI解决方案
                        <span className="text-blue-600" data-oid="qu9omti">
                            资源下载中心
                        </span>
                    </h1>
                    <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto" data-oid="s0d655p">
                        免费获取UDI合规管理相关的技术文档、操作手册、政策解读等专业资料，
                        助力您的企业快速实现合规管理目标
                    </p>

                    {/* Search Bar */}
                    <div className="max-w-md mx-auto mb-8" data-oid="rzs6reb">
                        <div className="relative" data-oid="8ga.flm">
                            <input
                                type="text"
                                placeholder="搜索资源..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                data-oid="0:90uxd"
                            />

                            <div
                                className="absolute left-4 top-1/2 transform -translate-y-1/2"
                                data-oid="j3azwp1"
                            >
                                <span className="text-gray-400" data-oid="x.d7b-o">
                                    🔍
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Category Filter */}
            <section className="py-8 px-6 bg-white border-y border-gray-200" data-oid="w9yd7-_">
                <div className="max-w-7xl mx-auto" data-oid="vl:5r6k">
                    <div className="flex flex-wrap justify-center gap-4" data-oid="wc3sgf3">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setSelectedCategory(category)}
                                className={`px-6 py-2 rounded-full font-medium transition-colors ${
                                    selectedCategory === category
                                        ? 'bg-blue-600 text-white'
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                }`}
                                data-oid=".3hz39f"
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Resources Grid */}

            {/* Contact Section */}

            <section className="py-16 px-6" data-oid="ew5j-lx">
                <div className="max-w-7xl mx-auto" data-oid="ewsac2i">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" data-oid="zmvn8hr">
                        {filteredResources.map((resource) => (
                            <div
                                key={resource.id}
                                className="bg-white rounded-2xl p-6 shadow-lg border border-blue-100 hover:shadow-xl transition-all duration-300 group flex flex-col h-full"
                                data-oid="01vd8c0"
                            >
                                {/* Header Section - Fixed Height */}
                                <div
                                    className="flex items-start justify-between mb-4 min-h-[60px]"
                                    data-oid="-qkvrd."
                                >
                                    <div className="text-3xl flex items-center" data-oid=":qz-fae">
                                        {resource.icon}
                                    </div>
                                    <div
                                        className="flex flex-col items-end gap-2"
                                        data-oid="29-:mdn"
                                    >
                                        <span
                                            className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full whitespace-nowrap"
                                            data-oid="8d5fc8c"
                                        >
                                            {resource.category}
                                        </span>
                                        <span
                                            className={`px-2 py-1 text-xs rounded-full whitespace-nowrap ${
                                                resource.type === 'external'
                                                    ? 'bg-green-100 text-green-700'
                                                    : 'bg-purple-100 text-purple-700'
                                            }`}
                                            data-oid="maw-i9v"
                                        >
                                            {resource.badge}
                                        </span>
                                    </div>
                                </div>

                                {/* Title Section - Fixed Height */}
                                <h3
                                    className="text-xl font-semibold text-gray-900 mb-3 min-h-[56px] flex items-start leading-tight"
                                    data-oid="f1x28jf"
                                >
                                    {resource.title}
                                </h3>

                                {/* Description Section - Flexible Height */}
                                <p
                                    className="text-gray-600 mb-6 line-clamp-3 flex-grow"
                                    data-oid="ksk28xm"
                                >
                                    {resource.description}
                                </p>

                                {/* Stats Section - Fixed Height */}
                                <div
                                    className="flex items-center justify-start text-sm text-gray-500 mb-6 min-h-[20px]"
                                    data-oid="wseyae0"
                                >
                                    <div className="flex items-center gap-4" data-oid=".3waq1e">
                                        <span
                                            className="flex items-center gap-1"
                                            data-oid="vx632uj"
                                        >
                                            👥 {resource.accessCount} 次访问
                                        </span>
                                        <span
                                            className="flex items-center gap-1"
                                            data-oid="d:28s6x"
                                        >
                                            {resource.type === 'external'
                                                ? '🔗 外部链接'
                                                : '📱 在线查看'}
                                        </span>
                                    </div>
                                </div>

                                {/* Button Section - Fixed Height */}
                                <button
                                    onClick={() => handleDownload(resource.id, resource.title)}
                                    disabled={downloadedItems.includes(resource.id)}
                                    className={`w-full py-3 rounded-lg font-semibold transition-all duration-200 mt-auto ${
                                        downloadedItems.includes(resource.id)
                                            ? 'bg-green-100 text-green-800 cursor-not-allowed'
                                            : resource.type === 'external'
                                              ? 'bg-green-600 text-white hover:bg-green-700 group-hover:shadow-lg'
                                              : 'bg-blue-600 text-white hover:bg-blue-700 group-hover:shadow-lg'
                                    }`}
                                    data-oid="9wgs_75"
                                >
                                    {downloadedItems.includes(resource.id)
                                        ? '✓ 正在跳转...'
                                        : resource.type === 'external'
                                          ? `🔗 访问${resource.badge}`
                                          : `📖 查看${resource.badge}`}
                                </button>
                            </div>
                        ))}
                    </div>

                    {filteredResources.length === 0 && (
                        <div className="text-center py-16" data-oid="-:3352l">
                            <div className="text-6xl mb-4" data-oid="12fbjo2">
                                📭
                            </div>
                            <h3
                                className="text-xl font-semibold text-gray-900 mb-2"
                                data-oid="-:gw345"
                            >
                                未找到相关资源
                            </h3>
                            <p className="text-gray-600" data-oid="uzaj9ts">
                                请尝试其他搜索关键词或选择不同的分类
                            </p>
                        </div>
                    )}
                </div>
            </section>
            <section
                className="py-16 bg-gradient-to-r from-blue-600 to-indigo-700"
                data-oid="c0:3qrb"
            >
                <div className="max-w-4xl mx-auto text-center px-6" data-oid="9.z7p38">
                    <h2 className="text-3xl font-bold text-white mb-6" data-oid="1p0lcmc">
                        需要更多技术支持？
                    </h2>
                    <p className="text-xl text-blue-100 mb-8" data-oid=":gdoje2">
                        我们的专家团队随时为您提供专业的UDI合规管理咨询服务
                    </p>
                    <div
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                        data-oid="xdl2fum"
                    >
                        <button
                            className="px-8 py-4 bg-white text-blue-600 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors"
                            data-oid="n-i_g7x"
                        >
                            在线咨询
                        </button>
                        <button
                            className="px-8 py-4 border-2 border-white text-white rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
                            data-oid="lne0jdl"
                        >
                            预约演示
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12" data-oid="61:3b8z">
                <div className="max-w-7xl mx-auto px-6" data-oid="zco-8a7">
                    <div className="text-center" data-oid="v305phe">
                        <div
                            className="flex items-center justify-center space-x-3 mb-4"
                            data-oid="uevvl7v"
                        >
                            <Image
                                src="/logo.png"
                                alt="南通南联软件有限公司"
                                width={32}
                                height={32}
                                className="w-8 h-8"
                                data-oid="rnxii5a"
                            />

                            <span className="text-lg font-semibold" data-oid="q9x:uqj">
                                南通南联软件有限公司
                            </span>
                        </div>
                        <p className="text-gray-400 mb-4" data-oid="kcsi9ka">
                            全链路UDI合规管理解决方案提供商
                        </p>
                        <p className="text-gray-500" data-oid="yq6_-yh">
                            © 2025 南通南联软件有限公司. 保留所有权利.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
