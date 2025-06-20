'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

export default function Page() {
    const [activeTab, setActiveTab] = useState('production');
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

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
            value: '实现&ldquo;一码联通&rdquo;供应链，降低流通过程损耗',
            icon: '📦',
        },
        {
            id: 'mobile',
            title: 'PDA移动应用',
            description: '扫码出入库、实时同步追溯数据',
            value: '医院端实现&ldquo;三码融合&rdquo;',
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

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white" data-oid="5y7z4er">
            {/* Header */}
            <header className="bg-white shadow-sm border-b border-blue-100" data-oid="pg21pf0">
                <div className="max-w-7xl mx-auto px-6 py-4" data-oid="pfpw_ip">
                    <nav className="flex justify-between items-center" data-oid="0s9vvwk">
                        <div className="flex items-center space-x-3" data-oid="qhrtu.9">
                            <Image
                                src="/logo.png"
                                alt="南通灵西智码科技有限公司"
                                width={40}
                                height={40}
                                className="w-10 h-10"
                                data-oid="mhwpdmc"
                            />

                            <span
                                className="text-xl font-semibold text-gray-800"
                                data-oid="ee730yv"
                            >
                                南通灵西智码科技有限公司
                            </span>
                        </div>
                        <div className="hidden md:flex space-x-8" data-oid="2qh3ydg">
                            <a
                                href="#features"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="h0t_zpm"
                            >
                                产品功能
                            </a>
                            <a
                                href="#solutions"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="mxityjm"
                            >
                                解决方案
                            </a>
                            <a
                                href="#compliance"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid=":v1b2x."
                            >
                                合规指南
                            </a>
                            <a
                                href="#cases"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="9ec4l3c"
                            >
                                客户案例
                            </a>
                        </div>
                        <div className="flex space-x-4" data-oid="g3d0_:y">
                            <button
                                className="px-4 py-2 text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
                                data-oid="gxu3oqp"
                            >
                                免费试用
                            </button>
                            <button
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                                data-oid="hkyolqd"
                            >
                                立即咨询
                            </button>
                        </div>
                    </nav>
                </div>
            </header>

            {/* Hero Section */}
            <section className="py-20 px-6" data-oid=".qq7_0s">
                <div className="max-w-7xl mx-auto" data-oid="qolqkn7">
                    <div className="grid lg:grid-cols-2 gap-12 items-center" data-oid="zhu5xm5">
                        <div
                            className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                            data-oid="d18l88."
                        >
                            <div
                                className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium mb-6"
                                data-oid="4du266m"
                            >
                                🎯 与国家药监局数据库无缝对接
                            </div>
                            <h1
                                className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6"
                                data-oid="_:bzb55"
                            >
                                全链路UDI
                                <span className="text-blue-600" data-oid="8nigrl7">
                                    合规管理
                                </span>
                                专家系统
                            </h1>
                            <p
                                className="text-xl text-gray-600 mb-8 leading-relaxed"
                                data-oid="j2k4c7g"
                            >
                                支持申报/下载DI数据，GS1标准兼容，全流程追溯能力，
                                与PDA硬件协同优势，助力医疗器械企业实现合规管理
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4" data-oid=".uawi:8">
                                <button
                                    className="px-8 py-4 bg-blue-600 text-white rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
                                    data-oid="urgvncp"
                                >
                                    观看产品演示
                                </button>
                                <button
                                    className="px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-lg text-lg font-semibold hover:bg-blue-50 transition-colors"
                                    data-oid="3hsscbf"
                                >
                                    下载解决方案
                                </button>
                            </div>
                        </div>
                        <div className="relative" data-oid="e9ao6kx">
                            <div
                                className="bg-white rounded-2xl shadow-2xl p-8 border border-blue-100"
                                data-oid="5c9__zm"
                            >
                                <div
                                    className="flex items-center justify-between mb-6"
                                    data-oid="1947xat"
                                >
                                    <h3
                                        className="text-lg font-semibold text-gray-800"
                                        data-oid="fbeet5g"
                                    >
                                        UDI管理控制台
                                    </h3>
                                    <div className="flex space-x-2" data-oid="f8xf1fk">
                                        <div
                                            className="w-3 h-3 bg-red-400 rounded-full"
                                            data-oid="1nlrup9"
                                        ></div>
                                        <div
                                            className="w-3 h-3 bg-yellow-400 rounded-full"
                                            data-oid="_bskvd_"
                                        ></div>
                                        <div
                                            className="w-3 h-3 bg-green-400 rounded-full"
                                            data-oid="rdtkud2"
                                        ></div>
                                    </div>
                                </div>
                                <div className="space-y-4" data-oid="yce_i1.">
                                    <div
                                        className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200"
                                        data-oid="wmqyrkb"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="oxtth1z">
                                            药监局数据库连接
                                        </span>
                                        <span
                                            className="text-green-600 font-semibold"
                                            data-oid="da71bz0"
                                        >
                                            ✓ 已连接
                                        </span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200"
                                        data-oid="_wt_q6o"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="620j11l">
                                            GS1标准兼容
                                        </span>
                                        <span
                                            className="text-blue-600 font-semibold"
                                            data-oid="giqt0uz"
                                        >
                                            ✓ 已验证
                                        </span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200"
                                        data-oid="0c0qct:"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="2zed9g3">
                                            实时追溯监控
                                        </span>
                                        <span
                                            className="text-gray-600 font-semibold"
                                            data-oid=":0gyxx-"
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
            <section id="features" className="py-20 bg-white" data-oid=":rkk8ia">
                <div className="max-w-7xl mx-auto px-6" data-oid="h44xb1i">
                    <div className="text-center mb-16" data-oid="sd2ze-2">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4" data-oid="1_1a8c6">
                            UDI全流程功能展示
                        </h2>
                        <p className="text-xl text-gray-600" data-oid="mfhyego">
                            从申报到追溯，全链路数字化管理
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8" data-oid="le_djz9">
                        {features.map((feature, index) => (
                            <div
                                key={feature.id}
                                className="group cursor-pointer"
                                data-oid="wrob4ij"
                            >
                                <div
                                    className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl border border-blue-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                                    data-oid="de-1su9"
                                >
                                    <div className="text-4xl mb-4" data-oid="b0ma0y4">
                                        {feature.icon}
                                    </div>
                                    <h3
                                        className="text-xl font-semibold text-gray-900 mb-3"
                                        data-oid="295aivg"
                                    >
                                        {feature.title}
                                    </h3>
                                    <p className="text-gray-600 mb-4" data-oid="6y3oew.">
                                        {feature.description}
                                    </p>
                                    <div
                                        className="bg-green-100 text-green-800 text-sm font-medium px-3 py-2 rounded-lg"
                                        data-oid="ulgna4h"
                                    >
                                        {feature.value}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Solutions Section */}
            <section
                id="solutions"
                className="py-20 bg-gradient-to-r from-blue-50 to-indigo-50"
                data-oid="9u025ou"
            >
                <div className="max-w-7xl mx-auto px-6" data-oid="qcrf7f6">
                    <div className="text-center mb-16" data-oid="wzz:ffz">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4" data-oid="y07vl1t">
                            行业解决方案
                        </h2>
                        <p className="text-xl text-gray-600" data-oid="jtrxdqh">
                            针对高风险医疗器械的专业化管理
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-8" data-oid="vaupues">
                        {solutions.map((solution, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-2xl p-8 shadow-lg border border-blue-100"
                                data-oid="dnh0.l5"
                            >
                                <h3
                                    className="text-2xl font-semibold text-gray-900 mb-4"
                                    data-oid="y4s67za"
                                >
                                    {solution.title}
                                </h3>
                                <p className="text-gray-600 mb-6" data-oid="_9qrtuh">
                                    {solution.description}
                                </p>
                                <div className="flex flex-wrap gap-2" data-oid="a:o7uh9">
                                    {solution.features.map((feature, idx) => (
                                        <span
                                            key={idx}
                                            className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                                            data-oid="ejwa008"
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

            {/* Compliance Section */}
            <section id="compliance" className="py-20 bg-white" data-oid="is71q1p">
                <div className="max-w-7xl mx-auto px-6" data-oid="frrhi3.">
                    <div className="grid lg:grid-cols-2 gap-12 items-center" data-oid="da8x1se">
                        <div data-oid="4-r1j2t">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-6"
                                data-oid="7dfq3vf"
                            >
                                合规指南与政策支持
                            </h2>
                            <div className="space-y-6" data-oid="sg1wz4h">
                                <div className="flex items-start space-x-4" data-oid="y8bhr1c">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid=".s15.-t"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="us6bfg8"
                                        >
                                            1
                                        </span>
                                    </div>
                                    <div data-oid="4efvf85">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="_fq0crm"
                                        >
                                            国家药监局2025年新规
                                        </h3>
                                        <p className="text-gray-600" data-oid="1vse5dl">
                                            实时更新政策动态，确保合规管理
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4" data-oid="a.75flz">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="5wollty"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="m01z.zl"
                                        >
                                            2
                                        </span>
                                    </div>
                                    <div data-oid="91s9ezq">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="z8iyqu9"
                                        >
                                            GS1编码规则
                                        </h3>
                                        <p className="text-gray-600" data-oid="rn_y.0m">
                                            中国93%器械企业采用的标准化编码
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4" data-oid="d8oax9:">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="bqnjung"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="8r19:xf"
                                        >
                                            3
                                        </span>
                                    </div>
                                    <div data-oid="suxdzbl">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="p98vpxf"
                                        >
                                            数据库操作指南
                                        </h3>
                                        <p className="text-gray-600" data-oid="9zk294k">
                                            详细的API对接文档和操作手册
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div
                            className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-8"
                            data-oid="9k8l7yo"
                        >
                            <h3
                                className="text-xl font-semibold text-gray-900 mb-6"
                                data-oid=":gdw5q1"
                            >
                                免费资源下载
                            </h3>
                            <div className="space-y-4" data-oid="6bgai2m">
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="7hob:e4"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="m34p1xf"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="or056x6"
                                        >
                                            药监局UDI数据库对接指南
                                        </span>
                                        <span className="text-blue-600" data-oid="ywm6y.9">
                                            📄
                                        </span>
                                    </div>
                                </div>
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="nudb3ay"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="va.p.yx"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="ay4t-sm"
                                        >
                                            GS1赋码操作手册
                                        </span>
                                        <span className="text-blue-600" data-oid="gzfo-cf">
                                            📄
                                        </span>
                                    </div>
                                </div>
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="pe-d:g8"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="cdtsvlk"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="-f6z0em"
                                        >
                                            2025年UDI新规解读
                                        </span>
                                        <span className="text-blue-600" data-oid="25zj3r2">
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
            <section id="cases" className="py-20 bg-gray-50" data-oid="1ynh4yd">
                <div className="max-w-7xl mx-auto px-6" data-oid="5lb260g">
                    <div className="text-center mb-16" data-oid="4_vbzye">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4" data-oid="31q25bk">
                            客户成功案例
                        </h2>
                        <p className="text-xl text-gray-600" data-oid="q:u03ib">
                            真实数据展示管理效率提升
                        </p>
                    </div>

                    <div
                        className="bg-white rounded-2xl shadow-xl p-8 border border-blue-100"
                        data-oid="qjx:2sl"
                    >
                        <div className="grid lg:grid-cols-3 gap-8" data-oid="tv3jnyw">
                            <div className="text-center" data-oid="6i9qaqm">
                                <div
                                    className="text-4xl font-bold text-blue-600 mb-2"
                                    data-oid="dtn-po0"
                                >
                                    72小时 → 4小时
                                </div>
                                <p className="text-gray-600" data-oid="xnmoo:k">
                                    召回响应时间大幅缩短
                                </p>
                            </div>
                            <div className="text-center" data-oid="-.9f:5a">
                                <div
                                    className="text-4xl font-bold text-green-600 mb-2"
                                    data-oid="2b386ih"
                                >
                                    50%
                                </div>
                                <p className="text-gray-600" data-oid="qgj19v8">
                                    注册效率提升
                                </p>
                            </div>
                            <div className="text-center" data-oid="mack44p">
                                <div
                                    className="text-4xl font-bold text-purple-600 mb-2"
                                    data-oid="rlex3hk"
                                >
                                    70%
                                </div>
                                <p className="text-gray-600" data-oid="tlsp.7h">
                                    人工审核减少
                                </p>
                            </div>
                        </div>
                        <div className="mt-8 p-6 bg-blue-50 rounded-xl" data-oid="i0lvpfu">
                            <p className="text-gray-700 italic text-center" data-oid="m99fby5">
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
                data-oid="ifaj2_9"
            >
                <div className="max-w-4xl mx-auto text-center px-6" data-oid="p-dd8ib">
                    <h2 className="text-4xl font-bold text-white mb-6" data-oid="7sk4-8c">
                        开启您的UDI合规管理之旅
                    </h2>
                    <p className="text-xl text-blue-100 mb-8" data-oid="putx_.4">
                        专业技术支持，助您快速实现合规管理目标
                    </p>
                    <div
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                        data-oid="-hucgr-"
                    >
                        <button
                            className="px-8 py-4 bg-white text-blue-600 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg"
                            data-oid="82obkuc"
                        >
                            免费试用30天
                        </button>
                        <button
                            className="px-8 py-4 border-2 border-white text-white rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
                            data-oid="pvd5u8k"
                        >
                            预约专家咨询
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12" data-oid="x7a2ys3">
                <div className="max-w-7xl mx-auto px-6" data-oid="4f0zvc0">
                    <div className="grid md:grid-cols-4 gap-8" data-oid="w3ywmv5">
                        <div data-oid="4bcxb.0">
                            <div className="flex items-center space-x-3 mb-4" data-oid="pw102p_">
                                <Image
                                    src="/logo.png"
                                    alt="南通灵西智码科技有限公司"
                                    width={32}
                                    height={32}
                                    className="w-8 h-8"
                                    data-oid="0dvo-uc"
                                />

                                <span className="text-lg font-semibold" data-oid="2jjrdrw">
                                    南通灵西智码科技有限公司
                                </span>
                            </div>
                            <p className="text-gray-400" data-oid="b4ji.xd">
                                南通灵西智码科技有限公司 - 全链路UDI合规管理解决方案提供商
                            </p>
                        </div>
                        <div data-oid="8mqff4-">
                            <h3 className="font-semibold mb-4" data-oid="b1f8r41">
                                产品功能
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="59g0ctg">
                                <li data-oid="efa-g5h">UDI申报管理</li>
                                <li data-oid="ds48.vb">多级包装管理</li>
                                <li data-oid="vz-r8m0">PDA移动应用</li>
                                <li data-oid="vuicdfg">全流程追溯</li>
                            </ul>
                        </div>
                        <div data-oid="_187cm8">
                            <h3 className="font-semibold mb-4" data-oid="ugc5t0v">
                                解决方案
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="9aegm82">
                                <li data-oid="xvjic-1">植入类高值耗材</li>
                                <li data-oid="17ryfgk">冷链医疗器械</li>
                                <li data-oid="2qubtu7">三甲医院管理</li>
                                <li data-oid="03edp73">生产企业合规</li>
                            </ul>
                        </div>
                        <div data-oid="z4.7cla">
                            <h3 className="font-semibold mb-4" data-oid=".q8tmja">
                                联系我们
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="he5mkgv">
                                <li data-oid="gvu54xq">技术支持热线</li>
                                <li data-oid="ci0kd41">在线客服咨询</li>
                                <li data-oid="s9y0r19">邮件：support@udi.com</li>
                                <li data-oid="pb_yvhk">微信：UDI专家</li>
                            </ul>
                        </div>
                    </div>
                    <div
                        className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400"
                        data-oid=".0x:882"
                    >
                        <p data-oid="22m4r3o">
                            © 2025 南通灵西智码科技有限公司. 保留所有权利. | 隐私政策 | 服务条款
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
