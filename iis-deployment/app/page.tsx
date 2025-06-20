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
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white" data-oid="365e570">
            {/* Header */}
            <header className="bg-white shadow-sm border-b border-blue-100" data-oid="0u90t2i">
                <div className="max-w-7xl mx-auto px-6 py-4" data-oid="at4-72b">
                    <nav className="flex justify-between items-center" data-oid="aatth.d">
                        <div className="flex items-center space-x-3" data-oid="7zi_9mz">
                            <Image
                                src="/logo.png"
                                alt="南通灵西智码科技有限公司"
                                width={40}
                                height={40}
                                className="w-10 h-10"
                                data-oid="jr.m.ru"
                            />

                            <span
                                className="text-xl font-semibold text-gray-800"
                                data-oid="0gati9j"
                            >
                                南通灵西智码科技有限公司
                            </span>
                        </div>
                        <div className="hidden md:flex space-x-8" data-oid=":q8a9ar">
                            <a
                                href="#features"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="u8qts3d"
                            >
                                产品功能
                            </a>
                            <a
                                href="#solutions"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="6x8ptiv"
                            >
                                解决方案
                            </a>
                            <a
                                href="#compliance"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="7q6s4k4"
                            >
                                合规指南
                            </a>
                            <a
                                href="#cases"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="fq8ixi1"
                            >
                                客户案例
                            </a>
                        </div>
                        <div className="flex space-x-4" data-oid="q0476s2">
                            <button
                                className="px-4 py-2 text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
                                data-oid="58:dnxq"
                            >
                                免费试用
                            </button>
                            <button
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                                data-oid="c256n2a"
                            >
                                立即咨询
                            </button>
                        </div>
                    </nav>
                </div>
            </header>

            {/* Hero Section */}
            <section className="py-20 px-6" data-oid="en7gf.s">
                <div className="max-w-7xl mx-auto" data-oid="mrds.eh">
                    <div className="grid lg:grid-cols-2 gap-12 items-center" data-oid="bq6u256">
                        <div
                            className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                            data-oid="tltj984"
                        >
                            <div
                                className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium mb-6"
                                data-oid="hhhqya-"
                            >
                                🎯 与国家药监局数据库无缝对接
                            </div>
                            <h1
                                className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6"
                                data-oid="kj12.2p"
                            >
                                全链路UDI
                                <span className="text-blue-600" data-oid="8jfrtuc">
                                    合规管理
                                </span>
                                专家系统
                            </h1>
                            <p
                                className="text-xl text-gray-600 mb-8 leading-relaxed"
                                data-oid="ry.2abm"
                            >
                                支持申报/下载DI数据，GS1标准兼容，全流程追溯能力，
                                与PDA硬件协同优势，助力医疗器械企业实现合规管理
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4" data-oid="38lhjep">
                                <button
                                    className="px-8 py-4 bg-blue-600 text-white rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
                                    data-oid="guwk.6n"
                                >
                                    观看产品演示
                                </button>
                                <button
                                    className="px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-lg text-lg font-semibold hover:bg-blue-50 transition-colors"
                                    data-oid="yen.155"
                                >
                                    下载解决方案
                                </button>
                            </div>
                        </div>
                        <div className="relative" data-oid="g_sd2b5">
                            <div
                                className="bg-white rounded-2xl shadow-2xl p-8 border border-blue-100"
                                data-oid="lrv-ssc"
                            >
                                <div
                                    className="flex items-center justify-between mb-6"
                                    data-oid="po1:xx2"
                                >
                                    <h3
                                        className="text-lg font-semibold text-gray-800"
                                        data-oid="k016pdj"
                                    >
                                        UDI管理控制台
                                    </h3>
                                    <div className="flex space-x-2" data-oid="9.eir:2">
                                        <div
                                            className="w-3 h-3 bg-red-400 rounded-full"
                                            data-oid="gcds75."
                                        ></div>
                                        <div
                                            className="w-3 h-3 bg-yellow-400 rounded-full"
                                            data-oid="x0qmwlj"
                                        ></div>
                                        <div
                                            className="w-3 h-3 bg-green-400 rounded-full"
                                            data-oid=".n--j4o"
                                        ></div>
                                    </div>
                                </div>
                                <div className="space-y-4" data-oid="e:ri_ua">
                                    <div
                                        className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200"
                                        data-oid="8vb__qj"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="l5n9c.f">
                                            药监局数据库连接
                                        </span>
                                        <span
                                            className="text-green-600 font-semibold"
                                            data-oid="d_muq_-"
                                        >
                                            ✓ 已连接
                                        </span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200"
                                        data-oid="vj9wast"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="mhzew-0">
                                            GS1标准兼容
                                        </span>
                                        <span
                                            className="text-blue-600 font-semibold"
                                            data-oid="e443nvs"
                                        >
                                            ✓ 已验证
                                        </span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200"
                                        data-oid="do_wfwu"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="rt54.x7">
                                            实时追溯监控
                                        </span>
                                        <span
                                            className="text-gray-600 font-semibold"
                                            data-oid="9jmrr24"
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
                <section id="features" className="py-20 bg-white" data-oid=":mz8n1:">
                    <div className="max-w-7xl mx-auto px-6" data-oid="bgiz_21">
                        <div className="text-center mb-16" data-oid="oxkmisu">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-4"
                                data-oid="oxhqvs7"
                            >
                                UDI全流程功能展示
                            </h2>
                            <p className="text-xl text-gray-600" data-oid="ry11obt">
                                从申报到追溯，全链路数字化管理
                            </p>
                        </div>

                        <div
                            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
                            data-oid="enttdvb"
                        >
                            {memoizedFeatures.map((feature, index) => (
                                <div
                                    key={feature.id}
                                    className="group cursor-pointer"
                                    data-oid="gef-gi2"
                                >
                                    <div
                                        className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl border border-blue-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                                        data-oid="2xej09m"
                                    >
                                        <div className="text-4xl mb-4" data-oid="f38aqny">
                                            {feature.icon}
                                        </div>
                                        <h3
                                            className="text-xl font-semibold text-gray-900 mb-3"
                                            data-oid="j8:5_tz"
                                        >
                                            {feature.title}
                                        </h3>
                                        <p className="text-gray-600 mb-4" data-oid="0tfcgan">
                                            {feature.description}
                                        </p>
                                        <div
                                            className="bg-green-100 text-green-800 text-sm font-medium px-3 py-2 rounded-lg"
                                            data-oid="_w175ei"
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
                    data-oid="fwsfsfe"
                >
                    <div className="max-w-7xl mx-auto px-6" data-oid="e63ktbz">
                        <div className="text-center mb-16" data-oid="u0avh4f">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-4"
                                data-oid="wew_abk"
                            >
                                行业解决方案
                            </h2>
                            <p className="text-xl text-gray-600" data-oid="_3675:_">
                                针对高风险医疗器械的专业化管理
                            </p>
                        </div>

                        <div className="grid lg:grid-cols-2 gap-8" data-oid="eflyylt">
                            {solutions.map((solution, index) => (
                                <div
                                    key={index}
                                    className="bg-white rounded-2xl p-8 shadow-lg border border-blue-100"
                                    data-oid="8pdzkdl"
                                >
                                    <h3
                                        className="text-2xl font-semibold text-gray-900 mb-4"
                                        data-oid="su5l:tt"
                                    >
                                        {solution.title}
                                    </h3>
                                    <p className="text-gray-600 mb-6" data-oid="y8.1j8c">
                                        {solution.description}
                                    </p>
                                    <div className="flex flex-wrap gap-2" data-oid="dlpo3ar">
                                        {solution.features.map((feature, idx) => (
                                            <span
                                                key={idx}
                                                className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                                                data-oid="0..ljs."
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
            <section id="compliance" className="py-20 bg-white" data-oid="laj29sl">
                <div className="max-w-7xl mx-auto px-6" data-oid="rkx22p.">
                    <div className="grid lg:grid-cols-2 gap-12 items-center" data-oid="e:zz:jm">
                        <div data-oid="l13_:tz">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-6"
                                data-oid="c0ykppi"
                            >
                                合规指南与政策支持
                            </h2>
                            <div className="space-y-6" data-oid=":dap_4h">
                                <div className="flex items-start space-x-4" data-oid="85chn27">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="oatbqae"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="368e1l5"
                                        >
                                            1
                                        </span>
                                    </div>
                                    <div data-oid="ym5enhz">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="gicdfkc"
                                        >
                                            国家药监局2025年新规
                                        </h3>
                                        <p className="text-gray-600" data-oid="zsh3tni">
                                            实时更新政策动态，确保合规管理
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4" data-oid="r4tq-5s">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="ub2by_j"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="mn0enji"
                                        >
                                            2
                                        </span>
                                    </div>
                                    <div data-oid="hmx35wq">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid=".b25rz3"
                                        >
                                            GS1编码规则
                                        </h3>
                                        <p className="text-gray-600" data-oid="l-8vfao">
                                            中国93%器械企业采用的标准化编码
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4" data-oid="_3_fcw9">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="j26_:_b"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="c662qki"
                                        >
                                            3
                                        </span>
                                    </div>
                                    <div data-oid="28lg8fz">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="ep:9-jo"
                                        >
                                            数据库操作指南
                                        </h3>
                                        <p className="text-gray-600" data-oid="xjv81bn">
                                            详细的API对接文档和操作手册
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div
                            className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-8"
                            data-oid="x9.wwjw"
                        >
                            <h3
                                className="text-xl font-semibold text-gray-900 mb-6"
                                data-oid="ptfym08"
                            >
                                免费资源下载
                            </h3>
                            <div className="space-y-4" data-oid="bfb.hqt">
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="e4t2:0a"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="a3h:zzb"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="nk2j_45"
                                        >
                                            药监局UDI数据库对接指南
                                        </span>
                                        <span className="text-blue-600" data-oid="7j2c2fi">
                                            📄
                                        </span>
                                    </div>
                                </div>
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="d87r3xx"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="9uiradu"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="mvy2rg8"
                                        >
                                            GS1赋码操作手册
                                        </span>
                                        <span className="text-blue-600" data-oid="9y0:gho">
                                            📄
                                        </span>
                                    </div>
                                </div>
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="puhs672"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="wr3_ndl"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="3--:uch"
                                        >
                                            2025年UDI新规解读
                                        </span>
                                        <span className="text-blue-600" data-oid="_fp5ujf">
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
            <section id="cases" className="py-20 bg-gray-50" data-oid="2brlmj7">
                <div className="max-w-7xl mx-auto px-6" data-oid="g1q3etp">
                    <div className="text-center mb-16" data-oid="5qx6yf-">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4" data-oid="bowy7xu">
                            客户成功案例
                        </h2>
                        <p className="text-xl text-gray-600" data-oid="wd2wk-k">
                            真实数据展示管理效率提升
                        </p>
                    </div>

                    <div
                        className="bg-white rounded-2xl shadow-xl p-8 border border-blue-100"
                        data-oid="om0iu2w"
                    >
                        <div className="grid lg:grid-cols-3 gap-8" data-oid="cfc2ow4">
                            <div className="text-center" data-oid=".2zq.q-">
                                <div
                                    className="text-4xl font-bold text-blue-600 mb-2"
                                    data-oid="b9vved5"
                                >
                                    72小时 → 4小时
                                </div>
                                <p className="text-gray-600" data-oid="n32jq1q">
                                    召回响应时间大幅缩短
                                </p>
                            </div>
                            <div className="text-center" data-oid="0fpflan">
                                <div
                                    className="text-4xl font-bold text-green-600 mb-2"
                                    data-oid="o8pw0mn"
                                >
                                    50%
                                </div>
                                <p className="text-gray-600" data-oid="p_t::o_">
                                    注册效率提升
                                </p>
                            </div>
                            <div className="text-center" data-oid="b4ckcnw">
                                <div
                                    className="text-4xl font-bold text-purple-600 mb-2"
                                    data-oid="830t2ab"
                                >
                                    70%
                                </div>
                                <p className="text-gray-600" data-oid="1mybkqo">
                                    人工审核减少
                                </p>
                            </div>
                        </div>
                        <div className="mt-8 p-6 bg-blue-50 rounded-xl" data-oid="3y9ysut">
                            <p className="text-gray-700 italic text-center" data-oid="awxil7j">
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
                data-oid="5gf1cwc"
            >
                <div className="max-w-4xl mx-auto text-center px-6" data-oid="u2t.24s">
                    <h2 className="text-4xl font-bold text-white mb-6" data-oid="w18:b66">
                        开启您的UDI合规管理之旅
                    </h2>
                    <p className="text-xl text-blue-100 mb-8" data-oid="-5h.f:q">
                        专业技术支持，助您快速实现合规管理目标
                    </p>
                    <div
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                        data-oid="g1.or2p"
                    >
                        <button
                            className="px-8 py-4 bg-white text-blue-600 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg"
                            data-oid="70vs:ec"
                        >
                            免费试用30天
                        </button>
                        <button
                            className="px-8 py-4 border-2 border-white text-white rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
                            data-oid="6zu4d20"
                        >
                            预约专家咨询
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12" data-oid="rb:z158">
                <div className="max-w-7xl mx-auto px-6" data-oid="bv::tb-">
                    <div className="grid md:grid-cols-4 gap-8" data-oid="vi.fgji">
                        <div data-oid="_rj6nlj">
                            <div className="flex items-center space-x-3 mb-4" data-oid="tq_bhx_">
                                <Image
                                    src="/logo.png"
                                    alt="南通灵西智码科技有限公司"
                                    width={32}
                                    height={32}
                                    className="w-8 h-8"
                                    data-oid="ssky7mt"
                                />

                                <span className="text-lg font-semibold" data-oid="7zxu_v1">
                                    南通灵西智码科技有限公司
                                </span>
                            </div>
                            <p className="text-gray-400" data-oid="yulfy1x">
                                南通灵西智码科技有限公司 - 全链路UDI合规管理解决方案提供商
                            </p>
                        </div>
                        <div data-oid="m2k_jhr">
                            <h3 className="font-semibold mb-4" data-oid="b2lkrl6">
                                产品功能
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="68o7.y8">
                                <li data-oid="pt5z1_5">UDI申报管理</li>
                                <li data-oid="gzclt1s">多级包装管理</li>
                                <li data-oid="hicm7gp">PDA移动应用</li>
                                <li data-oid="lj-hgm_">全流程追溯</li>
                            </ul>
                        </div>
                        <div data-oid="i5::ze1">
                            <h3 className="font-semibold mb-4" data-oid=".42yne0">
                                解决方案
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="70_p4a3">
                                <li data-oid="2yvxrxb">植入类高值耗材</li>
                                <li data-oid="34ol:xq">冷链医疗器械</li>
                                <li data-oid="663jerr">三甲医院管理</li>
                                <li data-oid=":1.9d.x">生产企业合规</li>
                            </ul>
                        </div>
                        <div data-oid="30pdara">
                            <h3 className="font-semibold mb-4" data-oid="j7l05y3">
                                联系我们
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="mw9v6yv">
                                <li data-oid="3hr_ls7">技术支持热线</li>
                                <li data-oid="btfdxr8">在线客服咨询</li>
                                <li data-oid="pw1dxag">邮件：support@udi.com</li>
                                <li data-oid="tirdbzh">微信：UDI专家</li>
                            </ul>
                        </div>
                    </div>
                    <div
                        className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400"
                        data-oid="8d791bh"
                    >
                        <p data-oid="kxbnpue">
                            © 2025 南通灵西智码科技有限公司. 保留所有权利. | 隐私政策 | 服务条款
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
