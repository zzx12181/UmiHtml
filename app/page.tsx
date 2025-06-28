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
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white" data-oid="zxk8442">
            {/* Header */}
            <header className="bg-white shadow-sm border-b border-blue-100" data-oid="r1.j7.b">
                <div className="max-w-7xl mx-auto px-6 py-4" data-oid="92a-lse">
                    <nav className="flex justify-between items-center" data-oid="u7kdov7">
                        <div className="flex items-center space-x-3" data-oid="o2mv-mj">
                            <Image
                                src="/logo.png"
                                alt="南通灵西智码科技有限公司"
                                width={40}
                                height={40}
                                className="w-10 h-10"
                                data-oid="abhq21t"
                            />

                            <span
                                className="text-xl font-semibold text-gray-800"
                                data-oid="wk1e490"
                            >
                                南通灵西智码科技有限公司
                            </span>
                        </div>
                        <div className="hidden md:flex space-x-8" data-oid="9r28oo0">
                            <a
                                href="#features"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="0do0s50"
                            >
                                产品功能
                            </a>
                            <a
                                href="#solutions"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="by5en3j"
                            >
                                解决方案
                            </a>
                            <a
                                href="#compliance"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="o_5kz-2"
                            >
                                合规指南
                            </a>
                            <a
                                href="#cases"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="6g9_unz"
                            >
                                客户案例
                            </a>
                        </div>
                        <div className="flex space-x-4" data-oid="v3f8a-i">
                            <button
                                className="px-4 py-2 text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
                                data-oid="ohv3agn"
                            >
                                免费试用
                            </button>
                            <button
                                onClick={() => openContactModal('立即咨询')}
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                                data-oid="ya3c98f"
                            >
                                立即咨询
                            </button>
                        </div>
                    </nav>
                </div>
            </header>

            {/* Hero Section */}
            <section className="py-20 px-6" data-oid="43.m8-z">
                <div className="max-w-7xl mx-auto" data-oid="ap.h66y">
                    <div className="grid lg:grid-cols-2 gap-12 items-center" data-oid="j1c._qq">
                        <div
                            className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                            data-oid="3lq1d5."
                        >
                            <div
                                className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium mb-6"
                                data-oid=".v9squi"
                            >
                                🎯 与国家药监局数据库无缝对接
                            </div>
                            <h1
                                className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6"
                                data-oid="afuv_hx"
                            >
                                全链路UDI
                                <span className="text-blue-600" data-oid="0j_w3hk">
                                    合规管理
                                </span>
                                专家系统
                            </h1>
                            <p
                                className="text-xl text-gray-600 mb-8 leading-relaxed"
                                data-oid="n14ne4j"
                            >
                                支持申报/下载DI数据，GS1标准兼容，全流程追溯能力，
                                与PDA硬件协同优势，助力医疗器械企业实现合规管理
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4" data-oid="z-f2:vs">
                                <button
                                    className="px-8 py-4 bg-blue-600 text-white rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
                                    data-oid="xnghslu"
                                >
                                    观看产品演示
                                </button>
                                <Link
                                    href="/download"
                                    className="inline-block px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-lg text-lg font-semibold hover:bg-blue-50 transition-colors"
                                    data-oid="9n3bv-f"
                                >
                                    资源下载中心
                                </Link>
                            </div>
                        </div>
                        <div className="relative" data-oid="gpigkux">
                            <div
                                className="bg-white rounded-2xl shadow-2xl p-8 border border-blue-100"
                                data-oid="q:r1l7d"
                            >
                                <div
                                    className="flex items-center justify-between mb-6"
                                    data-oid="kv187wu"
                                >
                                    <h3
                                        className="text-lg font-semibold text-gray-800"
                                        data-oid="-2o7iid"
                                    >
                                        UDI管理控制台
                                    </h3>
                                    <div className="flex space-x-2" data-oid="hwzfisi">
                                        <div
                                            className="w-3 h-3 bg-red-400 rounded-full"
                                            data-oid="awkpc5."
                                        ></div>
                                        <div
                                            className="w-3 h-3 bg-yellow-400 rounded-full"
                                            data-oid="t.t2f2p"
                                        ></div>
                                        <div
                                            className="w-3 h-3 bg-green-400 rounded-full"
                                            data-oid="9fyxquv"
                                        ></div>
                                    </div>
                                </div>
                                <div className="space-y-4" data-oid=".jkgp-l">
                                    <div
                                        className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200"
                                        data-oid="1q:3as8"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="0qw96a0">
                                            药监局数据库连接
                                        </span>
                                        <span
                                            className="text-green-600 font-semibold"
                                            data-oid="_luemgl"
                                        >
                                            ✓ 已连接
                                        </span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200"
                                        data-oid="gv8:bbu"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="lgxstce">
                                            GS1标准兼容
                                        </span>
                                        <span
                                            className="text-blue-600 font-semibold"
                                            data-oid="t03iif:"
                                        >
                                            ✓ 已验证
                                        </span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200"
                                        data-oid="a6z0sxu"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="yiqr872">
                                            实时追溯监控
                                        </span>
                                        <span
                                            className="text-gray-600 font-semibold"
                                            data-oid="n_73-t8"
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
                <section id="features" className="py-20 bg-gray-50" data-oid="ik090b0">
                    <div className="max-w-7xl mx-auto px-6" data-oid="bd7mjim">
                        <div className="text-center mb-16" data-oid="96glk-.">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-4"
                                data-oid="buwxbxx"
                            >
                                UDI全流程功能展示
                            </h2>
                            <p className="text-xl text-gray-600" data-oid="75-.l9.">
                                从申报到追溯，全链路数字化管理
                            </p>
                        </div>

                        <div
                            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
                            data-oid="y.sk2o_"
                        >
                            {memoizedFeatures.map((feature, index) => (
                                <div
                                    key={feature.id}
                                    className="group cursor-pointer"
                                    data-oid="e3bjptd"
                                >
                                    <div
                                        className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl border border-blue-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                                        data-oid="u-tr3y3"
                                    >
                                        <div className="text-4xl mb-4" data-oid="otx4mxm">
                                            {feature.icon}
                                        </div>
                                        <h3
                                            className="text-xl font-semibold text-gray-900 mb-3"
                                            data-oid="tlrw03_"
                                        >
                                            {feature.title}
                                        </h3>
                                        <p className="text-gray-600 mb-4" data-oid="air6:ul">
                                            {feature.description}
                                        </p>
                                        <div
                                            className="bg-green-100 text-green-800 text-sm font-medium px-3 py-2 rounded-lg"
                                            data-oid="bj2c3xm"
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
                <section className="py-12 bg-white" data-oid="e58cgfz">
                    <div className="max-w-6xl mx-auto px-4" data-oid="k67nzew">
                        <div className="text-center mb-8" data-oid="84_w9lw">
                            <h2
                                className="text-3xl font-bold text-gray-900 mb-3"
                                data-oid="k2x_x1b"
                            >
                                UDI实施流程图
                            </h2>
                            <p className="text-lg text-gray-600" data-oid="axa54j-">
                                一站式UDI实施解决方案，从标准合规到定制拓展
                            </p>
                        </div>
                        <UDIFlowChart data-oid="w9pftxi" />
                    </div>
                </section>
            )}

            {/* Solutions Section */}
            {showSecondaryContent && (
                <section
                    id="solutions"
                    className="py-20 bg-gradient-to-r from-blue-50 to-indigo-50"
                    data-oid="rss5lhx"
                >
                    <div className="max-w-7xl mx-auto px-6" data-oid="i61s0jk">
                        <div className="text-center mb-16" data-oid="94jc2ul">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-4"
                                data-oid="onjy2fp"
                            >
                                行业解决方案
                            </h2>
                            <p className="text-xl text-gray-600" data-oid="ju6367o">
                                针对高风险医疗器械的专业化管理
                            </p>
                        </div>

                        <div className="grid lg:grid-cols-2 gap-8" data-oid="jlj.39c">
                            {solutions.map((solution, index) => (
                                <div
                                    key={index}
                                    className="bg-white rounded-2xl p-8 shadow-lg border border-blue-100"
                                    data-oid="sofzb2h"
                                >
                                    <h3
                                        className="text-2xl font-semibold text-gray-900 mb-4"
                                        data-oid="c9n997m"
                                    >
                                        {solution.title}
                                    </h3>
                                    <p className="text-gray-600 mb-6" data-oid="zzwivq8">
                                        {solution.description}
                                    </p>
                                    <div className="flex flex-wrap gap-2" data-oid="o26baf1">
                                        {solution.features.map((feature, idx) => (
                                            <span
                                                key={idx}
                                                className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                                                data-oid="_p2xy4."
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
            <section id="compliance" className="py-20 bg-white" data-oid="an892k_">
                <div className="max-w-7xl mx-auto px-6" data-oid="_0ympgk">
                    <div className="grid lg:grid-cols-2 gap-12 items-center" data-oid="9y:iqrz">
                        <div data-oid="s9ndts5">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-6"
                                data-oid="8wriq8q"
                            >
                                合规指南与政策支持
                            </h2>
                            <div className="space-y-6" data-oid=":-rxiez">
                                <div className="flex items-start space-x-4" data-oid="s_3:ns6">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="q7da7s6"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="4-:oh21"
                                        >
                                            1
                                        </span>
                                    </div>
                                    <div data-oid="r5n9hec">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid=":ch7f7a"
                                        >
                                            国家药监局2025年新规
                                        </h3>
                                        <p className="text-gray-600" data-oid="rm4ec1-">
                                            实时更新政策动态，确保合规管理
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4" data-oid="soupm4h">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="mbubse4"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="21982:w"
                                        >
                                            2
                                        </span>
                                    </div>
                                    <div data-oid="v_z44gk">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="i-rrh9m"
                                        >
                                            GS1编码规则
                                        </h3>
                                        <p className="text-gray-600" data-oid="s.onvpx">
                                            中国93%器械企业采用的标准化编码
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4" data-oid="1tdnbe0">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="jt5:ip1"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="mdz9gus"
                                        >
                                            3
                                        </span>
                                    </div>
                                    <div data-oid="tieud.3">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="otoiumt"
                                        >
                                            数据库操作指南
                                        </h3>
                                        <p className="text-gray-600" data-oid="c8izbkj">
                                            详细的API对接文档和操作手册
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div
                            className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-8"
                            data-oid="1o-vyp9"
                        >
                            <h3
                                className="text-xl font-semibold text-gray-900 mb-6"
                                data-oid="6c2nk2v"
                            >
                                免费资源下载
                            </h3>
                            <div className="space-y-4" data-oid="-q.nk_g">
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="pllvkbk"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="74p.vts"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="ak21xi6"
                                        >
                                            药监局UDI数据库对接指南
                                        </span>
                                        <span className="text-blue-600" data-oid="6_5bkcz">
                                            📄
                                        </span>
                                    </div>
                                </div>
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="mdn-9_2"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="vo4wdcv"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="5xsya9i"
                                        >
                                            GS1赋码操作手册
                                        </span>
                                        <span className="text-blue-600" data-oid="p31licq">
                                            📄
                                        </span>
                                    </div>
                                </div>
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="02.k-.p"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="s5f8qyo"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="li4539m"
                                        >
                                            2025年UDI新规解读
                                        </span>
                                        <span className="text-blue-600" data-oid="8uppl2r">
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
            <section id="cases" className="py-20 bg-gray-50" data-oid="kqu1t-c">
                <div className="max-w-7xl mx-auto px-6" data-oid="p6-xvf8">
                    <div className="text-center mb-16" data-oid="-xjr4ec">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4" data-oid="l:101.y">
                            客户成功案例
                        </h2>
                        <p className="text-xl text-gray-600" data-oid="ok9csxj">
                            真实数据展示管理效率提升
                        </p>
                    </div>

                    <div
                        className="bg-white rounded-2xl shadow-xl p-8 border border-blue-100"
                        data-oid="yiels2e"
                    >
                        <div className="grid lg:grid-cols-3 gap-8" data-oid="nsphjxg">
                            <div className="text-center" data-oid="esybu9c">
                                <div
                                    className="text-4xl font-bold text-blue-600 mb-2"
                                    data-oid="6v-ax_l"
                                >
                                    72小时 → 4小时
                                </div>
                                <p className="text-gray-600" data-oid="wex5b-n">
                                    召回响应时间大幅缩短
                                </p>
                            </div>
                            <div className="text-center" data-oid="9c:o8wx">
                                <div
                                    className="text-4xl font-bold text-green-600 mb-2"
                                    data-oid="0ri.hgu"
                                >
                                    50%
                                </div>
                                <p className="text-gray-600" data-oid="zfvvy:p">
                                    注册效率提升
                                </p>
                            </div>
                            <div className="text-center" data-oid="9q72l6_">
                                <div
                                    className="text-4xl font-bold text-purple-600 mb-2"
                                    data-oid="n7.d5l7"
                                >
                                    70%
                                </div>
                                <p className="text-gray-600" data-oid="n7n49p3">
                                    人工审核减少
                                </p>
                            </div>
                        </div>
                        <div className="mt-8 p-6 bg-blue-50 rounded-xl" data-oid="veko13f">
                            <p className="text-gray-700 italic text-center" data-oid="ppe4xa:">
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
                data-oid="n-3dl0h"
            >
                <div className="max-w-4xl mx-auto text-center px-6" data-oid="7yz7aqq">
                    <h2 className="text-4xl font-bold text-white mb-6" data-oid="sr6a98q">
                        开启您的UDI合规管理之旅
                    </h2>
                    <p className="text-xl text-blue-100 mb-8" data-oid="w1uwx8j">
                        专业技术支持，助您快速实现合规管理目标
                    </p>
                    <div
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                        data-oid="xc3svx1"
                    >
                        <button
                            className="px-8 py-4 bg-white text-blue-600 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg"
                            data-oid="oj3z99_"
                        >
                            免费试用30天
                        </button>
                        <button
                            onClick={() => openContactModal('预约专家咨询')}
                            className="px-8 py-4 border-2 border-white text-white rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
                            data-oid="lk.0yap"
                        >
                            预约专家咨询
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12" data-oid="sjwdpx_">
                <div className="max-w-7xl mx-auto px-6" data-oid=".jrbnwx">
                    <div className="grid md:grid-cols-4 gap-8" data-oid="7rg15x9">
                        <div data-oid="lenblxx">
                            <div className="flex items-center space-x-3 mb-4" data-oid="jkg8_6c">
                                <Image
                                    src="/logo.png"
                                    alt="南通灵西智码科技有限公司"
                                    width={32}
                                    height={32}
                                    className="w-8 h-8"
                                    data-oid="5-qg_bj"
                                />

                                <span className="text-lg font-semibold" data-oid="uoyzcl8">
                                    南通灵西智码科技有限公司
                                </span>
                            </div>
                            <p className="text-gray-400" data-oid="nhgb3g0">
                                南通灵西智码科技有限公司 - 全链路UDI合规管理解决方案提供商
                            </p>
                        </div>
                        <div data-oid="9hth5hr">
                            <h3 className="font-semibold mb-4" data-oid="r203jfz">
                                产品功能
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="azo:th3">
                                <li data-oid="5ajwmt3">UDI申报管理</li>
                                <li data-oid="jp3li.4">多级包装管理</li>
                                <li data-oid="4bx-sf2">PDA移动应用</li>
                                <li data-oid="_af26mu">全流程追溯</li>
                            </ul>
                        </div>
                        <div data-oid="hlpncjw">
                            <h3 className="font-semibold mb-4" data-oid="-6y17ot">
                                解决方案
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="vinunh:">
                                <li data-oid="i.41ymg">植入类高值耗材</li>
                                <li data-oid="1az9-ey">冷链医疗器械</li>
                                <li data-oid="r.4mpzt">三甲医院管理</li>
                                <li data-oid="xf_nv5.">生产企业合规</li>
                            </ul>
                        </div>
                        <div data-oid="m-c46f.">
                            <h3 className="font-semibold mb-4" data-oid="a-vpabg">
                                联系我们
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="g.t.9l-">
                                <li data-oid="lxw3dr7">技术支持热线</li>
                                <li data-oid="ws63xhn">在线客服咨询</li>
                                <li data-oid="cni:3vs">邮件：support@udi.com</li>
                                <li data-oid="qjs.2gw">微信：UDI专家</li>
                            </ul>
                        </div>
                    </div>
                    <div
                        className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400"
                        data-oid="5de.vwt"
                    >
                        <p data-oid="fitz3bq">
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
                data-oid="6p:535m"
            />
        </div>
    );
}
