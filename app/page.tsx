'use client';

import { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import UDIFlowChart from '../components/UDIFlowChart';
import ContactModal from '../components/ContactModal';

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
    const [isContactModalOpen, setIsContactModalOpen] = useState(false);
    const [modalTitle, setModalTitle] = useState('');

    const memoizedFeatures = useMemo(() => features, []);

    const [showSecondaryContent, setShowSecondaryContent] = useState(false);

    useEffect(() => {
        setIsVisible(true);
        const timer = setTimeout(() => setShowSecondaryContent(true), 100);
        return () => clearTimeout(timer);
    }, []);

    const openContactModal = (title: string) => {
        setModalTitle(title);
        setIsContactModalOpen(true);
    };

    const closeContactModal = () => {
        setIsContactModalOpen(false);
        setModalTitle('');
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white" data-oid="-zb:uzq">
            {/* Header */}
            <header className="bg-white shadow-sm border-b border-blue-100" data-oid="39vt2dj">
                <div className="max-w-7xl mx-auto px-6 py-4" data-oid="qa1:9f.">
                    <nav className="flex justify-between items-center" data-oid="lj4:sz-">
                        <div className="flex items-center space-x-3" data-oid="n24pwpz">
                            <Image
                                src="/logo.png"
                                alt="南通灵西智码科技有限公司"
                                width={40}
                                height={40}
                                className="w-10 h-10"
                                data-oid="6k:jbp7"
                            />

                            <span
                                className="text-xl font-semibold text-gray-800"
                                data-oid="a_w4nqm"
                            >
                                南通灵西智码科技有限公司
                            </span>
                        </div>
                        <div className="hidden md:flex space-x-8" data-oid="nsdecm1">
                            <a
                                href="#features"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="5njigph"
                            >
                                产品功能
                            </a>
                            <a
                                href="#solutions"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="uwm4s5i"
                            >
                                解决方案
                            </a>
                            <a
                                href="#compliance"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="5tcn5vc"
                            >
                                合规指南
                            </a>
                            <a
                                href="#cases"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="f7ymaq2"
                            >
                                客户案例
                            </a>
                        </div>
                        <div className="flex space-x-4" data-oid="rusrqfo">
                            <a
                                href="http://umiudi.cn:1030/download/UmiInstaller.exe"
                                className="px-4 py-2 text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors inline-block text-center"
                                data-oid="c5nn2y1"
                            >
                                免费试用
                            </a>
                            <button
                                onClick={() => openContactModal('立即咨询')}
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                                data-oid="rnj1tqj"
                            >
                                立即咨询
                            </button>
                        </div>
                    </nav>
                </div>
            </header>

            {/* Hero Section */}
            <section className="py-20 px-6" data-oid=":fstfyf">
                <div className="max-w-7xl mx-auto" data-oid="_ql7y43">
                    <div className="grid lg:grid-cols-2 gap-12 items-center" data-oid="h0f0m9q">
                        <div
                            className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                            data-oid="13:xy3b"
                        >
                            <div
                                className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium mb-6"
                                data-oid="yw7imd:"
                            >
                                🎯 与国家药监局数据库无缝对接
                            </div>
                            <h1
                                className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6"
                                data-oid="s_mpnjw"
                            >
                                全链路UDI
                                <span className="text-blue-600" data-oid="oehy.8t">
                                    合规管理
                                </span>
                                专家系统
                            </h1>
                            <p
                                className="text-xl text-gray-600 mb-8 leading-relaxed"
                                data-oid="i5zpdtx"
                            >
                                支持申报/下载DI数据，GS1标准兼容，全流程追溯能力，
                                与PDA硬件协同优势，助力医疗器械企业实现合规管理
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4" data-oid="valnrgg">
                                <button
                                    className="px-8 py-4 bg-blue-600 text-white rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
                                    data-oid="zevqpvo"
                                >
                                    观看产品演示
                                </button>
                                <Link
                                    href="/download"
                                    className="inline-block px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-lg text-lg font-semibold hover:bg-blue-50 transition-colors"
                                    data-oid="wj.e6jz"
                                >
                                    资源下载中心
                                </Link>
                            </div>
                        </div>
                        <div className="relative" data-oid="9k55c9c">
                            <div
                                className="bg-white rounded-2xl shadow-2xl p-8 border border-blue-100"
                                data-oid="81socfh"
                            >
                                <div
                                    className="flex items-center justify-between mb-6"
                                    data-oid="mrc46c."
                                >
                                    <h3
                                        className="text-lg font-semibold text-gray-800"
                                        data-oid="_u5.:h."
                                    >
                                        UDI管理控制台
                                    </h3>
                                    <div className="flex space-x-2" data-oid="k5611sp">
                                        <div
                                            className="w-3 h-3 bg-red-400 rounded-full"
                                            data-oid="7sjayi:"
                                        ></div>
                                        <div
                                            className="w-3 h-3 bg-yellow-400 rounded-full"
                                            data-oid="qxan_ag"
                                        ></div>
                                        <div
                                            className="w-3 h-3 bg-green-400 rounded-full"
                                            data-oid="9vxqgv_"
                                        ></div>
                                    </div>
                                </div>
                                <div className="space-y-4" data-oid="9.83up3">
                                    <div
                                        className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200"
                                        data-oid="sqo9z-r"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="mddhjh9">
                                            药监局数据库连接
                                        </span>
                                        <span
                                            className="text-green-600 font-semibold"
                                            data-oid="yyp2c7c"
                                        >
                                            ✓ 已连接
                                        </span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200"
                                        data-oid="28500jn"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="e6md5we">
                                            GS1标准兼容
                                        </span>
                                        <span
                                            className="text-blue-600 font-semibold"
                                            data-oid="48n19.-"
                                        >
                                            ✓ 已验证
                                        </span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200"
                                        data-oid="8mj3d8:"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="xe605ie">
                                            实时追溯监控
                                        </span>
                                        <span
                                            className="text-gray-600 font-semibold"
                                            data-oid="831qrd."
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
                <section id="features" className="py-20 bg-gray-50" data-oid="eta5hum">
                    <div className="max-w-7xl mx-auto px-6" data-oid="n_q93h6">
                        <div className="text-center mb-16" data-oid="fnvl2qz">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-4"
                                data-oid="01:0zcq"
                            >
                                UDI全流程功能展示
                            </h2>
                            <p className="text-xl text-gray-600" data-oid="c06zn_k">
                                从申报到追溯，全链路数字化管理
                            </p>
                        </div>

                        <div
                            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
                            data-oid="1xdabhy"
                        >
                            {memoizedFeatures.map((feature, index) => (
                                <div
                                    key={feature.id}
                                    className="group cursor-pointer"
                                    data-oid="1opwptm"
                                >
                                    <div
                                        className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl border border-blue-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                                        data-oid=":jyvuw4"
                                    >
                                        <div className="text-4xl mb-4" data-oid="81v7q.2">
                                            {feature.icon}
                                        </div>
                                        <h3
                                            className="text-xl font-semibold text-gray-900 mb-3"
                                            data-oid="znic_3e"
                                        >
                                            {feature.title}
                                        </h3>
                                        <p className="text-gray-600 mb-4" data-oid="t:585le">
                                            {feature.description}
                                        </p>
                                        <div
                                            className="bg-green-100 text-green-800 text-sm font-medium px-3 py-2 rounded-lg"
                                            data-oid="7vn.hxr"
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

            {/* UDI流程图部分 */}
            {showSecondaryContent && (
                <section className="py-12 bg-white" data-oid="-nqv5s4">
                    <div className="max-w-6xl mx-auto px-4" data-oid="42q-dkd">
                        <div className="text-center mb-8" data-oid="yp:v_up">
                            <h2
                                className="text-3xl font-bold text-gray-900 mb-3"
                                data-oid="c:u9nci"
                            >
                                UDI实施流程图
                            </h2>
                            <p className="text-lg text-gray-600" data-oid="ldhapu3">
                                一站式UDI实施解决方案，从标准合规到定制拓展
                            </p>
                        </div>
                        <UDIFlowChart data-oid="6np8npf" />
                    </div>
                </section>
            )}

            {/* Solutions Section */}
            {showSecondaryContent && (
                <section
                    id="solutions"
                    className="py-20 bg-gradient-to-r from-blue-50 to-indigo-50"
                    data-oid="l7gs8ol"
                >
                    <div className="max-w-7xl mx-auto px-6" data-oid="jhmfv82">
                        <div className="text-center mb-16" data-oid="rzpml1h">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-4"
                                data-oid="n1sgo8:"
                            >
                                行业解决方案
                            </h2>
                            <p className="text-xl text-gray-600" data-oid="50ulo19">
                                针对高风险医疗器械的专业化管理
                            </p>
                        </div>

                        <div className="grid lg:grid-cols-2 gap-8" data-oid="hdgcp_u">
                            {solutions.map((solution, index) => (
                                <div
                                    key={index}
                                    className="bg-white rounded-2xl p-8 shadow-lg border border-blue-100"
                                    data-oid="g1t-7yg"
                                >
                                    <h3
                                        className="text-2xl font-semibold text-gray-900 mb-4"
                                        data-oid="hhzap91"
                                    >
                                        {solution.title}
                                    </h3>
                                    <p className="text-gray-600 mb-6" data-oid="r5c492u">
                                        {solution.description}
                                    </p>
                                    <div className="flex flex-wrap gap-2" data-oid="mm1120q">
                                        {solution.features.map((feature, idx) => (
                                            <span
                                                key={idx}
                                                className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                                                data-oid="bxqdtel"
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
            <section id="compliance" className="py-20 bg-white" data-oid="2hxmyqk">
                <div className="max-w-7xl mx-auto px-6" data-oid="cztos9f">
                    <div className="grid lg:grid-cols-2 gap-12 items-center" data-oid="gdo023:">
                        <div data-oid="64myd0u">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-6"
                                data-oid="gq.1x7g"
                            >
                                合规指南与政策支持
                            </h2>
                            <div className="space-y-6" data-oid="csoze8l">
                                <div className="flex items-start space-x-4" data-oid="bavx:t-">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="n4-:5o4"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="1nf0umo"
                                        >
                                            1
                                        </span>
                                    </div>
                                    <div data-oid=":x0560_">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="907k425"
                                        >
                                            国家药监局2025年新规
                                        </h3>
                                        <p className="text-gray-600" data-oid="tjr_xp4">
                                            实时更新政策动态，确保合规管理
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4" data-oid="od8hn.g">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="ijcvs:m"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="03.4nph"
                                        >
                                            2
                                        </span>
                                    </div>
                                    <div data-oid="_cqj:ys">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="nu2s930"
                                        >
                                            GS1编码规则
                                        </h3>
                                        <p className="text-gray-600" data-oid="e45ik.f">
                                            中国93%器械企业采用的标准化编码
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4" data-oid="ntn1xck">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="b:1w5b:"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="l7pn:co"
                                        >
                                            3
                                        </span>
                                    </div>
                                    <div data-oid="a-5gg8.">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="lnquk8z"
                                        >
                                            数据库操作指南
                                        </h3>
                                        <p className="text-gray-600" data-oid="kkt25vh">
                                            详细的API对接文档和操作手册
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div
                            className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-8"
                            data-oid="85vuwfn"
                        >
                            <h3
                                className="text-xl font-semibold text-gray-900 mb-6"
                                data-oid="72bphna"
                            >
                                免费资源下载
                            </h3>
                            <div className="space-y-4" data-oid="9ci-p6b">
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="5lbwxn:"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="g1f90xg"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="shqex8r"
                                        >
                                            药监局UDI数据库对接指南
                                        </span>
                                        <span className="text-blue-600" data-oid="2nk0upr">
                                            📄
                                        </span>
                                    </div>
                                </div>
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="iyfanoe"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid=":b3p8n0"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="f0s:0ns"
                                        >
                                            GS1赋码操作手册
                                        </span>
                                        <span className="text-blue-600" data-oid="oz0v0n5">
                                            📄
                                        </span>
                                    </div>
                                </div>
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="-6x08az"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="1dfu3bm"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid=".8msoxq"
                                        >
                                            2025年UDI新规解读
                                        </span>
                                        <span className="text-blue-600" data-oid="1yku-us">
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
            <section id="cases" className="py-20 bg-gray-50" data-oid="u55gf55">
                <div className="max-w-7xl mx-auto px-6" data-oid="p:q5u5s">
                    <div className="text-center mb-16" data-oid=".3wv13u">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4" data-oid="vv8d9_k">
                            客户成功案例
                        </h2>
                        <p className="text-xl text-gray-600" data-oid="a6ckn-l">
                            真实数据展示管理效率提升
                        </p>
                    </div>

                    <div
                        className="bg-white rounded-2xl shadow-xl p-8 border border-blue-100"
                        data-oid="6:.zs.x"
                    >
                        <div className="grid lg:grid-cols-3 gap-8" data-oid="2:adglx">
                            <div className="text-center" data-oid="c5ls4ns">
                                <div
                                    className="text-4xl font-bold text-blue-600 mb-2"
                                    data-oid="u3z:mdw"
                                >
                                    72小时 → 4小时
                                </div>
                                <p className="text-gray-600" data-oid="xha.6rr">
                                    召回响应时间大幅缩短
                                </p>
                            </div>
                            <div className="text-center" data-oid="ftf0grx">
                                <div
                                    className="text-4xl font-bold text-green-600 mb-2"
                                    data-oid="5.hcbdm"
                                >
                                    50%
                                </div>
                                <p className="text-gray-600" data-oid="_a::zng">
                                    注册效率提升
                                </p>
                            </div>
                            <div className="text-center" data-oid="b59ic70">
                                <div
                                    className="text-4xl font-bold text-purple-600 mb-2"
                                    data-oid="e5tc715"
                                >
                                    70%
                                </div>
                                <p className="text-gray-600" data-oid="j4ftb30">
                                    人工审核减少
                                </p>
                            </div>
                        </div>
                        <div className="mt-8 p-6 bg-blue-50 rounded-xl" data-oid="r833lp:">
                            <p className="text-gray-700 italic text-center" data-oid="z4e3puf">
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
                data-oid="8wb7n08"
            >
                <div className="max-w-4xl mx-auto text-center px-6" data-oid="pjaqqel">
                    <h2 className="text-4xl font-bold text-white mb-6" data-oid="0w02gkj">
                        开启您的UDI合规管理之旅
                    </h2>
                    <p className="text-xl text-blue-100 mb-8" data-oid="iw87mbt">
                        专业技术支持，助您快速实现合规管理目标
                    </p>
                    <div
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                        data-oid="tggl4g0"
                    >
                        <a
                            href="http://umiudi.cn:1030/download/UmiInstaller.exe"
                            className="px-8 py-4 bg-white text-blue-600 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg inline-block text-center"
                            data-oid="tf4r4bd"
                        >
                            免费试用30天
                        </a>
                        <button
                            onClick={() => openContactModal('预约专家咨询')}
                            className="px-8 py-4 border-2 border-white text-white rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
                            data-oid="nexvs-h"
                        >
                            预约专家咨询
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12" data-oid="x45comn">
                <div className="max-w-7xl mx-auto px-6" data-oid="br_30ss">
                    <div className="grid md:grid-cols-4 gap-8" data-oid="k90a0yj">
                        <div data-oid="4ut6fwi">
                            <div className="flex items-center space-x-3 mb-4" data-oid="mnfy-xc">
                                <Image
                                    src="/logo.png"
                                    alt="南通灵西智码科技有限公司"
                                    width={32}
                                    height={32}
                                    className="w-8 h-8"
                                    data-oid="hmh5j3u"
                                />

                                <span className="text-lg font-semibold" data-oid="6xytnzb">
                                    南通灵西智码科技有限公司
                                </span>
                            </div>
                            <p className="text-gray-400" data-oid="4psj60n">
                                南通灵西智码科技有限公司 - 全链路UDI合规管理解决方案提供商
                            </p>
                        </div>
                        <div data-oid="z7enmj-">
                            <h3 className="font-semibold mb-4" data-oid="hyou2un">
                                产品功能
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="p4krlt2">
                                <li data-oid="ev7go68">UDI申报管理</li>
                                <li data-oid="1cz-g6t">多级包装管理</li>
                                <li data-oid="x7c64bw">PDA移动应用</li>
                                <li data-oid="tpaqlqv">全流程追溯</li>
                            </ul>
                        </div>
                        <div data-oid="o472lx6">
                            <h3 className="font-semibold mb-4" data-oid="z_bt794">
                                解决方案
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="_cr3.hn">
                                <li data-oid="5_5bqa5">植入类高值耗材</li>
                                <li data-oid="6yrsmzo">冷链医疗器械</li>
                                <li data-oid="m-29vs_">三甲医院管理</li>
                                <li data-oid="fkmwiz6">生产企业合规</li>
                            </ul>
                        </div>
                        <div data-oid="tao28nj">
                            <h3 className="font-semibold mb-4" data-oid="jic4e:3">
                                联系我们
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="5-_fmc_">
                                <li data-oid="jwv5n.s">技术支持热线</li>
                                <li data-oid="-q5l39l">在线客服咨询</li>
                                <li data-oid="74h4o-f">邮件：support@udi.com</li>
                                <li data-oid="xajsczq">微信：UDI专家</li>
                            </ul>
                        </div>
                    </div>
                    <div
                        className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400"
                        data-oid="a:awqy5"
                    >
                        <p data-oid=".qv2p-h">
                            © 2025 南通灵西智码科技有限公司. 保留所有权利. | 隐私政策 | 服务条款
                        </p>
                    </div>
                </div>
            </footer>

            {/* 联系模态框 */}
            <ContactModal
                isOpen={isContactModalOpen}
                onClose={closeContactModal}
                title={modalTitle}
                data-oid="h:5d4wx"
            />
        </div>
    );
}
