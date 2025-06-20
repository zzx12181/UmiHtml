'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

export default function Page() {
    const [activeTab, setActiveTab] = useState('production');
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    const features = [
        {
            id: 'production',
            title: 'DI申报管理',
            description: '直连国家药监局数据库，自动校验DI格式',
            value: '注册效率提升50%，人工审核减少70%',
            icon: '📋',
        },
        {
            id: 'packaging',
            title: '多级包装管理',
            description: '支持单品→箱→托盘的层级关联与出入库',
            value: '实现&ldquo;一码联通&rdquo;供应链，降低流通过程损耗',
            icon: '📦',
        },
        {
            id: 'mobile',
            title: 'PDA移动应用',
            description: '扫码出入库、实时同步追溯数据',
            value: '医院端实现&ldquo;三码融合&rdquo;',
            icon: '📱',
        },
        {
            id: 'tracking',
            title: '全流程追溯',
            description: '从生产到临床使用的完整数据链',
            value: '满足药监局合规要求，快速召回问题批次',
            icon: '🔍',
        },
    ];

    const solutions = [
        {
            title: '植入类高值耗材',
            description: '专业化管理心脏支架、人工关节等高风险器械',
            features: ['精准追溯', '批次管理', '召回预警'],
        },
        {
            title: '冷链医疗器械',
            description: '温度监控与UDI追溯双重保障',
            features: ['温度记录', '冷链追溯', '质量预警'],
        },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
            {/* Header */}
            <header className="bg-white shadow-sm border-b border-blue-100">
                <div className="max-w-7xl mx-auto px-6 py-4">
                    <nav className="flex justify-between items-center">
                        <div className="flex items-center space-x-3">
                            <Image
                                src="/logo.png"
                                alt="南通灵西智码科技有限公司"
                                width={40}
                                height={40}
                                className="w-10 h-10"
                            />

                            <span className="text-xl font-semibold text-gray-800">
                                南通灵西智码科技有限公司
                            </span>
                        </div>
                        <div className="hidden md:flex space-x-8">
                            <a
                                href="#features"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                            >
                                产品功能
                            </a>
                            <a
                                href="#solutions"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                            >
                                解决方案
                            </a>
                            <a
                                href="#compliance"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                            >
                                合规指南
                            </a>
                            <a
                                href="#cases"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                            >
                                客户案例
                            </a>
                        </div>
                        <div className="flex space-x-4">
                            <button className="px-4 py-2 text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors">
                                免费试用
                            </button>
                            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                                立即咨询
                            </button>
                        </div>
                    </nav>
                </div>
            </header>

            {/* Hero Section */}
            <section className="py-20 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div
                            className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                        >
                            <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium mb-6">
                                🎯 与国家药监局数据库无缝对接
                            </div>
                            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                                全链路UDI
                                <span className="text-blue-600">合规管理</span>
                                专家系统
                            </h1>
                            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                                支持申报/下载DI数据，GS1标准兼容，全流程追溯能力，
                                与PDA硬件协同优势，助力医疗器械企业实现合规管理
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <button className="px-8 py-4 bg-blue-600 text-white rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg">
                                    观看产品演示
                                </button>
                                <button className="px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-lg text-lg font-semibold hover:bg-blue-50 transition-colors">
                                    下载解决方案
                                </button>
                            </div>
                        </div>
                        <div className="relative">
                            <div className="bg-white rounded-2xl shadow-2xl p-8 border border-blue-100">
                                <div className="flex items-center justify-between mb-6">
                                    <h3 className="text-lg font-semibold text-gray-800">
                                        UDI管理控制台
                                    </h3>
                                    <div className="flex space-x-2">
                                        <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                                        <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                                        <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200">
                                        <span className="text-sm text-gray-700">
                                            药监局数据库连接
                                        </span>
                                        <span className="text-green-600 font-semibold">
                                            ✓ 已连接
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200">
                                        <span className="text-sm text-gray-700">GS1标准兼容</span>
                                        <span className="text-blue-600 font-semibold">
                                            ✓ 已验证
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                                        <span className="text-sm text-gray-700">实时追溯监控</span>
                                        <span className="text-gray-600 font-semibold">
                                            ● 运行中
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">UDI全流程功能展示</h2>
                        <p className="text-xl text-gray-600">从申报到追溯，全链路数字化管理</p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {features.map((feature, index) => (
                            <div key={feature.id} className="group cursor-pointer">
                                <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl border border-blue-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                                    <div className="text-4xl mb-4">{feature.icon}</div>
                                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                                        {feature.title}
                                    </h3>
                                    <p className="text-gray-600 mb-4">{feature.description}</p>
                                    <div className="bg-green-100 text-green-800 text-sm font-medium px-3 py-2 rounded-lg">
                                        {feature.value}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Solutions Section */}
            <section id="solutions" className="py-20 bg-gradient-to-r from-blue-50 to-indigo-50">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">行业解决方案</h2>
                        <p className="text-xl text-gray-600">针对高风险医疗器械的专业化管理</p>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-8">
                        {solutions.map((solution, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-2xl p-8 shadow-lg border border-blue-100"
                            >
                                <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                                    {solution.title}
                                </h3>
                                <p className="text-gray-600 mb-6">{solution.description}</p>
                                <div className="flex flex-wrap gap-2">
                                    {solution.features.map((feature, idx) => (
                                        <span
                                            key={idx}
                                            className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                                        >
                                            {feature}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Compliance Section */}
            <section id="compliance" className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-4xl font-bold text-gray-900 mb-6">
                                合规指南与政策支持
                            </h2>
                            <div className="space-y-6">
                                <div className="flex items-start space-x-4">
                                    <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                                        <span className="text-white text-sm font-bold">1</span>
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                            国家药监局2025年新规
                                        </h3>
                                        <p className="text-gray-600">
                                            实时更新政策动态，确保合规管理
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4">
                                    <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                                        <span className="text-white text-sm font-bold">2</span>
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                            GS1编码规则
                                        </h3>
                                        <p className="text-gray-600">
                                            中国93%器械企业采用的标准化编码
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4">
                                    <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                                        <span className="text-white text-sm font-bold">3</span>
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                            数据库操作指南
                                        </h3>
                                        <p className="text-gray-600">详细的API对接文档和操作手册</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-8">
                            <h3 className="text-xl font-semibold text-gray-900 mb-6">
                                免费资源下载
                            </h3>
                            <div className="space-y-4">
                                <div className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer">
                                    <div className="flex items-center justify-between">
                                        <span className="font-medium text-gray-900">
                                            药监局UDI数据库对接指南
                                        </span>
                                        <span className="text-blue-600">📄</span>
                                    </div>
                                </div>
                                <div className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer">
                                    <div className="flex items-center justify-between">
                                        <span className="font-medium text-gray-900">
                                            GS1赋码操作手册
                                        </span>
                                        <span className="text-blue-600">📄</span>
                                    </div>
                                </div>
                                <div className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer">
                                    <div className="flex items-center justify-between">
                                        <span className="font-medium text-gray-900">
                                            2025年UDI新规解读
                                        </span>
                                        <span className="text-blue-600">📄</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Case Studies */}
            <section id="cases" className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">客户成功案例</h2>
                        <p className="text-xl text-gray-600">真实数据展示管理效率提升</p>
                    </div>

                    <div className="bg-white rounded-2xl shadow-xl p-8 border border-blue-100">
                        <div className="grid lg:grid-cols-3 gap-8">
                            <div className="text-center">
                                <div className="text-4xl font-bold text-blue-600 mb-2">
                                    72小时 → 4小时
                                </div>
                                <p className="text-gray-600">召回响应时间大幅缩短</p>
                            </div>
                            <div className="text-center">
                                <div className="text-4xl font-bold text-green-600 mb-2">50%</div>
                                <p className="text-gray-600">注册效率提升</p>
                            </div>
                            <div className="text-center">
                                <div className="text-4xl font-bold text-purple-600 mb-2">70%</div>
                                <p className="text-gray-600">人工审核减少</p>
                            </div>
                        </div>
                        <div className="mt-8 p-6 bg-blue-50 rounded-xl">
                            <p className="text-gray-700 italic text-center">
                                &ldquo;通过UDI系统，我们实现了从生产到临床的全流程数字化管理，
                                不仅满足了药监局的合规要求，还大大提升了运营效率。&rdquo;
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-700">
                <div className="max-w-4xl mx-auto text-center px-6">
                    <h2 className="text-4xl font-bold text-white mb-6">开启您的UDI合规管理之旅</h2>
                    <p className="text-xl text-blue-100 mb-8">
                        专业技术支持，助您快速实现合规管理目标
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button className="px-8 py-4 bg-white text-blue-600 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg">
                            免费试用30天
                        </button>
                        <button className="px-8 py-4 border-2 border-white text-white rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
                            预约专家咨询
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid md:grid-cols-4 gap-8">
                        <div>
                            <div className="flex items-center space-x-3 mb-4">
                                <Image
                                    src="/logo.png"
                                    alt="南通灵西智码科技有限公司"
                                    width={32}
                                    height={32}
                                    className="w-8 h-8"
                                />

                                <span className="text-lg font-semibold">
                                    南通灵西智码科技有限公司
                                </span>
                            </div>
                            <p className="text-gray-400">
                                南通灵西智码科技有限公司 - 全链路UDI合规管理解决方案提供商
                            </p>
                        </div>
                        <div>
                            <h3 className="font-semibold mb-4">产品功能</h3>
                            <ul className="space-y-2 text-gray-400">
                                <li>UDI申报管理</li>
                                <li>多级包装管理</li>
                                <li>PDA移动应用</li>
                                <li>全流程追溯</li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="font-semibold mb-4">解决方案</h3>
                            <ul className="space-y-2 text-gray-400">
                                <li>植入类高值耗材</li>
                                <li>冷链医疗器械</li>
                                <li>三甲医院管理</li>
                                <li>生产企业合规</li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="font-semibold mb-4">联系我们</h3>
                            <ul className="space-y-2 text-gray-400">
                                <li>技术支持热线</li>
                                <li>在线客服咨询</li>
                                <li>邮件：support@udi.com</li>
                                <li>微信：UDI专家</li>
                            </ul>
                        </div>
                    </div>
                    <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
                        <p>© 2025 南通灵西智码科技有限公司. 保留所有权利. | 隐私政策 | 服务条款</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
