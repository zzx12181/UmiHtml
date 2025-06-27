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
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white" data-oid="g7eqi:4">
            {/* Header */}
            <header className="bg-white shadow-sm border-b border-blue-100" data-oid="a_4niye">
                <div className="max-w-7xl mx-auto px-6 py-4" data-oid="30_371f">
                    <nav className="flex justify-between items-center" data-oid="k76qc.4">
                        <div className="flex items-center space-x-3" data-oid="g6f_h12">
                            <Image
                                src="/logo.png"
                                alt="南通灵西智码科技有限公司"
                                width={40}
                                height={40}
                                className="w-10 h-10"
                                data-oid="afg5kx5"
                            />

                            <span
                                className="text-xl font-semibold text-gray-800"
                                data-oid="i1kfuz3"
                            >
                                南通灵西智码科技有限公司
                            </span>
                        </div>
                        <div className="hidden md:flex space-x-8" data-oid="ym7ie3f">
                            <a
                                href="#features"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="fzlctpk"
                            >
                                产品功能
                            </a>
                            <a
                                href="#solutions"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="1:_sjcy"
                            >
                                解决方案
                            </a>
                            <a
                                href="#compliance"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="-f3d8m."
                            >
                                合规指南
                            </a>
                            <a
                                href="#cases"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="r-cqgq1"
                            >
                                客户案例
                            </a>
                        </div>
                        <div className="flex space-x-4" data-oid="81ft.3m">
                            <button
                                className="px-4 py-2 text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
                                data-oid="hoksu7a"
                            >
                                免费试用
                            </button>
                            <button
                                onClick={() => openContactModal('立即咨询')}
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                                data-oid=":knlrp0"
                            >
                                立即咨询
                            </button>
                        </div>
                    </nav>
                </div>
            </header>

            {/* Hero Section */}
            <section className="py-20 px-6" data-oid="e8qbe2h">
                <div className="max-w-7xl mx-auto" data-oid="38rhm:i">
                    <div className="grid lg:grid-cols-2 gap-12 items-center" data-oid="oco-.7.">
                        <div
                            className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                            data-oid=".xo7q:l"
                        >
                            <div
                                className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium mb-6"
                                data-oid="-q_27qe"
                            >
                                🎯 与国家药监局数据库无缝对接
                            </div>
                            <h1
                                className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6"
                                data-oid="2jee3s."
                            >
                                全链路UDI
                                <span className="text-blue-600" data-oid="gghx4og">
                                    合规管理
                                </span>
                                专家系统
                            </h1>
                            <p
                                className="text-xl text-gray-600 mb-8 leading-relaxed"
                                data-oid="3.v8eho"
                            >
                                支持申报/下载DI数据，GS1标准兼容，全流程追溯能力，
                                与PDA硬件协同优势，助力医疗器械企业实现合规管理
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4" data-oid="j.z58o0">
                                <button
                                    className="px-8 py-4 bg-blue-600 text-white rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
                                    data-oid="qbeg:vi"
                                >
                                    观看产品演示
                                </button>
                                <Link
                                    href="/download"
                                    className="inline-block px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-lg text-lg font-semibold hover:bg-blue-50 transition-colors"
                                    data-oid="fhe6l5t"
                                >
                                    资源下载中心
                                </Link>
                            </div>
                        </div>
                        <div className="relative" data-oid="k8zn:9y">
                            <div
                                className="bg-white rounded-2xl shadow-2xl p-8 border border-blue-100"
                                data-oid="hh-4tit"
                            >
                                <div
                                    className="flex items-center justify-between mb-6"
                                    data-oid="d2lksue"
                                >
                                    <h3
                                        className="text-lg font-semibold text-gray-800"
                                        data-oid=".7l9n6g"
                                    >
                                        UDI管理控制台
                                    </h3>
                                    <div className="flex space-x-2" data-oid="yg0ytds">
                                        <div
                                            className="w-3 h-3 bg-red-400 rounded-full"
                                            data-oid="3.mtxqp"
                                        ></div>
                                        <div
                                            className="w-3 h-3 bg-yellow-400 rounded-full"
                                            data-oid="1n5opd9"
                                        ></div>
                                        <div
                                            className="w-3 h-3 bg-green-400 rounded-full"
                                            data-oid="b-c0mkw"
                                        ></div>
                                    </div>
                                </div>
                                <div className="space-y-4" data-oid="7s3cq0f">
                                    <div
                                        className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200"
                                        data-oid="73.flwm"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="tmlvck3">
                                            药监局数据库连接
                                        </span>
                                        <span
                                            className="text-green-600 font-semibold"
                                            data-oid="662jukp"
                                        >
                                            ✓ 已连接
                                        </span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200"
                                        data-oid="nqq73ky"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="apngn-t">
                                            GS1标准兼容
                                        </span>
                                        <span
                                            className="text-blue-600 font-semibold"
                                            data-oid="s6.r5qj"
                                        >
                                            ✓ 已验证
                                        </span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200"
                                        data-oid="zuqi-de"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="eteg1-q">
                                            实时追溯监控
                                        </span>
                                        <span
                                            className="text-gray-600 font-semibold"
                                            data-oid="o9j6xg6"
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
                <section id="features" className="py-20 bg-gray-50" data-oid="z5nub2t">
                    <div className="max-w-7xl mx-auto px-6" data-oid="8w13ocx">
                        <div className="text-center mb-16" data-oid=":nph_da">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-4"
                                data-oid="akeb023"
                            >
                                UDI全流程功能展示
                            </h2>
                            <p className="text-xl text-gray-600" data-oid="mhln8y4">
                                从申报到追溯，全链路数字化管理
                            </p>
                        </div>

                        <div
                            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
                            data-oid="k1nlu8i"
                        >
                            {memoizedFeatures.map((feature, index) => (
                                <div
                                    key={feature.id}
                                    className="group cursor-pointer"
                                    data-oid="xzice:9"
                                >
                                    <div
                                        className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl border border-blue-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                                        data-oid="2spcusq"
                                    >
                                        <div className="text-4xl mb-4" data-oid="a5:f0ez">
                                            {feature.icon}
                                        </div>
                                        <h3
                                            className="text-xl font-semibold text-gray-900 mb-3"
                                            data-oid="_9ug:4x"
                                        >
                                            {feature.title}
                                        </h3>
                                        <p className="text-gray-600 mb-4" data-oid="uqj3t3c">
                                            {feature.description}
                                        </p>
                                        <div
                                            className="bg-green-100 text-green-800 text-sm font-medium px-3 py-2 rounded-lg"
                                            data-oid="cob95os"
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
                <section className="py-12 bg-white" data-oid="yetef4f">
                    <div className="max-w-6xl mx-auto px-4" data-oid="offb2dq">
                        <div className="text-center mb-8" data-oid=":h:6ehz">
                            <h2
                                className="text-3xl font-bold text-gray-900 mb-3"
                                data-oid="9xka2z:"
                            >
                                UDI实施流程图
                            </h2>
                            <p className="text-lg text-gray-600" data-oid="m-wazhv">
                                一站式UDI实施解决方案，从标准合规到定制拓展
                            </p>
                        </div>
                        <UDIFlowChart data-oid=":bk-639" />
                    </div>
                </section>
            )}

            {/* Solutions Section */}
            {showSecondaryContent && (
                <section
                    id="solutions"
                    className="py-20 bg-gradient-to-r from-blue-50 to-indigo-50"
                    data-oid="b7:li0v"
                >
                    <div className="max-w-7xl mx-auto px-6" data-oid="jboogx4">
                        <div className="text-center mb-16" data-oid="4cdwosc">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-4"
                                data-oid="5dajemd"
                            >
                                行业解决方案
                            </h2>
                            <p className="text-xl text-gray-600" data-oid="wfjcodk">
                                针对高风险医疗器械的专业化管理
                            </p>
                        </div>

                        <div className="grid lg:grid-cols-2 gap-8" data-oid=".219pw_">
                            {solutions.map((solution, index) => (
                                <div
                                    key={index}
                                    className="bg-white rounded-2xl p-8 shadow-lg border border-blue-100"
                                    data-oid="vi7htm-"
                                >
                                    <h3
                                        className="text-2xl font-semibold text-gray-900 mb-4"
                                        data-oid="7_dcsa:"
                                    >
                                        {solution.title}
                                    </h3>
                                    <p className="text-gray-600 mb-6" data-oid="q-3hl9t">
                                        {solution.description}
                                    </p>
                                    <div className="flex flex-wrap gap-2" data-oid="dj4c5ez">
                                        {solution.features.map((feature, idx) => (
                                            <span
                                                key={idx}
                                                className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                                                data-oid=".2qiqt8"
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
            <section id="compliance" className="py-20 bg-white" data-oid="4zi6vgx">
                <div className="max-w-7xl mx-auto px-6" data-oid="fo7.vze">
                    <div className="grid lg:grid-cols-2 gap-12 items-center" data-oid="2.366h0">
                        <div data-oid="pxof7xo">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-6"
                                data-oid="98a-j8l"
                            >
                                合规指南与政策支持
                            </h2>
                            <div className="space-y-6" data-oid="5xx-uqt">
                                <div className="flex items-start space-x-4" data-oid="2j1e00e">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid=".imsbc4"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="my.fi7c"
                                        >
                                            1
                                        </span>
                                    </div>
                                    <div data-oid="ngw0tti">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="o7.bxo-"
                                        >
                                            国家药监局2025年新规
                                        </h3>
                                        <p className="text-gray-600" data-oid="r53y350">
                                            实时更新政策动态，确保合规管理
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4" data-oid="--_bwr.">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="nhi8b4m"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="yk0l-nk"
                                        >
                                            2
                                        </span>
                                    </div>
                                    <div data-oid="fqp:f9g">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="dk3x06o"
                                        >
                                            GS1编码规则
                                        </h3>
                                        <p className="text-gray-600" data-oid="q-nfl32">
                                            中国93%器械企业采用的标准化编码
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4" data-oid="za_5w8d">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="kw.6165"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="jp-ujvt"
                                        >
                                            3
                                        </span>
                                    </div>
                                    <div data-oid="gtg4mb2">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="kq95kml"
                                        >
                                            数据库操作指南
                                        </h3>
                                        <p className="text-gray-600" data-oid="arhf7:d">
                                            详细的API对接文档和操作手册
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div
                            className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-8"
                            data-oid="wa37y3d"
                        >
                            <h3
                                className="text-xl font-semibold text-gray-900 mb-6"
                                data-oid="3o08i_e"
                            >
                                免费资源下载
                            </h3>
                            <div className="space-y-4" data-oid="7mb49fy">
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="u2.io1c"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="9w80lgt"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="fzz__40"
                                        >
                                            药监局UDI数据库对接指南
                                        </span>
                                        <span className="text-blue-600" data-oid="_a-9l3c">
                                            📄
                                        </span>
                                    </div>
                                </div>
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid=".7yo1n:"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="51sfmj4"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="3rf517r"
                                        >
                                            GS1赋码操作手册
                                        </span>
                                        <span className="text-blue-600" data-oid="509t4cv">
                                            📄
                                        </span>
                                    </div>
                                </div>
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="ho8iqf2"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="bjyd73b"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid=".blhphp"
                                        >
                                            2025年UDI新规解读
                                        </span>
                                        <span className="text-blue-600" data-oid="qqfbugx">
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
            <section id="cases" className="py-20 bg-gray-50" data-oid="gze239t">
                <div className="max-w-7xl mx-auto px-6" data-oid="3lpfjtj">
                    <div className="text-center mb-16" data-oid=".s57agp">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4" data-oid="uw.rtcs">
                            客户成功案例
                        </h2>
                        <p className="text-xl text-gray-600" data-oid="27n-frw">
                            真实数据展示管理效率提升
                        </p>
                    </div>

                    <div
                        className="bg-white rounded-2xl shadow-xl p-8 border border-blue-100"
                        data-oid="qu8_7jq"
                    >
                        <div className="grid lg:grid-cols-3 gap-8" data-oid="jbp1mp.">
                            <div className="text-center" data-oid="24_a3hg">
                                <div
                                    className="text-4xl font-bold text-blue-600 mb-2"
                                    data-oid="yuboxhe"
                                >
                                    72小时 → 4小时
                                </div>
                                <p className="text-gray-600" data-oid="zvppfd1">
                                    召回响应时间大幅缩短
                                </p>
                            </div>
                            <div className="text-center" data-oid="d2dyns:">
                                <div
                                    className="text-4xl font-bold text-green-600 mb-2"
                                    data-oid="5.ef2v:"
                                >
                                    50%
                                </div>
                                <p className="text-gray-600" data-oid="maw7ytz">
                                    注册效率提升
                                </p>
                            </div>
                            <div className="text-center" data-oid="a_6tkhj">
                                <div
                                    className="text-4xl font-bold text-purple-600 mb-2"
                                    data-oid="z068us3"
                                >
                                    70%
                                </div>
                                <p className="text-gray-600" data-oid="k1ddyxl">
                                    人工审核减少
                                </p>
                            </div>
                        </div>
                        <div className="mt-8 p-6 bg-blue-50 rounded-xl" data-oid="z8tghwq">
                            <p className="text-gray-700 italic text-center" data-oid="w1u.:89">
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
                data-oid="7q26bgy"
            >
                <div className="max-w-4xl mx-auto text-center px-6" data-oid="8bu8_py">
                    <h2 className="text-4xl font-bold text-white mb-6" data-oid="zck050p">
                        开启您的UDI合规管理之旅
                    </h2>
                    <p className="text-xl text-blue-100 mb-8" data-oid="dip92fb">
                        专业技术支持，助您快速实现合规管理目标
                    </p>
                    <div
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                        data-oid="xg_cxyy"
                    >
                        <button
                            className="px-8 py-4 bg-white text-blue-600 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg"
                            data-oid=".-vjplh"
                        >
                            免费试用30天
                        </button>
                        <button
                            onClick={() => openContactModal('预约专家咨询')}
                            className="px-8 py-4 border-2 border-white text-white rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
                            data-oid="e-8jm_w"
                        >
                            预约专家咨询
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12" data-oid="4haxfx8">
                <div className="max-w-7xl mx-auto px-6" data-oid="go_zy8_">
                    <div className="grid md:grid-cols-4 gap-8" data-oid="ydc3fo7">
                        <div data-oid="jy-8g0v">
                            <div className="flex items-center space-x-3 mb-4" data-oid="g5vguv4">
                                <Image
                                    src="/logo.png"
                                    alt="南通灵西智码科技有限公司"
                                    width={32}
                                    height={32}
                                    className="w-8 h-8"
                                    data-oid="s-m87n5"
                                />

                                <span className="text-lg font-semibold" data-oid="-:g-al9">
                                    南通灵西智码科技有限公司
                                </span>
                            </div>
                            <p className="text-gray-400" data-oid="10zy6.s">
                                南通灵西智码科技有限公司 - 全链路UDI合规管理解决方案提供商
                            </p>
                        </div>
                        <div data-oid="r8-vw0r">
                            <h3 className="font-semibold mb-4" data-oid="rops0:1">
                                产品功能
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="i8ahc3h">
                                <li data-oid="zm9x2ip">UDI申报管理</li>
                                <li data-oid="52teefg">多级包装管理</li>
                                <li data-oid="fhu:8if">PDA移动应用</li>
                                <li data-oid="93nurkq">全流程追溯</li>
                            </ul>
                        </div>
                        <div data-oid="3bbha0o">
                            <h3 className="font-semibold mb-4" data-oid="mrwngre">
                                解决方案
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="3v-ju-h">
                                <li data-oid="esz1s61">植入类高值耗材</li>
                                <li data-oid="eqgyndq">冷链医疗器械</li>
                                <li data-oid="cq__po8">三甲医院管理</li>
                                <li data-oid="hqr33no">生产企业合规</li>
                            </ul>
                        </div>
                        <div data-oid="40-h:py">
                            <h3 className="font-semibold mb-4" data-oid="8f22fb_">
                                联系我们
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid=".kkng3j">
                                <li data-oid="4y.vfp5">技术支持热线</li>
                                <li data-oid="ig1dba9">在线客服咨询</li>
                                <li data-oid="ppdgfpc">邮件：support@udi.com</li>
                                <li data-oid="v1xvq9e">微信：UDI专家</li>
                            </ul>
                        </div>
                    </div>
                    <div
                        className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400"
                        data-oid="5ai6zw5"
                    >
                        <p data-oid="0065z9h">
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
                data-oid="x1bgj45"
            />
        </div>
    );
}
