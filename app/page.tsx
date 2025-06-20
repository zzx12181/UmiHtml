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
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white" data-oid="hg9-tw.">
            {/* Header */}
            <header className="bg-white shadow-sm border-b border-blue-100" data-oid="k00.du3">
                <div className="max-w-7xl mx-auto px-6 py-4" data-oid="c4zpnet">
                    <nav className="flex justify-between items-center" data-oid="2i:dzyb">
                        <div className="flex items-center space-x-3" data-oid="e3dysom">
                            <Image
                                src="/logo.png"
                                alt="南通灵西智码科技有限公司"
                                width={40}
                                height={40}
                                className="w-10 h-10"
                                data-oid="en0x6hq"
                            />

                            <span
                                className="text-xl font-semibold text-gray-800"
                                data-oid="_-ha2ya"
                            >
                                南通灵西智码科技有限公司
                            </span>
                        </div>
                        <div className="hidden md:flex space-x-8" data-oid="vt4y6pl">
                            <a
                                href="#features"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="bpizlki"
                            >
                                产品功能
                            </a>
                            <a
                                href="#solutions"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="g8et.1h"
                            >
                                解决方案
                            </a>
                            <a
                                href="#compliance"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="y2yqr2q"
                            >
                                合规指南
                            </a>
                            <a
                                href="#cases"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="7o3hlsb"
                            >
                                客户案例
                            </a>
                        </div>
                        <div className="flex space-x-4" data-oid="j-0nbue">
                            <button
                                className="px-4 py-2 text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
                                data-oid="1oxte:7"
                            >
                                免费试用
                            </button>
                            <button
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                                data-oid="77a81br"
                            >
                                立即咨询
                            </button>
                        </div>
                    </nav>
                </div>
            </header>

            {/* Hero Section */}
            <section className="py-20 px-6" data-oid="pd9on.-">
                <div className="max-w-7xl mx-auto" data-oid="jr_4hpg">
                    <div className="grid lg:grid-cols-2 gap-12 items-center" data-oid="szb9zmu">
                        <div
                            className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                            data-oid="um8j.mp"
                        >
                            <div
                                className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium mb-6"
                                data-oid=".:2hb5m"
                            >
                                🎯 与国家药监局数据库无缝对接
                            </div>
                            <h1
                                className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6"
                                data-oid="3r3jq68"
                            >
                                全链路UDI
                                <span className="text-blue-600" data-oid="kr0kp73">
                                    合规管理
                                </span>
                                专家系统
                            </h1>
                            <p
                                className="text-xl text-gray-600 mb-8 leading-relaxed"
                                data-oid="63xihz_"
                            >
                                支持申报/下载DI数据，GS1标准兼容，全流程追溯能力，
                                与PDA硬件协同优势，助力医疗器械企业实现合规管理
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4" data-oid="h89x9j5">
                                <button
                                    className="px-8 py-4 bg-blue-600 text-white rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
                                    data-oid="m5hz66b"
                                >
                                    观看产品演示
                                </button>
                                <button
                                    className="px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-lg text-lg font-semibold hover:bg-blue-50 transition-colors"
                                    data-oid="uc.0nvz"
                                >
                                    下载解决方案
                                </button>
                            </div>
                        </div>
                        <div className="relative" data-oid="la7u-j:">
                            <div
                                className="bg-white rounded-2xl shadow-2xl p-8 border border-blue-100"
                                data-oid="ebq5:98"
                            >
                                <div
                                    className="flex items-center justify-between mb-6"
                                    data-oid="nzuosix"
                                >
                                    <h3
                                        className="text-lg font-semibold text-gray-800"
                                        data-oid="g83l-mq"
                                    >
                                        UDI管理控制台
                                    </h3>
                                    <div className="flex space-x-2" data-oid="i0zqnxj">
                                        <div
                                            className="w-3 h-3 bg-red-400 rounded-full"
                                            data-oid=".a4clqp"
                                        ></div>
                                        <div
                                            className="w-3 h-3 bg-yellow-400 rounded-full"
                                            data-oid="53wc6ct"
                                        ></div>
                                        <div
                                            className="w-3 h-3 bg-green-400 rounded-full"
                                            data-oid="_nccfym"
                                        ></div>
                                    </div>
                                </div>
                                <div className="space-y-4" data-oid=":1ibs-1">
                                    <div
                                        className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200"
                                        data-oid="nn-dre:"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="-ptg_.m">
                                            药监局数据库连接
                                        </span>
                                        <span
                                            className="text-green-600 font-semibold"
                                            data-oid="57qf:d8"
                                        >
                                            ✓ 已连接
                                        </span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200"
                                        data-oid="vi4n327"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="77od2tz">
                                            GS1标准兼容
                                        </span>
                                        <span
                                            className="text-blue-600 font-semibold"
                                            data-oid="i_hc4w."
                                        >
                                            ✓ 已验证
                                        </span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200"
                                        data-oid="gkh_.43"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="twhfvwp">
                                            实时追溯监控
                                        </span>
                                        <span
                                            className="text-gray-600 font-semibold"
                                            data-oid="o2xf5n."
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
                <section id="features" className="py-20 bg-white" data-oid=".dw7ro5">
                    <div className="max-w-7xl mx-auto px-6" data-oid="14.p6t6">
                        <div className="text-center mb-16" data-oid="nkzjei9">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-4"
                                data-oid="edt.24a"
                            >
                                UDI全流程功能展示
                            </h2>
                            <p className="text-xl text-gray-600" data-oid="51m_4te">
                                从申报到追溯，全链路数字化管理
                            </p>
                        </div>

                        <div
                            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
                            data-oid="nrcdcso"
                        >
                            {memoizedFeatures.map((feature, index) => (
                                <div
                                    key={feature.id}
                                    className="group cursor-pointer"
                                    data-oid="5prfmg9"
                                >
                                    <div
                                        className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl border border-blue-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                                        data-oid="ee7..7u"
                                    >
                                        <div className="text-4xl mb-4" data-oid="vv3k64p">
                                            {feature.icon}
                                        </div>
                                        <h3
                                            className="text-xl font-semibold text-gray-900 mb-3"
                                            data-oid="gk.1_7_"
                                        >
                                            {feature.title}
                                        </h3>
                                        <p className="text-gray-600 mb-4" data-oid="uhcsq0v">
                                            {feature.description}
                                        </p>
                                        <div
                                            className="bg-green-100 text-green-800 text-sm font-medium px-3 py-2 rounded-lg"
                                            data-oid="iu4cr01"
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
                    data-oid="tnrk-6-"
                >
                    <div className="max-w-7xl mx-auto px-6" data-oid="ltezvfr">
                        <div className="text-center mb-16" data-oid="wzsvqe5">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-4"
                                data-oid="2is-.-f"
                            >
                                行业解决方案
                            </h2>
                            <p className="text-xl text-gray-600" data-oid="ej5ab6r">
                                针对高风险医疗器械的专业化管理
                            </p>
                        </div>

                        <div className="grid lg:grid-cols-2 gap-8" data-oid="pfg0tx8">
                            {solutions.map((solution, index) => (
                                <div
                                    key={index}
                                    className="bg-white rounded-2xl p-8 shadow-lg border border-blue-100"
                                    data-oid="z3unkur"
                                >
                                    <h3
                                        className="text-2xl font-semibold text-gray-900 mb-4"
                                        data-oid="ehfwug-"
                                    >
                                        {solution.title}
                                    </h3>
                                    <p className="text-gray-600 mb-6" data-oid="y9w1tlm">
                                        {solution.description}
                                    </p>
                                    <div className="flex flex-wrap gap-2" data-oid="hfji5oo">
                                        {solution.features.map((feature, idx) => (
                                            <span
                                                key={idx}
                                                className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                                                data-oid="q6fnu:o"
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
            <section id="compliance" className="py-20 bg-white" data-oid=":n01t7j">
                <div className="max-w-7xl mx-auto px-6" data-oid="0iyxq0r">
                    <div className="grid lg:grid-cols-2 gap-12 items-center" data-oid="81o04sr">
                        <div data-oid="epzlygg">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-6"
                                data-oid="6gi8zrm"
                            >
                                合规指南与政策支持
                            </h2>
                            <div className="space-y-6" data-oid="jpwh7n0">
                                <div className="flex items-start space-x-4" data-oid="6i9g2r5">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="4d2zhmi"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="g13tiv1"
                                        >
                                            1
                                        </span>
                                    </div>
                                    <div data-oid="-k_g:a1">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="aoku2i1"
                                        >
                                            国家药监局2025年新规
                                        </h3>
                                        <p className="text-gray-600" data-oid="7wfgf2c">
                                            实时更新政策动态，确保合规管理
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4" data-oid="q1.8yy:">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="yd-nj:_"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="bs-o41w"
                                        >
                                            2
                                        </span>
                                    </div>
                                    <div data-oid="_:kj1m9">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid=".2wm51t"
                                        >
                                            GS1编码规则
                                        </h3>
                                        <p className="text-gray-600" data-oid="hzp.vua">
                                            中国93%器械企业采用的标准化编码
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4" data-oid="201aku0">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="5od5o4y"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="uupeqvw"
                                        >
                                            3
                                        </span>
                                    </div>
                                    <div data-oid="ujw018t">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid=":ay-mln"
                                        >
                                            数据库操作指南
                                        </h3>
                                        <p className="text-gray-600" data-oid="03eho7:">
                                            详细的API对接文档和操作手册
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div
                            className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-8"
                            data-oid="-hptcj1"
                        >
                            <h3
                                className="text-xl font-semibold text-gray-900 mb-6"
                                data-oid="p4k32e2"
                            >
                                免费资源下载
                            </h3>
                            <div className="space-y-4" data-oid="1-i_m2u">
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="110d0cb"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="jo53o46"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="b:sxnn3"
                                        >
                                            药监局UDI数据库对接指南
                                        </span>
                                        <span className="text-blue-600" data-oid="z85570j">
                                            📄
                                        </span>
                                    </div>
                                </div>
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="2vwabns"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="3fjy5qp"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="w0wuu6v"
                                        >
                                            GS1赋码操作手册
                                        </span>
                                        <span className="text-blue-600" data-oid=":j8p10x">
                                            📄
                                        </span>
                                    </div>
                                </div>
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="fch5o5o"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="ruto:om"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="ijobxd6"
                                        >
                                            2025年UDI新规解读
                                        </span>
                                        <span className="text-blue-600" data-oid="-znpgkw">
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
            <section id="cases" className="py-20 bg-gray-50" data-oid="4w51m4j">
                <div className="max-w-7xl mx-auto px-6" data-oid="2t4nyn5">
                    <div className="text-center mb-16" data-oid="oqvdhl1">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4" data-oid="..cze_q">
                            客户成功案例
                        </h2>
                        <p className="text-xl text-gray-600" data-oid="z.dt-mw">
                            真实数据展示管理效率提升
                        </p>
                    </div>

                    <div
                        className="bg-white rounded-2xl shadow-xl p-8 border border-blue-100"
                        data-oid="6y1k21d"
                    >
                        <div className="grid lg:grid-cols-3 gap-8" data-oid="1v71ln1">
                            <div className="text-center" data-oid="8_uqx1n">
                                <div
                                    className="text-4xl font-bold text-blue-600 mb-2"
                                    data-oid="zj_o7mb"
                                >
                                    72小时 → 4小时
                                </div>
                                <p className="text-gray-600" data-oid="htemrjk">
                                    召回响应时间大幅缩短
                                </p>
                            </div>
                            <div className="text-center" data-oid="oiwuygt">
                                <div
                                    className="text-4xl font-bold text-green-600 mb-2"
                                    data-oid="80gr5gz"
                                >
                                    50%
                                </div>
                                <p className="text-gray-600" data-oid="q72_owf">
                                    注册效率提升
                                </p>
                            </div>
                            <div className="text-center" data-oid="ayl0irg">
                                <div
                                    className="text-4xl font-bold text-purple-600 mb-2"
                                    data-oid="j.dhyat"
                                >
                                    70%
                                </div>
                                <p className="text-gray-600" data-oid="-9rak..">
                                    人工审核减少
                                </p>
                            </div>
                        </div>
                        <div className="mt-8 p-6 bg-blue-50 rounded-xl" data-oid="iktzc5q">
                            <p className="text-gray-700 italic text-center" data-oid="xzp3fv.">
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
                data-oid="agkti4v"
            >
                <div className="max-w-4xl mx-auto text-center px-6" data-oid="_i4oc8i">
                    <h2 className="text-4xl font-bold text-white mb-6" data-oid="npezme4">
                        开启您的UDI合规管理之旅
                    </h2>
                    <p className="text-xl text-blue-100 mb-8" data-oid="in5sj:6">
                        专业技术支持，助您快速实现合规管理目标
                    </p>
                    <div
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                        data-oid="rzj73py"
                    >
                        <button
                            className="px-8 py-4 bg-white text-blue-600 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg"
                            data-oid="w1v2g-o"
                        >
                            免费试用30天
                        </button>
                        <button
                            className="px-8 py-4 border-2 border-white text-white rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
                            data-oid="mz34-x3"
                        >
                            预约专家咨询
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12" data-oid="3a.pfgq">
                <div className="max-w-7xl mx-auto px-6" data-oid="wwadp.3">
                    <div className="grid md:grid-cols-4 gap-8" data-oid="1zipdnp">
                        <div data-oid="ot4x3y8">
                            <div className="flex items-center space-x-3 mb-4" data-oid="f2r4md6">
                                <Image
                                    src="/logo.png"
                                    alt="南通灵西智码科技有限公司"
                                    width={32}
                                    height={32}
                                    className="w-8 h-8"
                                    data-oid="_dp8kdu"
                                />

                                <span className="text-lg font-semibold" data-oid="c6p56.z">
                                    南通灵西智码科技有限公司
                                </span>
                            </div>
                            <p className="text-gray-400" data-oid="r2n-.nb">
                                南通灵西智码科技有限公司 - 全链路UDI合规管理解决方案提供商
                            </p>
                        </div>
                        <div data-oid=":-nyh8l">
                            <h3 className="font-semibold mb-4" data-oid="_ekxgw0">
                                产品功能
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="fyaoxk5">
                                <li data-oid="q39-6jf">UDI申报管理</li>
                                <li data-oid="v0:nks1">多级包装管理</li>
                                <li data-oid="o7urkaj">PDA移动应用</li>
                                <li data-oid="qwws6p_">全流程追溯</li>
                            </ul>
                        </div>
                        <div data-oid="bbgmbnw">
                            <h3 className="font-semibold mb-4" data-oid="b:2q6a9">
                                解决方案
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="wo34j8.">
                                <li data-oid="-bh9-zj">植入类高值耗材</li>
                                <li data-oid=".ryyi:9">冷链医疗器械</li>
                                <li data-oid="d7vk1il">三甲医院管理</li>
                                <li data-oid="d-fm67_">生产企业合规</li>
                            </ul>
                        </div>
                        <div data-oid="s5p:c99">
                            <h3 className="font-semibold mb-4" data-oid="4zden_x">
                                联系我们
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="x9xxjzz">
                                <li data-oid="iqjx-wa">技术支持热线</li>
                                <li data-oid="e4dgsoj">在线客服咨询</li>
                                <li data-oid="ewdt8ag">邮件：support@udi.com</li>
                                <li data-oid="fjalu3k">微信：UDI专家</li>
                            </ul>
                        </div>
                    </div>
                    <div
                        className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400"
                        data-oid="lp566wl"
                    >
                        <p data-oid="w1ot61h">
                            © 2025 南通灵西智码科技有限公司. 保留所有权利. | 隐私政策 | 服务条款
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
