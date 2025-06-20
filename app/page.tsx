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
            title: 'UDI申报管理',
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
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white" data-oid="q1..qsh">
            {/* Header */}
            <header className="bg-white shadow-sm border-b border-blue-100" data-oid="vxe8z7o">
                <div className="max-w-7xl mx-auto px-6 py-4" data-oid="-lc4214">
                    <nav className="flex justify-between items-center" data-oid=".37qvf9">
                        <div className="flex items-center space-x-2" data-oid="kk9ix7p">
                            <div
                                className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center"
                                data-oid="wv:v6e4"
                            >
                                <span className="text-white font-bold text-sm" data-oid="pfekkbd">
                                    UDI
                                </span>
                            </div>
                            <span
                                className="text-xl font-semibold text-gray-800"
                                data-oid="px65w5i"
                            >
                                全链路UDI合规管理专家
                            </span>
                        </div>
                        <div className="hidden md:flex space-x-8" data-oid="g_d.uxz">
                            <a
                                href="#features"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="qwm1gba"
                            >
                                产品功能
                            </a>
                            <a
                                href="#solutions"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="y57-z4-"
                            >
                                解决方案
                            </a>
                            <a
                                href="#compliance"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="dph69gv"
                            >
                                合规指南
                            </a>
                            <a
                                href="#cases"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="3dvqdzg"
                            >
                                客户案例
                            </a>
                        </div>
                        <div className="flex space-x-4" data-oid="o53rk1e">
                            <button
                                className="px-4 py-2 text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
                                data-oid="r6o4if3"
                            >
                                免费试用
                            </button>
                            <button
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                                data-oid="q-_6q75"
                            >
                                立即咨询
                            </button>
                        </div>
                    </nav>
                </div>
            </header>

            {/* Hero Section */}
            <section className="py-20 px-6" data-oid="kyb3px4">
                <div className="max-w-7xl mx-auto" data-oid="bzq_w8k">
                    <div className="grid lg:grid-cols-2 gap-12 items-center" data-oid="584epp8">
                        <div
                            className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                            data-oid="uoq201q"
                        >
                            <div
                                className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium mb-6"
                                data-oid=":xgmok9"
                            >
                                🎯 与国家药监局数据库无缝对接
                            </div>
                            <h1
                                className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6"
                                data-oid="neok0n9"
                            >
                                全链路UDI
                                <span className="text-blue-600" data-oid="miwdm4.">
                                    合规管理
                                </span>
                                专家系统
                            </h1>
                            <p
                                className="text-xl text-gray-600 mb-8 leading-relaxed"
                                data-oid="d._9dgr"
                            >
                                支持申报/下载DI数据，GS1标准兼容，全流程追溯能力，
                                与PDA硬件协同优势，助力医疗器械企业实现合规管理
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4" data-oid="dg3fg6d">
                                <button
                                    className="px-8 py-4 bg-blue-600 text-white rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
                                    data-oid="gwgjz_u"
                                >
                                    观看产品演示
                                </button>
                                <button
                                    className="px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-lg text-lg font-semibold hover:bg-blue-50 transition-colors"
                                    data-oid="fc3iu2n"
                                >
                                    下载解决方案
                                </button>
                            </div>
                        </div>
                        <div className="relative" data-oid="i3vezys">
                            <div
                                className="bg-white rounded-2xl shadow-2xl p-8 border border-blue-100"
                                data-oid="2--v1qo"
                            >
                                <div
                                    className="flex items-center justify-between mb-6"
                                    data-oid="3zcs39p"
                                >
                                    <h3
                                        className="text-lg font-semibold text-gray-800"
                                        data-oid="8jx-ex9"
                                    >
                                        UDI管理控制台
                                    </h3>
                                    <div className="flex space-x-2" data-oid="vlmm13k">
                                        <div
                                            className="w-3 h-3 bg-red-400 rounded-full"
                                            data-oid="_--f7.h"
                                        ></div>
                                        <div
                                            className="w-3 h-3 bg-yellow-400 rounded-full"
                                            data-oid="td4hnu7"
                                        ></div>
                                        <div
                                            className="w-3 h-3 bg-green-400 rounded-full"
                                            data-oid="o24w.kg"
                                        ></div>
                                    </div>
                                </div>
                                <div className="space-y-4" data-oid="wv_lg3a">
                                    <div
                                        className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200"
                                        data-oid="rge1ih8"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="x132f:r">
                                            药监局数据库连接
                                        </span>
                                        <span
                                            className="text-green-600 font-semibold"
                                            data-oid="fxilwt7"
                                        >
                                            ✓ 已连接
                                        </span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200"
                                        data-oid="5cjewmw"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="k4xcgjc">
                                            GS1标准兼容
                                        </span>
                                        <span
                                            className="text-blue-600 font-semibold"
                                            data-oid="snj0lb8"
                                        >
                                            ✓ 已验证
                                        </span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200"
                                        data-oid="aalvhs2"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="gzmopw3">
                                            实时追溯监控
                                        </span>
                                        <span
                                            className="text-gray-600 font-semibold"
                                            data-oid="jgpu40k"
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
            <section id="features" className="py-20 bg-white" data-oid="87s0gp3">
                <div className="max-w-7xl mx-auto px-6" data-oid="5aoq211">
                    <div className="text-center mb-16" data-oid="w_7d6_i">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4" data-oid="e90-vji">
                            UDI全流程功能展示
                        </h2>
                        <p className="text-xl text-gray-600" data-oid="1goh_4m">
                            从申报到追溯，全链路数字化管理
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8" data-oid="cwr3.ax">
                        {features.map((feature, index) => (
                            <div
                                key={feature.id}
                                className="group cursor-pointer"
                                data-oid="ndim:8-"
                            >
                                <div
                                    className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl border border-blue-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                                    data-oid="xxzdh_l"
                                >
                                    <div className="text-4xl mb-4" data-oid="w-mwct:">
                                        {feature.icon}
                                    </div>
                                    <h3
                                        className="text-xl font-semibold text-gray-900 mb-3"
                                        data-oid="tld3um."
                                    >
                                        {feature.title}
                                    </h3>
                                    <p className="text-gray-600 mb-4" data-oid="ir03kee">
                                        {feature.description}
                                    </p>
                                    <div
                                        className="bg-green-100 text-green-800 text-sm font-medium px-3 py-2 rounded-lg"
                                        data-oid="-_n._.n"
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
                data-oid="j:gpt4t"
            >
                <div className="max-w-7xl mx-auto px-6" data-oid="0awgv13">
                    <div className="text-center mb-16" data-oid="psy.6wg">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4" data-oid="xf9v9e6">
                            行业解决方案
                        </h2>
                        <p className="text-xl text-gray-600" data-oid="pg5lhvv">
                            针对高风险医疗器械的专业化管理
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-8" data-oid="hizjs0y">
                        {solutions.map((solution, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-2xl p-8 shadow-lg border border-blue-100"
                                data-oid="jdhu9cg"
                            >
                                <h3
                                    className="text-2xl font-semibold text-gray-900 mb-4"
                                    data-oid="4idgryn"
                                >
                                    {solution.title}
                                </h3>
                                <p className="text-gray-600 mb-6" data-oid="_2m:ya2">
                                    {solution.description}
                                </p>
                                <div className="flex flex-wrap gap-2" data-oid="hxdm4l4">
                                    {solution.features.map((feature, idx) => (
                                        <span
                                            key={idx}
                                            className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                                            data-oid="a2g-gor"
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
            <section id="compliance" className="py-20 bg-white" data-oid="yrq40:8">
                <div className="max-w-7xl mx-auto px-6" data-oid="3tz54wk">
                    <div className="grid lg:grid-cols-2 gap-12 items-center" data-oid="8awun3u">
                        <div data-oid="89xvtuj">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-6"
                                data-oid="gyfxvw7"
                            >
                                合规指南与政策支持
                            </h2>
                            <div className="space-y-6" data-oid="br.45k:">
                                <div className="flex items-start space-x-4" data-oid="rdz-piu">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="t6y6kpb"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="cx1r8za"
                                        >
                                            1
                                        </span>
                                    </div>
                                    <div data-oid="ac9iuho">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="0k2:ebd"
                                        >
                                            国家药监局2025年新规
                                        </h3>
                                        <p className="text-gray-600" data-oid="twajhsn">
                                            实时更新政策动态，确保合规管理
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4" data-oid="071in73">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="_5jn4ys"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="46_njqw"
                                        >
                                            2
                                        </span>
                                    </div>
                                    <div data-oid="wd7irq7">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="l20.:g9"
                                        >
                                            GS1编码规则
                                        </h3>
                                        <p className="text-gray-600" data-oid="zgvve5o">
                                            中国93%器械企业采用的标准化编码
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4" data-oid="c6s4pwy">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="hk-d5o7"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="a8:23ps"
                                        >
                                            3
                                        </span>
                                    </div>
                                    <div data-oid="un0r7.0">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="q982_bk"
                                        >
                                            数据库操作指南
                                        </h3>
                                        <p className="text-gray-600" data-oid="0ycvz98">
                                            详细的API对接文档和操作手册
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div
                            className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-8"
                            data-oid="t11256x"
                        >
                            <h3
                                className="text-xl font-semibold text-gray-900 mb-6"
                                data-oid="-0_f2iy"
                            >
                                免费资源下载
                            </h3>
                            <div className="space-y-4" data-oid="6bdge.u">
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="m9hqi_7"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="l4mkkd2"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="36pj2_t"
                                        >
                                            药监局UDI数据库对接指南
                                        </span>
                                        <span className="text-blue-600" data-oid="nyd6sk1">
                                            📄
                                        </span>
                                    </div>
                                </div>
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="qalh9nw"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="-nm69wb"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="v192h21"
                                        >
                                            GS1赋码操作手册
                                        </span>
                                        <span className="text-blue-600" data-oid="dlqtrxz">
                                            📄
                                        </span>
                                    </div>
                                </div>
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid=":1u3x_1"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="nbi3l06"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="9v218dl"
                                        >
                                            2025年UDI新规解读
                                        </span>
                                        <span className="text-blue-600" data-oid="vtvi-po">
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
            <section id="cases" className="py-20 bg-gray-50" data-oid="vv5fqoz">
                <div className="max-w-7xl mx-auto px-6" data-oid="zwcl88o">
                    <div className="text-center mb-16" data-oid="td:.6sd">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4" data-oid="zqq4wdi">
                            客户成功案例
                        </h2>
                        <p className="text-xl text-gray-600" data-oid="ty0ldny">
                            真实数据展示管理效率提升
                        </p>
                    </div>

                    <div
                        className="bg-white rounded-2xl shadow-xl p-8 border border-blue-100"
                        data-oid="6wr8j6j"
                    >
                        <div className="grid lg:grid-cols-3 gap-8" data-oid="liia1wt">
                            <div className="text-center" data-oid="ht4s38o">
                                <div
                                    className="text-4xl font-bold text-blue-600 mb-2"
                                    data-oid="7a0:fij"
                                >
                                    72小时 → 4小时
                                </div>
                                <p className="text-gray-600" data-oid="1-2ax87">
                                    召回响应时间大幅缩短
                                </p>
                            </div>
                            <div className="text-center" data-oid="d-6sc7x">
                                <div
                                    className="text-4xl font-bold text-green-600 mb-2"
                                    data-oid="ptvavzy"
                                >
                                    50%
                                </div>
                                <p className="text-gray-600" data-oid="2f18p4x">
                                    注册效率提升
                                </p>
                            </div>
                            <div className="text-center" data-oid="amzl6b8">
                                <div
                                    className="text-4xl font-bold text-purple-600 mb-2"
                                    data-oid="3f8-dv_"
                                >
                                    70%
                                </div>
                                <p className="text-gray-600" data-oid=":ortge9">
                                    人工审核减少
                                </p>
                            </div>
                        </div>
                        <div className="mt-8 p-6 bg-blue-50 rounded-xl" data-oid="n23vhhw">
                            <p className="text-gray-700 italic text-center" data-oid="kyyplus">
                                "通过UDI系统，我们实现了从生产到临床的全流程数字化管理，
                                不仅满足了药监局的合规要求，还大大提升了运营效率。"
                            </p>
                            <p
                                className="text-center mt-4 font-semibold text-gray-900"
                                data-oid="0zh5iu."
                            >
                                — 泉州正骨医院 信息科主任
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section
                className="py-20 bg-gradient-to-r from-blue-600 to-indigo-700"
                data-oid="1mwqhu3"
            >
                <div className="max-w-4xl mx-auto text-center px-6" data-oid="7:srlv4">
                    <h2 className="text-4xl font-bold text-white mb-6" data-oid="56_:1gk">
                        开启您的UDI合规管理之旅
                    </h2>
                    <p className="text-xl text-blue-100 mb-8" data-oid="h-mu3-r">
                        专业技术支持，助您快速实现合规管理目标
                    </p>
                    <div
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                        data-oid="bto3bjc"
                    >
                        <button
                            className="px-8 py-4 bg-white text-blue-600 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg"
                            data-oid="toc4um8"
                        >
                            免费试用30天
                        </button>
                        <button
                            className="px-8 py-4 border-2 border-white text-white rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
                            data-oid="nhe-23a"
                        >
                            预约专家咨询
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12" data-oid="d6xdnyc">
                <div className="max-w-7xl mx-auto px-6" data-oid="b2kuzy5">
                    <div className="grid md:grid-cols-4 gap-8" data-oid="e_uu_c:">
                        <div data-oid="wsvyc33">
                            <div className="flex items-center space-x-2 mb-4" data-oid="6jlsbkf">
                                <div
                                    className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center"
                                    data-oid="fnq_d:a"
                                >
                                    <span
                                        className="text-white font-bold text-sm"
                                        data-oid="5smv3-u"
                                    >
                                        UDI
                                    </span>
                                </div>
                                <span className="text-lg font-semibold" data-oid="j3hbmab">
                                    UDI管理专家
                                </span>
                            </div>
                            <p className="text-gray-400" data-oid="hld5s7h">
                                全链路UDI合规管理解决方案提供商
                            </p>
                        </div>
                        <div data-oid="-1b.ugn">
                            <h3 className="font-semibold mb-4" data-oid="jo_9tv3">
                                产品功能
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="o8f2ka1">
                                <li data-oid=".upsw.0">UDI申报管理</li>
                                <li data-oid="6k-gdh2">多级包装管理</li>
                                <li data-oid="adpt3uz">PDA移动应用</li>
                                <li data-oid="_n4s.gv">全流程追溯</li>
                            </ul>
                        </div>
                        <div data-oid="vjmacl3">
                            <h3 className="font-semibold mb-4" data-oid="5oitv1o">
                                解决方案
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid=".u95kvy">
                                <li data-oid="mdblefz">植入类高值耗材</li>
                                <li data-oid="9ob0:ll">冷链医疗器械</li>
                                <li data-oid="6y11jt-">三甲医院管理</li>
                                <li data-oid="dzok.t0">生产企业合规</li>
                            </ul>
                        </div>
                        <div data-oid="vhct_5h">
                            <h3 className="font-semibold mb-4" data-oid="jq_8epq">
                                联系我们
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="obtperq">
                                <li data-oid="hpdyjje">技术支持热线</li>
                                <li data-oid="x-5xgyb">在线客服咨询</li>
                                <li data-oid="hjx8-9q">邮件：support@udi.com</li>
                                <li data-oid=".11ap0m">微信：UDI专家</li>
                            </ul>
                        </div>
                    </div>
                    <div
                        className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400"
                        data-oid="g6pf7x:"
                    >
                        <p data-oid="_:nl9gl">
                            &copy; 2024 UDI管理专家. 保留所有权利. | 隐私政策 | 服务条款
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
