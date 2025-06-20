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
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white" data-oid="yf9aeh0">
            {/* Header */}
            <header className="bg-white shadow-sm border-b border-blue-100" data-oid="t:62f6-">
                <div className="max-w-7xl mx-auto px-6 py-4" data-oid="_bfumw6">
                    <nav className="flex justify-between items-center" data-oid="gfi075.">
                        <div className="flex items-center space-x-3" data-oid=".e60-:p">
                            <Image
                                src="/logo.png"
                                alt="南通灵西智码科技有限公司"
                                width={40}
                                height={40}
                                className="w-10 h-10"
                                data-oid="x3avnt9"
                            />

                            <span
                                className="text-xl font-semibold text-gray-800"
                                data-oid="e14ripf"
                            >
                                南通灵西智码科技有限公司
                            </span>
                        </div>
                        <div className="hidden md:flex space-x-8" data-oid="j_6:jb9">
                            <a
                                href="#features"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="3o5ygqk"
                            >
                                产品功能
                            </a>
                            <a
                                href="#solutions"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="bymg5-a"
                            >
                                解决方案
                            </a>
                            <a
                                href="#compliance"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="88n07kq"
                            >
                                合规指南
                            </a>
                            <a
                                href="#cases"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="uadtvnp"
                            >
                                客户案例
                            </a>
                        </div>
                        <div className="flex space-x-4" data-oid="f9730fi">
                            <button
                                className="px-4 py-2 text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
                                data-oid="lqe6gt6"
                            >
                                免费试用
                            </button>
                            <button
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                                data-oid="h-g9soa"
                            >
                                立即咨询
                            </button>
                        </div>
                    </nav>
                </div>
            </header>

            {/* Hero Section */}
            <section className="py-20 px-6" data-oid="sr7k0e6">
                <div className="max-w-7xl mx-auto" data-oid="jmkfg_-">
                    <div className="grid lg:grid-cols-2 gap-12 items-center" data-oid="3kkwn7j">
                        <div
                            className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                            data-oid="c--6:aa"
                        >
                            <div
                                className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium mb-6"
                                data-oid="u9-oxnr"
                            >
                                🎯 与国家药监局数据库无缝对接
                            </div>
                            <h1
                                className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6"
                                data-oid="yt66lrw"
                            >
                                全链路UDI
                                <span className="text-blue-600" data-oid="wsulost">
                                    合规管理
                                </span>
                                专家系统
                            </h1>
                            <p
                                className="text-xl text-gray-600 mb-8 leading-relaxed"
                                data-oid="0ku1kx6"
                            >
                                支持申报/下载DI数据，GS1标准兼容，全流程追溯能力，
                                与PDA硬件协同优势，助力医疗器械企业实现合规管理
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4" data-oid="9kvs4.z">
                                <button
                                    className="px-8 py-4 bg-blue-600 text-white rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
                                    data-oid="x8srdam"
                                >
                                    观看产品演示
                                </button>
                                <button
                                    className="px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-lg text-lg font-semibold hover:bg-blue-50 transition-colors"
                                    data-oid="si6hycr"
                                >
                                    下载解决方案
                                </button>
                            </div>
                        </div>
                        <div className="relative" data-oid="e9de57w">
                            <div
                                className="bg-white rounded-2xl shadow-2xl p-8 border border-blue-100"
                                data-oid="1a2x69q"
                            >
                                <div
                                    className="flex items-center justify-between mb-6"
                                    data-oid="q8k95b3"
                                >
                                    <h3
                                        className="text-lg font-semibold text-gray-800"
                                        data-oid="pp7zwj4"
                                    >
                                        UDI管理控制台
                                    </h3>
                                    <div className="flex space-x-2" data-oid="h_bb54o">
                                        <div
                                            className="w-3 h-3 bg-red-400 rounded-full"
                                            data-oid="ozsqikm"
                                        ></div>
                                        <div
                                            className="w-3 h-3 bg-yellow-400 rounded-full"
                                            data-oid="c06w3nu"
                                        ></div>
                                        <div
                                            className="w-3 h-3 bg-green-400 rounded-full"
                                            data-oid="dr:wluv"
                                        ></div>
                                    </div>
                                </div>
                                <div className="space-y-4" data-oid="eabts58">
                                    <div
                                        className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200"
                                        data-oid="rr0lt3f"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="5u81uh-">
                                            药监局数据库连接
                                        </span>
                                        <span
                                            className="text-green-600 font-semibold"
                                            data-oid="ypx.txi"
                                        >
                                            ✓ 已连接
                                        </span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200"
                                        data-oid="rha3wp1"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="2vpyqp8">
                                            GS1标准兼容
                                        </span>
                                        <span
                                            className="text-blue-600 font-semibold"
                                            data-oid="nv-3hbp"
                                        >
                                            ✓ 已验证
                                        </span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200"
                                        data-oid="4v1rk1b"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="g9y4qgz">
                                            实时追溯监控
                                        </span>
                                        <span
                                            className="text-gray-600 font-semibold"
                                            data-oid="2a1a:6g"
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
                <section id="features" className="py-20 bg-white" data-oid=".4gxgg7">
                    <div className="max-w-7xl mx-auto px-6" data-oid="kcwpdw-">
                        <div className="text-center mb-16" data-oid="nlwenn5">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-4"
                                data-oid="jh:3acs"
                            >
                                UDI全流程功能展示
                            </h2>
                            <p className="text-xl text-gray-600" data-oid="h6pw7k0">
                                从申报到追溯，全链路数字化管理
                            </p>
                        </div>

                        <div
                            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
                            data-oid="oggqsm2"
                        >
                            {memoizedFeatures.map((feature, index) => (
                                <div
                                    key={feature.id}
                                    className="group cursor-pointer"
                                    data-oid="4ackmal"
                                >
                                    <div
                                        className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl border border-blue-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                                        data-oid="f-l117l"
                                    >
                                        <div className="text-4xl mb-4" data-oid="6vxmc5x">
                                            {feature.icon}
                                        </div>
                                        <h3
                                            className="text-xl font-semibold text-gray-900 mb-3"
                                            data-oid="bdyuj0f"
                                        >
                                            {feature.title}
                                        </h3>
                                        <p className="text-gray-600 mb-4" data-oid="-..:sj.">
                                            {feature.description}
                                        </p>
                                        <div
                                            className="bg-green-100 text-green-800 text-sm font-medium px-3 py-2 rounded-lg"
                                            data-oid="5-8a1m8"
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
                    data-oid="lapa7fk"
                >
                    <div className="max-w-7xl mx-auto px-6" data-oid="1ospyj-">
                        <div className="text-center mb-16" data-oid=":gsu.2j">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-4"
                                data-oid="skzrjs:"
                            >
                                行业解决方案
                            </h2>
                            <p className="text-xl text-gray-600" data-oid="o71rfoy">
                                针对高风险医疗器械的专业化管理
                            </p>
                        </div>

                        <div className="grid lg:grid-cols-2 gap-8" data-oid="yynm8d:">
                            {solutions.map((solution, index) => (
                                <div
                                    key={index}
                                    className="bg-white rounded-2xl p-8 shadow-lg border border-blue-100"
                                    data-oid="a6iymg-"
                                >
                                    <h3
                                        className="text-2xl font-semibold text-gray-900 mb-4"
                                        data-oid="r16hsm-"
                                    >
                                        {solution.title}
                                    </h3>
                                    <p className="text-gray-600 mb-6" data-oid="wqqv55y">
                                        {solution.description}
                                    </p>
                                    <div className="flex flex-wrap gap-2" data-oid="bfw1wfg">
                                        {solution.features.map((feature, idx) => (
                                            <span
                                                key={idx}
                                                className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                                                data-oid="9g4.pjn"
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
            <section id="compliance" className="py-20 bg-white" data-oid="odw6ysy">
                <div className="max-w-7xl mx-auto px-6" data-oid="fwhrxrg">
                    <div className="grid lg:grid-cols-2 gap-12 items-center" data-oid="dyylq_n">
                        <div data-oid="k0nwcsj">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-6"
                                data-oid="peg.cd3"
                            >
                                合规指南与政策支持
                            </h2>
                            <div className="space-y-6" data-oid="ikui3uc">
                                <div className="flex items-start space-x-4" data-oid="vwvg41s">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="02gki81"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="drb:o--"
                                        >
                                            1
                                        </span>
                                    </div>
                                    <div data-oid="xew:9s3">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="8k5q784"
                                        >
                                            国家药监局2025年新规
                                        </h3>
                                        <p className="text-gray-600" data-oid="0dt69uq">
                                            实时更新政策动态，确保合规管理
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4" data-oid="rx6vvis">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="2w2k5ol"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="6prlz3u"
                                        >
                                            2
                                        </span>
                                    </div>
                                    <div data-oid="gjzdr8j">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="raqx5_o"
                                        >
                                            GS1编码规则
                                        </h3>
                                        <p className="text-gray-600" data-oid="ecuu-hq">
                                            中国93%器械企业采用的标准化编码
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4" data-oid="r44-z0q">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="9w-ju5r"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="_3ho.48"
                                        >
                                            3
                                        </span>
                                    </div>
                                    <div data-oid="creu1-y">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="kr11qol"
                                        >
                                            数据库操作指南
                                        </h3>
                                        <p className="text-gray-600" data-oid="-:k305z">
                                            详细的API对接文档和操作手册
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div
                            className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-8"
                            data-oid="j1ob15t"
                        >
                            <h3
                                className="text-xl font-semibold text-gray-900 mb-6"
                                data-oid="qk_ewzt"
                            >
                                免费资源下载
                            </h3>
                            <div className="space-y-4" data-oid=".nl:p44">
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="-62bfxs"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="utd6tgd"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="jexwvzh"
                                        >
                                            药监局UDI数据库对接指南
                                        </span>
                                        <span className="text-blue-600" data-oid="o_:q92u">
                                            📄
                                        </span>
                                    </div>
                                </div>
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="gy4.wvw"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="md7fbya"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="j3bsqx0"
                                        >
                                            GS1赋码操作手册
                                        </span>
                                        <span className="text-blue-600" data-oid="o-xc-ul">
                                            📄
                                        </span>
                                    </div>
                                </div>
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="-czr6jo"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="vj2weev"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="_pdv66s"
                                        >
                                            2025年UDI新规解读
                                        </span>
                                        <span className="text-blue-600" data-oid="u:yi7.0">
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
            <section id="cases" className="py-20 bg-gray-50" data-oid="aobldrm">
                <div className="max-w-7xl mx-auto px-6" data-oid="g4o039t">
                    <div className="text-center mb-16" data-oid="mezbmgz">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4" data-oid="ug3sq4l">
                            客户成功案例
                        </h2>
                        <p className="text-xl text-gray-600" data-oid="hmcc1o8">
                            真实数据展示管理效率提升
                        </p>
                    </div>

                    <div
                        className="bg-white rounded-2xl shadow-xl p-8 border border-blue-100"
                        data-oid="sdf572j"
                    >
                        <div className="grid lg:grid-cols-3 gap-8" data-oid="kggko5j">
                            <div className="text-center" data-oid="n.8f7o8">
                                <div
                                    className="text-4xl font-bold text-blue-600 mb-2"
                                    data-oid="ys2ut21"
                                >
                                    72小时 → 4小时
                                </div>
                                <p className="text-gray-600" data-oid="z8364nz">
                                    召回响应时间大幅缩短
                                </p>
                            </div>
                            <div className="text-center" data-oid="ms.0xfs">
                                <div
                                    className="text-4xl font-bold text-green-600 mb-2"
                                    data-oid="bxxaju7"
                                >
                                    50%
                                </div>
                                <p className="text-gray-600" data-oid="629irna">
                                    注册效率提升
                                </p>
                            </div>
                            <div className="text-center" data-oid="6jntqzh">
                                <div
                                    className="text-4xl font-bold text-purple-600 mb-2"
                                    data-oid="ucz2jkt"
                                >
                                    70%
                                </div>
                                <p className="text-gray-600" data-oid="a.rjjr4">
                                    人工审核减少
                                </p>
                            </div>
                        </div>
                        <div className="mt-8 p-6 bg-blue-50 rounded-xl" data-oid="rb:y53j">
                            <p className="text-gray-700 italic text-center" data-oid="qw5ne9r">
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
                data-oid="auitm21"
            >
                <div className="max-w-4xl mx-auto text-center px-6" data-oid="z2_qf:z">
                    <h2 className="text-4xl font-bold text-white mb-6" data-oid="-3..t:8">
                        开启您的UDI合规管理之旅
                    </h2>
                    <p className="text-xl text-blue-100 mb-8" data-oid="9-92d8q">
                        专业技术支持，助您快速实现合规管理目标
                    </p>
                    <div
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                        data-oid="pcqa8a."
                    >
                        <button
                            className="px-8 py-4 bg-white text-blue-600 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg"
                            data-oid="4yjn.ca"
                        >
                            免费试用30天
                        </button>
                        <button
                            className="px-8 py-4 border-2 border-white text-white rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
                            data-oid="3noa_c0"
                        >
                            预约专家咨询
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12" data-oid="x-sq0ng">
                <div className="max-w-7xl mx-auto px-6" data-oid="e4komc1">
                    <div className="grid md:grid-cols-4 gap-8" data-oid="jrdv8bo">
                        <div data-oid="ug4946c">
                            <div className="flex items-center space-x-3 mb-4" data-oid="apa_.i6">
                                <Image
                                    src="/logo.png"
                                    alt="南通灵西智码科技有限公司"
                                    width={32}
                                    height={32}
                                    className="w-8 h-8"
                                    data-oid="4d54_sk"
                                />

                                <span className="text-lg font-semibold" data-oid="bx0fcdj">
                                    南通灵西智码科技有限公司
                                </span>
                            </div>
                            <p className="text-gray-400" data-oid="agmv9s3">
                                南通灵西智码科技有限公司 - 全链路UDI合规管理解决方案提供商
                            </p>
                        </div>
                        <div data-oid="6lf.xc2">
                            <h3 className="font-semibold mb-4" data-oid="u6ylamm">
                                产品功能
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="y16b9gb">
                                <li data-oid="ohl:436">UDI申报管理</li>
                                <li data-oid="8fmn2cs">多级包装管理</li>
                                <li data-oid="xnc_f-v">PDA移动应用</li>
                                <li data-oid="4u9s45r">全流程追溯</li>
                            </ul>
                        </div>
                        <div data-oid="coa:luw">
                            <h3 className="font-semibold mb-4" data-oid="g.yljhk">
                                解决方案
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="1ev-8t8">
                                <li data-oid="kjuabu3">植入类高值耗材</li>
                                <li data-oid="ltrcpxu">冷链医疗器械</li>
                                <li data-oid="kjtlodo">三甲医院管理</li>
                                <li data-oid="g1m_.s8">生产企业合规</li>
                            </ul>
                        </div>
                        <div data-oid="ygy37df">
                            <h3 className="font-semibold mb-4" data-oid="oyjwsvd">
                                联系我们
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="rgia8fd">
                                <li data-oid="1rmun7c">技术支持热线</li>
                                <li data-oid=".3j76x4">在线客服咨询</li>
                                <li data-oid="yzipfdb">邮件：support@udi.com</li>
                                <li data-oid="v7ekodu">微信：UDI专家</li>
                            </ul>
                        </div>
                    </div>
                    <div
                        className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400"
                        data-oid="hkhx9yd"
                    >
                        <p data-oid="7y:46xt">
                            © 2025 南通灵西智码科技有限公司. 保留所有权利. | 隐私政策 | 服务条款
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
