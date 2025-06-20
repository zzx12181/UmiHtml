'use client';

import { useState, useEffect } from 'react';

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

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white" data-oid="a4q1zrc">
            {/* Header */}
            <header className="bg-white shadow-sm border-b border-blue-100" data-oid="yf4f.gj">
                <div className="max-w-7xl mx-auto px-6 py-4" data-oid="h5:efx8">
                    <nav className="flex justify-between items-center" data-oid="kbqjqog">
                        <div className="flex items-center space-x-3" data-oid="la8wf:w">
                            <img
                                src="/logo.png"
                                alt="南通灵西智码科技有限公司"
                                className="w-10 h-10"
                                data-oid="9x9prgo"
                            />

                            <span
                                className="text-xl font-semibold text-gray-800"
                                data-oid="vmzrl4x"
                            >
                                南通灵西智码科技有限公司
                            </span>
                        </div>
                        <div className="hidden md:flex space-x-8" data-oid="sfbt9rk">
                            <a
                                href="#features"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="eoeyb6v"
                            >
                                产品功能
                            </a>
                            <a
                                href="#solutions"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid=":6rn7vl"
                            >
                                解决方案
                            </a>
                            <a
                                href="#compliance"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="6.1wa7o"
                            >
                                合规指南
                            </a>
                            <a
                                href="#cases"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="9fm3hx4"
                            >
                                客户案例
                            </a>
                        </div>
                        <div className="flex space-x-4" data-oid="5oas:y-">
                            <button
                                className="px-4 py-2 text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
                                data-oid="5e2m8e4"
                            >
                                免费试用
                            </button>
                            <button
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                                data-oid="5ns..ta"
                            >
                                立即咨询
                            </button>
                        </div>
                    </nav>
                </div>
            </header>

            {/* Hero Section */}
            <section className="py-20 px-6" data-oid="5vlwu-1">
                <div className="max-w-7xl mx-auto" data-oid="d5hiu3q">
                    <div className="grid lg:grid-cols-2 gap-12 items-center" data-oid="dp_4mt6">
                        <div
                            className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                            data-oid="dh6cafo"
                        >
                            <div
                                className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium mb-6"
                                data-oid="j.3xysf"
                            >
                                🎯 与国家药监局数据库无缝对接
                            </div>
                            <h1
                                className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6"
                                data-oid="ro5_cbm"
                            >
                                全链路UDI
                                <span className="text-blue-600" data-oid="svmf7an">
                                    合规管理
                                </span>
                                专家系统
                            </h1>
                            <p
                                className="text-xl text-gray-600 mb-8 leading-relaxed"
                                data-oid="hlhdgt_"
                            >
                                支持申报/下载DI数据，GS1标准兼容，全流程追溯能力，
                                与PDA硬件协同优势，助力医疗器械企业实现合规管理
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4" data-oid="w61xs0q">
                                <button
                                    className="px-8 py-4 bg-blue-600 text-white rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
                                    data-oid="1gbgspv"
                                >
                                    观看产品演示
                                </button>
                                <button
                                    className="px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-lg text-lg font-semibold hover:bg-blue-50 transition-colors"
                                    data-oid="zsg.0qq"
                                >
                                    下载解决方案
                                </button>
                            </div>
                        </div>
                        <div className="relative" data-oid="xzcd9rd">
                            <div
                                className="bg-white rounded-2xl shadow-2xl p-8 border border-blue-100"
                                data-oid="x5i.7wo"
                            >
                                <div
                                    className="flex items-center justify-between mb-6"
                                    data-oid="i_v-7-u"
                                >
                                    <h3
                                        className="text-lg font-semibold text-gray-800"
                                        data-oid="n615zis"
                                    >
                                        UDI管理控制台
                                    </h3>
                                    <div className="flex space-x-2" data-oid="tdu6gms">
                                        <div
                                            className="w-3 h-3 bg-red-400 rounded-full"
                                            data-oid="03j3f1u"
                                        ></div>
                                        <div
                                            className="w-3 h-3 bg-yellow-400 rounded-full"
                                            data-oid="qre87_1"
                                        ></div>
                                        <div
                                            className="w-3 h-3 bg-green-400 rounded-full"
                                            data-oid="fie5psv"
                                        ></div>
                                    </div>
                                </div>
                                <div className="space-y-4" data-oid="g6tymd2">
                                    <div
                                        className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200"
                                        data-oid="hldshzb"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="s.:_2-2">
                                            药监局数据库连接
                                        </span>
                                        <span
                                            className="text-green-600 font-semibold"
                                            data-oid="fr3zxri"
                                        >
                                            ✓ 已连接
                                        </span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200"
                                        data-oid="tqnzi7v"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="i:gp6i5">
                                            GS1标准兼容
                                        </span>
                                        <span
                                            className="text-blue-600 font-semibold"
                                            data-oid="fcjrhbb"
                                        >
                                            ✓ 已验证
                                        </span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200"
                                        data-oid="0z7l-39"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="r5.-cxs">
                                            实时追溯监控
                                        </span>
                                        <span
                                            className="text-gray-600 font-semibold"
                                            data-oid="dcqxozi"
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
            <section id="features" className="py-20 bg-white" data-oid="l0timkf">
                <div className="max-w-7xl mx-auto px-6" data-oid="zi:vwzp">
                    <div className="text-center mb-16" data-oid="93h1j9v">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4" data-oid=":noabmx">
                            UDI全流程功能展示
                        </h2>
                        <p className="text-xl text-gray-600" data-oid="y6fsf_r">
                            从申报到追溯，全链路数字化管理
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8" data-oid="sjj-4du">
                        {features.map((feature, index) => (
                            <div
                                key={feature.id}
                                className="group cursor-pointer"
                                data-oid="jtkkdm4"
                            >
                                <div
                                    className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl border border-blue-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                                    data-oid="sj17-n3"
                                >
                                    <div className="text-4xl mb-4" data-oid="00qknuv">
                                        {feature.icon}
                                    </div>
                                    <h3
                                        className="text-xl font-semibold text-gray-900 mb-3"
                                        data-oid="k_9ihpe"
                                    >
                                        {feature.title}
                                    </h3>
                                    <p className="text-gray-600 mb-4" data-oid="w7c.1m9">
                                        {feature.description}
                                    </p>
                                    <div
                                        className="bg-green-100 text-green-800 text-sm font-medium px-3 py-2 rounded-lg"
                                        data-oid="y:g2ll6"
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
                data-oid="3q1h9-s"
            >
                <div className="max-w-7xl mx-auto px-6" data-oid="-4fviy0">
                    <div className="text-center mb-16" data-oid="d-a.hmz">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4" data-oid="812sg1t">
                            行业解决方案
                        </h2>
                        <p className="text-xl text-gray-600" data-oid="tnrga1l">
                            针对高风险医疗器械的专业化管理
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-8" data-oid="2j4rsx9">
                        {solutions.map((solution, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-2xl p-8 shadow-lg border border-blue-100"
                                data-oid="1.c7m5_"
                            >
                                <h3
                                    className="text-2xl font-semibold text-gray-900 mb-4"
                                    data-oid="5p33lti"
                                >
                                    {solution.title}
                                </h3>
                                <p className="text-gray-600 mb-6" data-oid="rsw5p1k">
                                    {solution.description}
                                </p>
                                <div className="flex flex-wrap gap-2" data-oid="y26tqi3">
                                    {solution.features.map((feature, idx) => (
                                        <span
                                            key={idx}
                                            className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                                            data-oid="xkew_27"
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
            <section id="compliance" className="py-20 bg-white" data-oid="qb7x3x6">
                <div className="max-w-7xl mx-auto px-6" data-oid="sxw1:58">
                    <div className="grid lg:grid-cols-2 gap-12 items-center" data-oid="x79aih4">
                        <div data-oid="8dkm2xa">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-6"
                                data-oid="ilfx4lo"
                            >
                                合规指南与政策支持
                            </h2>
                            <div className="space-y-6" data-oid="edotfy3">
                                <div className="flex items-start space-x-4" data-oid="r5rpj00">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid=":nx0qql"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="jpd23re"
                                        >
                                            1
                                        </span>
                                    </div>
                                    <div data-oid="jj4q287">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="xe4ch-l"
                                        >
                                            国家药监局2025年新规
                                        </h3>
                                        <p className="text-gray-600" data-oid="sdtg5w0">
                                            实时更新政策动态，确保合规管理
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4" data-oid="ehvoaze">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="aa6gdg-"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="j5s0yep"
                                        >
                                            2
                                        </span>
                                    </div>
                                    <div data-oid="92o58ky">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="w4n3o:n"
                                        >
                                            GS1编码规则
                                        </h3>
                                        <p className="text-gray-600" data-oid="xa9:ent">
                                            中国93%器械企业采用的标准化编码
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4" data-oid="_uqs6b5">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="q477msy"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="qjmfa9k"
                                        >
                                            3
                                        </span>
                                    </div>
                                    <div data-oid="9tqycq9">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="yk7utim"
                                        >
                                            数据库操作指南
                                        </h3>
                                        <p className="text-gray-600" data-oid="_c:ss3r">
                                            详细的API对接文档和操作手册
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div
                            className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-8"
                            data-oid="iluz1fa"
                        >
                            <h3
                                className="text-xl font-semibold text-gray-900 mb-6"
                                data-oid="k6bq88v"
                            >
                                免费资源下载
                            </h3>
                            <div className="space-y-4" data-oid="5p4f1_4">
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="pf.8n2l"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="882deex"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="zhveo2p"
                                        >
                                            药监局UDI数据库对接指南
                                        </span>
                                        <span className="text-blue-600" data-oid="i-19ph8">
                                            📄
                                        </span>
                                    </div>
                                </div>
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="90w8t:d"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="i3:76__"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="hc59y80"
                                        >
                                            GS1赋码操作手册
                                        </span>
                                        <span className="text-blue-600" data-oid="jkifzfq">
                                            📄
                                        </span>
                                    </div>
                                </div>
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="pj29tbs"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="sr_kro6"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="kgzd4-b"
                                        >
                                            2025年UDI新规解读
                                        </span>
                                        <span className="text-blue-600" data-oid="4leoua-">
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
            <section id="cases" className="py-20 bg-gray-50" data-oid="kxvzfp-">
                <div className="max-w-7xl mx-auto px-6" data-oid="pxgcjyy">
                    <div className="text-center mb-16" data-oid="0g_e511">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4" data-oid="eaw8ep5">
                            客户成功案例
                        </h2>
                        <p className="text-xl text-gray-600" data-oid="qg:c1c5">
                            真实数据展示管理效率提升
                        </p>
                    </div>

                    <div
                        className="bg-white rounded-2xl shadow-xl p-8 border border-blue-100"
                        data-oid="e1tzq2i"
                    >
                        <div className="grid lg:grid-cols-3 gap-8" data-oid="81fsdav">
                            <div className="text-center" data-oid="vt5kj91">
                                <div
                                    className="text-4xl font-bold text-blue-600 mb-2"
                                    data-oid="n4asl67"
                                >
                                    72小时 → 4小时
                                </div>
                                <p className="text-gray-600" data-oid="au3u747">
                                    召回响应时间大幅缩短
                                </p>
                            </div>
                            <div className="text-center" data-oid="2pm2jvi">
                                <div
                                    className="text-4xl font-bold text-green-600 mb-2"
                                    data-oid="2lb72l9"
                                >
                                    50%
                                </div>
                                <p className="text-gray-600" data-oid="fbw6jc9">
                                    注册效率提升
                                </p>
                            </div>
                            <div className="text-center" data-oid="_zzab_-">
                                <div
                                    className="text-4xl font-bold text-purple-600 mb-2"
                                    data-oid="9ep8wwq"
                                >
                                    70%
                                </div>
                                <p className="text-gray-600" data-oid="u:zfib3">
                                    人工审核减少
                                </p>
                            </div>
                        </div>
                        <div className="mt-8 p-6 bg-blue-50 rounded-xl" data-oid="vp-34sv">
                            <p className="text-gray-700 italic text-center" data-oid="_ghheyo">
                                "通过UDI系统，我们实现了从生产到临床的全流程数字化管理，
                                不仅满足了药监局的合规要求，还大大提升了运营效率。"
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section
                className="py-20 bg-gradient-to-r from-blue-600 to-indigo-700"
                data-oid="lattn9c"
            >
                <div className="max-w-4xl mx-auto text-center px-6" data-oid="bvw9u7o">
                    <h2 className="text-4xl font-bold text-white mb-6" data-oid="cofhjxb">
                        开启您的UDI合规管理之旅
                    </h2>
                    <p className="text-xl text-blue-100 mb-8" data-oid="1j5toma">
                        专业技术支持，助您快速实现合规管理目标
                    </p>
                    <div
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                        data-oid="tztommv"
                    >
                        <button
                            className="px-8 py-4 bg-white text-blue-600 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg"
                            data-oid="58w9mm5"
                        >
                            免费试用30天
                        </button>
                        <button
                            className="px-8 py-4 border-2 border-white text-white rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
                            data-oid="d3isw-."
                        >
                            预约专家咨询
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12" data-oid=".zwgjmj">
                <div className="max-w-7xl mx-auto px-6" data-oid="8nnkkn2">
                    <div className="grid md:grid-cols-4 gap-8" data-oid="epse:wg">
                        <div data-oid="805y4sh">
                            <div className="flex items-center space-x-3 mb-4" data-oid="p.-il6u">
                                <img
                                    src="/logo.png"
                                    alt="南通灵西智码科技有限公司"
                                    className="w-8 h-8"
                                    data-oid="3.i5smw"
                                />

                                <span className="text-lg font-semibold" data-oid="wxypmfh">
                                    南通灵西智码科技有限公司
                                </span>
                            </div>
                            <p className="text-gray-400" data-oid="ivcfx2v">
                                南通灵西智码科技有限公司 - 全链路UDI合规管理解决方案提供商
                            </p>
                        </div>
                        <div data-oid="iqjezly">
                            <h3 className="font-semibold mb-4" data-oid="srwa6t4">
                                产品功能
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="-vpls62">
                                <li data-oid="dt-8x0-">UDI申报管理</li>
                                <li data-oid="::vrwve">多级包装管理</li>
                                <li data-oid="yuv-:-u">PDA移动应用</li>
                                <li data-oid="_yh1:fo">全流程追溯</li>
                            </ul>
                        </div>
                        <div data-oid="8eoga2_">
                            <h3 className="font-semibold mb-4" data-oid="89sh9bk">
                                解决方案
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="afglzx:">
                                <li data-oid="ciqpzld">植入类高值耗材</li>
                                <li data-oid="a1kmz3r">冷链医疗器械</li>
                                <li data-oid="rlvyjbe">三甲医院管理</li>
                                <li data-oid="bo_mbx_">生产企业合规</li>
                            </ul>
                        </div>
                        <div data-oid="i0ktg9u">
                            <h3 className="font-semibold mb-4" data-oid="wmi-45l">
                                联系我们
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="t:ztg7g">
                                <li data-oid="gb6jh54">技术支持热线</li>
                                <li data-oid="o4gg5nh">在线客服咨询</li>
                                <li data-oid="ho:z6g.">邮件：support@udi.com</li>
                                <li data-oid="_-1-yz_">微信：UDI专家</li>
                            </ul>
                        </div>
                    </div>
                    <div
                        className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400"
                        data-oid="pbaxb.q"
                    >
                        <p data-oid="elb75ld">
                            © 2025 南通灵西智码科技有限公司. 保留所有权利. | 隐私政策 | 服务条款
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
