'use client';

import { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';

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
        value: '实现"一码联通"供应链，降低流通过程损耗',
        icon: '📦',
    },
    {
        id: 'mobile',
        title: 'PDA移动应用',
        description: '扫码出入库、实时同步追溯数据',
        value: '医院端实现"三码融合"',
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
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white" data-oid="y494t6b">
            {/* Header */}
            <header className="bg-white shadow-sm border-b border-blue-100" data-oid="7lj4-es">
                <div className="max-w-7xl mx-auto px-6 py-4" data-oid="qxx4n-t">
                    <nav className="flex justify-between items-center" data-oid="hiopc44">
                        <div className="flex items-center space-x-3" data-oid="vrkl_jx">
                            <Image
                                src="/logo.png"
                                alt="南通灵西智码科技有限公司"
                                width={40}
                                height={40}
                                className="w-10 h-10"
                                data-oid="-k27e_z"
                            />

                            <span
                                className="text-xl font-semibold text-gray-800"
                                data-oid="_3knu3-"
                            >
                                南通灵西智码科技有限公司
                            </span>
                        </div>
                        <div className="hidden md:flex space-x-8" data-oid="49.v4i4">
                            <a
                                href="#features"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="9kq633b"
                            >
                                产品功能
                            </a>
                            <a
                                href="#solutions"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="ou9ap7-"
                            >
                                解决方案
                            </a>
                            <a
                                href="#compliance"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="xclhy2:"
                            >
                                合规指南
                            </a>
                            <a
                                href="#cases"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="acy4d.0"
                            >
                                客户案例
                            </a>
                        </div>
                        <div className="flex space-x-4" data-oid="9a5zdwl">
                            <button
                                className="px-4 py-2 text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
                                data-oid="pn_1bwg"
                            >
                                免费试用
                            </button>
                            <button
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                                data-oid="an_au4k"
                            >
                                立即咨询
                            </button>
                        </div>
                    </nav>
                </div>
            </header>

            {/* Hero Section */}
            <section className="py-20 px-6" data-oid="biy.v.y">
                <div className="max-w-7xl mx-auto" data-oid=".1rt7ql">
                    <div className="grid lg:grid-cols-2 gap-12 items-center" data-oid="df1et7o">
                        <div
                            className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                            data-oid="tijh0qp"
                        >
                            <div
                                className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium mb-6"
                                data-oid="w:givh4"
                            >
                                🎯 与国家药监局数据库无缝对接
                            </div>
                            <h1
                                className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6"
                                data-oid="6mk263d"
                            >
                                全链路UDI
                                <span className="text-blue-600" data-oid="x_ikttr">
                                    合规管理
                                </span>
                                专家系统
                            </h1>
                            <p
                                className="text-xl text-gray-600 mb-8 leading-relaxed"
                                data-oid="j-b-lsp"
                            >
                                支持申报/下载DI数据，GS1标准兼容，全流程追溯能力，
                                与PDA硬件协同优势，助力医疗器械企业实现合规管理
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4" data-oid="qe.ozic">
                                <button
                                    className="px-8 py-4 bg-blue-600 text-white rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
                                    data-oid="mv55wp."
                                >
                                    观看产品演示
                                </button>
                                <Link
                                    href="/download"
                                    className="inline-block px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-lg text-lg font-semibold hover:bg-blue-50 transition-colors"
                                    data-oid="rdd05wc"
                                >
                                    下载解决方案
                                </Link>
                            </div>
                        </div>
                        <div className="relative" data-oid="xsp7xh4">
                            <div
                                className="bg-white rounded-2xl shadow-2xl p-8 border border-blue-100"
                                data-oid="wtm.p8w"
                            >
                                <div
                                    className="flex items-center justify-between mb-6"
                                    data-oid="eelydan"
                                >
                                    <h3
                                        className="text-lg font-semibold text-gray-800"
                                        data-oid="er-pg14"
                                    >
                                        UDI管理控制台
                                    </h3>
                                    <div className="flex space-x-2" data-oid="ug6y1cu">
                                        <div
                                            className="w-3 h-3 bg-red-400 rounded-full"
                                            data-oid="xb0j806"
                                        ></div>
                                        <div
                                            className="w-3 h-3 bg-yellow-400 rounded-full"
                                            data-oid="pst_6_5"
                                        ></div>
                                        <div
                                            className="w-3 h-3 bg-green-400 rounded-full"
                                            data-oid="gcq4ymh"
                                        ></div>
                                    </div>
                                </div>
                                <div className="space-y-4" data-oid="1ggv1e.">
                                    <div
                                        className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200"
                                        data-oid="uq4_l7d"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="nps86ig">
                                            药监局数据库连接
                                        </span>
                                        <span
                                            className="text-green-600 font-semibold"
                                            data-oid="r4x4.ew"
                                        >
                                            ✓ 已连接
                                        </span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200"
                                        data-oid="wi7q_:f"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="o952_2d">
                                            GS1标准兼容
                                        </span>
                                        <span
                                            className="text-blue-600 font-semibold"
                                            data-oid="ei90m7:"
                                        >
                                            ✓ 已验证
                                        </span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200"
                                        data-oid="te-1ova"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="8jenkpp">
                                            实时追溯监控
                                        </span>
                                        <span
                                            className="text-gray-600 font-semibold"
                                            data-oid="4mfdg5a"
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
                <section id="features" className="py-20 bg-white" data-oid="gbco.c9">
                    <div className="max-w-7xl mx-auto px-6" data-oid="nn6hill">
                        <div className="text-center mb-16" data-oid="za6gia4">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-4"
                                data-oid="mfr_q-6"
                            >
                                UDI全流程功能展示
                            </h2>
                            <p className="text-xl text-gray-600" data-oid="7g_0vdq">
                                从申报到追溯，全链路数字化管理
                            </p>
                        </div>

                        <div
                            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
                            data-oid="4jdzsc."
                        >
                            {memoizedFeatures.map((feature, index) => (
                                <div
                                    key={feature.id}
                                    className="group cursor-pointer"
                                    data-oid="y14thgo"
                                >
                                    <div
                                        className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl border border-blue-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                                        data-oid="bii_d7l"
                                    >
                                        <div className="text-4xl mb-4" data-oid="4s5.dhf">
                                            {feature.icon}
                                        </div>
                                        <h3
                                            className="text-xl font-semibold text-gray-900 mb-3"
                                            data-oid="7rr-78n"
                                        >
                                            {feature.title}
                                        </h3>
                                        <p className="text-gray-600 mb-4" data-oid=":i4rrzq">
                                            {feature.description}
                                        </p>
                                        <div
                                            className="bg-green-100 text-green-800 text-sm font-medium px-3 py-2 rounded-lg"
                                            data-oid=".-tfsap"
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
                    data-oid="2-.73lm"
                >
                    <div className="max-w-7xl mx-auto px-6" data-oid="z4sdgth">
                        <div className="text-center mb-16" data-oid="59j4uk-">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-4"
                                data-oid="7dfdqa8"
                            >
                                行业解决方案
                            </h2>
                            <p className="text-xl text-gray-600" data-oid="v2:03d9">
                                针对高风险医疗器械的专业化管理
                            </p>
                        </div>

                        <div className="grid lg:grid-cols-2 gap-8" data-oid="p:fm:1l">
                            {solutions.map((solution, index) => (
                                <div
                                    key={index}
                                    className="bg-white rounded-2xl p-8 shadow-lg border border-blue-100"
                                    data-oid="hbex0s4"
                                >
                                    <h3
                                        className="text-2xl font-semibold text-gray-900 mb-4"
                                        data-oid="gyezp_w"
                                    >
                                        {solution.title}
                                    </h3>
                                    <p className="text-gray-600 mb-6" data-oid="2de.1lf">
                                        {solution.description}
                                    </p>
                                    <div className="flex flex-wrap gap-2" data-oid="6c82-7q">
                                        {solution.features.map((feature, idx) => (
                                            <span
                                                key={idx}
                                                className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                                                data-oid="ba5hnh-"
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
            <section id="compliance" className="py-20 bg-white" data-oid="wyukwm.">
                <div className="max-w-7xl mx-auto px-6" data-oid="m1s48pu">
                    <div className="grid lg:grid-cols-2 gap-12 items-center" data-oid=":3pi9d.">
                        <div data-oid="z4tl7ts">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-6"
                                data-oid="9rl_8jc"
                            >
                                合规指南与政策支持
                            </h2>
                            <div className="space-y-6" data-oid="p9p0-20">
                                <div className="flex items-start space-x-4" data-oid="moo32ml">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="xf32u.7"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="sbr18l7"
                                        >
                                            1
                                        </span>
                                    </div>
                                    <div data-oid="b-rwcu8">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="17xebcg"
                                        >
                                            国家药监局2025年新规
                                        </h3>
                                        <p className="text-gray-600" data-oid="dcbqk__">
                                            实时更新政策动态，确保合规管理
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4" data-oid="h1_._xm">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="ivzc:5i"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="97fk1md"
                                        >
                                            2
                                        </span>
                                    </div>
                                    <div data-oid="a6ipbzr">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="uvadw08"
                                        >
                                            GS1编码规则
                                        </h3>
                                        <p className="text-gray-600" data-oid="sfai21n">
                                            中国93%器械企业采用的标准化编码
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4" data-oid="fi0l75_">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="2hh2cqh"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="o.74456"
                                        >
                                            3
                                        </span>
                                    </div>
                                    <div data-oid="-2he0hw">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="h4qk8l2"
                                        >
                                            数据库操作指南
                                        </h3>
                                        <p className="text-gray-600" data-oid="6v42u0b">
                                            详细的API对接文档和操作手册
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div
                            className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-8"
                            data-oid="siewgx5"
                        >
                            <h3
                                className="text-xl font-semibold text-gray-900 mb-6"
                                data-oid="9gvog4:"
                            >
                                免费资源下载
                            </h3>
                            <div className="space-y-4" data-oid="ljy70p-">
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="98y7thl"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="e9ahg8c"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="wx24ksh"
                                        >
                                            药监局UDI数据库对接指南
                                        </span>
                                        <span className="text-blue-600" data-oid="43uy8l1">
                                            📄
                                        </span>
                                    </div>
                                </div>
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="w-vlo5m"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="4ug2s2h"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid=":bhd9qb"
                                        >
                                            GS1赋码操作手册
                                        </span>
                                        <span className="text-blue-600" data-oid="74mffyu">
                                            📄
                                        </span>
                                    </div>
                                </div>
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="3d7moz:"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="1euq1f:"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="t7rqqi5"
                                        >
                                            2025年UDI新规解读
                                        </span>
                                        <span className="text-blue-600" data-oid="id:tt0l">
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
            <section id="cases" className="py-20 bg-gray-50" data-oid="aq89o4u">
                <div className="max-w-7xl mx-auto px-6" data-oid="szfg3.o">
                    <div className="text-center mb-16" data-oid="uw30zbj">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4" data-oid="any9jbj">
                            客户成功案例
                        </h2>
                        <p className="text-xl text-gray-600" data-oid="nnk02yp">
                            真实数据展示管理效率提升
                        </p>
                    </div>

                    <div
                        className="bg-white rounded-2xl shadow-xl p-8 border border-blue-100"
                        data-oid="9:354zm"
                    >
                        <div className="grid lg:grid-cols-3 gap-8" data-oid="73xlc--">
                            <div className="text-center" data-oid="3on7ji3">
                                <div
                                    className="text-4xl font-bold text-blue-600 mb-2"
                                    data-oid="1ijul.8"
                                >
                                    72小时 → 4小时
                                </div>
                                <p className="text-gray-600" data-oid="vy3shtz">
                                    召回响应时间大幅缩短
                                </p>
                            </div>
                            <div className="text-center" data-oid=".s-_7hq">
                                <div
                                    className="text-4xl font-bold text-green-600 mb-2"
                                    data-oid="xgt8e_r"
                                >
                                    50%
                                </div>
                                <p className="text-gray-600" data-oid="k26r1ga">
                                    注册效率提升
                                </p>
                            </div>
                            <div className="text-center" data-oid="r35h3ar">
                                <div
                                    className="text-4xl font-bold text-purple-600 mb-2"
                                    data-oid="ejs1i5r"
                                >
                                    70%
                                </div>
                                <p className="text-gray-600" data-oid="wbij7:b">
                                    人工审核减少
                                </p>
                            </div>
                        </div>
                        <div className="mt-8 p-6 bg-blue-50 rounded-xl" data-oid="avgxupq">
                            <p className="text-gray-700 italic text-center" data-oid="8f1d49c">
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
                data-oid="0-fiarm"
            >
                <div className="max-w-4xl mx-auto text-center px-6" data-oid=".dpdf5x">
                    <h2 className="text-4xl font-bold text-white mb-6" data-oid="1ac.ys9">
                        开启您的UDI合规管理之旅
                    </h2>
                    <p className="text-xl text-blue-100 mb-8" data-oid="p804z89">
                        专业技术支持，助您快速实现合规管理目标
                    </p>
                    <div
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                        data-oid="he._hd0"
                    >
                        <button
                            className="px-8 py-4 bg-white text-blue-600 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg"
                            data-oid="cxnsl2m"
                        >
                            免费试用30天
                        </button>
                        <button
                            className="px-8 py-4 border-2 border-white text-white rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
                            data-oid=".xnnf.o"
                        >
                            预约专家咨询
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12" data-oid="ov:rn:r">
                <div className="max-w-7xl mx-auto px-6" data-oid="gpyzrow">
                    <div className="grid md:grid-cols-4 gap-8" data-oid="868:ma9">
                        <div data-oid="pi7yj_z">
                            <div className="flex items-center space-x-3 mb-4" data-oid="bv0cm66">
                                <Image
                                    src="/logo.png"
                                    alt="南通灵西智码科技有限公司"
                                    width={32}
                                    height={32}
                                    className="w-8 h-8"
                                    data-oid="_m:3z8_"
                                />

                                <span className="text-lg font-semibold" data-oid="ar_l12g">
                                    南通灵西智码科技有限公司
                                </span>
                            </div>
                            <p className="text-gray-400" data-oid="g7l00wj">
                                南通灵西智码科技有限公司 - 全链路UDI合规管理解决方案提供商
                            </p>
                        </div>
                        <div data-oid="ahf_ntm">
                            <h3 className="font-semibold mb-4" data-oid="scf91xy">
                                产品功能
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="ro1mg7u">
                                <li data-oid="fns9fjq">UDI申报管理</li>
                                <li data-oid="mutbrh7">多级包装管理</li>
                                <li data-oid="regduco">PDA移动应用</li>
                                <li data-oid="ebhq-5v">全流程追溯</li>
                            </ul>
                        </div>
                        <div data-oid="yry137b">
                            <h3 className="font-semibold mb-4" data-oid="7cx1nu-">
                                解决方案
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="m_-_1t:">
                                <li data-oid="-v2ylos">植入类高值耗材</li>
                                <li data-oid="kd4ty08">冷链医疗器械</li>
                                <li data-oid="qxpywu_">三甲医院管理</li>
                                <li data-oid="l7debmr">生产企业合规</li>
                            </ul>
                        </div>
                        <div data-oid="98xrfbc">
                            <h3 className="font-semibold mb-4" data-oid="cf_7iuv">
                                联系我们
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="vbtjp7-">
                                <li data-oid="y1ag3wm">技术支持热线</li>
                                <li data-oid="oeiqp8k">在线客服咨询</li>
                                <li data-oid="449q9ba">邮件：support@udi.com</li>
                                <li data-oid=":0e1qm5">微信：UDI专家</li>
                            </ul>
                        </div>
                    </div>
                    <div
                        className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400"
                        data-oid="rhipxlb"
                    >
                        <p data-oid="d0h2dbw">
                            © 2025 南通灵西智码科技有限公司. 保留所有权利. | 隐私政策 | 服务条款
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
