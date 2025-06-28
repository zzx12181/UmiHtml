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
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white" data-oid="-:tcrv1">
            {/* Header */}
            <header className="bg-white shadow-sm border-b border-blue-100" data-oid="nlc7._n">
                <div className="max-w-7xl mx-auto px-6 py-4" data-oid="8rd91f3">
                    <nav className="flex justify-between items-center" data-oid="uronn18">
                        <div className="flex items-center space-x-3" data-oid="jfuxjv7">
                            <Image
                                src="/logo.png"
                                alt="南通灵西智码科技有限公司"
                                width={40}
                                height={40}
                                className="w-10 h-10"
                                data-oid="vg08331"
                            />

                            <span
                                className="text-xl font-semibold text-gray-800"
                                data-oid="sacpn_t"
                            >
                                南通灵西智码科技有限公司
                            </span>
                        </div>
                        <div className="hidden md:flex space-x-8" data-oid="td3.cmp">
                            <a
                                href="#features"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="__p9wrd"
                            >
                                产品功能
                            </a>
                            <a
                                href="#solutions"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="vdy:ns3"
                            >
                                解决方案
                            </a>
                            <a
                                href="#compliance"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="rml7xea"
                            >
                                合规指南
                            </a>
                            <a
                                href="#cases"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="mm.ot:4"
                            >
                                客户案例
                            </a>
                        </div>
                        <div className="flex space-x-4" data-oid="2_c.l54">
                            <button
                                className="px-4 py-2 text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
                                data-oid="udok6is"
                            >
                                免费试用
                            </button>
                            <button
                                onClick={() => openContactModal('立即咨询')}
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                                data-oid="3x2v0yu"
                            >
                                立即咨询
                            </button>
                        </div>
                    </nav>
                </div>
            </header>

            {/* Hero Section */}
            <section className="py-20 px-6" data-oid="fhgca7z">
                <div className="max-w-7xl mx-auto" data-oid="znucu17">
                    <div className="grid lg:grid-cols-2 gap-12 items-center" data-oid="b32bn1v">
                        <div
                            className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                            data-oid="r_6bl-5"
                        >
                            <div
                                className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium mb-6"
                                data-oid="pnixdfp"
                            >
                                🎯 与国家药监局数据库无缝对接
                            </div>
                            <h1
                                className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6"
                                data-oid="8mhcqvt"
                            >
                                全链路UDI
                                <span className="text-blue-600" data-oid="i0kwrdt">
                                    合规管理
                                </span>
                                专家系统
                            </h1>
                            <p
                                className="text-xl text-gray-600 mb-8 leading-relaxed"
                                data-oid="qhwwou8"
                            >
                                支持申报/下载DI数据，GS1标准兼容，全流程追溯能力，
                                与PDA硬件协同优势，助力医疗器械企业实现合规管理
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4" data-oid="-y793c7">
                                <button
                                    className="px-8 py-4 bg-blue-600 text-white rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
                                    data-oid="yjstky2"
                                >
                                    观看产品演示
                                </button>
                                <Link
                                    href="/download"
                                    className="inline-block px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-lg text-lg font-semibold hover:bg-blue-50 transition-colors"
                                    data-oid="ut:tysq"
                                >
                                    资源下载中心
                                </Link>
                            </div>
                        </div>
                        <div className="relative" data-oid="8w4xgtt">
                            <div
                                className="bg-white rounded-2xl shadow-2xl p-8 border border-blue-100"
                                data-oid="_n9.osc"
                            >
                                <div
                                    className="flex items-center justify-between mb-6"
                                    data-oid=".o8isb-"
                                >
                                    <h3
                                        className="text-lg font-semibold text-gray-800"
                                        data-oid="s5gmf38"
                                    >
                                        UDI管理控制台
                                    </h3>
                                    <div className="flex space-x-2" data-oid="o03n.z.">
                                        <div
                                            className="w-3 h-3 bg-red-400 rounded-full"
                                            data-oid=":zhjn79"
                                        ></div>
                                        <div
                                            className="w-3 h-3 bg-yellow-400 rounded-full"
                                            data-oid="8p070tz"
                                        ></div>
                                        <div
                                            className="w-3 h-3 bg-green-400 rounded-full"
                                            data-oid="ptvg:aw"
                                        ></div>
                                    </div>
                                </div>
                                <div className="space-y-4" data-oid="5vujj32">
                                    <div
                                        className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200"
                                        data-oid="1j3izkt"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="3vfc9rm">
                                            药监局数据库连接
                                        </span>
                                        <span
                                            className="text-green-600 font-semibold"
                                            data-oid="dj3ep:z"
                                        >
                                            ✓ 已连接
                                        </span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200"
                                        data-oid="wq-99-h"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="38iwy2i">
                                            GS1标准兼容
                                        </span>
                                        <span
                                            className="text-blue-600 font-semibold"
                                            data-oid="cnq8zhb"
                                        >
                                            ✓ 已验证
                                        </span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200"
                                        data-oid="dae.xf3"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="ov-rduz">
                                            实时追溯监控
                                        </span>
                                        <span
                                            className="text-gray-600 font-semibold"
                                            data-oid="60:x5c8"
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
                <section id="features" className="py-20 bg-gray-50" data-oid="vosiauy">
                    <div className="max-w-7xl mx-auto px-6" data-oid=".w1o1rb">
                        <div className="text-center mb-16" data-oid="ezboy.:">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-4"
                                data-oid="5hinob9"
                            >
                                UDI全流程功能展示
                            </h2>
                            <p className="text-xl text-gray-600" data-oid="qd-dv.a">
                                从申报到追溯，全链路数字化管理
                            </p>
                        </div>

                        <div
                            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
                            data-oid="sd-8xwc"
                        >
                            {memoizedFeatures.map((feature, index) => (
                                <div
                                    key={feature.id}
                                    className="group cursor-pointer"
                                    data-oid="qc_mx:u"
                                >
                                    <div
                                        className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl border border-blue-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                                        data-oid="fch06hx"
                                    >
                                        <div className="text-4xl mb-4" data-oid="zrlrw6j">
                                            {feature.icon}
                                        </div>
                                        <h3
                                            className="text-xl font-semibold text-gray-900 mb-3"
                                            data-oid="u4r3qd6"
                                        >
                                            {feature.title}
                                        </h3>
                                        <p className="text-gray-600 mb-4" data-oid="vjzbs0w">
                                            {feature.description}
                                        </p>
                                        <div
                                            className="bg-green-100 text-green-800 text-sm font-medium px-3 py-2 rounded-lg"
                                            data-oid="egh5iwo"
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
                <section className="py-12 bg-white" data-oid="q0c_n._">
                    <div className="max-w-6xl mx-auto px-4" data-oid="e-zept9">
                        <div className="text-center mb-8" data-oid="wrwm.by">
                            <h2
                                className="text-3xl font-bold text-gray-900 mb-3"
                                data-oid="7pi5ukk"
                            >
                                UDI实施流程图
                            </h2>
                            <p className="text-lg text-gray-600" data-oid="ploh:lj">
                                一站式UDI实施解决方案，从标准合规到定制拓展
                            </p>
                        </div>
                        <UDIFlowChart data-oid="ew3d2l2" />
                    </div>
                </section>
            )}

            {/* Solutions Section */}
            {showSecondaryContent && (
                <section
                    id="solutions"
                    className="py-20 bg-gradient-to-r from-blue-50 to-indigo-50"
                    data-oid="_8ghdc_"
                >
                    <div className="max-w-7xl mx-auto px-6" data-oid="9-nmlb6">
                        <div className="text-center mb-16" data-oid="bj:m1:c">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-4"
                                data-oid="0ka_3c1"
                            >
                                行业解决方案
                            </h2>
                            <p className="text-xl text-gray-600" data-oid="s1prerj">
                                针对高风险医疗器械的专业化管理
                            </p>
                        </div>

                        <div className="grid lg:grid-cols-2 gap-8" data-oid="y40q:n4">
                            {solutions.map((solution, index) => (
                                <div
                                    key={index}
                                    className="bg-white rounded-2xl p-8 shadow-lg border border-blue-100"
                                    data-oid="-nhteq2"
                                >
                                    <h3
                                        className="text-2xl font-semibold text-gray-900 mb-4"
                                        data-oid="v:h:8im"
                                    >
                                        {solution.title}
                                    </h3>
                                    <p className="text-gray-600 mb-6" data-oid="waqbs:q">
                                        {solution.description}
                                    </p>
                                    <div className="flex flex-wrap gap-2" data-oid="9_p5g93">
                                        {solution.features.map((feature, idx) => (
                                            <span
                                                key={idx}
                                                className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                                                data-oid="frc.5ow"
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
            <section id="compliance" className="py-20 bg-white" data-oid="wbpak6w">
                <div className="max-w-7xl mx-auto px-6" data-oid="v844y:y">
                    <div className="grid lg:grid-cols-2 gap-12 items-center" data-oid="b7dtzcb">
                        <div data-oid="bvih5na">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-6"
                                data-oid="g-l4hsn"
                            >
                                合规指南与政策支持
                            </h2>
                            <div className="space-y-6" data-oid="7gxfs7w">
                                <div className="flex items-start space-x-4" data-oid="wige3qn">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="p:a2wtz"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="np_gewg"
                                        >
                                            1
                                        </span>
                                    </div>
                                    <div data-oid="tey42t6">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="n-laep0"
                                        >
                                            国家药监局2025年新规
                                        </h3>
                                        <p className="text-gray-600" data-oid="n-4xvvk">
                                            实时更新政策动态，确保合规管理
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4" data-oid="ndw7h6k">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="uesi6.2"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="8sz_tjs"
                                        >
                                            2
                                        </span>
                                    </div>
                                    <div data-oid="34mc_k7">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid=".g8xyqx"
                                        >
                                            GS1编码规则
                                        </h3>
                                        <p className="text-gray-600" data-oid="6lnitfc">
                                            中国93%器械企业采用的标准化编码
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4" data-oid="ehmx-ew">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="sajtho1"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="h71l.3a"
                                        >
                                            3
                                        </span>
                                    </div>
                                    <div data-oid="7:0u051">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="dql7se_"
                                        >
                                            数据库操作指南
                                        </h3>
                                        <p className="text-gray-600" data-oid="rohb0:8">
                                            详细的API对接文档和操作手册
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div
                            className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-8"
                            data-oid="m08f:h9"
                        >
                            <h3
                                className="text-xl font-semibold text-gray-900 mb-6"
                                data-oid="56tsiw."
                            >
                                免费资源下载
                            </h3>
                            <div className="space-y-4" data-oid="gps5jjh">
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="g5lmxot"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="j07-92f"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="cap_koz"
                                        >
                                            药监局UDI数据库对接指南
                                        </span>
                                        <span className="text-blue-600" data-oid="cdr2yoy">
                                            📄
                                        </span>
                                    </div>
                                </div>
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="w73zbsx"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="_oh:xon"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="4pvs0eh"
                                        >
                                            GS1赋码操作手册
                                        </span>
                                        <span className="text-blue-600" data-oid="wq-.rtp">
                                            📄
                                        </span>
                                    </div>
                                </div>
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="czfecyd"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="qq7-w:x"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="j477794"
                                        >
                                            2025年UDI新规解读
                                        </span>
                                        <span className="text-blue-600" data-oid="mw6byg6">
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
            <section id="cases" className="py-20 bg-gray-50" data-oid="1r_v:rj">
                <div className="max-w-7xl mx-auto px-6" data-oid="lfokv:n">
                    <div className="text-center mb-16" data-oid=":8ltpc5">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4" data-oid="ejdoawq">
                            客户成功案例
                        </h2>
                        <p className="text-xl text-gray-600" data-oid="rkie4w0">
                            真实数据展示管理效率提升
                        </p>
                    </div>

                    <div
                        className="bg-white rounded-2xl shadow-xl p-8 border border-blue-100"
                        data-oid="0:ugw4w"
                    >
                        <div className="grid lg:grid-cols-3 gap-8" data-oid="7ig1n.0">
                            <div className="text-center" data-oid="rqoqkux">
                                <div
                                    className="text-4xl font-bold text-blue-600 mb-2"
                                    data-oid="k2pq9e7"
                                >
                                    72小时 → 4小时
                                </div>
                                <p className="text-gray-600" data-oid="n7kjyst">
                                    召回响应时间大幅缩短
                                </p>
                            </div>
                            <div className="text-center" data-oid="4-:3f8s">
                                <div
                                    className="text-4xl font-bold text-green-600 mb-2"
                                    data-oid=".p7n34_"
                                >
                                    50%
                                </div>
                                <p className="text-gray-600" data-oid="qgdu8:o">
                                    注册效率提升
                                </p>
                            </div>
                            <div className="text-center" data-oid="43it7s6">
                                <div
                                    className="text-4xl font-bold text-purple-600 mb-2"
                                    data-oid="cownp0o"
                                >
                                    70%
                                </div>
                                <p className="text-gray-600" data-oid="tua60fq">
                                    人工审核减少
                                </p>
                            </div>
                        </div>
                        <div className="mt-8 p-6 bg-blue-50 rounded-xl" data-oid="-iejczp">
                            <p className="text-gray-700 italic text-center" data-oid="wxblefl">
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
                data-oid=":mm1pvg"
            >
                <div className="max-w-4xl mx-auto text-center px-6" data-oid="qewhbjo">
                    <h2 className="text-4xl font-bold text-white mb-6" data-oid="txndd5e">
                        开启您的UDI合规管理之旅
                    </h2>
                    <p className="text-xl text-blue-100 mb-8" data-oid="0d:z4cm">
                        专业技术支持，助您快速实现合规管理目标
                    </p>
                    <div
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                        data-oid="1v5k5_v"
                    >
                        <button
                            className="px-8 py-4 bg-white text-blue-600 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg"
                            data-oid="522brd3"
                        >
                            免费试用30天
                        </button>
                        <button
                            onClick={() => openContactModal('预约专家咨询')}
                            className="px-8 py-4 border-2 border-white text-white rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
                            data-oid="ja4781."
                        >
                            预约专家咨询
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12" data-oid="dp3y6qg">
                <div className="max-w-7xl mx-auto px-6" data-oid="abm27o8">
                    <div className="grid md:grid-cols-4 gap-8" data-oid="l:swvax">
                        <div data-oid="pr6qfe4">
                            <div className="flex items-center space-x-3 mb-4" data-oid="httsic7">
                                <Image
                                    src="/logo.png"
                                    alt="南通灵西智码科技有限公司"
                                    width={32}
                                    height={32}
                                    className="w-8 h-8"
                                    data-oid="dl483ui"
                                />

                                <span className="text-lg font-semibold" data-oid=".9k4mub">
                                    南通灵西智码科技有限公司
                                </span>
                            </div>
                            <p className="text-gray-400" data-oid="i_x.h9h">
                                南通灵西智码科技有限公司 - 全链路UDI合规管理解决方案提供商
                            </p>
                        </div>
                        <div data-oid="wmz:_i7">
                            <h3 className="font-semibold mb-4" data-oid="c70k0y1">
                                产品功能
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="gjog21i">
                                <li data-oid="b_f:k9t">UDI申报管理</li>
                                <li data-oid="t3hz4ph">多级包装管理</li>
                                <li data-oid="0ry2ewd">PDA移动应用</li>
                                <li data-oid="m0a26iz">全流程追溯</li>
                            </ul>
                        </div>
                        <div data-oid="8t5.7wi">
                            <h3 className="font-semibold mb-4" data-oid="l1pklm-">
                                解决方案
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="xp1.i_x">
                                <li data-oid="y4_q_03">植入类高值耗材</li>
                                <li data-oid=":f2e1-j">冷链医疗器械</li>
                                <li data-oid="v-gt6fu">三甲医院管理</li>
                                <li data-oid="3if:9e6">生产企业合规</li>
                            </ul>
                        </div>
                        <div data-oid="zgueut2">
                            <h3 className="font-semibold mb-4" data-oid="h-u35i3">
                                联系我们
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="ky122_z">
                                <li data-oid="es152sw">技术支持热线</li>
                                <li data-oid="gcfotqx">在线客服咨询</li>
                                <li data-oid="1lggrx:">邮件：support@udi.com</li>
                                <li data-oid="85etvyw">微信：UDI专家</li>
                            </ul>
                        </div>
                    </div>
                    <div
                        className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400"
                        data-oid="qol3lqr"
                    >
                        <p data-oid="bk878:z">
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
                data-oid="_.qebv2"
            />
        </div>
    );
}
