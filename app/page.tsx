'use client';

import { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';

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

export default function Page() {
    const [activeTab, setActiveTab] = useState('production');
    const [isVisible, setIsVisible] = useState(false);

    const memoizedFeatures = useMemo(() => features, []);

    const [showSecondaryContent, setShowSecondaryContent] = useState(false);

    useEffect(() => {
        setIsVisible(true);
        const timer = setTimeout(() => setShowSecondaryContent(true), 100);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white" data-oid="2rcgi08">
            {/* Header */}
            <header className="bg-white shadow-sm border-b border-blue-100" data-oid="_ekzmzx">
                <div className="max-w-7xl mx-auto px-6 py-4" data-oid="my71a3g">
                    <nav className="flex justify-between items-center" data-oid="74pueeu">
                        <div className="flex items-center space-x-3" data-oid="fjrctch">
                            <Image
                                src="/logo.png"
                                alt="南通灵西智码科技有限公司"
                                width={40}
                                height={40}
                                className="w-10 h-10"
                                data-oid="z6fiv8t"
                            />

                            <span
                                className="text-xl font-semibold text-gray-800"
                                data-oid="69_ekbt"
                            >
                                南通灵西智码科技有限公司
                            </span>
                        </div>
                        <div className="hidden md:flex space-x-8" data-oid="b998x7n">
                            <a
                                href="#features"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="isuncay"
                            >
                                产品功能
                            </a>
                            <a
                                href="#solutions"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="58_pakn"
                            >
                                解决方案
                            </a>
                            <a
                                href="#compliance"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="dxctobg"
                            >
                                合规指南
                            </a>
                            <a
                                href="#cases"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="7a2qhkb"
                            >
                                客户案例
                            </a>
                        </div>
                        <div className="flex space-x-4" data-oid="l:82.e.">
                            <button
                                className="px-4 py-2 text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
                                data-oid="5hs1-uq"
                            >
                                免费试用
                            </button>
                            <button
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                                data-oid="mm7wne1"
                            >
                                立即咨询
                            </button>
                        </div>
                    </nav>
                </div>
            </header>

            {/* Hero Section */}
            <section className="py-20 px-6" data-oid="-kqqxod">
                <div className="max-w-7xl mx-auto" data-oid="lcbi5.-">
                    <div className="grid lg:grid-cols-2 gap-12 items-center" data-oid="n-rae:r">
                        <div
                            className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                            data-oid="_5dsnwc"
                        >
                            <div
                                className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium mb-6"
                                data-oid="r_4bgg9"
                            >
                                🎯 与国家药监局数据库无缝对接
                            </div>
                            <h1
                                className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6"
                                data-oid="z54j6cy"
                            >
                                全链路UDI
                                <span className="text-blue-600" data-oid="nd09j:6">
                                    合规管理
                                </span>
                                专家系统
                            </h1>
                            <p
                                className="text-xl text-gray-600 mb-8 leading-relaxed"
                                data-oid="a008bjb"
                            >
                                支持申报/下载DI数据，GS1标准兼容，全流程追溯能力，
                                与PDA硬件协同优势，助力医疗器械企业实现合规管理
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4" data-oid="a.s3u-j">
                                <button
                                    className="px-8 py-4 bg-blue-600 text-white rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
                                    data-oid=":xmx5_a"
                                >
                                    观看产品演示
                                </button>
                                <button
                                    className="px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-lg text-lg font-semibold hover:bg-blue-50 transition-colors"
                                    data-oid="2ogqscr"
                                >
                                    下载解决方案
                                </button>
                            </div>
                        </div>
                        <div className="relative" data-oid="0pdcndb">
                            <div
                                className="bg-white rounded-2xl shadow-2xl p-8 border border-blue-100"
                                data-oid=":hwf9xp"
                            >
                                <div
                                    className="flex items-center justify-between mb-6"
                                    data-oid="v_:e--y"
                                >
                                    <h3
                                        className="text-lg font-semibold text-gray-800"
                                        data-oid="5ci-zov"
                                    >
                                        UDI管理控制台
                                    </h3>
                                    <div className="flex space-x-2" data-oid="wcpf_dn">
                                        <div
                                            className="w-3 h-3 bg-red-400 rounded-full"
                                            data-oid="wuqywak"
                                        ></div>
                                        <div
                                            className="w-3 h-3 bg-yellow-400 rounded-full"
                                            data-oid="4yi.sg8"
                                        ></div>
                                        <div
                                            className="w-3 h-3 bg-green-400 rounded-full"
                                            data-oid="1-v:foy"
                                        ></div>
                                    </div>
                                </div>
                                <div className="space-y-4" data-oid="df6cbie">
                                    <div
                                        className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200"
                                        data-oid=".gh8c85"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="0jfn8xl">
                                            药监局数据库连接
                                        </span>
                                        <span
                                            className="text-green-600 font-semibold"
                                            data-oid="al8:l6g"
                                        >
                                            ✓ 已连接
                                        </span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200"
                                        data-oid="hj_mw62"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="i775ox7">
                                            GS1标准兼容
                                        </span>
                                        <span
                                            className="text-blue-600 font-semibold"
                                            data-oid="nsjlbb8"
                                        >
                                            ✓ 已验证
                                        </span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200"
                                        data-oid="b03dpqi"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="iso8793">
                                            实时追溯监控
                                        </span>
                                        <span
                                            className="text-gray-600 font-semibold"
                                            data-oid="dge6vaj"
                                        >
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
            {showSecondaryContent && (
                <section id="features" className="py-20 bg-white" data-oid="750uf8:">
                    <div className="max-w-7xl mx-auto px-6" data-oid="23cd2pn">
                        <div className="text-center mb-16" data-oid="k-apbha">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-4"
                                data-oid="qjpti.t"
                            >
                                UDI全流程功能展示
                            </h2>
                            <p className="text-xl text-gray-600" data-oid="yf4a392">
                                从申报到追溯，全链路数字化管理
                            </p>
                        </div>

                        <div
                            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
                            data-oid="r6abvh6"
                        >
                            {memoizedFeatures.map((feature, index) => (
                                <div
                                    key={feature.id}
                                    className="group cursor-pointer"
                                    data-oid=":l1_dp."
                                >
                                    <div
                                        className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl border border-blue-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                                        data-oid="v0ms6bc"
                                    >
                                        <div className="text-4xl mb-4" data-oid="tuwr61-">
                                            {feature.icon}
                                        </div>
                                        <h3
                                            className="text-xl font-semibold text-gray-900 mb-3"
                                            data-oid="0oyv30:"
                                        >
                                            {feature.title}
                                        </h3>
                                        <p className="text-gray-600 mb-4" data-oid="ct-5uvl">
                                            {feature.description}
                                        </p>
                                        <div
                                            className="bg-green-100 text-green-800 text-sm font-medium px-3 py-2 rounded-lg"
                                            data-oid="ntx5pji"
                                        >
                                            {feature.value}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Solutions Section */}
            {showSecondaryContent && (
                <section
                    id="solutions"
                    className="py-20 bg-gradient-to-r from-blue-50 to-indigo-50"
                    data-oid="a9cqw4y"
                >
                    <div className="max-w-7xl mx-auto px-6" data-oid="_t1y_yd">
                        <div className="text-center mb-16" data-oid="a8s7xk1">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-4"
                                data-oid="zuodtd8"
                            >
                                行业解决方案
                            </h2>
                            <p className="text-xl text-gray-600" data-oid="pt60xua">
                                针对高风险医疗器械的专业化管理
                            </p>
                        </div>

                        <div className="grid lg:grid-cols-2 gap-8" data-oid="vcvdnv1">
                            {solutions.map((solution, index) => (
                                <div
                                    key={index}
                                    className="bg-white rounded-2xl p-8 shadow-lg border border-blue-100"
                                    data-oid="ac-stmn"
                                >
                                    <h3
                                        className="text-2xl font-semibold text-gray-900 mb-4"
                                        data-oid="_arz:8n"
                                    >
                                        {solution.title}
                                    </h3>
                                    <p className="text-gray-600 mb-6" data-oid=":5-888s">
                                        {solution.description}
                                    </p>
                                    <div className="flex flex-wrap gap-2" data-oid="4x6f_zy">
                                        {solution.features.map((feature, idx) => (
                                            <span
                                                key={idx}
                                                className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                                                data-oid="u_t0ebc"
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
            )}

            {/* Compliance Section */}
            <section id="compliance" className="py-20 bg-white" data-oid="5i3d0d-">
                <div className="max-w-7xl mx-auto px-6" data-oid="bib.636">
                    <div className="grid lg:grid-cols-2 gap-12 items-center" data-oid="_k2m54a">
                        <div data-oid="_:c5qx7">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-6"
                                data-oid="04vpvy4"
                            >
                                合规指南与政策支持
                            </h2>
                            <div className="space-y-6" data-oid="qr:v2.b">
                                <div className="flex items-start space-x-4" data-oid="5cu9e76">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="mqiiedb"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="elefzkp"
                                        >
                                            1
                                        </span>
                                    </div>
                                    <div data-oid="us2ik72">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="5417ox8"
                                        >
                                            国家药监局2025年新规
                                        </h3>
                                        <p className="text-gray-600" data-oid="p5pav72">
                                            实时更新政策动态，确保合规管理
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4" data-oid="-gsdcun">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="yn6g-yy"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="2-i22ys"
                                        >
                                            2
                                        </span>
                                    </div>
                                    <div data-oid="3c_4.up">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="866pmw."
                                        >
                                            GS1编码规则
                                        </h3>
                                        <p className="text-gray-600" data-oid="k2pf78l">
                                            中国93%器械企业采用的标准化编码
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4" data-oid="6p..:u.">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="2fjywv6"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="ht8.pe8"
                                        >
                                            3
                                        </span>
                                    </div>
                                    <div data-oid="kqc:koo">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="pf31e.2"
                                        >
                                            数据库操作指南
                                        </h3>
                                        <p className="text-gray-600" data-oid="2c-7ti1">
                                            详细的API对接文档和操作手册
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div
                            className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-8"
                            data-oid="qqqqz8y"
                        >
                            <h3
                                className="text-xl font-semibold text-gray-900 mb-6"
                                data-oid="ywmj9h2"
                            >
                                免费资源下载
                            </h3>
                            <div className="space-y-4" data-oid="0_h:cp1">
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="x:15x:f"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="lbfaqaq"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid=":.rq1wk"
                                        >
                                            药监局UDI数据库对接指南
                                        </span>
                                        <span className="text-blue-600" data-oid="4jm3vzp">
                                            📄
                                        </span>
                                    </div>
                                </div>
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="ifqr1bq"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="oz52:_m"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="ggkvdk1"
                                        >
                                            GS1赋码操作手册
                                        </span>
                                        <span className="text-blue-600" data-oid="8b6y3pz">
                                            📄
                                        </span>
                                    </div>
                                </div>
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="_crhrsn"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="dz.f330"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="udmhk3d"
                                        >
                                            2025年UDI新规解读
                                        </span>
                                        <span className="text-blue-600" data-oid="c5hwz.r">
                                            📄
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Case Studies */}
            <section id="cases" className="py-20 bg-gray-50" data-oid="ox-i.0z">
                <div className="max-w-7xl mx-auto px-6" data-oid="_36c7xo">
                    <div className="text-center mb-16" data-oid="-3n2ydk">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4" data-oid="8w-o1.l">
                            客户成功案例
                        </h2>
                        <p className="text-xl text-gray-600" data-oid="rk1c-68">
                            真实数据展示管理效率提升
                        </p>
                    </div>

                    <div
                        className="bg-white rounded-2xl shadow-xl p-8 border border-blue-100"
                        data-oid="1s7akkj"
                    >
                        <div className="grid lg:grid-cols-3 gap-8" data-oid="tqu-334">
                            <div className="text-center" data-oid="m0cmin6">
                                <div
                                    className="text-4xl font-bold text-blue-600 mb-2"
                                    data-oid="b2mnzx7"
                                >
                                    72小时 → 4小时
                                </div>
                                <p className="text-gray-600" data-oid="r74en9e">
                                    召回响应时间大幅缩短
                                </p>
                            </div>
                            <div className="text-center" data-oid="bb9g758">
                                <div
                                    className="text-4xl font-bold text-green-600 mb-2"
                                    data-oid="w6bwfbe"
                                >
                                    50%
                                </div>
                                <p className="text-gray-600" data-oid="zt2j3nn">
                                    注册效率提升
                                </p>
                            </div>
                            <div className="text-center" data-oid="f7l8e-o">
                                <div
                                    className="text-4xl font-bold text-purple-600 mb-2"
                                    data-oid="su.w3t:"
                                >
                                    70%
                                </div>
                                <p className="text-gray-600" data-oid="y3lng1u">
                                    人工审核减少
                                </p>
                            </div>
                        </div>
                        <div className="mt-8 p-6 bg-blue-50 rounded-xl" data-oid="-fe49xr">
                            <p className="text-gray-700 italic text-center" data-oid="e7qf1k0">
                                &ldquo;通过UDI系统，我们实现了从生产到临床的全流程数字化管理，
                                不仅满足了药监局的合规要求，还大大提升了运营效率。&rdquo;
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section
                className="py-20 bg-gradient-to-r from-blue-600 to-indigo-700"
                data-oid="yvbe94e"
            >
                <div className="max-w-4xl mx-auto text-center px-6" data-oid="6uaz4p4">
                    <h2 className="text-4xl font-bold text-white mb-6" data-oid="i:puxjy">
                        开启您的UDI合规管理之旅
                    </h2>
                    <p className="text-xl text-blue-100 mb-8" data-oid="uu6b5hw">
                        专业技术支持，助您快速实现合规管理目标
                    </p>
                    <div
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                        data-oid="iqer31d"
                    >
                        <button
                            className="px-8 py-4 bg-white text-blue-600 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg"
                            data-oid="ytx1hfa"
                        >
                            免费试用30天
                        </button>
                        <button
                            className="px-8 py-4 border-2 border-white text-white rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
                            data-oid="uo9mry-"
                        >
                            预约专家咨询
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12" data-oid="l98.a-t">
                <div className="max-w-7xl mx-auto px-6" data-oid="z76wqew">
                    <div className="grid md:grid-cols-4 gap-8" data-oid="2op8-.3">
                        <div data-oid="1ferqp8">
                            <div className="flex items-center space-x-3 mb-4" data-oid="f8fq-:l">
                                <Image
                                    src="/logo.png"
                                    alt="南通灵西智码科技有限公司"
                                    width={32}
                                    height={32}
                                    className="w-8 h-8"
                                    data-oid="w:dvh:4"
                                />

                                <span className="text-lg font-semibold" data-oid="xwfq6vk">
                                    南通灵西智码科技有限公司
                                </span>
                            </div>
                            <p className="text-gray-400" data-oid="ev5:h8l">
                                南通灵西智码科技有限公司 - 全链路UDI合规管理解决方案提供商
                            </p>
                        </div>
                        <div data-oid="8.zpyya">
                            <h3 className="font-semibold mb-4" data-oid="jn:cv1i">
                                产品功能
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="8:tok.q">
                                <li data-oid="i.hp2.:">UDI申报管理</li>
                                <li data-oid=".9es5dz">多级包装管理</li>
                                <li data-oid="xq8_zac">PDA移动应用</li>
                                <li data-oid="ui3q2ja">全流程追溯</li>
                            </ul>
                        </div>
                        <div data-oid="pzjabnn">
                            <h3 className="font-semibold mb-4" data-oid="9yd7iz7">
                                解决方案
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="u2hqcp3">
                                <li data-oid="-mayl8j">植入类高值耗材</li>
                                <li data-oid=":fs_s:j">冷链医疗器械</li>
                                <li data-oid=":p4:kmn">三甲医院管理</li>
                                <li data-oid="4z84a6.">生产企业合规</li>
                            </ul>
                        </div>
                        <div data-oid="4daka9w">
                            <h3 className="font-semibold mb-4" data-oid="who_cb_">
                                联系我们
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="em5zqi4">
                                <li data-oid="c87hcee">技术支持热线</li>
                                <li data-oid="8_qy9zt">在线客服咨询</li>
                                <li data-oid="uujx:cp">邮件：support@udi.com</li>
                                <li data-oid="806h035">微信：UDI专家</li>
                            </ul>
                        </div>
                    </div>
                    <div
                        className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400"
                        data-oid="b0qd___"
                    >
                        <p data-oid="2b6eyzj">
                            © 2025 南通灵西智码科技有限公司. 保留所有权利. | 隐私政策 | 服务条款
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
