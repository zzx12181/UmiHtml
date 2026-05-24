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
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white" data-oid="u:z_iss">
            {/* Header */}
            <header className="bg-white shadow-sm border-b border-blue-100" data-oid="j8alrv7">
                <div className="max-w-7xl mx-auto px-6 py-4" data-oid="auud_ql">
                    <nav className="flex justify-between items-center" data-oid="x5v:k5o">
                        <div className="flex items-center space-x-3" data-oid="4eb8t60">
                            <Image
                                src="/logo.png"
                                alt="南通南联软件有限公司"
                                width={40}
                                height={40}
                                className="w-10 h-10"
                                data-oid="-dpga:m"
                            />

                            <span
                                className="text-xl font-semibold text-gray-800"
                                data-oid="1evq03j"
                            >
                                南通南联软件有限公司
                            </span>
                        </div>
                        <div className="hidden md:flex space-x-8" data-oid="llfblnk">
                            <a
                                href="#features"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="f4x-0zd"
                            >
                                产品功能
                            </a>
                            <a
                                href="#solutions"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="n-4zqxp"
                            >
                                解决方案
                            </a>
                            <a
                                href="#compliance"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="0ubesk_"
                            >
                                合规指南
                            </a>
                            <a
                                href="#cases"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="qkt_fba"
                            >
                                客户案例
                            </a>
                        </div>
                        <div className="flex space-x-4" data-oid="r_4.ot4">
                            <a
                                href="http://umiudi.cn:1030/download/UmiInstaller.zip"
                                className="px-4 py-2 text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors inline-block text-center"
                                data-oid="9_3qai:"
                            >
                                免费试用
                            </a>
                            <button
                                onClick={() => openContactModal('立即咨询')}
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                                data-oid="-lo-3mq"
                            >
                                立即咨询
                            </button>
                        </div>
                    </nav>
                </div>
            </header>

            {/* Hero Section */}
            <section className="py-20 px-6" data-oid="az5wlsu">
                <div className="max-w-7xl mx-auto" data-oid="h99p0k-">
                    <div className="grid lg:grid-cols-2 gap-12 items-center" data-oid="nghvmg0">
                        <div
                            className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                            data-oid="x3_w:ss"
                        >
                            <div
                                className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium mb-6"
                                data-oid="y3.3lby"
                            >
                                🎯 与国家药监局数据库无缝对接
                            </div>
                            <h1
                                className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6"
                                data-oid="8d3dy::"
                            >
                                全链路UDI
                                <span className="text-blue-600" data-oid="ddhl8eo">
                                    合规管理
                                </span>
                                专家系统
                            </h1>
                            <p
                                className="text-xl text-gray-600 mb-8 leading-relaxed"
                                data-oid="bdv3.mo"
                            >
                                支持申报/下载DI数据，GS1标准兼容，全流程追溯能力，
                                与PDA硬件协同优势，助力医疗器械企业实现合规管理
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4" data-oid="83ys-9h">
                                <button
                                    className="px-8 py-4 bg-blue-600 text-white rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
                                    data-oid="ug.-zj6"
                                >
                                    观看产品演示
                                </button>
                                <Link
                                    href="/download"
                                    className="inline-block px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-lg text-lg font-semibold hover:bg-blue-50 transition-colors"
                                    data-oid="6o::bi8"
                                >
                                    资源下载中心
                                </Link>
                            </div>
                        </div>
                        <div className="relative" data-oid="e5vnmzu">
                            <div
                                className="bg-white rounded-2xl shadow-2xl p-8 border border-blue-100"
                                data-oid="dluyfgp"
                            >
                                <div
                                    className="flex items-center justify-between mb-6"
                                    data-oid="d9s6hdt"
                                >
                                    <h3
                                        className="text-lg font-semibold text-gray-800"
                                        data-oid="ak6.p1."
                                    >
                                        UDI管理控制台
                                    </h3>
                                    <div className="flex space-x-2" data-oid="emf0bi:">
                                        <div
                                            className="w-3 h-3 bg-red-400 rounded-full"
                                            data-oid="_o5vp3v"
                                        ></div>
                                        <div
                                            className="w-3 h-3 bg-yellow-400 rounded-full"
                                            data-oid=".q56y6i"
                                        ></div>
                                        <div
                                            className="w-3 h-3 bg-green-400 rounded-full"
                                            data-oid=".iuuhl-"
                                        ></div>
                                    </div>
                                </div>
                                <div className="space-y-4" data-oid="jojj3z3">
                                    <div
                                        className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200"
                                        data-oid="_09zh6_"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="l8lr:pp">
                                            药监局数据库连接
                                        </span>
                                        <span
                                            className="text-green-600 font-semibold"
                                            data-oid="aqala07"
                                        >
                                            ✓ 已连接
                                        </span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200"
                                        data-oid="0qx9:ud"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="5m4l0q_">
                                            GS1标准兼容
                                        </span>
                                        <span
                                            className="text-blue-600 font-semibold"
                                            data-oid="hxk9o0i"
                                        >
                                            ✓ 已验证
                                        </span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200"
                                        data-oid="ur-fdrq"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="ho2291m">
                                            实时追溯监控
                                        </span>
                                        <span
                                            className="text-gray-600 font-semibold"
                                            data-oid="7nfr_7p"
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
                <section id="features" className="py-20 bg-gray-50" data-oid="1f4v3h7">
                    <div className="max-w-7xl mx-auto px-6" data-oid="5:b3ynv">
                        <div className="text-center mb-16" data-oid="ge7f0:a">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-4"
                                data-oid=".dk50hj"
                            >
                                UDI全流程功能展示
                            </h2>
                            <p className="text-xl text-gray-600" data-oid="of.fbgg">
                                从申报到追溯，全链路数字化管理
                            </p>
                        </div>

                        <div
                            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
                            data-oid="9:ci_nf"
                        >
                            {memoizedFeatures.map((feature, index) => (
                                <div
                                    key={feature.id}
                                    className="group cursor-pointer h-full"
                                    data-oid="cynevuv"
                                >
                                    <div
                                        className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl border border-blue-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 flex flex-col h-full"
                                        data-oid="xiq4vlv"
                                    >
                                        {/* Icon Section - Fixed Height */}
                                        <div
                                            className="text-4xl mb-4 min-h-[48px] flex items-center"
                                            data-oid="2:so3zj"
                                        >
                                            {feature.icon}
                                        </div>

                                        {/* Title Section - Fixed Height */}
                                        <h3
                                            className="text-xl font-semibold text-gray-900 mb-3 min-h-[56px] flex items-start leading-tight"
                                            data-oid="epcuyv:"
                                        >
                                            {feature.title}
                                        </h3>

                                        {/* Description Section - Flexible Height */}
                                        <p
                                            className="text-gray-600 mb-6 flex-grow leading-relaxed"
                                            data-oid="m6bbt9w"
                                        >
                                            {feature.description}
                                        </p>

                                        {/* Value Section - Fixed at Bottom */}
                                        <div
                                            className="bg-green-100 text-green-800 text-sm font-medium px-3 py-2 rounded-lg mt-auto"
                                            data-oid="2-vbgph"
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
                <section className="py-16 bg-white" data-oid="ypvbiai">
                    <div className="max-w-7xl mx-auto px-6" data-oid="k0f0nb7">
                        <div className="text-center mb-12" data-oid="ycz.4:4">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-4"
                                data-oid="-4yf0m3"
                            >
                                UDI实施流程图
                            </h2>
                            <p className="text-xl text-gray-600" data-oid="zlec5s9">
                                一站式UDI实施解决方案，从标准合规到定制拓展
                            </p>
                        </div>
                        <UDIFlowChart data-oid="s978abr" />
                    </div>
                </section>
            )}

            {/* Solutions Section */}
            {showSecondaryContent && (
                <section
                    id="solutions"
                    className="py-20 bg-gradient-to-r from-blue-50 to-indigo-50"
                    data-oid="j4tax7a"
                >
                    <div className="max-w-7xl mx-auto px-6" data-oid="ni1xwwh">
                        <div className="text-center mb-16" data-oid="dam4r.0">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-4"
                                data-oid="kyo5.:s"
                            >
                                行业解决方案
                            </h2>
                            <p className="text-xl text-gray-600" data-oid="il1_r96">
                                针对高风险医疗器械的专业化管理
                            </p>
                        </div>

                        <div className="grid lg:grid-cols-2 gap-8" data-oid="i0i:wh_">
                            {solutions.map((solution, index) => (
                                <div
                                    key={index}
                                    className="bg-white rounded-2xl p-8 shadow-lg border border-blue-100"
                                    data-oid="gxlwu88"
                                >
                                    <h3
                                        className="text-2xl font-semibold text-gray-900 mb-4"
                                        data-oid="ka5lw:7"
                                    >
                                        {solution.title}
                                    </h3>
                                    <p className="text-gray-600 mb-6" data-oid="8pel6qv">
                                        {solution.description}
                                    </p>
                                    <div className="flex flex-wrap gap-2" data-oid="rv7r4fh">
                                        {solution.features.map((feature, idx) => (
                                            <span
                                                key={idx}
                                                className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                                                data-oid="r-lvkno"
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
            <section id="compliance" className="py-20 bg-white" data-oid="0j7j:s3">
                <div className="max-w-7xl mx-auto px-6" data-oid="r5v7bdx">
                    <div className="grid lg:grid-cols-2 gap-12 items-center" data-oid="sf7bhjc">
                        <div data-oid="3y39qg1">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-6"
                                data-oid="4n4na5n"
                            >
                                合规指南与政策支持
                            </h2>
                            <div className="space-y-6" data-oid="ig4xdpr">
                                <div className="flex items-start space-x-4" data-oid="5chc-44">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="23-p85_"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="hufr:i5"
                                        >
                                            1
                                        </span>
                                    </div>
                                    <div data-oid="ky_3kud">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="t9i0v13"
                                        >
                                            国家药监局2025年新规
                                        </h3>
                                        <p className="text-gray-600" data-oid="mnaddu5">
                                            实时更新政策动态，确保合规管理
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4" data-oid="-._oqn4">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="37zp7_r"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid=":mp2yx."
                                        >
                                            2
                                        </span>
                                    </div>
                                    <div data-oid="e4q..gt">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="2:xdlpd"
                                        >
                                            GS1编码规则
                                        </h3>
                                        <p className="text-gray-600" data-oid=".yet:1:">
                                            中国93%器械企业采用的标准化编码
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4" data-oid="epx9liz">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="mh7utrx"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="hl_892e"
                                        >
                                            3
                                        </span>
                                    </div>
                                    <div data-oid="f46y6u4">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="f1ihxxx"
                                        >
                                            数据库操作指南
                                        </h3>
                                        <p className="text-gray-600" data-oid="wy:v2v9">
                                            详细的API对接文档和操作手册
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div
                            className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-8"
                            data-oid="o_1fpe9"
                        >
                            <h3
                                className="text-xl font-semibold text-gray-900 mb-6"
                                data-oid="67_cmrw"
                            >
                                免费资源下载
                            </h3>
                            <div className="space-y-4" data-oid="4kdsoc0">
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="4-1ni1l"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="hk5sw6o"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="aongtrm"
                                        >
                                            药监局UDI数据库对接指南
                                        </span>
                                        <span className="text-blue-600" data-oid="l6zwt6x">
                                            📄
                                        </span>
                                    </div>
                                </div>
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="26ul.wd"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="t8w6lb."
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="eqt1us-"
                                        >
                                            GS1赋码操作手册
                                        </span>
                                        <span className="text-blue-600" data-oid="29jepv5">
                                            📄
                                        </span>
                                    </div>
                                </div>
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="uwx4_m:"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="2k1f2-q"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="bn4grw9"
                                        >
                                            2025年UDI新规解读
                                        </span>
                                        <span className="text-blue-600" data-oid="q:cv4ux">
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
            <section id="cases" className="py-20 bg-gray-50" data-oid="o38v0xc">
                <div className="max-w-7xl mx-auto px-6" data-oid=".fvydwq">
                    <div className="text-center mb-16" data-oid="9d:62:n">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4" data-oid="9srjb.2">
                            客户成功案例
                        </h2>
                        <p className="text-xl text-gray-600" data-oid="-77vnya">
                            真实数据展示管理效率提升
                        </p>
                    </div>

                    <div
                        className="bg-white rounded-2xl shadow-xl p-8 border border-blue-100"
                        data-oid=":.wlesj"
                    >
                        <div className="grid lg:grid-cols-3 gap-8" data-oid="st_ub3u">
                            <div className="text-center" data-oid="8yyls4u">
                                <div
                                    className="text-4xl font-bold text-blue-600 mb-2"
                                    data-oid="vivh64n"
                                >
                                    72小时 → 4小时
                                </div>
                                <p className="text-gray-600" data-oid="6:oqak_">
                                    召回响应时间大幅缩短
                                </p>
                            </div>
                            <div className="text-center" data-oid="ukbzubj">
                                <div
                                    className="text-4xl font-bold text-green-600 mb-2"
                                    data-oid="oin.1iv"
                                >
                                    50%
                                </div>
                                <p className="text-gray-600" data-oid="eh9suy4">
                                    注册效率提升
                                </p>
                            </div>
                            <div className="text-center" data-oid="c19k0yv">
                                <div
                                    className="text-4xl font-bold text-purple-600 mb-2"
                                    data-oid="g.fge:5"
                                >
                                    70%
                                </div>
                                <p className="text-gray-600" data-oid="preyovu">
                                    人工审核减少
                                </p>
                            </div>
                        </div>
                        <div className="mt-8 p-6 bg-blue-50 rounded-xl" data-oid="_:k65_t">
                            <p className="text-gray-700 italic text-center" data-oid="2c.11:m">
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
                data-oid="urbllu6"
            >
                <div className="max-w-4xl mx-auto text-center px-6" data-oid="_ee7c_0">
                    <h2 className="text-4xl font-bold text-white mb-6" data-oid="zmx02cv">
                        开启您的UDI合规管理之旅
                    </h2>
                    <p className="text-xl text-blue-100 mb-8" data-oid="5qrpgwj">
                        专业技术支持，助您快速实现合规管理目标
                    </p>
                    <div
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                        data-oid="hcmhc:x"
                    >
                        <a
                            href="http://umiudi.cn:1030/download/UmiInstaller.zip"
                            className="px-8 py-4 bg-white text-blue-600 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg inline-block text-center"
                            data-oid="lsltijg"
                        >
                            免费试用30天
                        </a>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12" data-oid="afktztz">
                <div className="max-w-7xl mx-auto px-6" data-oid="3___sp9">
                    <div className="grid md:grid-cols-5 gap-8" data-oid="607kj75">
                        <div data-oid="l1l25xd">
                            <div className="flex items-center space-x-3 mb-4" data-oid="a07s_5k">
                                <Image
                                    src="/logo.png"
                                    alt="南通南联软件有限公司"
                                    width={32}
                                    height={32}
                                    className="w-8 h-8"
                                    data-oid="zf1d2um"
                                />

                                <span
                                    className="text-lg font-semibold w-[154px]"
                                    data-oid="7va1p94"
                                >
                                    南通南联软件有限公司
                                </span>
                            </div>
                            <p className="text-gray-400" data-oid="_4m6rr5">
                                南通南联软件有限公司 - 全链路UDI合规管理解决方案提供商
                            </p>
                        </div>
                        <div data-oid="efebpwr">
                            <h3 className="font-semibold mb-4" data-oid="iyg1rqz">
                                产品功能
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid=":nztd_0">
                                <li data-oid="mzxw71z">UDI申报管理</li>
                                <li data-oid="yeow9ry">多级包装管理</li>
                                <li data-oid="ym_:lb_">PDA移动应用</li>
                                <li data-oid="wcq:mqt">全流程追溯</li>
                            </ul>
                        </div>
                        <div data-oid="yopr:md">
                            <h3 className="font-semibold mb-4" data-oid="ri59x9b">
                                解决方案
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="bhopvdo">
                                <li data-oid="pks82wj">植入类高值耗材</li>
                                <li data-oid="o_hcg-0">冷链医疗器械</li>
                                <li data-oid="1bypcsv">三甲医院管理</li>
                                <li data-oid="rkidy05">生产企业合规</li>
                            </ul>
                        </div>
                        <div data-oid="ivffnp_">
                            <h3 className="font-semibold mb-4" data-oid="9q5u:by">
                                联系我们
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="-uc:86r">
                                <li data-oid="6i7e_er">技术支持热线</li>
                                <li data-oid="lj:dtya">在线客服咨询</li>
                                <li data-oid="p77o.1u">邮件：umiudi@163.com</li>
                            </ul>
                        </div>
                        <div data-oid="_7ar:da">
                            <h3 className="font-semibold mb-4" data-oid="d.k0zbb">
                                微信咨询
                            </h3>
                            <Image
                                src="/UDI服务商.png"
                                alt="微信二维码"
                                width={80}
                                height={80}
                                className="rounded-lg w-[132px] h-[129px]"
                                data-oid="3cow4bu"
                            />
                        </div>
                    </div>
                    <div
                        className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400"
                        data-oid="7p4jea6"
                    >
                        <p data-oid="zp56lgf">
                            © 2025 南通南联软件有限公司. 保留所有权利. | 隐私政策 | 服务条款
                        </p>
                    </div>
                </div>
            </footer>

            {/* 联系模态框 */}
            <ContactModal
                isOpen={isContactModalOpen}
                onClose={closeContactModal}
                title={modalTitle}
                data-oid="5o0z5k6"
            />
        </div>
    );
}
