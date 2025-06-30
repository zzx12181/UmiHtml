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
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white" data-oid="k:r4:e8">
            {/* Header */}
            <header className="bg-white shadow-sm border-b border-blue-100" data-oid="dqf5yk:">
                <div className="max-w-7xl mx-auto px-6 py-4" data-oid="je50zys">
                    <nav className="flex justify-between items-center" data-oid="f7ws34a">
                        <div className="flex items-center space-x-3" data-oid="pw4tr9g">
                            <Image
                                src="/logo.png"
                                alt="南通灵西智码科技有限公司"
                                width={40}
                                height={40}
                                className="w-10 h-10"
                                data-oid="1xx-i3v"
                            />

                            <span
                                className="text-xl font-semibold text-gray-800"
                                data-oid="b_2s0xv"
                            >
                                南通灵西智码科技有限公司
                            </span>
                        </div>
                        <div className="hidden md:flex space-x-8" data-oid="6.yi08s">
                            <a
                                href="#features"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="nxplwby"
                            >
                                产品功能
                            </a>
                            <a
                                href="#solutions"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="i:8e07a"
                            >
                                解决方案
                            </a>
                            <a
                                href="#compliance"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="w7:mvky"
                            >
                                合规指南
                            </a>
                            <a
                                href="#cases"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="ss2r0gy"
                            >
                                客户案例
                            </a>
                        </div>
                        <div className="flex space-x-4" data-oid="679jie7">
                            <a
                                href="http://umiudi.cn:1030/download/UmiInstaller.exe"
                                className="px-4 py-2 text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors inline-block text-center"
                                data-oid="coazd13"
                            >
                                免费试用
                            </a>
                            <button
                                onClick={() => openContactModal('立即咨询')}
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                                data-oid="rbqacma"
                            >
                                立即咨询
                            </button>
                        </div>
                    </nav>
                </div>
            </header>

            {/* Hero Section */}
            <section className="py-20 px-6" data-oid="3fc5lmu">
                <div className="max-w-7xl mx-auto" data-oid="ysdhuyh">
                    <div className="grid lg:grid-cols-2 gap-12 items-center" data-oid="4v6-4i3">
                        <div
                            className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                            data-oid="jbqmy47"
                        >
                            <div
                                className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium mb-6"
                                data-oid="7r-f1:b"
                            >
                                🎯 与国家药监局数据库无缝对接
                            </div>
                            <h1
                                className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6"
                                data-oid="nh8fafv"
                            >
                                全链路UDI
                                <span className="text-blue-600" data-oid="zfgt1hb">
                                    合规管理
                                </span>
                                专家系统
                            </h1>
                            <p
                                className="text-xl text-gray-600 mb-8 leading-relaxed"
                                data-oid="sng0.d1"
                            >
                                支持申报/下载DI数据，GS1标准兼容，全流程追溯能力，
                                与PDA硬件协同优势，助力医疗器械企业实现合规管理
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4" data-oid="4p15jem">
                                <button
                                    className="px-8 py-4 bg-blue-600 text-white rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
                                    data-oid="499t5wr"
                                >
                                    观看产品演示
                                </button>
                                <Link
                                    href="/download"
                                    className="inline-block px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-lg text-lg font-semibold hover:bg-blue-50 transition-colors"
                                    data-oid="ng-jem9"
                                >
                                    资源下载中心
                                </Link>
                            </div>
                        </div>
                        <div className="relative" data-oid="t71mux7">
                            <div
                                className="bg-white rounded-2xl shadow-2xl p-8 border border-blue-100"
                                data-oid="s9abkc_"
                            >
                                <div
                                    className="flex items-center justify-between mb-6"
                                    data-oid="h7qtbx5"
                                >
                                    <h3
                                        className="text-lg font-semibold text-gray-800"
                                        data-oid="p1jq61t"
                                    >
                                        UDI管理控制台
                                    </h3>
                                    <div className="flex space-x-2" data-oid="t2o8o9l">
                                        <div
                                            className="w-3 h-3 bg-red-400 rounded-full"
                                            data-oid="qivw_u0"
                                        ></div>
                                        <div
                                            className="w-3 h-3 bg-yellow-400 rounded-full"
                                            data-oid="i95wr91"
                                        ></div>
                                        <div
                                            className="w-3 h-3 bg-green-400 rounded-full"
                                            data-oid="7jw:07:"
                                        ></div>
                                    </div>
                                </div>
                                <div className="space-y-4" data-oid="v2v_gmw">
                                    <div
                                        className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200"
                                        data-oid="mj3e5ix"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="v.78lg_">
                                            药监局数据库连接
                                        </span>
                                        <span
                                            className="text-green-600 font-semibold"
                                            data-oid="39u:2f8"
                                        >
                                            ✓ 已连接
                                        </span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200"
                                        data-oid="un35y1o"
                                    >
                                        <span className="text-sm text-gray-700" data-oid=":70dt18">
                                            GS1标准兼容
                                        </span>
                                        <span
                                            className="text-blue-600 font-semibold"
                                            data-oid="8n5okw0"
                                        >
                                            ✓ 已验证
                                        </span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200"
                                        data-oid="3d:e0bb"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="q:75a51">
                                            实时追溯监控
                                        </span>
                                        <span
                                            className="text-gray-600 font-semibold"
                                            data-oid="sn802y5"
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
                <section id="features" className="py-20 bg-gray-50" data-oid="qhkazwm">
                    <div className="max-w-7xl mx-auto px-6" data-oid="yizv8ee">
                        <div className="text-center mb-16" data-oid="is91_c_">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-4"
                                data-oid="biwa12i"
                            >
                                UDI全流程功能展示
                            </h2>
                            <p className="text-xl text-gray-600" data-oid="m7w54gw">
                                从申报到追溯，全链路数字化管理
                            </p>
                        </div>

                        <div
                            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
                            data-oid="2ufgjb9"
                        >
                            {memoizedFeatures.map((feature, index) => (
                                <div
                                    key={feature.id}
                                    className="group cursor-pointer h-full"
                                    data-oid="-n6-2_b"
                                >
                                    <div
                                        className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl border border-blue-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 flex flex-col h-full"
                                        data-oid="inl6psn"
                                    >
                                        {/* Icon Section - Fixed Height */}
                                        <div
                                            className="text-4xl mb-4 min-h-[48px] flex items-center"
                                            data-oid=":iwly14"
                                        >
                                            {feature.icon}
                                        </div>

                                        {/* Title Section - Fixed Height */}
                                        <h3
                                            className="text-xl font-semibold text-gray-900 mb-3 min-h-[56px] flex items-start leading-tight"
                                            data-oid="6hkx-rt"
                                        >
                                            {feature.title}
                                        </h3>

                                        {/* Description Section - Flexible Height */}
                                        <p
                                            className="text-gray-600 mb-6 flex-grow leading-relaxed"
                                            data-oid="4.zrhph"
                                        >
                                            {feature.description}
                                        </p>

                                        {/* Value Section - Fixed at Bottom */}
                                        <div
                                            className="bg-green-100 text-green-800 text-sm font-medium px-3 py-2 rounded-lg mt-auto"
                                            data-oid="igehtct"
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
                <section className="py-12 bg-white" data-oid="duymb8b">
                    <div className="max-w-6xl mx-auto px-4" data-oid=":me4:6a">
                        <div className="text-center mb-8" data-oid="talwpht">
                            <h2
                                className="text-3xl font-bold text-gray-900 mb-3"
                                data-oid="-qrxzi4"
                            >
                                UDI实施流程图
                            </h2>
                            <p className="text-lg text-gray-600" data-oid="ymlgh:_">
                                一站式UDI实施解决方案，从标准合规到定制拓展
                            </p>
                        </div>
                        <UDIFlowChart data-oid="dxsl3jy" />
                    </div>
                </section>
            )}

            {/* Solutions Section */}
            {showSecondaryContent && (
                <section
                    id="solutions"
                    className="py-20 bg-gradient-to-r from-blue-50 to-indigo-50"
                    data-oid="5o3d9o2"
                >
                    <div className="max-w-7xl mx-auto px-6" data-oid="g_zerrv">
                        <div className="text-center mb-16" data-oid="mmjc8at">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-4"
                                data-oid="fi8cld3"
                            >
                                行业解决方案
                            </h2>
                            <p className="text-xl text-gray-600" data-oid="veg_zud">
                                针对高风险医疗器械的专业化管理
                            </p>
                        </div>

                        <div className="grid lg:grid-cols-2 gap-8" data-oid="67r5ep0">
                            {solutions.map((solution, index) => (
                                <div
                                    key={index}
                                    className="bg-white rounded-2xl p-8 shadow-lg border border-blue-100"
                                    data-oid="2qhh.sp"
                                >
                                    <h3
                                        className="text-2xl font-semibold text-gray-900 mb-4"
                                        data-oid="_a-wfi3"
                                    >
                                        {solution.title}
                                    </h3>
                                    <p className="text-gray-600 mb-6" data-oid="2-uyoqd">
                                        {solution.description}
                                    </p>
                                    <div className="flex flex-wrap gap-2" data-oid="4r:drjm">
                                        {solution.features.map((feature, idx) => (
                                            <span
                                                key={idx}
                                                className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                                                data-oid="ru9v753"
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
            <section id="compliance" className="py-20 bg-white" data-oid="-jndotz">
                <div className="max-w-7xl mx-auto px-6" data-oid="ahtlgf3">
                    <div className="grid lg:grid-cols-2 gap-12 items-center" data-oid="eilb4e5">
                        <div data-oid="knzd9fb">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-6"
                                data-oid="rq_fqix"
                            >
                                合规指南与政策支持
                            </h2>
                            <div className="space-y-6" data-oid=".prcc65">
                                <div className="flex items-start space-x-4" data-oid="hey8oe.">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="mu9y2y_"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="wfkj1vl"
                                        >
                                            1
                                        </span>
                                    </div>
                                    <div data-oid="r7wcohi">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="uvw4fae"
                                        >
                                            国家药监局2025年新规
                                        </h3>
                                        <p className="text-gray-600" data-oid="6hx8n8i">
                                            实时更新政策动态，确保合规管理
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4" data-oid="x8p9nc:">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="6rgtosr"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="::rajeg"
                                        >
                                            2
                                        </span>
                                    </div>
                                    <div data-oid="w4df5d.">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="03jic5q"
                                        >
                                            GS1编码规则
                                        </h3>
                                        <p className="text-gray-600" data-oid="5m8ujte">
                                            中国93%器械企业采用的标准化编码
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4" data-oid="3o.rfh8">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="s-j0rt5"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="1e2r7kb"
                                        >
                                            3
                                        </span>
                                    </div>
                                    <div data-oid="8f:1nty">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="iuwhbry"
                                        >
                                            数据库操作指南
                                        </h3>
                                        <p className="text-gray-600" data-oid="d:p1_f.">
                                            详细的API对接文档和操作手册
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div
                            className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-8"
                            data-oid="k8t7nhr"
                        >
                            <h3
                                className="text-xl font-semibold text-gray-900 mb-6"
                                data-oid="d.7k-09"
                            >
                                免费资源下载
                            </h3>
                            <div className="space-y-4" data-oid="r:nalgl">
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="a5:ni1d"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="b8:o9xk"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="d5lfrpn"
                                        >
                                            药监局UDI数据库对接指南
                                        </span>
                                        <span className="text-blue-600" data-oid=":ris3-l">
                                            📄
                                        </span>
                                    </div>
                                </div>
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="1u8dvc7"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="660sf6q"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="0-ougct"
                                        >
                                            GS1赋码操作手册
                                        </span>
                                        <span className="text-blue-600" data-oid="5k1ogd.">
                                            📄
                                        </span>
                                    </div>
                                </div>
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="qkjq9.w"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="787w19w"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="1:npkd-"
                                        >
                                            2025年UDI新规解读
                                        </span>
                                        <span className="text-blue-600" data-oid="05_wfly">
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
            <section id="cases" className="py-20 bg-gray-50" data-oid="lxr86i9">
                <div className="max-w-7xl mx-auto px-6" data-oid="k0jjope">
                    <div className="text-center mb-16" data-oid="1l6tz8k">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4" data-oid="45b0rng">
                            客户成功案例
                        </h2>
                        <p className="text-xl text-gray-600" data-oid=".i.69-b">
                            真实数据展示管理效率提升
                        </p>
                    </div>

                    <div
                        className="bg-white rounded-2xl shadow-xl p-8 border border-blue-100"
                        data-oid="7ofl8uo"
                    >
                        <div className="grid lg:grid-cols-3 gap-8" data-oid="no310m:">
                            <div className="text-center" data-oid="rb0nbjy">
                                <div
                                    className="text-4xl font-bold text-blue-600 mb-2"
                                    data-oid="aajrrj4"
                                >
                                    72小时 → 4小时
                                </div>
                                <p className="text-gray-600" data-oid="8snb_sx">
                                    召回响应时间大幅缩短
                                </p>
                            </div>
                            <div className="text-center" data-oid="plflocy">
                                <div
                                    className="text-4xl font-bold text-green-600 mb-2"
                                    data-oid="xcl9_dk"
                                >
                                    50%
                                </div>
                                <p className="text-gray-600" data-oid="c1kv-n4">
                                    注册效率提升
                                </p>
                            </div>
                            <div className="text-center" data-oid="f.dqy4w">
                                <div
                                    className="text-4xl font-bold text-purple-600 mb-2"
                                    data-oid="771pykp"
                                >
                                    70%
                                </div>
                                <p className="text-gray-600" data-oid="sf0hkqx">
                                    人工审核减少
                                </p>
                            </div>
                        </div>
                        <div className="mt-8 p-6 bg-blue-50 rounded-xl" data-oid="-dy:d26">
                            <p className="text-gray-700 italic text-center" data-oid="he5iwnc">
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
                data-oid="3:qus4c"
            >
                <div className="max-w-4xl mx-auto text-center px-6" data-oid="yj6z1_i">
                    <h2 className="text-4xl font-bold text-white mb-6" data-oid="fm8xv89">
                        开启您的UDI合规管理之旅
                    </h2>
                    <p className="text-xl text-blue-100 mb-8" data-oid="hte_1jp">
                        专业技术支持，助您快速实现合规管理目标
                    </p>
                    <div
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                        data-oid="jh370a-"
                    >
                        <a
                            href="http://umiudi.cn:1030/download/UmiInstaller.exe"
                            className="px-8 py-4 bg-white text-blue-600 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg inline-block text-center"
                            data-oid="8b72dei"
                        >
                            免费试用30天
                        </a>
                        <button
                            onClick={() => openContactModal('预约专家咨询')}
                            className="px-8 py-4 border-2 border-white text-white rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
                            data-oid=":mx9:g8"
                        >
                            预约专家咨询
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12" data-oid="iq79ix7">
                <div className="max-w-7xl mx-auto px-6" data-oid="wkclj88">
                    <div className="grid md:grid-cols-4 gap-8" data-oid="tay9-an">
                        <div data-oid="ssyx6pl">
                            <div className="flex items-center space-x-3 mb-4" data-oid="jhl05ft">
                                <Image
                                    src="/logo.png"
                                    alt="南通灵西智码科技有限公司"
                                    width={32}
                                    height={32}
                                    className="w-8 h-8"
                                    data-oid="vnzg2sj"
                                />

                                <span className="text-lg font-semibold" data-oid="mqape.x">
                                    南通灵西智码科技有限公司
                                </span>
                            </div>
                            <p className="text-gray-400" data-oid=":ze-:fz">
                                南通灵西智码科技有限公司 - 全链路UDI合规管理解决方案提供商
                            </p>
                        </div>
                        <div data-oid="s9naev_">
                            <h3 className="font-semibold mb-4" data-oid="pzdzwja">
                                产品功能
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid=".50e8om">
                                <li data-oid="-.k9rx8">UDI申报管理</li>
                                <li data-oid="b-_8i2f">多级包装管理</li>
                                <li data-oid=":tn9plj">PDA移动应用</li>
                                <li data-oid="2yht75v">全流程追溯</li>
                            </ul>
                        </div>
                        <div data-oid="ccz9af7">
                            <h3 className="font-semibold mb-4" data-oid="wmutkrh">
                                解决方案
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="tyleats">
                                <li data-oid="vikatnl">植入类高值耗材</li>
                                <li data-oid="-i8_xy6">冷链医疗器械</li>
                                <li data-oid="knr-72z">三甲医院管理</li>
                                <li data-oid=":0td7ff">生产企业合规</li>
                            </ul>
                        </div>
                        <div data-oid="gbawnyg">
                            <h3 className="font-semibold mb-4" data-oid="0tk2qm7">
                                联系我们
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="8gov8ec">
                                <li data-oid="dzb3g7_">技术支持热线</li>
                                <li data-oid="0gjb1xd">在线客服咨询</li>
                                <li data-oid="_x._r-d">邮件：support@udi.com</li>
                                <li data-oid="ftp4jmk">微信：UDI专家</li>
                            </ul>
                        </div>
                    </div>
                    <div
                        className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400"
                        data-oid="jz_gf2c"
                    >
                        <p data-oid="nvu.0e7">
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
                data-oid="9ykg9-l"
            />
        </div>
    );
}
