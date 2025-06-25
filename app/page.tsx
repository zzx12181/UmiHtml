'use client';

import { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import UDIFlowChart from '../components/UDIFlowChart';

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
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white" data-oid="nt-6h-a">
            {/* Header */}
            <header className="bg-white shadow-sm border-b border-blue-100" data-oid="cu-3s_r">
                <div className="max-w-7xl mx-auto px-6 py-4" data-oid="raqq42e">
                    <nav className="flex justify-between items-center" data-oid="cqne7os">
                        <div className="flex items-center space-x-3" data-oid="whb:6ce">
                            <Image
                                src="/logo.png"
                                alt="南通灵西智码科技有限公司"
                                width={40}
                                height={40}
                                className="w-10 h-10"
                                data-oid="r0f.eip"
                            />

                            <span
                                className="text-xl font-semibold text-gray-800"
                                data-oid="f_pbspv"
                            >
                                南通灵西智码科技有限公司
                            </span>
                        </div>
                        <div className="hidden md:flex space-x-8" data-oid="05a_t_o">
                            <a
                                href="#features"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="-o9debl"
                            >
                                产品功能
                            </a>
                            <a
                                href="#solutions"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="qqn33tf"
                            >
                                解决方案
                            </a>
                            <a
                                href="#compliance"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="clb1n0c"
                            >
                                合规指南
                            </a>
                            <a
                                href="#cases"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="z5b242."
                            >
                                客户案例
                            </a>
                        </div>
                        <div className="flex space-x-4" data-oid="pimo0_p">
                            <button
                                className="px-4 py-2 text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
                                data-oid="xhaqfmp"
                            >
                                免费试用
                            </button>
                            <button
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                                data-oid="qp5tm.c"
                            >
                                立即咨询
                            </button>
                        </div>
                    </nav>
                </div>
            </header>

            {/* Hero Section */}
            <section className="py-20 px-6" data-oid="i2:gtdo">
                <div className="max-w-7xl mx-auto" data-oid="6u1hbl0">
                    <div className="grid lg:grid-cols-2 gap-12 items-center" data-oid="ndw1a_x">
                        <div
                            className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                            data-oid=":m.:ymy"
                        >
                            <div
                                className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium mb-6"
                                data-oid="p35alpl"
                            >
                                🎯 与国家药监局数据库无缝对接
                            </div>
                            <h1
                                className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6"
                                data-oid="77jrcvo"
                            >
                                全链路UDI
                                <span className="text-blue-600" data-oid="v-cnuh9">
                                    合规管理
                                </span>
                                专家系统
                            </h1>
                            <p
                                className="text-xl text-gray-600 mb-8 leading-relaxed"
                                data-oid="kx1t_8i"
                            >
                                支持申报/下载DI数据，GS1标准兼容，全流程追溯能力，
                                与PDA硬件协同优势，助力医疗器械企业实现合规管理
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4" data-oid="f8.yn-m">
                                <button
                                    className="px-8 py-4 bg-blue-600 text-white rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
                                    data-oid="3uwkd9b"
                                >
                                    观看产品演示
                                </button>
                                <Link
                                    href="/download"
                                    className="inline-block px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-lg text-lg font-semibold hover:bg-blue-50 transition-colors"
                                    data-oid="2wubxyw"
                                >
                                    下载解决方案
                                </Link>
                            </div>
                        </div>
                        <div className="relative" data-oid="9t3uuh9">
                            <div
                                className="bg-white rounded-2xl shadow-2xl p-8 border border-blue-100"
                                data-oid="lj873f9"
                            >
                                <div
                                    className="flex items-center justify-between mb-6"
                                    data-oid="8aaz73-"
                                >
                                    <h3
                                        className="text-lg font-semibold text-gray-800"
                                        data-oid="o4xaa5z"
                                    >
                                        UDI管理控制台
                                    </h3>
                                    <div className="flex space-x-2" data-oid="61cr:36">
                                        <div
                                            className="w-3 h-3 bg-red-400 rounded-full"
                                            data-oid="l0dvp88"
                                        ></div>
                                        <div
                                            className="w-3 h-3 bg-yellow-400 rounded-full"
                                            data-oid="nfugcco"
                                        ></div>
                                        <div
                                            className="w-3 h-3 bg-green-400 rounded-full"
                                            data-oid="9nklxp6"
                                        ></div>
                                    </div>
                                </div>
                                <div className="space-y-4" data-oid="u3rn.96">
                                    <div
                                        className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200"
                                        data-oid="fgri7m1"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="a2n.:gn">
                                            药监局数据库连接
                                        </span>
                                        <span
                                            className="text-green-600 font-semibold"
                                            data-oid="o-6a93j"
                                        >
                                            ✓ 已连接
                                        </span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200"
                                        data-oid="81tesdj"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="y1u1gq5">
                                            GS1标准兼容
                                        </span>
                                        <span
                                            className="text-blue-600 font-semibold"
                                            data-oid="7_kyzyp"
                                        >
                                            ✓ 已验证
                                        </span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200"
                                        data-oid="27rago8"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="82-8t.9">
                                            实时追溯监控
                                        </span>
                                        <span
                                            className="text-gray-600 font-semibold"
                                            data-oid="i3nd98s"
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

            {/* UDI流程图部分 */}
            {showSecondaryContent && (
                <section className="py-20 bg-gray-50" data-oid="_65b3fy">
                    <div className="max-w-7xl mx-auto px-6" data-oid="xhqq5z7">
                        <div className="text-center mb-12" data-oid="q1c-0.8">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-4"
                                data-oid="-vgs93k"
                            >
                                UDI实施流程图
                            </h2>
                            <p className="text-xl text-gray-600" data-oid="lypdjuz">
                                一站式UDI实施解决方案，从标准合规到定制拓展
                            </p>
                        </div>
                        <UDIFlowChart data-oid="ys0_1ln" />
                    </div>
                </section>
            )}

            {/* Features Section */}
            {showSecondaryContent && (
                <section id="features" className="py-20 bg-white" data-oid="psl86iv">
                    <div className="max-w-7xl mx-auto px-6" data-oid="s-si075">
                        <div className="text-center mb-16" data-oid="60s0s61">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-4"
                                data-oid="60i0qgp"
                            >
                                UDI全流程功能展示
                            </h2>
                            <p className="text-xl text-gray-600" data-oid="f4qvus-">
                                从申报到追溯，全链路数字化管理
                            </p>
                        </div>

                        <div
                            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
                            data-oid="gfwtf8u"
                        >
                            {memoizedFeatures.map((feature, index) => (
                                <div
                                    key={feature.id}
                                    className="group cursor-pointer"
                                    data-oid="5hxnnnf"
                                >
                                    <div
                                        className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl border border-blue-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                                        data-oid="b:83p_9"
                                    >
                                        <div className="text-4xl mb-4" data-oid="wsnvw6k">
                                            {feature.icon}
                                        </div>
                                        <h3
                                            className="text-xl font-semibold text-gray-900 mb-3"
                                            data-oid="yqp6zyv"
                                        >
                                            {feature.title}
                                        </h3>
                                        <p className="text-gray-600 mb-4" data-oid="5.oqbu-">
                                            {feature.description}
                                        </p>
                                        <div
                                            className="bg-green-100 text-green-800 text-sm font-medium px-3 py-2 rounded-lg"
                                            data-oid="k4lakai"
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
                    data-oid="q4gr3d1"
                >
                    <div className="max-w-7xl mx-auto px-6" data-oid="hjv5v4o">
                        <div className="text-center mb-16" data-oid="k96k9w_">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-4"
                                data-oid="aqgxldu"
                            >
                                行业解决方案
                            </h2>
                            <p className="text-xl text-gray-600" data-oid="vwguwxs">
                                针对高风险医疗器械的专业化管理
                            </p>
                        </div>

                        <div className="grid lg:grid-cols-2 gap-8" data-oid="anbun53">
                            {solutions.map((solution, index) => (
                                <div
                                    key={index}
                                    className="bg-white rounded-2xl p-8 shadow-lg border border-blue-100"
                                    data-oid="uqiqmx4"
                                >
                                    <h3
                                        className="text-2xl font-semibold text-gray-900 mb-4"
                                        data-oid="0pm7v4q"
                                    >
                                        {solution.title}
                                    </h3>
                                    <p className="text-gray-600 mb-6" data-oid="kcedcrq">
                                        {solution.description}
                                    </p>
                                    <div className="flex flex-wrap gap-2" data-oid="q8whdoc">
                                        {solution.features.map((feature, idx) => (
                                            <span
                                                key={idx}
                                                className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                                                data-oid="xfbrfye"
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
            <section id="compliance" className="py-20 bg-white" data-oid="-b9yob.">
                <div className="max-w-7xl mx-auto px-6" data-oid="f.nzeed">
                    <div className="grid lg:grid-cols-2 gap-12 items-center" data-oid="m.:ve82">
                        <div data-oid="n76wxa2">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-6"
                                data-oid="am1j10-"
                            >
                                合规指南与政策支持
                            </h2>
                            <div className="space-y-6" data-oid="sw6n7cx">
                                <div className="flex items-start space-x-4" data-oid="tzzkgo4">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="o7p6fwm"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="l:-x6-e"
                                        >
                                            1
                                        </span>
                                    </div>
                                    <div data-oid="gya_chb">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="s_6h:qn"
                                        >
                                            国家药监局2025年新规
                                        </h3>
                                        <p className="text-gray-600" data-oid="gs:mwuk">
                                            实时更新政策动态，确保合规管理
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4" data-oid="f-s_k96">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="_fc8vhz"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="lnh4_fu"
                                        >
                                            2
                                        </span>
                                    </div>
                                    <div data-oid="4a2ikru">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="byo954h"
                                        >
                                            GS1编码规则
                                        </h3>
                                        <p className="text-gray-600" data-oid="gcbm1-a">
                                            中国93%器械企业采用的标准化编码
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4" data-oid="4sl16hx">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="o3qfdy4"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid=":v2rbp3"
                                        >
                                            3
                                        </span>
                                    </div>
                                    <div data-oid="yeqiudm">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="s8-ij4a"
                                        >
                                            数据库操作指南
                                        </h3>
                                        <p className="text-gray-600" data-oid="ewqy-79">
                                            详细的API对接文档和操作手册
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div
                            className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-8"
                            data-oid="xt2chqy"
                        >
                            <h3
                                className="text-xl font-semibold text-gray-900 mb-6"
                                data-oid="mlw2:o."
                            >
                                免费资源下载
                            </h3>
                            <div className="space-y-4" data-oid="6ijs_7_">
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="rswxpo8"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="6rten3b"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="291a-dp"
                                        >
                                            药监局UDI数据库对接指南
                                        </span>
                                        <span className="text-blue-600" data-oid="bvtyaou">
                                            📄
                                        </span>
                                    </div>
                                </div>
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="shv0u0y"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="se:.unf"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="wi_-kl0"
                                        >
                                            GS1赋码操作手册
                                        </span>
                                        <span className="text-blue-600" data-oid="we9_z-6">
                                            📄
                                        </span>
                                    </div>
                                </div>
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid=":ri7pkc"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="jtt.91c"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="qube-yl"
                                        >
                                            2025年UDI新规解读
                                        </span>
                                        <span className="text-blue-600" data-oid="gefpukv">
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
            <section id="cases" className="py-20 bg-gray-50" data-oid="585lmba">
                <div className="max-w-7xl mx-auto px-6" data-oid="rkoabiv">
                    <div className="text-center mb-16" data-oid="3:.5:e5">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4" data-oid=".w0p5hy">
                            客户成功案例
                        </h2>
                        <p className="text-xl text-gray-600" data-oid="-amg2q-">
                            真实数据展示管理效率提升
                        </p>
                    </div>

                    <div
                        className="bg-white rounded-2xl shadow-xl p-8 border border-blue-100"
                        data-oid="qw8.48g"
                    >
                        <div className="grid lg:grid-cols-3 gap-8" data-oid="mertvlo">
                            <div className="text-center" data-oid="jtc0xr5">
                                <div
                                    className="text-4xl font-bold text-blue-600 mb-2"
                                    data-oid="zz-e74e"
                                >
                                    72小时 → 4小时
                                </div>
                                <p className="text-gray-600" data-oid="eactl-j">
                                    召回响应时间大幅缩短
                                </p>
                            </div>
                            <div className="text-center" data-oid="y5-5k6p">
                                <div
                                    className="text-4xl font-bold text-green-600 mb-2"
                                    data-oid="a4zit2-"
                                >
                                    50%
                                </div>
                                <p className="text-gray-600" data-oid="t01am_f">
                                    注册效率提升
                                </p>
                            </div>
                            <div className="text-center" data-oid="otvtgze">
                                <div
                                    className="text-4xl font-bold text-purple-600 mb-2"
                                    data-oid="hb8_yvm"
                                >
                                    70%
                                </div>
                                <p className="text-gray-600" data-oid="e2qckaq">
                                    人工审核减少
                                </p>
                            </div>
                        </div>
                        <div className="mt-8 p-6 bg-blue-50 rounded-xl" data-oid="58bqocb">
                            <p className="text-gray-700 italic text-center" data-oid="y_049hp">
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
                data-oid="2civxe7"
            >
                <div className="max-w-4xl mx-auto text-center px-6" data-oid="kkn-.k4">
                    <h2 className="text-4xl font-bold text-white mb-6" data-oid="_hdcbby">
                        开启您的UDI合规管理之旅
                    </h2>
                    <p className="text-xl text-blue-100 mb-8" data-oid="07f7w4w">
                        专业技术支持，助您快速实现合规管理目标
                    </p>
                    <div
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                        data-oid="uv6qgzb"
                    >
                        <button
                            className="px-8 py-4 bg-white text-blue-600 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg"
                            data-oid="td3003y"
                        >
                            免费试用30天
                        </button>
                        <button
                            className="px-8 py-4 border-2 border-white text-white rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
                            data-oid="vymjaei"
                        >
                            预约专家咨询
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12" data-oid="yzagwuz">
                <div className="max-w-7xl mx-auto px-6" data-oid="8kddl.m">
                    <div className="grid md:grid-cols-4 gap-8" data-oid="f.14f8p">
                        <div data-oid="axdpvgn">
                            <div className="flex items-center space-x-3 mb-4" data-oid="leann2k">
                                <Image
                                    src="/logo.png"
                                    alt="南通灵西智码科技有限公司"
                                    width={32}
                                    height={32}
                                    className="w-8 h-8"
                                    data-oid="l.0jt:3"
                                />

                                <span className="text-lg font-semibold" data-oid="38.qu17">
                                    南通灵西智码科技有限公司
                                </span>
                            </div>
                            <p className="text-gray-400" data-oid="jtqe4kd">
                                南通灵西智码科技有限公司 - 全链路UDI合规管理解决方案提供商
                            </p>
                        </div>
                        <div data-oid="e.3rz0h">
                            <h3 className="font-semibold mb-4" data-oid="-tfi01h">
                                产品功能
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="79r:dc9">
                                <li data-oid="mlc6ofx">UDI申报管理</li>
                                <li data-oid="dv942ev">多级包装管理</li>
                                <li data-oid="bmwlsds">PDA移动应用</li>
                                <li data-oid="hlvrs4z">全流程追溯</li>
                            </ul>
                        </div>
                        <div data-oid="e0r::ap">
                            <h3 className="font-semibold mb-4" data-oid="pr54km:">
                                解决方案
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="x:lnk_e">
                                <li data-oid="w74g8ow">植入类高值耗材</li>
                                <li data-oid="m95f3xd">冷链医疗器械</li>
                                <li data-oid="auf--ab">三甲医院管理</li>
                                <li data-oid="657uprl">生产企业合规</li>
                            </ul>
                        </div>
                        <div data-oid="fuc_lj:">
                            <h3 className="font-semibold mb-4" data-oid="u2:wryg">
                                联系我们
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="kl15fmq">
                                <li data-oid="z3:conu">技术支持热线</li>
                                <li data-oid="wkfsgf8">在线客服咨询</li>
                                <li data-oid="49rpw33">邮件：support@udi.com</li>
                                <li data-oid="8aajjaa">微信：UDI专家</li>
                            </ul>
                        </div>
                    </div>
                    <div
                        className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400"
                        data-oid="etlue3v"
                    >
                        <p data-oid="u15jbzq">
                            © 2025 南通灵西智码科技有限公司. 保留所有权利. | 隐私政策 | 服务条款
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
