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
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white" data-oid=".8qlqcs">
            {/* Header */}
            <header className="bg-white shadow-sm border-b border-blue-100" data-oid="jxucv4v">
                <div className="max-w-7xl mx-auto px-6 py-4" data-oid="kv-baus">
                    <nav className="flex justify-between items-center" data-oid="gcvtor5">
                        <div className="flex items-center space-x-3" data-oid="w4-pov7">
                            <Image
                                src="/logo.png"
                                alt="南通灵西智码科技有限公司"
                                width={40}
                                height={40}
                                className="w-10 h-10"
                                data-oid="aze4bnz"
                            />

                            <span
                                className="text-xl font-semibold text-gray-800"
                                data-oid="hx1w::_"
                            >
                                南通灵西智码科技有限公司
                            </span>
                        </div>
                        <div className="hidden md:flex space-x-8" data-oid="kolqe2s">
                            <a
                                href="#features"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="b758-sf"
                            >
                                产品功能
                            </a>
                            <a
                                href="#solutions"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="-b8ugc0"
                            >
                                解决方案
                            </a>
                            <a
                                href="#compliance"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="yjkn43g"
                            >
                                合规指南
                            </a>
                            <a
                                href="#cases"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="rpclk6r"
                            >
                                客户案例
                            </a>
                        </div>
                        <div className="flex space-x-4" data-oid="o0pm1sd">
                            <button
                                className="px-4 py-2 text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
                                data-oid="dzhosy5"
                            >
                                免费试用
                            </button>
                            <button
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                                data-oid="g90swez"
                            >
                                立即咨询
                            </button>
                        </div>
                    </nav>
                </div>
            </header>

            {/* Hero Section */}
            <section className="py-20 px-6" data-oid="-rz087x">
                <div className="max-w-7xl mx-auto" data-oid="_wskc35">
                    <div className="grid lg:grid-cols-2 gap-12 items-center" data-oid="w79k8br">
                        <div
                            className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                            data-oid="qy-qmyp"
                        >
                            <div
                                className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium mb-6"
                                data-oid="9b2e1d0"
                            >
                                🎯 与国家药监局数据库无缝对接
                            </div>
                            <h1
                                className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6"
                                data-oid="q8jigoc"
                            >
                                全链路UDI
                                <span className="text-blue-600" data-oid="4.hz9qi">
                                    合规管理
                                </span>
                                专家系统
                            </h1>
                            <p
                                className="text-xl text-gray-600 mb-8 leading-relaxed"
                                data-oid="m46ei0y"
                            >
                                支持申报/下载DI数据，GS1标准兼容，全流程追溯能力，
                                与PDA硬件协同优势，助力医疗器械企业实现合规管理
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4" data-oid="w0pmvg.">
                                <button
                                    className="px-8 py-4 bg-blue-600 text-white rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
                                    data-oid="j66mewp"
                                >
                                    观看产品演示
                                </button>
                                <button
                                    className="px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-lg text-lg font-semibold hover:bg-blue-50 transition-colors"
                                    data-oid="779xgkz"
                                >
                                    下载解决方案
                                </button>
                            </div>
                        </div>
                        <div className="relative" data-oid="s693xn0">
                            <div
                                className="bg-white rounded-2xl shadow-2xl p-8 border border-blue-100"
                                data-oid="h3-34--"
                            >
                                <div
                                    className="flex items-center justify-between mb-6"
                                    data-oid="s-__vn7"
                                >
                                    <h3
                                        className="text-lg font-semibold text-gray-800"
                                        data-oid="pl_valo"
                                    >
                                        UDI管理控制台
                                    </h3>
                                    <div className="flex space-x-2" data-oid="y37yu_-">
                                        <div
                                            className="w-3 h-3 bg-red-400 rounded-full"
                                            data-oid="u.hfgfu"
                                        ></div>
                                        <div
                                            className="w-3 h-3 bg-yellow-400 rounded-full"
                                            data-oid="lsibpgg"
                                        ></div>
                                        <div
                                            className="w-3 h-3 bg-green-400 rounded-full"
                                            data-oid="z_vjuz."
                                        ></div>
                                    </div>
                                </div>
                                <div className="space-y-4" data-oid="xyha40a">
                                    <div
                                        className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200"
                                        data-oid="fzelh3o"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="_9dg.ts">
                                            药监局数据库连接
                                        </span>
                                        <span
                                            className="text-green-600 font-semibold"
                                            data-oid="3mx:6z5"
                                        >
                                            ✓ 已连接
                                        </span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200"
                                        data-oid="hs0t9xa"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="rncwjov">
                                            GS1标准兼容
                                        </span>
                                        <span
                                            className="text-blue-600 font-semibold"
                                            data-oid="iw-qvo4"
                                        >
                                            ✓ 已验证
                                        </span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200"
                                        data-oid="x5n0dfr"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="k5vjvm4">
                                            实时追溯监控
                                        </span>
                                        <span
                                            className="text-gray-600 font-semibold"
                                            data-oid="w75_ceo"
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
            <section id="features" className="py-20 bg-white" data-oid=":rz_xau">
                <div className="max-w-7xl mx-auto px-6" data-oid="enp:x9f">
                    <div className="text-center mb-16" data-oid=".0f41nw">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4" data-oid="lxwf-bs">
                            UDI全流程功能展示
                        </h2>
                        <p className="text-xl text-gray-600" data-oid="7mmrrj.">
                            从申报到追溯，全链路数字化管理
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8" data-oid="79r7u1m">
                        {features.map((feature, index) => (
                            <div
                                key={feature.id}
                                className="group cursor-pointer"
                                data-oid="gj41-x-"
                            >
                                <div
                                    className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl border border-blue-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                                    data-oid="u76nd_l"
                                >
                                    <div className="text-4xl mb-4" data-oid="_.bcm_p">
                                        {feature.icon}
                                    </div>
                                    <h3
                                        className="text-xl font-semibold text-gray-900 mb-3"
                                        data-oid="lav2ajh"
                                    >
                                        {feature.title}
                                    </h3>
                                    <p className="text-gray-600 mb-4" data-oid="qwu1_vs">
                                        {feature.description}
                                    </p>
                                    <div
                                        className="bg-green-100 text-green-800 text-sm font-medium px-3 py-2 rounded-lg"
                                        data-oid="55gj5ge"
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
                data-oid="63jh8ib"
            >
                <div className="max-w-7xl mx-auto px-6" data-oid="1komihn">
                    <div className="text-center mb-16" data-oid="lhc7rac">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4" data-oid="wps0pb6">
                            行业解决方案
                        </h2>
                        <p className="text-xl text-gray-600" data-oid="4e2jpug">
                            针对高风险医疗器械的专业化管理
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-8" data-oid="e1144vb">
                        {solutions.map((solution, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-2xl p-8 shadow-lg border border-blue-100"
                                data-oid="9j.d4w3"
                            >
                                <h3
                                    className="text-2xl font-semibold text-gray-900 mb-4"
                                    data-oid="7m_wj1j"
                                >
                                    {solution.title}
                                </h3>
                                <p className="text-gray-600 mb-6" data-oid="pz.0vl-">
                                    {solution.description}
                                </p>
                                <div className="flex flex-wrap gap-2" data-oid="94i2mr8">
                                    {solution.features.map((feature, idx) => (
                                        <span
                                            key={idx}
                                            className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                                            data-oid="rqxvp_u"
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
            <section id="compliance" className="py-20 bg-white" data-oid="r0p4_m.">
                <div className="max-w-7xl mx-auto px-6" data-oid="pmlsl8l">
                    <div className="grid lg:grid-cols-2 gap-12 items-center" data-oid=".e4mn48">
                        <div data-oid=":zm1em-">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-6"
                                data-oid="bubadkh"
                            >
                                合规指南与政策支持
                            </h2>
                            <div className="space-y-6" data-oid=".0nm474">
                                <div className="flex items-start space-x-4" data-oid="b:hdbwr">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="fmy3n8p"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="gn9t-ms"
                                        >
                                            1
                                        </span>
                                    </div>
                                    <div data-oid="2dulk6c">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="z48:1:4"
                                        >
                                            国家药监局2025年新规
                                        </h3>
                                        <p className="text-gray-600" data-oid="70ak5uh">
                                            实时更新政策动态，确保合规管理
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4" data-oid="mbx4-2r">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid=":umm8em"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="yt8wmxc"
                                        >
                                            2
                                        </span>
                                    </div>
                                    <div data-oid="-_k0l40">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="8k-h494"
                                        >
                                            GS1编码规则
                                        </h3>
                                        <p className="text-gray-600" data-oid="a3kiwjt">
                                            中国93%器械企业采用的标准化编码
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4" data-oid="fl97qru">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="9wm2yzc"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid=":l.30g:"
                                        >
                                            3
                                        </span>
                                    </div>
                                    <div data-oid=":vug9z6">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="cruf5hl"
                                        >
                                            数据库操作指南
                                        </h3>
                                        <p className="text-gray-600" data-oid="9qs.65j">
                                            详细的API对接文档和操作手册
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div
                            className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-8"
                            data-oid=":es5ikt"
                        >
                            <h3
                                className="text-xl font-semibold text-gray-900 mb-6"
                                data-oid="044i4sd"
                            >
                                免费资源下载
                            </h3>
                            <div className="space-y-4" data-oid="hzzdw1h">
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="xxuto3t"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="oiz4-:g"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="z0u9sza"
                                        >
                                            药监局UDI数据库对接指南
                                        </span>
                                        <span className="text-blue-600" data-oid="2twmgy-">
                                            📄
                                        </span>
                                    </div>
                                </div>
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid=":k:bwy8"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="xfztnvl"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="bron9xi"
                                        >
                                            GS1赋码操作手册
                                        </span>
                                        <span className="text-blue-600" data-oid="eemdwtl">
                                            📄
                                        </span>
                                    </div>
                                </div>
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="ik440y_"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="-5xdf:s"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="x97-6-1"
                                        >
                                            2025年UDI新规解读
                                        </span>
                                        <span className="text-blue-600" data-oid="_avjs31">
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
            <section id="cases" className="py-20 bg-gray-50" data-oid="oqwp9hv">
                <div className="max-w-7xl mx-auto px-6" data-oid="dkbb-vm">
                    <div className="text-center mb-16" data-oid="-je-0kl">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4" data-oid="isy351v">
                            客户成功案例
                        </h2>
                        <p className="text-xl text-gray-600" data-oid="08x7ho1">
                            真实数据展示管理效率提升
                        </p>
                    </div>

                    <div
                        className="bg-white rounded-2xl shadow-xl p-8 border border-blue-100"
                        data-oid="f:pvcq1"
                    >
                        <div className="grid lg:grid-cols-3 gap-8" data-oid="hj0w1-c">
                            <div className="text-center" data-oid="s6wpxgn">
                                <div
                                    className="text-4xl font-bold text-blue-600 mb-2"
                                    data-oid="xxv3jwk"
                                >
                                    72小时 → 4小时
                                </div>
                                <p className="text-gray-600" data-oid=".3o95e-">
                                    召回响应时间大幅缩短
                                </p>
                            </div>
                            <div className="text-center" data-oid="1xd_01t">
                                <div
                                    className="text-4xl font-bold text-green-600 mb-2"
                                    data-oid=":qje_jn"
                                >
                                    50%
                                </div>
                                <p className="text-gray-600" data-oid="mz3gp1o">
                                    注册效率提升
                                </p>
                            </div>
                            <div className="text-center" data-oid=":ox_7lq">
                                <div
                                    className="text-4xl font-bold text-purple-600 mb-2"
                                    data-oid=":6gin-b"
                                >
                                    70%
                                </div>
                                <p className="text-gray-600" data-oid="t1.tmwb">
                                    人工审核减少
                                </p>
                            </div>
                        </div>
                        <div className="mt-8 p-6 bg-blue-50 rounded-xl" data-oid="p6cmk4_">
                            <p className="text-gray-700 italic text-center" data-oid="gzxmq66">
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
                data-oid="5o1_bg5"
            >
                <div className="max-w-4xl mx-auto text-center px-6" data-oid=":6f2a:6">
                    <h2 className="text-4xl font-bold text-white mb-6" data-oid="hc2d5qv">
                        开启您的UDI合规管理之旅
                    </h2>
                    <p className="text-xl text-blue-100 mb-8" data-oid="d3:d1d7">
                        专业技术支持，助您快速实现合规管理目标
                    </p>
                    <div
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                        data-oid="4i__t29"
                    >
                        <button
                            className="px-8 py-4 bg-white text-blue-600 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg"
                            data-oid="3fggh9n"
                        >
                            免费试用30天
                        </button>
                        <button
                            className="px-8 py-4 border-2 border-white text-white rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
                            data-oid="h5bswv3"
                        >
                            预约专家咨询
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12" data-oid="eh.bwvw">
                <div className="max-w-7xl mx-auto px-6" data-oid="miwe-_9">
                    <div className="grid md:grid-cols-4 gap-8" data-oid="fjl7f6h">
                        <div data-oid=":b4bpy2">
                            <div className="flex items-center space-x-3 mb-4" data-oid="_lnzvgm">
                                <Image
                                    src="/logo.png"
                                    alt="南通灵西智码科技有限公司"
                                    width={32}
                                    height={32}
                                    className="w-8 h-8"
                                    data-oid="qt__dy."
                                />

                                <span className="text-lg font-semibold" data-oid="7nftjdr">
                                    南通灵西智码科技有限公司
                                </span>
                            </div>
                            <p className="text-gray-400" data-oid="uytfo9x">
                                南通灵西智码科技有限公司 - 全链路UDI合规管理解决方案提供商
                            </p>
                        </div>
                        <div data-oid="4oo:qnt">
                            <h3 className="font-semibold mb-4" data-oid="4s7fmqr">
                                产品功能
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="ecb68_5">
                                <li data-oid="uzw4yli">UDI申报管理</li>
                                <li data-oid=".5k3e1n">多级包装管理</li>
                                <li data-oid="344r-h2">PDA移动应用</li>
                                <li data-oid="_hc8_.h">全流程追溯</li>
                            </ul>
                        </div>
                        <div data-oid="9_2ai9.">
                            <h3 className="font-semibold mb-4" data-oid="98jh36m">
                                解决方案
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="q4i8c.a">
                                <li data-oid="eekf179">植入类高值耗材</li>
                                <li data-oid="lj7twjd">冷链医疗器械</li>
                                <li data-oid="p6lg7ag">三甲医院管理</li>
                                <li data-oid="svqup8l">生产企业合规</li>
                            </ul>
                        </div>
                        <div data-oid="w4at7:f">
                            <h3 className="font-semibold mb-4" data-oid="w8pyh4u">
                                联系我们
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="7h8x5rx">
                                <li data-oid="m2.474t">技术支持热线</li>
                                <li data-oid="9t:xg_5">在线客服咨询</li>
                                <li data-oid="y8icdwl">邮件：support@udi.com</li>
                                <li data-oid="hc377bi">微信：UDI专家</li>
                            </ul>
                        </div>
                    </div>
                    <div
                        className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400"
                        data-oid=".b1ofo8"
                    >
                        <p data-oid="v:hg..i">
                            © 2025 南通灵西智码科技有限公司. 保留所有权利. | 隐私政策 | 服务条款
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
