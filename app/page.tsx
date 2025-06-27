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
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white" data-oid="tm3ofli">
            {/* Header */}
            <header className="bg-white shadow-sm border-b border-blue-100" data-oid="mdp5kv8">
                <div className="max-w-7xl mx-auto px-6 py-4" data-oid="xmobdxh">
                    <nav className="flex justify-between items-center" data-oid="1h52_v0">
                        <div className="flex items-center space-x-3" data-oid="5dwq7_9">
                            <Image
                                src="/logo.png"
                                alt="南通灵西智码科技有限公司"
                                width={40}
                                height={40}
                                className="w-10 h-10"
                                data-oid="zjzbb6s"
                            />

                            <span
                                className="text-xl font-semibold text-gray-800"
                                data-oid="z9_4u22"
                            >
                                南通灵西智码科技有限公司
                            </span>
                        </div>
                        <div className="hidden md:flex space-x-8" data-oid="dfwh.6q">
                            <a
                                href="#features"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="97e-hum"
                            >
                                产品功能
                            </a>
                            <a
                                href="#solutions"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="cnx76wb"
                            >
                                解决方案
                            </a>
                            <a
                                href="#compliance"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="mcfn_eu"
                            >
                                合规指南
                            </a>
                            <a
                                href="#cases"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="1nciiqq"
                            >
                                客户案例
                            </a>
                        </div>
                        <div className="flex space-x-4" data-oid="n06dh.m">
                            <button
                                className="px-4 py-2 text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
                                data-oid="15b7njb"
                            >
                                免费试用
                            </button>
                            <button
                                onClick={() => openContactModal('立即咨询')}
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                                data-oid="fv3mxgv"
                            >
                                立即咨询
                            </button>
                        </div>
                    </nav>
                </div>
            </header>

            {/* Hero Section */}
            <section className="py-20 px-6" data-oid="x7-v12i">
                <div className="max-w-7xl mx-auto" data-oid="9xcazr6">
                    <div className="grid lg:grid-cols-2 gap-12 items-center" data-oid="uem65xi">
                        <div
                            className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                            data-oid="psged02"
                        >
                            <div
                                className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium mb-6"
                                data-oid="-ww_a7b"
                            >
                                🎯 与国家药监局数据库无缝对接
                            </div>
                            <h1
                                className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6"
                                data-oid="igl4fbv"
                            >
                                全链路UDI
                                <span className="text-blue-600" data-oid="3_irk5u">
                                    合规管理
                                </span>
                                专家系统
                            </h1>
                            <p
                                className="text-xl text-gray-600 mb-8 leading-relaxed"
                                data-oid="_j9am9a"
                            >
                                支持申报/下载DI数据，GS1标准兼容，全流程追溯能力，
                                与PDA硬件协同优势，助力医疗器械企业实现合规管理
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4" data-oid="exeu.mc">
                                <button
                                    className="px-8 py-4 bg-blue-600 text-white rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
                                    data-oid="z_:ap_e"
                                >
                                    观看产品演示
                                </button>
                                <Link
                                    href="/download"
                                    className="inline-block px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-lg text-lg font-semibold hover:bg-blue-50 transition-colors"
                                    data-oid="evaukyp"
                                >
                                    资源下载中心
                                </Link>
                            </div>
                        </div>
                        <div className="relative" data-oid="sxiu9gr">
                            <div
                                className="bg-white rounded-2xl shadow-2xl p-8 border border-blue-100"
                                data-oid="i2f_:c-"
                            >
                                <div
                                    className="flex items-center justify-between mb-6"
                                    data-oid="d7h6o.n"
                                >
                                    <h3
                                        className="text-lg font-semibold text-gray-800"
                                        data-oid="g_w45qs"
                                    >
                                        UDI管理控制台
                                    </h3>
                                    <div className="flex space-x-2" data-oid="4bezen.">
                                        <div
                                            className="w-3 h-3 bg-red-400 rounded-full"
                                            data-oid="4k0btct"
                                        ></div>
                                        <div
                                            className="w-3 h-3 bg-yellow-400 rounded-full"
                                            data-oid="r5zryu2"
                                        ></div>
                                        <div
                                            className="w-3 h-3 bg-green-400 rounded-full"
                                            data-oid="qqbwuxn"
                                        ></div>
                                    </div>
                                </div>
                                <div className="space-y-4" data-oid="stratz_">
                                    <div
                                        className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200"
                                        data-oid="ir-f3-z"
                                    >
                                        <span className="text-sm text-gray-700" data-oid=".248sgt">
                                            药监局数据库连接
                                        </span>
                                        <span
                                            className="text-green-600 font-semibold"
                                            data-oid="mn_lf32"
                                        >
                                            ✓ 已连接
                                        </span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200"
                                        data-oid="utkim64"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="gubq4ve">
                                            GS1标准兼容
                                        </span>
                                        <span
                                            className="text-blue-600 font-semibold"
                                            data-oid="d6mogsi"
                                        >
                                            ✓ 已验证
                                        </span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200"
                                        data-oid="1-ghr0v"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="_ylqwsw">
                                            实时追溯监控
                                        </span>
                                        <span
                                            className="text-gray-600 font-semibold"
                                            data-oid="glb5qz6"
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
                <section id="features" className="py-20 bg-gray-50" data-oid="s2-4nki">
                    <div className="max-w-7xl mx-auto px-6" data-oid="-f_ttv1">
                        <div className="text-center mb-16" data-oid=".z3e8-e">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-4"
                                data-oid="mbmc9p7"
                            >
                                UDI全流程功能展示
                            </h2>
                            <p className="text-xl text-gray-600" data-oid="u25luky">
                                从申报到追溯，全链路数字化管理
                            </p>
                        </div>

                        <div
                            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
                            data-oid="osdif80"
                        >
                            {memoizedFeatures.map((feature, index) => (
                                <div
                                    key={feature.id}
                                    className="group cursor-pointer"
                                    data-oid="37dvsw6"
                                >
                                    <div
                                        className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl border border-blue-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                                        data-oid="2ybx4_n"
                                    >
                                        <div className="text-4xl mb-4" data-oid="kup9_2e">
                                            {feature.icon}
                                        </div>
                                        <h3
                                            className="text-xl font-semibold text-gray-900 mb-3"
                                            data-oid="yh:yga6"
                                        >
                                            {feature.title}
                                        </h3>
                                        <p className="text-gray-600 mb-4" data-oid="3dmsbf4">
                                            {feature.description}
                                        </p>
                                        <div
                                            className="bg-green-100 text-green-800 text-sm font-medium px-3 py-2 rounded-lg"
                                            data-oid="1z0h5rr"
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
                <section className="py-12 bg-white" data-oid="qx_bglx">
                    <div className="max-w-6xl mx-auto px-4" data-oid="wjrfza4">
                        <div className="text-center mb-8" data-oid="wire6iv">
                            <h2
                                className="text-3xl font-bold text-gray-900 mb-3"
                                data-oid="-w2vyiq"
                            >
                                UDI实施流程图
                            </h2>
                            <p className="text-lg text-gray-600" data-oid="cit_xf-">
                                一站式UDI实施解决方案，从标准合规到定制拓展
                            </p>
                        </div>
                        <UDIFlowChart data-oid="mhblzf:" />
                    </div>
                </section>
            )}

            {/* Solutions Section */}
            {showSecondaryContent && (
                <section
                    id="solutions"
                    className="py-20 bg-gradient-to-r from-blue-50 to-indigo-50"
                    data-oid="__8zjqe"
                >
                    <div className="max-w-7xl mx-auto px-6" data-oid="gq1zjns">
                        <div className="text-center mb-16" data-oid="hls_yaa">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-4"
                                data-oid="0wv0r7r"
                            >
                                行业解决方案
                            </h2>
                            <p className="text-xl text-gray-600" data-oid="eywxv4n">
                                针对高风险医疗器械的专业化管理
                            </p>
                        </div>

                        <div className="grid lg:grid-cols-2 gap-8" data-oid="td6mz_h">
                            {solutions.map((solution, index) => (
                                <div
                                    key={index}
                                    className="bg-white rounded-2xl p-8 shadow-lg border border-blue-100"
                                    data-oid="zuh18p."
                                >
                                    <h3
                                        className="text-2xl font-semibold text-gray-900 mb-4"
                                        data-oid=":2_rh_9"
                                    >
                                        {solution.title}
                                    </h3>
                                    <p className="text-gray-600 mb-6" data-oid="hnv-zl4">
                                        {solution.description}
                                    </p>
                                    <div className="flex flex-wrap gap-2" data-oid="kcho1a5">
                                        {solution.features.map((feature, idx) => (
                                            <span
                                                key={idx}
                                                className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                                                data-oid="641.uu1"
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
            <section id="compliance" className="py-20 bg-white" data-oid="ezggh3q">
                <div className="max-w-7xl mx-auto px-6" data-oid="oppto1y">
                    <div className="grid lg:grid-cols-2 gap-12 items-center" data-oid="w3klkik">
                        <div data-oid="36o6-bz">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-6"
                                data-oid="-t.mj76"
                            >
                                合规指南与政策支持
                            </h2>
                            <div className="space-y-6" data-oid="nl963wj">
                                <div className="flex items-start space-x-4" data-oid="vw5cv3y">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="lue_k9y"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="ol6-uhx"
                                        >
                                            1
                                        </span>
                                    </div>
                                    <div data-oid="semcsv_">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="koj::nl"
                                        >
                                            国家药监局2025年新规
                                        </h3>
                                        <p className="text-gray-600" data-oid="bzyv600">
                                            实时更新政策动态，确保合规管理
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4" data-oid="vyvkjrk">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="jr4:-ze"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="tb9ec6q"
                                        >
                                            2
                                        </span>
                                    </div>
                                    <div data-oid="bhxm0v5">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="0g8_rg1"
                                        >
                                            GS1编码规则
                                        </h3>
                                        <p className="text-gray-600" data-oid="1zwm2tp">
                                            中国93%器械企业采用的标准化编码
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4" data-oid="cp4o94w">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid=":w1ms:8"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="zw0:tzr"
                                        >
                                            3
                                        </span>
                                    </div>
                                    <div data-oid="354oo0j">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="hv76ol0"
                                        >
                                            数据库操作指南
                                        </h3>
                                        <p className="text-gray-600" data-oid="-w9pevr">
                                            详细的API对接文档和操作手册
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div
                            className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-8"
                            data-oid="qz:zpqv"
                        >
                            <h3
                                className="text-xl font-semibold text-gray-900 mb-6"
                                data-oid="f8z5_q:"
                            >
                                免费资源下载
                            </h3>
                            <div className="space-y-4" data-oid="zxwqaq7">
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="be14nv6"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="r.gxxcg"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="qvkr2rj"
                                        >
                                            药监局UDI数据库对接指南
                                        </span>
                                        <span className="text-blue-600" data-oid="np3sxlj">
                                            📄
                                        </span>
                                    </div>
                                </div>
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="-hc8d4x"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="h4qlq04"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="i:ka:tl"
                                        >
                                            GS1赋码操作手册
                                        </span>
                                        <span className="text-blue-600" data-oid="c4l5_hb">
                                            📄
                                        </span>
                                    </div>
                                </div>
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="mzzyehf"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="hdlhrnb"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="rwit:kv"
                                        >
                                            2025年UDI新规解读
                                        </span>
                                        <span className="text-blue-600" data-oid="-o:dx7o">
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
            <section id="cases" className="py-20 bg-gray-50" data-oid="8_u1h33">
                <div className="max-w-7xl mx-auto px-6" data-oid="ecxlv69">
                    <div className="text-center mb-16" data-oid="e9x59t6">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4" data-oid="ayb0:i_">
                            客户成功案例
                        </h2>
                        <p className="text-xl text-gray-600" data-oid="992fw:v">
                            真实数据展示管理效率提升
                        </p>
                    </div>

                    <div
                        className="bg-white rounded-2xl shadow-xl p-8 border border-blue-100"
                        data-oid="i8-lt5q"
                    >
                        <div className="grid lg:grid-cols-3 gap-8" data-oid="w.flusc">
                            <div className="text-center" data-oid="tgzdnwc">
                                <div
                                    className="text-4xl font-bold text-blue-600 mb-2"
                                    data-oid="u51svr7"
                                >
                                    72小时 → 4小时
                                </div>
                                <p className="text-gray-600" data-oid="5savfk2">
                                    召回响应时间大幅缩短
                                </p>
                            </div>
                            <div className="text-center" data-oid="vdoq87p">
                                <div
                                    className="text-4xl font-bold text-green-600 mb-2"
                                    data-oid="2tlz09b"
                                >
                                    50%
                                </div>
                                <p className="text-gray-600" data-oid="l2fnyq0">
                                    注册效率提升
                                </p>
                            </div>
                            <div className="text-center" data-oid="-3evfiy">
                                <div
                                    className="text-4xl font-bold text-purple-600 mb-2"
                                    data-oid="uo3rlci"
                                >
                                    70%
                                </div>
                                <p className="text-gray-600" data-oid="ue197b7">
                                    人工审核减少
                                </p>
                            </div>
                        </div>
                        <div className="mt-8 p-6 bg-blue-50 rounded-xl" data-oid="c2ue6_9">
                            <p className="text-gray-700 italic text-center" data-oid="73a-txl">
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
                data-oid="k3e7_4m"
            >
                <div className="max-w-4xl mx-auto text-center px-6" data-oid="w_i3dhb">
                    <h2 className="text-4xl font-bold text-white mb-6" data-oid="tqsetgn">
                        开启您的UDI合规管理之旅
                    </h2>
                    <p className="text-xl text-blue-100 mb-8" data-oid="bon6g3d">
                        专业技术支持，助您快速实现合规管理目标
                    </p>
                    <div
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                        data-oid="n4leeif"
                    >
                        <button
                            className="px-8 py-4 bg-white text-blue-600 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg"
                            data-oid="krdhf1t"
                        >
                            免费试用30天
                        </button>
                        <button
                            onClick={() => openContactModal('预约专家咨询')}
                            className="px-8 py-4 border-2 border-white text-white rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
                            data-oid="c9z_3i_"
                        >
                            预约专家咨询
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12" data-oid="ng00qbx">
                <div className="max-w-7xl mx-auto px-6" data-oid="_tuqyg1">
                    <div className="grid md:grid-cols-4 gap-8" data-oid="15pfeyi">
                        <div data-oid="ock2fe4">
                            <div className="flex items-center space-x-3 mb-4" data-oid="4aeven6">
                                <Image
                                    src="/logo.png"
                                    alt="南通灵西智码科技有限公司"
                                    width={32}
                                    height={32}
                                    className="w-8 h-8"
                                    data-oid="cf2az4s"
                                />

                                <span className="text-lg font-semibold" data-oid="kl.qd1e">
                                    南通灵西智码科技有限公司
                                </span>
                            </div>
                            <p className="text-gray-400" data-oid="w9-vx87">
                                南通灵西智码科技有限公司 - 全链路UDI合规管理解决方案提供商
                            </p>
                        </div>
                        <div data-oid="w4v.qkh">
                            <h3 className="font-semibold mb-4" data-oid="0p21828">
                                产品功能
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="l4pec8e">
                                <li data-oid="yt8_3r2">UDI申报管理</li>
                                <li data-oid="41vyk6z">多级包装管理</li>
                                <li data-oid="-d_oh:u">PDA移动应用</li>
                                <li data-oid="hc6b5v:">全流程追溯</li>
                            </ul>
                        </div>
                        <div data-oid="sqdrpri">
                            <h3 className="font-semibold mb-4" data-oid="f56ue3k">
                                解决方案
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="_ntqvt9">
                                <li data-oid="io_k3_f">植入类高值耗材</li>
                                <li data-oid="1fle0nl">冷链医疗器械</li>
                                <li data-oid="xoo9nat">三甲医院管理</li>
                                <li data-oid="_ui9j:z">生产企业合规</li>
                            </ul>
                        </div>
                        <div data-oid="dfe2k.1">
                            <h3 className="font-semibold mb-4" data-oid="u5fob9e">
                                联系我们
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="var8phf">
                                <li data-oid=".mgilbo">技术支持热线</li>
                                <li data-oid="lzx4t94">在线客服咨询</li>
                                <li data-oid=":5ubi-4">邮件：support@udi.com</li>
                                <li data-oid="sa.mpe9">微信：UDI专家</li>
                            </ul>
                        </div>
                    </div>
                    <div
                        className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400"
                        data-oid="rnr6yc5"
                    >
                        <p data-oid="izls00-">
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
                data-oid="gzo5jas"
            />
        </div>
    );
}
