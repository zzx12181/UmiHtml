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
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white" data-oid="h.557k8">
            {/* Header */}
            <header className="bg-white shadow-sm border-b border-blue-100" data-oid="jr8-6un">
                <div className="max-w-7xl mx-auto px-6 py-4" data-oid="bc.er3t">
                    <nav className="flex justify-between items-center" data-oid="mebqwl2">
                        <div className="flex items-center space-x-3" data-oid="7bdh4le">
                            <Image
                                src="/logo.png"
                                alt="南通灵西智码科技有限公司"
                                width={40}
                                height={40}
                                className="w-10 h-10"
                                data-oid="5f.9w2r"
                            />

                            <span
                                className="text-xl font-semibold text-gray-800"
                                data-oid="-yxd61g"
                            >
                                南通灵西智码科技有限公司
                            </span>
                        </div>
                        <div className="hidden md:flex space-x-8" data-oid="lqjwa3r">
                            <a
                                href="#features"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="u0mizik"
                            >
                                产品功能
                            </a>
                            <a
                                href="#solutions"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="k-hc.sl"
                            >
                                解决方案
                            </a>
                            <a
                                href="#compliance"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="27zo3.."
                            >
                                合规指南
                            </a>
                            <a
                                href="#cases"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="y7ftp8d"
                            >
                                客户案例
                            </a>
                        </div>
                        <div className="flex space-x-4" data-oid="bklt0as">
                            <a
                                href="http://umiudi.cn:1030/download/UmiInstaller.exe"
                                className="px-4 py-2 text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors inline-block text-center"
                                data-oid="w:eazk:"
                            >
                                免费试用
                            </a>
                            <button
                                onClick={() => openContactModal('立即咨询')}
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                                data-oid="i8:y6_2"
                            >
                                立即咨询
                            </button>
                        </div>
                    </nav>
                </div>
            </header>

            {/* Hero Section */}
            <section className="py-20 px-6" data-oid="jozel2a">
                <div className="max-w-7xl mx-auto" data-oid="5:qd51l">
                    <div className="grid lg:grid-cols-2 gap-12 items-center" data-oid="-ct8kx_">
                        <div
                            className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                            data-oid="41vbp.y"
                        >
                            <div
                                className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium mb-6"
                                data-oid="vq.j478"
                            >
                                🎯 与国家药监局数据库无缝对接
                            </div>
                            <h1
                                className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6"
                                data-oid="9swa.52"
                            >
                                全链路UDI
                                <span className="text-blue-600" data-oid="jdolooq">
                                    合规管理
                                </span>
                                专家系统
                            </h1>
                            <p
                                className="text-xl text-gray-600 mb-8 leading-relaxed"
                                data-oid=".dy1sql"
                            >
                                支持申报/下载DI数据，GS1标准兼容，全流程追溯能力，
                                与PDA硬件协同优势，助力医疗器械企业实现合规管理
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4" data-oid="i2omyuh">
                                <button
                                    className="px-8 py-4 bg-blue-600 text-white rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
                                    data-oid="8rwdhrj"
                                >
                                    观看产品演示
                                </button>
                                <Link
                                    href="/download"
                                    className="inline-block px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-lg text-lg font-semibold hover:bg-blue-50 transition-colors"
                                    data-oid="5juawyk"
                                >
                                    资源下载中心
                                </Link>
                            </div>
                        </div>
                        <div className="relative" data-oid="euwqbx-">
                            <div
                                className="bg-white rounded-2xl shadow-2xl p-8 border border-blue-100"
                                data-oid="kbos-fg"
                            >
                                <div
                                    className="flex items-center justify-between mb-6"
                                    data-oid="tm:5ego"
                                >
                                    <h3
                                        className="text-lg font-semibold text-gray-800"
                                        data-oid="f8kjv:4"
                                    >
                                        UDI管理控制台
                                    </h3>
                                    <div className="flex space-x-2" data-oid=".8a53dx">
                                        <div
                                            className="w-3 h-3 bg-red-400 rounded-full"
                                            data-oid="j_t15ok"
                                        ></div>
                                        <div
                                            className="w-3 h-3 bg-yellow-400 rounded-full"
                                            data-oid="1r67b:h"
                                        ></div>
                                        <div
                                            className="w-3 h-3 bg-green-400 rounded-full"
                                            data-oid="881o:ay"
                                        ></div>
                                    </div>
                                </div>
                                <div className="space-y-4" data-oid="mgoa0d:">
                                    <div
                                        className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200"
                                        data-oid="_ka42su"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="_37ezgg">
                                            药监局数据库连接
                                        </span>
                                        <span
                                            className="text-green-600 font-semibold"
                                            data-oid="9_akm1y"
                                        >
                                            ✓ 已连接
                                        </span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200"
                                        data-oid="ui1q016"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="0pt_hac">
                                            GS1标准兼容
                                        </span>
                                        <span
                                            className="text-blue-600 font-semibold"
                                            data-oid="up:4g3c"
                                        >
                                            ✓ 已验证
                                        </span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200"
                                        data-oid="d7foq_l"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="6s8t.sy">
                                            实时追溯监控
                                        </span>
                                        <span
                                            className="text-gray-600 font-semibold"
                                            data-oid="gujjb2w"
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
                <section id="features" className="py-20 bg-gray-50" data-oid="4oeeib8">
                    <div className="max-w-7xl mx-auto px-6" data-oid="mrjxu_v">
                        <div className="text-center mb-16" data-oid="8r0cntn">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-4"
                                data-oid="9q-3am7"
                            >
                                UDI全流程功能展示
                            </h2>
                            <p className="text-xl text-gray-600" data-oid="qtr6bc_">
                                从申报到追溯，全链路数字化管理
                            </p>
                        </div>

                        <div
                            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
                            data-oid="fdm.ogc"
                        >
                            {memoizedFeatures.map((feature, index) => (
                                <div
                                    key={feature.id}
                                    className="group cursor-pointer"
                                    data-oid="a0d-d4y"
                                >
                                    <div
                                        className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl border border-blue-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                                        data-oid="0u3v5pq"
                                    >
                                        <div className="text-4xl mb-4" data-oid="vf_9ly8">
                                            {feature.icon}
                                        </div>
                                        <h3
                                            className="text-xl font-semibold text-gray-900 mb-3"
                                            data-oid="uwd6dg8"
                                        >
                                            {feature.title}
                                        </h3>
                                        <p className="text-gray-600 mb-4" data-oid=".tz1td-">
                                            {feature.description}
                                        </p>
                                        <div
                                            className="bg-green-100 text-green-800 text-sm font-medium px-3 py-2 rounded-lg"
                                            data-oid="0jbm8la"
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
                <section className="py-12 bg-white" data-oid="x5:n531">
                    <div className="max-w-6xl mx-auto px-4" data-oid="lh-.:j.">
                        <div className="text-center mb-8" data-oid=".3s10bq">
                            <h2
                                className="text-3xl font-bold text-gray-900 mb-3"
                                data-oid="7tnm:.q"
                            >
                                UDI实施流程图
                            </h2>
                            <p className="text-lg text-gray-600" data-oid=".ohv-qp">
                                一站式UDI实施解决方案，从标准合规到定制拓展
                            </p>
                        </div>
                        <UDIFlowChart data-oid="iyr4qtq" />
                    </div>
                </section>
            )}

            {/* Solutions Section */}
            {showSecondaryContent && (
                <section
                    id="solutions"
                    className="py-20 bg-gradient-to-r from-blue-50 to-indigo-50"
                    data-oid="dvl4oh5"
                >
                    <div className="max-w-7xl mx-auto px-6" data-oid="3i39rb2">
                        <div className="text-center mb-16" data-oid="ttarqxa">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-4"
                                data-oid=":j0mul0"
                            >
                                行业解决方案
                            </h2>
                            <p className="text-xl text-gray-600" data-oid="8o0.s7h">
                                针对高风险医疗器械的专业化管理
                            </p>
                        </div>

                        <div className="grid lg:grid-cols-2 gap-8" data-oid="kc1g_.y">
                            {solutions.map((solution, index) => (
                                <div
                                    key={index}
                                    className="bg-white rounded-2xl p-8 shadow-lg border border-blue-100"
                                    data-oid="d:8_l.-"
                                >
                                    <h3
                                        className="text-2xl font-semibold text-gray-900 mb-4"
                                        data-oid="l-dh61c"
                                    >
                                        {solution.title}
                                    </h3>
                                    <p className="text-gray-600 mb-6" data-oid="__ywx85">
                                        {solution.description}
                                    </p>
                                    <div className="flex flex-wrap gap-2" data-oid="-wdfe1e">
                                        {solution.features.map((feature, idx) => (
                                            <span
                                                key={idx}
                                                className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                                                data-oid="fgpsi5b"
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
            <section id="compliance" className="py-20 bg-white" data-oid="o9-8alt">
                <div className="max-w-7xl mx-auto px-6" data-oid="213p_f3">
                    <div className="grid lg:grid-cols-2 gap-12 items-center" data-oid="qauxz8d">
                        <div data-oid="qw6.0ru">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-6"
                                data-oid="brwfe0j"
                            >
                                合规指南与政策支持
                            </h2>
                            <div className="space-y-6" data-oid="oxnmyjx">
                                <div className="flex items-start space-x-4" data-oid="0wxd0o:">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="cd4za4c"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="w1gup3r"
                                        >
                                            1
                                        </span>
                                    </div>
                                    <div data-oid="3dm.x3d">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="z3.3puo"
                                        >
                                            国家药监局2025年新规
                                        </h3>
                                        <p className="text-gray-600" data-oid="cj:7605">
                                            实时更新政策动态，确保合规管理
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4" data-oid="b7q005b">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="fybo4db"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="7xviv9v"
                                        >
                                            2
                                        </span>
                                    </div>
                                    <div data-oid="-uwzh81">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="b7s8i5n"
                                        >
                                            GS1编码规则
                                        </h3>
                                        <p className="text-gray-600" data-oid="zh_z-l9">
                                            中国93%器械企业采用的标准化编码
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4" data-oid="8wodbm7">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="afyb7ye"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="6eh6.im"
                                        >
                                            3
                                        </span>
                                    </div>
                                    <div data-oid="bxqx.4.">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="8ybxcxg"
                                        >
                                            数据库操作指南
                                        </h3>
                                        <p className="text-gray-600" data-oid="cff4xwn">
                                            详细的API对接文档和操作手册
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div
                            className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-8"
                            data-oid="4tfe83z"
                        >
                            <h3
                                className="text-xl font-semibold text-gray-900 mb-6"
                                data-oid="mneti6y"
                            >
                                免费资源下载
                            </h3>
                            <div className="space-y-4" data-oid="2pqcx2v">
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="wrsp1l9"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="f713zu5"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid=".2zchjm"
                                        >
                                            药监局UDI数据库对接指南
                                        </span>
                                        <span className="text-blue-600" data-oid=".6eoxzg">
                                            📄
                                        </span>
                                    </div>
                                </div>
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="tr70ah9"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="n2bs4bf"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="bb81tct"
                                        >
                                            GS1赋码操作手册
                                        </span>
                                        <span className="text-blue-600" data-oid="cxm3:p5">
                                            📄
                                        </span>
                                    </div>
                                </div>
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="rc8ntfj"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="n3s3xwy"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="7zvzl0z"
                                        >
                                            2025年UDI新规解读
                                        </span>
                                        <span className="text-blue-600" data-oid="f2zj9ao">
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
            <section id="cases" className="py-20 bg-gray-50" data-oid="tm6-nc2">
                <div className="max-w-7xl mx-auto px-6" data-oid="tq4lryb">
                    <div className="text-center mb-16" data-oid="7mkzx2y">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4" data-oid="lyx01lm">
                            客户成功案例
                        </h2>
                        <p className="text-xl text-gray-600" data-oid="mzgmpmq">
                            真实数据展示管理效率提升
                        </p>
                    </div>

                    <div
                        className="bg-white rounded-2xl shadow-xl p-8 border border-blue-100"
                        data-oid="gvoixp5"
                    >
                        <div className="grid lg:grid-cols-3 gap-8" data-oid="46:xhue">
                            <div className="text-center" data-oid="8ro-vb3">
                                <div
                                    className="text-4xl font-bold text-blue-600 mb-2"
                                    data-oid="bcxb0by"
                                >
                                    72小时 → 4小时
                                </div>
                                <p className="text-gray-600" data-oid="gsgokz3">
                                    召回响应时间大幅缩短
                                </p>
                            </div>
                            <div className="text-center" data-oid="82j5-qx">
                                <div
                                    className="text-4xl font-bold text-green-600 mb-2"
                                    data-oid="so7b:gc"
                                >
                                    50%
                                </div>
                                <p className="text-gray-600" data-oid="gr_qiz2">
                                    注册效率提升
                                </p>
                            </div>
                            <div className="text-center" data-oid="9ukc08z">
                                <div
                                    className="text-4xl font-bold text-purple-600 mb-2"
                                    data-oid="hx7f-.p"
                                >
                                    70%
                                </div>
                                <p className="text-gray-600" data-oid="uvig_fq">
                                    人工审核减少
                                </p>
                            </div>
                        </div>
                        <div className="mt-8 p-6 bg-blue-50 rounded-xl" data-oid="lrh5waw">
                            <p className="text-gray-700 italic text-center" data-oid="0_fiil8">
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
                data-oid="1.onirj"
            >
                <div className="max-w-4xl mx-auto text-center px-6" data-oid="b5jvk_k">
                    <h2 className="text-4xl font-bold text-white mb-6" data-oid=".tze.dm">
                        开启您的UDI合规管理之旅
                    </h2>
                    <p className="text-xl text-blue-100 mb-8" data-oid="0zji3jc">
                        专业技术支持，助您快速实现合规管理目标
                    </p>
                    <div
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                        data-oid="enf091t"
                    >
                        <a
                            href="http://umiudi.cn:1030/download/UmiInstaller.exe"
                            className="px-8 py-4 bg-white text-blue-600 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg inline-block text-center"
                            data-oid="t.zyp0d"
                        >
                            免费试用30天
                        </a>
                        <button
                            onClick={() => openContactModal('预约专家咨询')}
                            className="px-8 py-4 border-2 border-white text-white rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
                            data-oid="v:n054e"
                        >
                            预约专家咨询
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12" data-oid="aqdtpou">
                <div className="max-w-7xl mx-auto px-6" data-oid="g4ug3hk">
                    <div className="grid md:grid-cols-4 gap-8" data-oid="n0.edu2">
                        <div data-oid="0.b38g:">
                            <div className="flex items-center space-x-3 mb-4" data-oid="n4cg.8s">
                                <Image
                                    src="/logo.png"
                                    alt="南通灵西智码科技有限公司"
                                    width={32}
                                    height={32}
                                    className="w-8 h-8"
                                    data-oid="elqfp7e"
                                />

                                <span className="text-lg font-semibold" data-oid="-zb_f62">
                                    南通灵西智码科技有限公司
                                </span>
                            </div>
                            <p className="text-gray-400" data-oid="n61bn4v">
                                南通灵西智码科技有限公司 - 全链路UDI合规管理解决方案提供商
                            </p>
                        </div>
                        <div data-oid="i6pd0mf">
                            <h3 className="font-semibold mb-4" data-oid="9qylw3.">
                                产品功能
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid=":qdeozq">
                                <li data-oid="498bmjx">UDI申报管理</li>
                                <li data-oid="-aox3qt">多级包装管理</li>
                                <li data-oid="ogeaq_k">PDA移动应用</li>
                                <li data-oid="484vik8">全流程追溯</li>
                            </ul>
                        </div>
                        <div data-oid="dystldx">
                            <h3 className="font-semibold mb-4" data-oid="l7d3sum">
                                解决方案
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="yx0ue2m">
                                <li data-oid="7jx-3v4">植入类高值耗材</li>
                                <li data-oid="ht3hrjv">冷链医疗器械</li>
                                <li data-oid="rchg99y">三甲医院管理</li>
                                <li data-oid="dsl.m6y">生产企业合规</li>
                            </ul>
                        </div>
                        <div data-oid="dpz0xqd">
                            <h3 className="font-semibold mb-4" data-oid="avwpmcm">
                                联系我们
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="3drams-">
                                <li data-oid=":_5l_w0">技术支持热线</li>
                                <li data-oid="cn_o:.d">在线客服咨询</li>
                                <li data-oid="c3arzw4">邮件：support@udi.com</li>
                                <li data-oid="9xiv72.">微信：UDI专家</li>
                            </ul>
                        </div>
                    </div>
                    <div
                        className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400"
                        data-oid="xg:uvqt"
                    >
                        <p data-oid="suyhegh">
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
                data-oid=":3fi98j"
            />
        </div>
    );
}
