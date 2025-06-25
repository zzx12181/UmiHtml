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
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white" data-oid="zm88jr2">
            {/* Header */}
            <header className="bg-white shadow-sm border-b border-blue-100" data-oid="_n4h.cd">
                <div className="max-w-7xl mx-auto px-6 py-4" data-oid="u96a9a:">
                    <nav className="flex justify-between items-center" data-oid="2ledgeu">
                        <div className="flex items-center space-x-3" data-oid="qhboenk">
                            <Image
                                src="/logo.png"
                                alt="南通灵西智码科技有限公司"
                                width={40}
                                height={40}
                                className="w-10 h-10"
                                data-oid="odvu.zu"
                            />

                            <span
                                className="text-xl font-semibold text-gray-800"
                                data-oid="7_jwmwy"
                            >
                                南通灵西智码科技有限公司
                            </span>
                        </div>
                        <div className="hidden md:flex space-x-8" data-oid=".gd3j3q">
                            <a
                                href="#features"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="hi2c8uf"
                            >
                                产品功能
                            </a>
                            <a
                                href="#solutions"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid=".lb24se"
                            >
                                解决方案
                            </a>
                            <a
                                href="#compliance"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid=":0v6ei4"
                            >
                                合规指南
                            </a>
                            <a
                                href="#cases"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="sttc_8s"
                            >
                                客户案例
                            </a>
                        </div>
                        <div className="flex space-x-4" data-oid="0un3_lt">
                            <button
                                className="px-4 py-2 text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
                                data-oid="kg4p78s"
                            >
                                免费试用
                            </button>
                            <button
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                                data-oid="ke3.fis"
                            >
                                立即咨询
                            </button>
                        </div>
                    </nav>
                </div>
            </header>

            {/* Hero Section */}
            <section className="py-20 px-6" data-oid="hzxjjdh">
                <div className="max-w-7xl mx-auto" data-oid="zxf_i_b">
                    <div className="grid lg:grid-cols-2 gap-12 items-center" data-oid="l0z6p9z">
                        <div
                            className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                            data-oid="2:drfar"
                        >
                            <div
                                className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium mb-6"
                                data-oid="t1p0yqm"
                            >
                                🎯 与国家药监局数据库无缝对接
                            </div>
                            <h1
                                className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6"
                                data-oid="7q-24dh"
                            >
                                全链路UDI
                                <span className="text-blue-600" data-oid="j:ytv7m">
                                    合规管理
                                </span>
                                专家系统
                            </h1>
                            <p
                                className="text-xl text-gray-600 mb-8 leading-relaxed"
                                data-oid="veh6q3l"
                            >
                                支持申报/下载DI数据，GS1标准兼容，全流程追溯能力，
                                与PDA硬件协同优势，助力医疗器械企业实现合规管理
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4" data-oid="-1m_y2f">
                                <button
                                    className="px-8 py-4 bg-blue-600 text-white rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
                                    data-oid="itf.n70"
                                >
                                    观看产品演示
                                </button>
                                <Link
                                    href="/download"
                                    className="inline-block px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-lg text-lg font-semibold hover:bg-blue-50 transition-colors"
                                    data-oid="trxa6sk"
                                >
                                    下载解决方案
                                </Link>
                            </div>
                        </div>
                        <div className="relative" data-oid="3r9n9g3">
                            <div
                                className="bg-white rounded-2xl shadow-2xl p-8 border border-blue-100"
                                data-oid="lgkx_0m"
                            >
                                <div
                                    className="flex items-center justify-between mb-6"
                                    data-oid=".91ljfx"
                                >
                                    <h3
                                        className="text-lg font-semibold text-gray-800"
                                        data-oid="jn9cx5z"
                                    >
                                        UDI管理控制台
                                    </h3>
                                    <div className="flex space-x-2" data-oid="beqz6sb">
                                        <div
                                            className="w-3 h-3 bg-red-400 rounded-full"
                                            data-oid="bol:b:."
                                        ></div>
                                        <div
                                            className="w-3 h-3 bg-yellow-400 rounded-full"
                                            data-oid="1u1-4wa"
                                        ></div>
                                        <div
                                            className="w-3 h-3 bg-green-400 rounded-full"
                                            data-oid="5lp4pw4"
                                        ></div>
                                    </div>
                                </div>
                                <div className="space-y-4" data-oid="qdhopm9">
                                    <div
                                        className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200"
                                        data-oid="xkipevq"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="uh_k1:f">
                                            药监局数据库连接
                                        </span>
                                        <span
                                            className="text-green-600 font-semibold"
                                            data-oid="j76mz_u"
                                        >
                                            ✓ 已连接
                                        </span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200"
                                        data-oid="bjh7ldt"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="84vusu2">
                                            GS1标准兼容
                                        </span>
                                        <span
                                            className="text-blue-600 font-semibold"
                                            data-oid="2bklu-y"
                                        >
                                            ✓ 已验证
                                        </span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200"
                                        data-oid="9o_16kx"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="nn6helv">
                                            实时追溯监控
                                        </span>
                                        <span
                                            className="text-gray-600 font-semibold"
                                            data-oid="79v77.l"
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
                <section className="py-20 bg-gray-50" data-oid="udi-flowchart">
                    <div className="max-w-7xl mx-auto px-6" data-oid="flowchart-container">
                        <div className="text-center mb-12" data-oid="flowchart-header">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-4"
                                data-oid="flowchart-title"
                            >
                                UDI实施流程图
                            </h2>
                            <p className="text-xl text-gray-600" data-oid="flowchart-subtitle">
                                一站式UDI实施解决方案，从标准合规到定制拓展
                            </p>
                        </div>
                        <UDIFlowChart data-oid="jeo5km:" />
                    </div>
                </section>
            )}

            {/* Features Section */}
            {showSecondaryContent && (
                <section id="features" className="py-20 bg-white" data-oid="o9bt-mx">
                    <div className="max-w-7xl mx-auto px-6" data-oid="_pi1:rz">
                        <div className="text-center mb-16" data-oid="6:2.421">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-4"
                                data-oid="i9vsb7b"
                            >
                                UDI全流程功能展示
                            </h2>
                            <p className="text-xl text-gray-600" data-oid="55s4ls2">
                                从申报到追溯，全链路数字化管理
                            </p>
                        </div>

                        <div
                            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
                            data-oid="kth.g5_"
                        >
                            {memoizedFeatures.map((feature, index) => (
                                <div
                                    key={feature.id}
                                    className="group cursor-pointer"
                                    data-oid="y4rqubc"
                                >
                                    <div
                                        className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl border border-blue-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                                        data-oid="vgqspqz"
                                    >
                                        <div className="text-4xl mb-4" data-oid="j2o5id4">
                                            {feature.icon}
                                        </div>
                                        <h3
                                            className="text-xl font-semibold text-gray-900 mb-3"
                                            data-oid="rc.bxe6"
                                        >
                                            {feature.title}
                                        </h3>
                                        <p className="text-gray-600 mb-4" data-oid="f.hx4z3">
                                            {feature.description}
                                        </p>
                                        <div
                                            className="bg-green-100 text-green-800 text-sm font-medium px-3 py-2 rounded-lg"
                                            data-oid="rk-djw-"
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
                    data-oid="fzr6syf"
                >
                    <div className="max-w-7xl mx-auto px-6" data-oid="tqv6:4n">
                        <div className="text-center mb-16" data-oid="qf57opv">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-4"
                                data-oid="mlwts1m"
                            >
                                行业解决方案
                            </h2>
                            <p className="text-xl text-gray-600" data-oid="c6.ve7m">
                                针对高风险医疗器械的专业化管理
                            </p>
                        </div>

                        <div className="grid lg:grid-cols-2 gap-8" data-oid=".aqmphv">
                            {solutions.map((solution, index) => (
                                <div
                                    key={index}
                                    className="bg-white rounded-2xl p-8 shadow-lg border border-blue-100"
                                    data-oid="7kaorsi"
                                >
                                    <h3
                                        className="text-2xl font-semibold text-gray-900 mb-4"
                                        data-oid="fh7-m04"
                                    >
                                        {solution.title}
                                    </h3>
                                    <p className="text-gray-600 mb-6" data-oid="2_-6l.9">
                                        {solution.description}
                                    </p>
                                    <div className="flex flex-wrap gap-2" data-oid="-4:1ab:">
                                        {solution.features.map((feature, idx) => (
                                            <span
                                                key={idx}
                                                className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                                                data-oid="hv1wgon"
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
            <section id="compliance" className="py-20 bg-white" data-oid="ei-2-5t">
                <div className="max-w-7xl mx-auto px-6" data-oid="fayp2ra">
                    <div className="grid lg:grid-cols-2 gap-12 items-center" data-oid="a___m10">
                        <div data-oid="6kj3xu7">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-6"
                                data-oid="cpwm01:"
                            >
                                合规指南与政策支持
                            </h2>
                            <div className="space-y-6" data-oid="y:vyt83">
                                <div className="flex items-start space-x-4" data-oid="6ostdop">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="y3zl6tm"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="i05r3:2"
                                        >
                                            1
                                        </span>
                                    </div>
                                    <div data-oid="z87s4_n">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="n2gsx50"
                                        >
                                            国家药监局2025年新规
                                        </h3>
                                        <p className="text-gray-600" data-oid="iwn:0dk">
                                            实时更新政策动态，确保合规管理
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4" data-oid="h:55yul">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="rx62mxl"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="ks-45nn"
                                        >
                                            2
                                        </span>
                                    </div>
                                    <div data-oid="jfyvso7">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid=".rg7nxy"
                                        >
                                            GS1编码规则
                                        </h3>
                                        <p className="text-gray-600" data-oid="mp4m-rz">
                                            中国93%器械企业采用的标准化编码
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4" data-oid="cvltvel">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="wm-7jcb"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="h2lizd-"
                                        >
                                            3
                                        </span>
                                    </div>
                                    <div data-oid="2twobcq">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="s8k20aa"
                                        >
                                            数据库操作指南
                                        </h3>
                                        <p className="text-gray-600" data-oid="ls66f_w">
                                            详细的API对接文档和操作手册
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div
                            className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-8"
                            data-oid="3l2_jbh"
                        >
                            <h3
                                className="text-xl font-semibold text-gray-900 mb-6"
                                data-oid="g7ofbqq"
                            >
                                免费资源下载
                            </h3>
                            <div className="space-y-4" data-oid="06n9bmd">
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="4qxvaux"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="4t9t3w8"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="fffwjva"
                                        >
                                            药监局UDI数据库对接指南
                                        </span>
                                        <span className="text-blue-600" data-oid="o2644cs">
                                            📄
                                        </span>
                                    </div>
                                </div>
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="yqauzkg"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="vbp13:p"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="ufbuv9l"
                                        >
                                            GS1赋码操作手册
                                        </span>
                                        <span className="text-blue-600" data-oid="-f_m0s3">
                                            📄
                                        </span>
                                    </div>
                                </div>
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="jbtf_dn"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="28n5_ug"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="1pmntse"
                                        >
                                            2025年UDI新规解读
                                        </span>
                                        <span className="text-blue-600" data-oid="et4t4-a">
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
            <section id="cases" className="py-20 bg-gray-50" data-oid="i:pgjto">
                <div className="max-w-7xl mx-auto px-6" data-oid=".pq2:ou">
                    <div className="text-center mb-16" data-oid="3b5x1wb">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4" data-oid="qsi:l9a">
                            客户成功案例
                        </h2>
                        <p className="text-xl text-gray-600" data-oid="pi955bt">
                            真实数据展示管理效率提升
                        </p>
                    </div>

                    <div
                        className="bg-white rounded-2xl shadow-xl p-8 border border-blue-100"
                        data-oid="t1vnfmb"
                    >
                        <div className="grid lg:grid-cols-3 gap-8" data-oid="-zgo:f-">
                            <div className="text-center" data-oid="3d7e7_g">
                                <div
                                    className="text-4xl font-bold text-blue-600 mb-2"
                                    data-oid="aim3kre"
                                >
                                    72小时 → 4小时
                                </div>
                                <p className="text-gray-600" data-oid="ns:5dqs">
                                    召回响应时间大幅缩短
                                </p>
                            </div>
                            <div className="text-center" data-oid="u-qmote">
                                <div
                                    className="text-4xl font-bold text-green-600 mb-2"
                                    data-oid="2eq3959"
                                >
                                    50%
                                </div>
                                <p className="text-gray-600" data-oid="u:dm6nb">
                                    注册效率提升
                                </p>
                            </div>
                            <div className="text-center" data-oid="5snohya">
                                <div
                                    className="text-4xl font-bold text-purple-600 mb-2"
                                    data-oid="yulofat"
                                >
                                    70%
                                </div>
                                <p className="text-gray-600" data-oid="8zu3rbf">
                                    人工审核减少
                                </p>
                            </div>
                        </div>
                        <div className="mt-8 p-6 bg-blue-50 rounded-xl" data-oid="oe5lych">
                            <p className="text-gray-700 italic text-center" data-oid="oh6_2:d">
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
                data-oid="dy81c:u"
            >
                <div className="max-w-4xl mx-auto text-center px-6" data-oid="9-fu.n5">
                    <h2 className="text-4xl font-bold text-white mb-6" data-oid="2k1cf4v">
                        开启您的UDI合规管理之旅
                    </h2>
                    <p className="text-xl text-blue-100 mb-8" data-oid="-r5qoeg">
                        专业技术支持，助您快速实现合规管理目标
                    </p>
                    <div
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                        data-oid="b.9hk-h"
                    >
                        <button
                            className="px-8 py-4 bg-white text-blue-600 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg"
                            data-oid="69rn:z6"
                        >
                            免费试用30天
                        </button>
                        <button
                            className="px-8 py-4 border-2 border-white text-white rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
                            data-oid="8_2cf2y"
                        >
                            预约专家咨询
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12" data-oid="azb9yr0">
                <div className="max-w-7xl mx-auto px-6" data-oid="uagtx1k">
                    <div className="grid md:grid-cols-4 gap-8" data-oid="mfc3_gk">
                        <div data-oid="n1mj_x_">
                            <div className="flex items-center space-x-3 mb-4" data-oid="-1e49sn">
                                <Image
                                    src="/logo.png"
                                    alt="南通灵西智码科技有限公司"
                                    width={32}
                                    height={32}
                                    className="w-8 h-8"
                                    data-oid="asal9gc"
                                />

                                <span className="text-lg font-semibold" data-oid="hey-5ma">
                                    南通灵西智码科技有限公司
                                </span>
                            </div>
                            <p className="text-gray-400" data-oid="k85hzlw">
                                南通灵西智码科技有限公司 - 全链路UDI合规管理解决方案提供商
                            </p>
                        </div>
                        <div data-oid="2de.1fd">
                            <h3 className="font-semibold mb-4" data-oid="7cxa6tt">
                                产品功能
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="c-waces">
                                <li data-oid="g.nmllh">UDI申报管理</li>
                                <li data-oid="-.-.p3u">多级包装管理</li>
                                <li data-oid="eh4:nna">PDA移动应用</li>
                                <li data-oid="hk.r:kh">全流程追溯</li>
                            </ul>
                        </div>
                        <div data-oid="6x50f6s">
                            <h3 className="font-semibold mb-4" data-oid="8on-l7_">
                                解决方案
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="abbthsr">
                                <li data-oid="szd6cv6">植入类高值耗材</li>
                                <li data-oid="ke:9swq">冷链医疗器械</li>
                                <li data-oid="w7ugd16">三甲医院管理</li>
                                <li data-oid="voe36u9">生产企业合规</li>
                            </ul>
                        </div>
                        <div data-oid="b:4ybkj">
                            <h3 className="font-semibold mb-4" data-oid="r4l0u-v">
                                联系我们
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="hxlwkwh">
                                <li data-oid="u90x5dp">技术支持热线</li>
                                <li data-oid="vtkum6u">在线客服咨询</li>
                                <li data-oid="rpub15y">邮件：support@udi.com</li>
                                <li data-oid="gagb:fd">微信：UDI专家</li>
                            </ul>
                        </div>
                    </div>
                    <div
                        className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400"
                        data-oid="5kufcvo"
                    >
                        <p data-oid="hxc22b:">
                            © 2025 南通灵西智码科技有限公司. 保留所有权利. | 隐私政策 | 服务条款
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
