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
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white" data-oid="x.ln6sd">
            {/* Header */}
            <header className="bg-white shadow-sm border-b border-blue-100" data-oid="nycrhnq">
                <div className="max-w-7xl mx-auto px-6 py-4" data-oid="pueguz4">
                    <nav className="flex justify-between items-center" data-oid="pmw-xak">
                        <div className="flex items-center space-x-3" data-oid="wvx0iug">
                            <img
                                src="/logo.png"
                                alt="南通灵西智码科技有限公司"
                                className="w-10 h-10"
                                data-oid="dc3whrw"
                            />

                            <span
                                className="text-xl font-semibold text-gray-800"
                                data-oid="c0jevhh"
                            >
                                南通灵西智码科技有限公司
                            </span>
                        </div>
                        <div className="hidden md:flex space-x-8" data-oid="2h:mvb2">
                            <a
                                href="#features"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="eucy500"
                            >
                                产品功能
                            </a>
                            <a
                                href="#solutions"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="j5zpc-d"
                            >
                                解决方案
                            </a>
                            <a
                                href="#compliance"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="6tzo2wm"
                            >
                                合规指南
                            </a>
                            <a
                                href="#cases"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="0xoc00o"
                            >
                                客户案例
                            </a>
                        </div>
                        <div className="flex space-x-4" data-oid="8r5wox:">
                            <button
                                className="px-4 py-2 text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
                                data-oid="tzxm9.s"
                            >
                                免费试用
                            </button>
                            <button
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                                data-oid="-6z71sw"
                            >
                                立即咨询
                            </button>
                        </div>
                    </nav>
                </div>
            </header>

            {/* Hero Section */}
            <section className="py-20 px-6" data-oid="69uzp8i">
                <div className="max-w-7xl mx-auto" data-oid="pzlnyc9">
                    <div className="grid lg:grid-cols-2 gap-12 items-center" data-oid="ojrhg.f">
                        <div
                            className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                            data-oid="hiao23-"
                        >
                            <div
                                className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium mb-6"
                                data-oid="fwhw8.w"
                            >
                                🎯 与国家药监局数据库无缝对接
                            </div>
                            <h1
                                className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6"
                                data-oid="nunh-:j"
                            >
                                全链路UDI
                                <span className="text-blue-600" data-oid="_jrlj0c">
                                    合规管理
                                </span>
                                专家系统
                            </h1>
                            <p
                                className="text-xl text-gray-600 mb-8 leading-relaxed"
                                data-oid="krfg901"
                            >
                                支持申报/下载DI数据，GS1标准兼容，全流程追溯能力，
                                与PDA硬件协同优势，助力医疗器械企业实现合规管理
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4" data-oid="m4zcel4">
                                <button
                                    className="px-8 py-4 bg-blue-600 text-white rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
                                    data-oid="ysv95oa"
                                >
                                    观看产品演示
                                </button>
                                <button
                                    className="px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-lg text-lg font-semibold hover:bg-blue-50 transition-colors"
                                    data-oid="9w89.02"
                                >
                                    下载解决方案
                                </button>
                            </div>
                        </div>
                        <div className="relative" data-oid="nlsrdda">
                            <div
                                className="bg-white rounded-2xl shadow-2xl p-8 border border-blue-100"
                                data-oid="9661eed"
                            >
                                <div
                                    className="flex items-center justify-between mb-6"
                                    data-oid="6sp4r8v"
                                >
                                    <h3
                                        className="text-lg font-semibold text-gray-800"
                                        data-oid="lsspugm"
                                    >
                                        UDI管理控制台
                                    </h3>
                                    <div className="flex space-x-2" data-oid="uun8ll:">
                                        <div
                                            className="w-3 h-3 bg-red-400 rounded-full"
                                            data-oid="f_y7z.5"
                                        ></div>
                                        <div
                                            className="w-3 h-3 bg-yellow-400 rounded-full"
                                            data-oid="trk.z4t"
                                        ></div>
                                        <div
                                            className="w-3 h-3 bg-green-400 rounded-full"
                                            data-oid="_nn4mj:"
                                        ></div>
                                    </div>
                                </div>
                                <div className="space-y-4" data-oid="yt70sp0">
                                    <div
                                        className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200"
                                        data-oid="dc6r6qg"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="q6ai3bb">
                                            药监局数据库连接
                                        </span>
                                        <span
                                            className="text-green-600 font-semibold"
                                            data-oid="45obnfc"
                                        >
                                            ✓ 已连接
                                        </span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200"
                                        data-oid="_:.9e4o"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="x30v7kl">
                                            GS1标准兼容
                                        </span>
                                        <span
                                            className="text-blue-600 font-semibold"
                                            data-oid="pi0ysed"
                                        >
                                            ✓ 已验证
                                        </span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200"
                                        data-oid="b1vg:dy"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="_amvo10">
                                            实时追溯监控
                                        </span>
                                        <span
                                            className="text-gray-600 font-semibold"
                                            data-oid="jve39jb"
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
            <section id="features" className="py-20 bg-white" data-oid="sx3ty-8">
                <div className="max-w-7xl mx-auto px-6" data-oid="jbg:87j">
                    <div className="text-center mb-16" data-oid="nrb_snk">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4" data-oid="yox85gx">
                            UDI全流程功能展示
                        </h2>
                        <p className="text-xl text-gray-600" data-oid="gc6_e_n">
                            从申报到追溯，全链路数字化管理
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8" data-oid="vzc-hsw">
                        {features.map((feature, index) => (
                            <div
                                key={feature.id}
                                className="group cursor-pointer"
                                data-oid="ywdgx8u"
                            >
                                <div
                                    className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl border border-blue-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                                    data-oid="2bk-u1t"
                                >
                                    <div className="text-4xl mb-4" data-oid="by79t7h">
                                        {feature.icon}
                                    </div>
                                    <h3
                                        className="text-xl font-semibold text-gray-900 mb-3"
                                        data-oid="y0q72yc"
                                    >
                                        {feature.title}
                                    </h3>
                                    <p className="text-gray-600 mb-4" data-oid="9-63oqd">
                                        {feature.description}
                                    </p>
                                    <div
                                        className="bg-green-100 text-green-800 text-sm font-medium px-3 py-2 rounded-lg"
                                        data-oid="9kn01du"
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
                data-oid="so2f1zn"
            >
                <div className="max-w-7xl mx-auto px-6" data-oid="ytb9ql9">
                    <div className="text-center mb-16" data-oid="ydm28r2">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4" data-oid="leu_e_x">
                            行业解决方案
                        </h2>
                        <p className="text-xl text-gray-600" data-oid=".io-bl5">
                            针对高风险医疗器械的专业化管理
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-8" data-oid="_:dq7jt">
                        {solutions.map((solution, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-2xl p-8 shadow-lg border border-blue-100"
                                data-oid="woaah7q"
                            >
                                <h3
                                    className="text-2xl font-semibold text-gray-900 mb-4"
                                    data-oid="y-qc4n7"
                                >
                                    {solution.title}
                                </h3>
                                <p className="text-gray-600 mb-6" data-oid="8o5ohpq">
                                    {solution.description}
                                </p>
                                <div className="flex flex-wrap gap-2" data-oid="aeh2dht">
                                    {solution.features.map((feature, idx) => (
                                        <span
                                            key={idx}
                                            className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                                            data-oid="z9y8.6r"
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
            <section id="compliance" className="py-20 bg-white" data-oid="2zqi83a">
                <div className="max-w-7xl mx-auto px-6" data-oid="..fn3.a">
                    <div className="grid lg:grid-cols-2 gap-12 items-center" data-oid="k1w1iw2">
                        <div data-oid="b7fikyv">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-6"
                                data-oid="zluqnqo"
                            >
                                合规指南与政策支持
                            </h2>
                            <div className="space-y-6" data-oid="93n6w4u">
                                <div className="flex items-start space-x-4" data-oid=":pe_9q2">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="esqe0_7"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid=".:3n.df"
                                        >
                                            1
                                        </span>
                                    </div>
                                    <div data-oid="oldi889">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="ve9.8zg"
                                        >
                                            国家药监局2025年新规
                                        </h3>
                                        <p className="text-gray-600" data-oid="fci5ye3">
                                            实时更新政策动态，确保合规管理
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4" data-oid="9hirutm">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="vsykakm"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="5z1fv4z"
                                        >
                                            2
                                        </span>
                                    </div>
                                    <div data-oid="bs.gdhu">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="wo639_a"
                                        >
                                            GS1编码规则
                                        </h3>
                                        <p className="text-gray-600" data-oid="x5n:o81">
                                            中国93%器械企业采用的标准化编码
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4" data-oid="iywqon6">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="nb9bi39"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="gqdoi5y"
                                        >
                                            3
                                        </span>
                                    </div>
                                    <div data-oid="_a_w8dv">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid=":_m2-mc"
                                        >
                                            数据库操作指南
                                        </h3>
                                        <p className="text-gray-600" data-oid="0angnv2">
                                            详细的API对接文档和操作手册
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div
                            className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-8"
                            data-oid="l6s6loh"
                        >
                            <h3
                                className="text-xl font-semibold text-gray-900 mb-6"
                                data-oid="mykt_2u"
                            >
                                免费资源下载
                            </h3>
                            <div className="space-y-4" data-oid="2qyoogi">
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="dmkojd."
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="sbr4p_5"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="645.y3:"
                                        >
                                            药监局UDI数据库对接指南
                                        </span>
                                        <span className="text-blue-600" data-oid="q2hkrn0">
                                            📄
                                        </span>
                                    </div>
                                </div>
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="fft4itk"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="56hxuki"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="u5s90vf"
                                        >
                                            GS1赋码操作手册
                                        </span>
                                        <span className="text-blue-600" data-oid="t.pf9np">
                                            📄
                                        </span>
                                    </div>
                                </div>
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="y8bxjwo"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="e0j-b79"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="00fp2od"
                                        >
                                            2025年UDI新规解读
                                        </span>
                                        <span className="text-blue-600" data-oid=".mqviez">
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
            <section id="cases" className="py-20 bg-gray-50" data-oid="b7t4y3v">
                <div className="max-w-7xl mx-auto px-6" data-oid="9j8a5_w">
                    <div className="text-center mb-16" data-oid="8g06472">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4" data-oid="wn3l5f-">
                            客户成功案例
                        </h2>
                        <p className="text-xl text-gray-600" data-oid="6j9h-1z">
                            真实数据展示管理效率提升
                        </p>
                    </div>

                    <div
                        className="bg-white rounded-2xl shadow-xl p-8 border border-blue-100"
                        data-oid="93:cmdt"
                    >
                        <div className="grid lg:grid-cols-3 gap-8" data-oid="e6e5it2">
                            <div className="text-center" data-oid="zxhyo_m">
                                <div
                                    className="text-4xl font-bold text-blue-600 mb-2"
                                    data-oid="-0jw:5r"
                                >
                                    72小时 → 4小时
                                </div>
                                <p className="text-gray-600" data-oid="ml:r7k8">
                                    召回响应时间大幅缩短
                                </p>
                            </div>
                            <div className="text-center" data-oid="fh8gvq5">
                                <div
                                    className="text-4xl font-bold text-green-600 mb-2"
                                    data-oid="gg3o.t6"
                                >
                                    50%
                                </div>
                                <p className="text-gray-600" data-oid="vs9913j">
                                    注册效率提升
                                </p>
                            </div>
                            <div className="text-center" data-oid="sq36qp0">
                                <div
                                    className="text-4xl font-bold text-purple-600 mb-2"
                                    data-oid="61tzi81"
                                >
                                    70%
                                </div>
                                <p className="text-gray-600" data-oid="v0mhbmu">
                                    人工审核减少
                                </p>
                            </div>
                        </div>
                        <div className="mt-8 p-6 bg-blue-50 rounded-xl" data-oid="65msmnz">
                            <p className="text-gray-700 italic text-center" data-oid="q_f8cdk">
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
                data-oid="jebcqxh"
            >
                <div className="max-w-4xl mx-auto text-center px-6" data-oid="-ft0gg5">
                    <h2 className="text-4xl font-bold text-white mb-6" data-oid="2n.iaoz">
                        开启您的UDI合规管理之旅
                    </h2>
                    <p className="text-xl text-blue-100 mb-8" data-oid="r645yql">
                        专业技术支持，助您快速实现合规管理目标
                    </p>
                    <div
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                        data-oid="-hiwsld"
                    >
                        <button
                            className="px-8 py-4 bg-white text-blue-600 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg"
                            data-oid="ib44hdp"
                        >
                            免费试用30天
                        </button>
                        <button
                            className="px-8 py-4 border-2 border-white text-white rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
                            data-oid="0w93_me"
                        >
                            预约专家咨询
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12" data-oid="loyqdva">
                <div className="max-w-7xl mx-auto px-6" data-oid="k7a:pxh">
                    <div className="grid md:grid-cols-4 gap-8" data-oid="609pp4-">
                        <div data-oid="wsyg:iw">
                            <div className="flex items-center space-x-3 mb-4" data-oid="ltlz.z3">
                                <img
                                    src="/logo.png"
                                    alt="南通灵西智码科技有限公司"
                                    className="w-8 h-8"
                                    data-oid="._9gkw-"
                                />

                                <span className="text-lg font-semibold" data-oid="gzy2:.o">
                                    南通灵西智码科技有限公司
                                </span>
                            </div>
                            <p className="text-gray-400" data-oid=":dqesvr">
                                南通灵西智码科技有限公司 - 全链路UDI合规管理解决方案提供商
                            </p>
                        </div>
                        <div data-oid="-lm2hcm">
                            <h3 className="font-semibold mb-4" data-oid="zy93.69">
                                产品功能
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="tfu6xos">
                                <li data-oid="6mk54wy">UDI申报管理</li>
                                <li data-oid="tdhntsd">多级包装管理</li>
                                <li data-oid="uxe1sm1">PDA移动应用</li>
                                <li data-oid="vw.ta6s">全流程追溯</li>
                            </ul>
                        </div>
                        <div data-oid="u-wse6r">
                            <h3 className="font-semibold mb-4" data-oid="p3znh5-">
                                解决方案
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="yh2iule">
                                <li data-oid="u687ttm">植入类高值耗材</li>
                                <li data-oid="l0msao7">冷链医疗器械</li>
                                <li data-oid="urpgf31">三甲医院管理</li>
                                <li data-oid="x06:wz1">生产企业合规</li>
                            </ul>
                        </div>
                        <div data-oid="v.4l26l">
                            <h3 className="font-semibold mb-4" data-oid="l5ors93">
                                联系我们
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="7ezwt0c">
                                <li data-oid="pds5bmv">技术支持热线</li>
                                <li data-oid="i9v7mdl">在线客服咨询</li>
                                <li data-oid="78u9rv-">邮件：support@udi.com</li>
                                <li data-oid="9uf7ygk">微信：UDI专家</li>
                            </ul>
                        </div>
                    </div>
                    <div
                        className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400"
                        data-oid="wy1-p77"
                    >
                        <p data-oid="6yx0usz">
                            © 2025 南通灵西智码科技有限公司. 保留所有权利. | 隐私政策 | 服务条款
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
