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
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white" data-oid="lyly3yp">
            {/* Header */}
            <header className="bg-white shadow-sm border-b border-blue-100" data-oid="oc2elgt">
                <div className="max-w-7xl mx-auto px-6 py-4" data-oid="5s1cpqe">
                    <nav className="flex justify-between items-center" data-oid="yn4zhd7">
                        <div className="flex items-center space-x-3" data-oid="q.2f2li">
                            <Image
                                src="/logo.png"
                                alt="南通灵西智码科技有限公司"
                                width={40}
                                height={40}
                                className="w-10 h-10"
                                data-oid="lwvsan5"
                            />

                            <span
                                className="text-xl font-semibold text-gray-800"
                                data-oid="d.zxn_1"
                            >
                                南通灵西智码科技有限公司
                            </span>
                        </div>
                        <div className="hidden md:flex space-x-8" data-oid="4g6mj4l">
                            <a
                                href="#features"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="n86.9av"
                            >
                                产品功能
                            </a>
                            <a
                                href="#solutions"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="6c6u7dl"
                            >
                                解决方案
                            </a>
                            <a
                                href="#compliance"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="hvk0t-w"
                            >
                                合规指南
                            </a>
                            <a
                                href="#cases"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="zp3qhvg"
                            >
                                客户案例
                            </a>
                        </div>
                        <div className="flex space-x-4" data-oid="c45hh-4">
                            <button
                                className="px-4 py-2 text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
                                data-oid="5q9g:vw"
                            >
                                免费试用
                            </button>
                            <button
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                                data-oid="xjoa8og"
                            >
                                立即咨询
                            </button>
                        </div>
                    </nav>
                </div>
            </header>

            {/* Hero Section */}
            <section className="py-20 px-6" data-oid="77p_kmf">
                <div className="max-w-7xl mx-auto" data-oid="mazmpnj">
                    <div className="grid lg:grid-cols-2 gap-12 items-center" data-oid="3by0vc6">
                        <div
                            className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                            data-oid="q6247-1"
                        >
                            <div
                                className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium mb-6"
                                data-oid="ysgu9:w"
                            >
                                🎯 与国家药监局数据库无缝对接
                            </div>
                            <h1
                                className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6"
                                data-oid="2.9m_re"
                            >
                                全链路UDI
                                <span className="text-blue-600" data-oid="fy:56lh">
                                    合规管理
                                </span>
                                专家系统
                            </h1>
                            <p
                                className="text-xl text-gray-600 mb-8 leading-relaxed"
                                data-oid="zlqc13v"
                            >
                                支持申报/下载DI数据，GS1标准兼容，全流程追溯能力，
                                与PDA硬件协同优势，助力医疗器械企业实现合规管理
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4" data-oid="4.uu3cq">
                                <button
                                    className="px-8 py-4 bg-blue-600 text-white rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
                                    data-oid="iucto.8"
                                >
                                    观看产品演示
                                </button>
                                <Link
                                    href="/download"
                                    className="inline-block px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-lg text-lg font-semibold hover:bg-blue-50 transition-colors"
                                    data-oid="4qom024"
                                >
                                    下载解决方案
                                </Link>
                            </div>
                        </div>
                        <div className="relative" data-oid="vnocoqs">
                            <div
                                className="bg-white rounded-2xl shadow-2xl p-8 border border-blue-100"
                                data-oid="t2d4qo3"
                            >
                                <div
                                    className="flex items-center justify-between mb-6"
                                    data-oid="sv.nig9"
                                >
                                    <h3
                                        className="text-lg font-semibold text-gray-800"
                                        data-oid="ju_aplo"
                                    >
                                        UDI管理控制台
                                    </h3>
                                    <div className="flex space-x-2" data-oid="dtvtbe5">
                                        <div
                                            className="w-3 h-3 bg-red-400 rounded-full"
                                            data-oid="6h5qg-3"
                                        ></div>
                                        <div
                                            className="w-3 h-3 bg-yellow-400 rounded-full"
                                            data-oid="t5xofd1"
                                        ></div>
                                        <div
                                            className="w-3 h-3 bg-green-400 rounded-full"
                                            data-oid="9k26fu-"
                                        ></div>
                                    </div>
                                </div>
                                <div className="space-y-4" data-oid="norffoo">
                                    <div
                                        className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200"
                                        data-oid="kj1d76u"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="sj2ykyd">
                                            药监局数据库连接
                                        </span>
                                        <span
                                            className="text-green-600 font-semibold"
                                            data-oid="4_jh:_l"
                                        >
                                            ✓ 已连接
                                        </span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200"
                                        data-oid="09g0u.h"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="jgzrhvb">
                                            GS1标准兼容
                                        </span>
                                        <span
                                            className="text-blue-600 font-semibold"
                                            data-oid="cw7lz6z"
                                        >
                                            ✓ 已验证
                                        </span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200"
                                        data-oid="1d88neu"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="kj.n8gu">
                                            实时追溯监控
                                        </span>
                                        <span
                                            className="text-gray-600 font-semibold"
                                            data-oid="i8gvq7t"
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
                <section className="py-20 bg-gray-50" data-oid=":gzda:n">
                    <div className="max-w-7xl mx-auto px-6" data-oid="6e81jid">
                        <div className="text-center mb-12" data-oid="2jl8_k0">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-4"
                                data-oid="vurnloh"
                            >
                                UDI实施流程图
                            </h2>
                            <p className="text-xl text-gray-600" data-oid="npue_.-">
                                一站式UDI实施解决方案，从标准合规到定制拓展
                            </p>
                        </div>
                        <UDIFlowChart data-oid="g0p72ja" />
                    </div>
                </section>
            )}

            {/* Features Section */}
            {showSecondaryContent && (
                <section id="features" className="py-20 bg-white" data-oid="wr:wjjs">
                    <div className="max-w-7xl mx-auto px-6" data-oid="c37p8.h">
                        <div className="text-center mb-16" data-oid="z9:z34i">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-4"
                                data-oid="nvq2_4k"
                            >
                                UDI全流程功能展示
                            </h2>
                            <p className="text-xl text-gray-600" data-oid="ttinj73">
                                从申报到追溯，全链路数字化管理
                            </p>
                        </div>

                        <div
                            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
                            data-oid=":lrm8_f"
                        >
                            {memoizedFeatures.map((feature, index) => (
                                <div
                                    key={feature.id}
                                    className="group cursor-pointer"
                                    data-oid="em.cmc:"
                                >
                                    <div
                                        className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl border border-blue-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                                        data-oid="fb-gl-v"
                                    >
                                        <div className="text-4xl mb-4" data-oid="6bs8_vz">
                                            {feature.icon}
                                        </div>
                                        <h3
                                            className="text-xl font-semibold text-gray-900 mb-3"
                                            data-oid="o_e2tl."
                                        >
                                            {feature.title}
                                        </h3>
                                        <p className="text-gray-600 mb-4" data-oid="illh3fh">
                                            {feature.description}
                                        </p>
                                        <div
                                            className="bg-green-100 text-green-800 text-sm font-medium px-3 py-2 rounded-lg"
                                            data-oid="-9nnlc2"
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
                    data-oid="ygzr.dv"
                >
                    <div className="max-w-7xl mx-auto px-6" data-oid="xdw12fj">
                        <div className="text-center mb-16" data-oid="zwnmv6q">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-4"
                                data-oid="-nn_57f"
                            >
                                行业解决方案
                            </h2>
                            <p className="text-xl text-gray-600" data-oid="it3m9i:">
                                针对高风险医疗器械的专业化管理
                            </p>
                        </div>

                        <div className="grid lg:grid-cols-2 gap-8" data-oid="z1vse54">
                            {solutions.map((solution, index) => (
                                <div
                                    key={index}
                                    className="bg-white rounded-2xl p-8 shadow-lg border border-blue-100"
                                    data-oid="fp:q_r."
                                >
                                    <h3
                                        className="text-2xl font-semibold text-gray-900 mb-4"
                                        data-oid="nmh09pp"
                                    >
                                        {solution.title}
                                    </h3>
                                    <p className="text-gray-600 mb-6" data-oid="k6o9f2l">
                                        {solution.description}
                                    </p>
                                    <div className="flex flex-wrap gap-2" data-oid="olwr8s7">
                                        {solution.features.map((feature, idx) => (
                                            <span
                                                key={idx}
                                                className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                                                data-oid="ilh6u8a"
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
            <section id="compliance" className="py-20 bg-white" data-oid="tnhxnb_">
                <div className="max-w-7xl mx-auto px-6" data-oid="ns9y2va">
                    <div className="grid lg:grid-cols-2 gap-12 items-center" data-oid="ptrvd67">
                        <div data-oid="arj6uuk">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-6"
                                data-oid="jchub9u"
                            >
                                合规指南与政策支持
                            </h2>
                            <div className="space-y-6" data-oid="5p_u:52">
                                <div className="flex items-start space-x-4" data-oid="qq9dih0">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="w9w3fuo"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="m_rodck"
                                        >
                                            1
                                        </span>
                                    </div>
                                    <div data-oid="x6udu6z">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="os8.lw0"
                                        >
                                            国家药监局2025年新规
                                        </h3>
                                        <p className="text-gray-600" data-oid="wp4bdr:">
                                            实时更新政策动态，确保合规管理
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4" data-oid="5:2981a">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="ay.piij"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="_c1162a"
                                        >
                                            2
                                        </span>
                                    </div>
                                    <div data-oid="9n56sz3">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="9mk64om"
                                        >
                                            GS1编码规则
                                        </h3>
                                        <p className="text-gray-600" data-oid="ta.8s2m">
                                            中国93%器械企业采用的标准化编码
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4" data-oid="elgssbq">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid=":4gwi8a"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="buxta_p"
                                        >
                                            3
                                        </span>
                                    </div>
                                    <div data-oid="zx:tqy9">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="yyv6y5c"
                                        >
                                            数据库操作指南
                                        </h3>
                                        <p className="text-gray-600" data-oid="sb43kis">
                                            详细的API对接文档和操作手册
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div
                            className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-8"
                            data-oid=".54mdme"
                        >
                            <h3
                                className="text-xl font-semibold text-gray-900 mb-6"
                                data-oid="b0k41v8"
                            >
                                免费资源下载
                            </h3>
                            <div className="space-y-4" data-oid="4i8:-:5">
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="ee633s_"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="ikx9c36"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="nqpipa:"
                                        >
                                            药监局UDI数据库对接指南
                                        </span>
                                        <span className="text-blue-600" data-oid="hpn.3:l">
                                            📄
                                        </span>
                                    </div>
                                </div>
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="k0:f4xn"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="0a5mme5"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="64fcjqd"
                                        >
                                            GS1赋码操作手册
                                        </span>
                                        <span className="text-blue-600" data-oid="7.u04y7">
                                            📄
                                        </span>
                                    </div>
                                </div>
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="fclz.c8"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="tlcj3gi"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="7jeuq8_"
                                        >
                                            2025年UDI新规解读
                                        </span>
                                        <span className="text-blue-600" data-oid="n6_3qgq">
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
            <section id="cases" className="py-20 bg-gray-50" data-oid="xui3s__">
                <div className="max-w-7xl mx-auto px-6" data-oid="wvgjg95">
                    <div className="text-center mb-16" data-oid="542a4z_">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4" data-oid="nfju2m2">
                            客户成功案例
                        </h2>
                        <p className="text-xl text-gray-600" data-oid="h_-_s:5">
                            真实数据展示管理效率提升
                        </p>
                    </div>

                    <div
                        className="bg-white rounded-2xl shadow-xl p-8 border border-blue-100"
                        data-oid="__wxwdo"
                    >
                        <div className="grid lg:grid-cols-3 gap-8" data-oid="etgysv6">
                            <div className="text-center" data-oid=":g7lcxh">
                                <div
                                    className="text-4xl font-bold text-blue-600 mb-2"
                                    data-oid="yo9je5h"
                                >
                                    72小时 → 4小时
                                </div>
                                <p className="text-gray-600" data-oid="lawbr1y">
                                    召回响应时间大幅缩短
                                </p>
                            </div>
                            <div className="text-center" data-oid="dlgokc2">
                                <div
                                    className="text-4xl font-bold text-green-600 mb-2"
                                    data-oid="kzy.808"
                                >
                                    50%
                                </div>
                                <p className="text-gray-600" data-oid="zd_t117">
                                    注册效率提升
                                </p>
                            </div>
                            <div className="text-center" data-oid="4kb_iy1">
                                <div
                                    className="text-4xl font-bold text-purple-600 mb-2"
                                    data-oid="vj:y0o5"
                                >
                                    70%
                                </div>
                                <p className="text-gray-600" data-oid="oswntu2">
                                    人工审核减少
                                </p>
                            </div>
                        </div>
                        <div className="mt-8 p-6 bg-blue-50 rounded-xl" data-oid="hec79tu">
                            <p className="text-gray-700 italic text-center" data-oid="2a7gs2o">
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
                data-oid="23zqxkg"
            >
                <div className="max-w-4xl mx-auto text-center px-6" data-oid="l0na-ak">
                    <h2 className="text-4xl font-bold text-white mb-6" data-oid="464ovtx">
                        开启您的UDI合规管理之旅
                    </h2>
                    <p className="text-xl text-blue-100 mb-8" data-oid="6x3jkka">
                        专业技术支持，助您快速实现合规管理目标
                    </p>
                    <div
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                        data-oid="0e42mx1"
                    >
                        <button
                            className="px-8 py-4 bg-white text-blue-600 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg"
                            data-oid="fu5:09s"
                        >
                            免费试用30天
                        </button>
                        <button
                            className="px-8 py-4 border-2 border-white text-white rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
                            data-oid="hxyxrxl"
                        >
                            预约专家咨询
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12" data-oid="6_qnej9">
                <div className="max-w-7xl mx-auto px-6" data-oid="lnxvp60">
                    <div className="grid md:grid-cols-4 gap-8" data-oid="sc9ce11">
                        <div data-oid="9fuf0g6">
                            <div className="flex items-center space-x-3 mb-4" data-oid="7ut6ltq">
                                <Image
                                    src="/logo.png"
                                    alt="南通灵西智码科技有限公司"
                                    width={32}
                                    height={32}
                                    className="w-8 h-8"
                                    data-oid="28caf_9"
                                />

                                <span className="text-lg font-semibold" data-oid="g2kwf-0">
                                    南通灵西智码科技有限公司
                                </span>
                            </div>
                            <p className="text-gray-400" data-oid="bfo9bd_">
                                南通灵西智码科技有限公司 - 全链路UDI合规管理解决方案提供商
                            </p>
                        </div>
                        <div data-oid="0yc.7wi">
                            <h3 className="font-semibold mb-4" data-oid="m-cjjlo">
                                产品功能
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="g6bez3b">
                                <li data-oid="lrrinq5">UDI申报管理</li>
                                <li data-oid="5qsmxh1">多级包装管理</li>
                                <li data-oid="dvxydv:">PDA移动应用</li>
                                <li data-oid="vl6omc5">全流程追溯</li>
                            </ul>
                        </div>
                        <div data-oid=".0v2jt1">
                            <h3 className="font-semibold mb-4" data-oid="p82xamn">
                                解决方案
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="gx2mswp">
                                <li data-oid="h4hel1i">植入类高值耗材</li>
                                <li data-oid="9_75-ql">冷链医疗器械</li>
                                <li data-oid="qf-:a_4">三甲医院管理</li>
                                <li data-oid="ly010ej">生产企业合规</li>
                            </ul>
                        </div>
                        <div data-oid="__.qnnz">
                            <h3 className="font-semibold mb-4" data-oid="bc0xjsk">
                                联系我们
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="8m0tigh">
                                <li data-oid="q:jz:q3">技术支持热线</li>
                                <li data-oid="j67f0i3">在线客服咨询</li>
                                <li data-oid="imk:ohp">邮件：support@udi.com</li>
                                <li data-oid=":3i_65b">微信：UDI专家</li>
                            </ul>
                        </div>
                    </div>
                    <div
                        className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400"
                        data-oid="-m6erqp"
                    >
                        <p data-oid="-foyxwi">
                            © 2025 南通灵西智码科技有限公司. 保留所有权利. | 隐私政策 | 服务条款
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
