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
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white" data-oid="bucw:b:">
            {/* Header */}
            <header className="bg-white shadow-sm border-b border-blue-100" data-oid="r1d_1yt">
                <div className="max-w-7xl mx-auto px-6 py-4" data-oid="3j-_x3g">
                    <nav className="flex justify-between items-center" data-oid="rnyu8:o">
                        <div className="flex items-center space-x-3" data-oid="836ps4d">
                            <Image
                                src="/logo.png"
                                alt="南通灵西智码科技有限公司"
                                width={40}
                                height={40}
                                className="w-10 h-10"
                                data-oid="6igle_j"
                            />

                            <span
                                className="text-xl font-semibold text-gray-800"
                                data-oid="vmqmb9k"
                            >
                                南通灵西智码科技有限公司
                            </span>
                        </div>
                        <div className="hidden md:flex space-x-8" data-oid="ghvl83f">
                            <a
                                href="#features"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="rec_x-f"
                            >
                                产品功能
                            </a>
                            <a
                                href="#solutions"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="99dvkk3"
                            >
                                解决方案
                            </a>
                            <a
                                href="#compliance"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="f-pu55w"
                            >
                                合规指南
                            </a>
                            <a
                                href="#cases"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="4g3814x"
                            >
                                客户案例
                            </a>
                        </div>
                        <div className="flex space-x-4" data-oid="bcl3qv5">
                            <button
                                className="px-4 py-2 text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
                                data-oid="1zlb8to"
                            >
                                免费试用
                            </button>
                            <button
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                                data-oid="e_:t2xv"
                            >
                                立即咨询
                            </button>
                        </div>
                    </nav>
                </div>
            </header>

            {/* Hero Section */}
            <section className="py-20 px-6" data-oid="97fk-70">
                <div className="max-w-7xl mx-auto" data-oid="zs6u3_v">
                    <div className="grid lg:grid-cols-2 gap-12 items-center" data-oid="e46k:ld">
                        <div
                            className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                            data-oid="9nec4w9"
                        >
                            <div
                                className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium mb-6"
                                data-oid="q9g_-a2"
                            >
                                🎯 与国家药监局数据库无缝对接
                            </div>
                            <h1
                                className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6"
                                data-oid="_mr2037"
                            >
                                全链路UDI
                                <span className="text-blue-600" data-oid="nl0f9x0">
                                    合规管理
                                </span>
                                专家系统
                            </h1>
                            <p
                                className="text-xl text-gray-600 mb-8 leading-relaxed"
                                data-oid="iojru4c"
                            >
                                支持申报/下载DI数据，GS1标准兼容，全流程追溯能力，
                                与PDA硬件协同优势，助力医疗器械企业实现合规管理
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4" data-oid="o.uzp0d">
                                <button
                                    className="px-8 py-4 bg-blue-600 text-white rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
                                    data-oid="p96:-qp"
                                >
                                    观看产品演示
                                </button>
                                <button
                                    className="px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-lg text-lg font-semibold hover:bg-blue-50 transition-colors"
                                    data-oid="tc.ccq2"
                                >
                                    下载解决方案
                                </button>
                            </div>
                        </div>
                        <div className="relative" data-oid="m3qkkrj">
                            <div
                                className="bg-white rounded-2xl shadow-2xl p-8 border border-blue-100"
                                data-oid="o-9wrak"
                            >
                                <div
                                    className="flex items-center justify-between mb-6"
                                    data-oid=":-3-m60"
                                >
                                    <h3
                                        className="text-lg font-semibold text-gray-800"
                                        data-oid="v438gea"
                                    >
                                        UDI管理控制台
                                    </h3>
                                    <div className="flex space-x-2" data-oid="5wfrt28">
                                        <div
                                            className="w-3 h-3 bg-red-400 rounded-full"
                                            data-oid="035ahz6"
                                        ></div>
                                        <div
                                            className="w-3 h-3 bg-yellow-400 rounded-full"
                                            data-oid="2z2tlfg"
                                        ></div>
                                        <div
                                            className="w-3 h-3 bg-green-400 rounded-full"
                                            data-oid="36b_vf0"
                                        ></div>
                                    </div>
                                </div>
                                <div className="space-y-4" data-oid="a_.k33e">
                                    <div
                                        className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200"
                                        data-oid="j1r621t"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="15l5f-f">
                                            药监局数据库连接
                                        </span>
                                        <span
                                            className="text-green-600 font-semibold"
                                            data-oid="j9.e5n."
                                        >
                                            ✓ 已连接
                                        </span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200"
                                        data-oid="1.azkw5"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="m6ak2g1">
                                            GS1标准兼容
                                        </span>
                                        <span
                                            className="text-blue-600 font-semibold"
                                            data-oid="47i87_x"
                                        >
                                            ✓ 已验证
                                        </span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200"
                                        data-oid="j::zvzv"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="mrntp47">
                                            实时追溯监控
                                        </span>
                                        <span
                                            className="text-gray-600 font-semibold"
                                            data-oid="ha7xvq8"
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
                <section id="features" className="py-20 bg-white" data-oid="aotwj-x">
                    <div className="max-w-7xl mx-auto px-6" data-oid="crhpq1t">
                        <div className="text-center mb-16" data-oid="eptg.vu">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-4"
                                data-oid="we3nqp_"
                            >
                                UDI全流程功能展示
                            </h2>
                            <p className="text-xl text-gray-600" data-oid="jmgfmjj">
                                从申报到追溯，全链路数字化管理
                            </p>
                        </div>

                        <div
                            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
                            data-oid="xpae3qg"
                        >
                            {memoizedFeatures.map((feature, index) => (
                                <div
                                    key={feature.id}
                                    className="group cursor-pointer"
                                    data-oid="p-9pz.v"
                                >
                                    <div
                                        className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl border border-blue-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                                        data-oid="m2wiwjg"
                                    >
                                        <div className="text-4xl mb-4" data-oid="cootnjl">
                                            {feature.icon}
                                        </div>
                                        <h3
                                            className="text-xl font-semibold text-gray-900 mb-3"
                                            data-oid="dh-ii6z"
                                        >
                                            {feature.title}
                                        </h3>
                                        <p className="text-gray-600 mb-4" data-oid="p.55yqb">
                                            {feature.description}
                                        </p>
                                        <div
                                            className="bg-green-100 text-green-800 text-sm font-medium px-3 py-2 rounded-lg"
                                            data-oid="qwczp83"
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
                    data-oid="v:j-4_r"
                >
                    <div className="max-w-7xl mx-auto px-6" data-oid="kwoxujd">
                        <div className="text-center mb-16" data-oid="2oovhnh">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-4"
                                data-oid="t79__75"
                            >
                                行业解决方案
                            </h2>
                            <p className="text-xl text-gray-600" data-oid="ooyz9dt">
                                针对高风险医疗器械的专业化管理
                            </p>
                        </div>

                        <div className="grid lg:grid-cols-2 gap-8" data-oid="gjnh647">
                            {solutions.map((solution, index) => (
                                <div
                                    key={index}
                                    className="bg-white rounded-2xl p-8 shadow-lg border border-blue-100"
                                    data-oid="dzjvy27"
                                >
                                    <h3
                                        className="text-2xl font-semibold text-gray-900 mb-4"
                                        data-oid="dsm_3ag"
                                    >
                                        {solution.title}
                                    </h3>
                                    <p className="text-gray-600 mb-6" data-oid="u_1:t3p">
                                        {solution.description}
                                    </p>
                                    <div className="flex flex-wrap gap-2" data-oid="99qhjr_">
                                        {solution.features.map((feature, idx) => (
                                            <span
                                                key={idx}
                                                className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                                                data-oid="mo6y:pi"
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
            <section id="compliance" className="py-20 bg-white" data-oid="uhp03cv">
                <div className="max-w-7xl mx-auto px-6" data-oid="wk:ywk9">
                    <div className="grid lg:grid-cols-2 gap-12 items-center" data-oid="ic5xbez">
                        <div data-oid="htwa0cb">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-6"
                                data-oid="eup65vw"
                            >
                                合规指南与政策支持
                            </h2>
                            <div className="space-y-6" data-oid="pobtujr">
                                <div className="flex items-start space-x-4" data-oid="n7jpfl8">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="ox-we_-"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="bqmta:0"
                                        >
                                            1
                                        </span>
                                    </div>
                                    <div data-oid="2x:zoo5">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="._hqyti"
                                        >
                                            国家药监局2025年新规
                                        </h3>
                                        <p className="text-gray-600" data-oid="wmrpa-x">
                                            实时更新政策动态，确保合规管理
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4" data-oid="oykaloz">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="b_.hu4_"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="3na6joo"
                                        >
                                            2
                                        </span>
                                    </div>
                                    <div data-oid="nop2uur">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="_:5o7y9"
                                        >
                                            GS1编码规则
                                        </h3>
                                        <p className="text-gray-600" data-oid="z_by:mm">
                                            中国93%器械企业采用的标准化编码
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4" data-oid="hy0t5:g">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="pbpk50h"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="waom4wz"
                                        >
                                            3
                                        </span>
                                    </div>
                                    <div data-oid="yfor-6w">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="uoglzjw"
                                        >
                                            数据库操作指南
                                        </h3>
                                        <p className="text-gray-600" data-oid="6:tym.b">
                                            详细的API对接文档和操作手册
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div
                            className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-8"
                            data-oid="lih6gd6"
                        >
                            <h3
                                className="text-xl font-semibold text-gray-900 mb-6"
                                data-oid="hjdt9_i"
                            >
                                免费资源下载
                            </h3>
                            <div className="space-y-4" data-oid="gtcu9o5">
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="ek4n.7d"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="ei7favj"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="975hcpo"
                                        >
                                            药监局UDI数据库对接指南
                                        </span>
                                        <span className="text-blue-600" data-oid="zwf3d3g">
                                            📄
                                        </span>
                                    </div>
                                </div>
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="py3_19c"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="4ebtc4:"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid=":mbu_ri"
                                        >
                                            GS1赋码操作手册
                                        </span>
                                        <span className="text-blue-600" data-oid="ta2o47d">
                                            📄
                                        </span>
                                    </div>
                                </div>
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="v6q9ggr"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="ks.smc0"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="60tet_-"
                                        >
                                            2025年UDI新规解读
                                        </span>
                                        <span className="text-blue-600" data-oid="vep1v10">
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
            <section id="cases" className="py-20 bg-gray-50" data-oid=".t1x7ib">
                <div className="max-w-7xl mx-auto px-6" data-oid="q6ts9uv">
                    <div className="text-center mb-16" data-oid="1ixyx1_">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4" data-oid="h9nkk99">
                            客户成功案例
                        </h2>
                        <p className="text-xl text-gray-600" data-oid="mbw37k8">
                            真实数据展示管理效率提升
                        </p>
                    </div>

                    <div
                        className="bg-white rounded-2xl shadow-xl p-8 border border-blue-100"
                        data-oid="u9-h..j"
                    >
                        <div className="grid lg:grid-cols-3 gap-8" data-oid="742l8fw">
                            <div className="text-center" data-oid="zc404d5">
                                <div
                                    className="text-4xl font-bold text-blue-600 mb-2"
                                    data-oid="706lzeq"
                                >
                                    72小时 → 4小时
                                </div>
                                <p className="text-gray-600" data-oid="gyfzvs.">
                                    召回响应时间大幅缩短
                                </p>
                            </div>
                            <div className="text-center" data-oid="gerhhsu">
                                <div
                                    className="text-4xl font-bold text-green-600 mb-2"
                                    data-oid="3k-9m:k"
                                >
                                    50%
                                </div>
                                <p className="text-gray-600" data-oid="w30oqss">
                                    注册效率提升
                                </p>
                            </div>
                            <div className="text-center" data-oid="icb5bnr">
                                <div
                                    className="text-4xl font-bold text-purple-600 mb-2"
                                    data-oid="qxe0ugu"
                                >
                                    70%
                                </div>
                                <p className="text-gray-600" data-oid="tyyngp.">
                                    人工审核减少
                                </p>
                            </div>
                        </div>
                        <div className="mt-8 p-6 bg-blue-50 rounded-xl" data-oid="ujud.rh">
                            <p className="text-gray-700 italic text-center" data-oid="zi7f0pi">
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
                data-oid="-4ehgul"
            >
                <div className="max-w-4xl mx-auto text-center px-6" data-oid="gajx4xs">
                    <h2 className="text-4xl font-bold text-white mb-6" data-oid="ynq.e9c">
                        开启您的UDI合规管理之旅
                    </h2>
                    <p className="text-xl text-blue-100 mb-8" data-oid="bd.6qlx">
                        专业技术支持，助您快速实现合规管理目标
                    </p>
                    <div
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                        data-oid="qt9o2_a"
                    >
                        <button
                            className="px-8 py-4 bg-white text-blue-600 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg"
                            data-oid=".3:gb4v"
                        >
                            免费试用30天
                        </button>
                        <button
                            className="px-8 py-4 border-2 border-white text-white rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
                            data-oid="2x-a1ne"
                        >
                            预约专家咨询
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12" data-oid="oz.1_0p">
                <div className="max-w-7xl mx-auto px-6" data-oid="lsmn448">
                    <div className="grid md:grid-cols-4 gap-8" data-oid="o25t680">
                        <div data-oid="w8r7p3v">
                            <div className="flex items-center space-x-3 mb-4" data-oid="75_plc:">
                                <Image
                                    src="/logo.png"
                                    alt="南通灵西智码科技有限公司"
                                    width={32}
                                    height={32}
                                    className="w-8 h-8"
                                    data-oid="nq5micl"
                                />

                                <span className="text-lg font-semibold" data-oid="kv0liw4">
                                    南通灵西智码科技有限公司
                                </span>
                            </div>
                            <p className="text-gray-400" data-oid="cd80c1o">
                                南通灵西智码科技有限公司 - 全链路UDI合规管理解决方案提供商
                            </p>
                        </div>
                        <div data-oid="n3j2brl">
                            <h3 className="font-semibold mb-4" data-oid="tegsh-e">
                                产品功能
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="9cio62a">
                                <li data-oid="3xsmt:n">UDI申报管理</li>
                                <li data-oid="9v00826">多级包装管理</li>
                                <li data-oid="8s.gmq3">PDA移动应用</li>
                                <li data-oid="dyzpbnn">全流程追溯</li>
                            </ul>
                        </div>
                        <div data-oid="px:v3at">
                            <h3 className="font-semibold mb-4" data-oid="9r:2aoa">
                                解决方案
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="wazv295">
                                <li data-oid="w99bl8l">植入类高值耗材</li>
                                <li data-oid="awqrjiz">冷链医疗器械</li>
                                <li data-oid="9oyf329">三甲医院管理</li>
                                <li data-oid=".ddrotg">生产企业合规</li>
                            </ul>
                        </div>
                        <div data-oid="c-23t3p">
                            <h3 className="font-semibold mb-4" data-oid="_hoex8v">
                                联系我们
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="4qimkx_">
                                <li data-oid="9wuwh8r">技术支持热线</li>
                                <li data-oid="3zez1cs">在线客服咨询</li>
                                <li data-oid="g:bkqqp">邮件：support@udi.com</li>
                                <li data-oid="g-w.lne">微信：UDI专家</li>
                            </ul>
                        </div>
                    </div>
                    <div
                        className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400"
                        data-oid="fotj45f"
                    >
                        <p data-oid="tsfdqk9">
                            © 2025 南通灵西智码科技有限公司. 保留所有权利. | 隐私政策 | 服务条款
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
