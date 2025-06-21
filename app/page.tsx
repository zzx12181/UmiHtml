'use client';

import { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';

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

    const memoizedFeatures = useMemo(() => features, []);

    const [showSecondaryContent, setShowSecondaryContent] = useState(false);

    useEffect(() => {
        setIsVisible(true);
        const timer = setTimeout(() => setShowSecondaryContent(true), 100);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white" data-oid="hb9s72w">
            {/* Header */}
            <header className="bg-white shadow-sm border-b border-blue-100" data-oid="53cbl:p">
                <div className="max-w-7xl mx-auto px-6 py-4" data-oid="tgglhjp">
                    <nav className="flex justify-between items-center" data-oid="z9vqbcf">
                        <div className="flex items-center space-x-3" data-oid="muoh8d4">
                            <Image
                                src="/logo.png"
                                alt="南通灵西智码科技有限公司"
                                width={40}
                                height={40}
                                className="w-10 h-10"
                                data-oid="t4oezrh"
                            />

                            <span
                                className="text-xl font-semibold text-gray-800"
                                data-oid="c7in8e8"
                            >
                                南通灵西智码科技有限公司
                            </span>
                        </div>
                        <div className="hidden md:flex space-x-8" data-oid="10yww9y">
                            <a
                                href="#features"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="lnh_c7h"
                            >
                                产品功能
                            </a>
                            <a
                                href="#solutions"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="905rmap"
                            >
                                解决方案
                            </a>
                            <a
                                href="#compliance"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="ruyc-t6"
                            >
                                合规指南
                            </a>
                            <a
                                href="#cases"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="9w_gg1-"
                            >
                                客户案例
                            </a>
                        </div>
                        <div className="flex space-x-4" data-oid="x:vd-lg">
                            <button
                                className="px-4 py-2 text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
                                data-oid="fdmqf2x"
                            >
                                免费试用
                            </button>
                            <button
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                                data-oid="u4yklk6"
                            >
                                立即咨询
                            </button>
                        </div>
                    </nav>
                </div>
            </header>

            {/* Hero Section */}
            <section className="py-20 px-6" data-oid="li1pw4a">
                <div className="max-w-7xl mx-auto" data-oid="doa0ddq">
                    <div className="grid lg:grid-cols-2 gap-12 items-center" data-oid="a7k7krn">
                        <div
                            className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                            data-oid="9.x.rgv"
                        >
                            <div
                                className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium mb-6"
                                data-oid="hc-ju86"
                            >
                                🎯 与国家药监局数据库无缝对接
                            </div>
                            <h1
                                className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6"
                                data-oid="9f5fcza"
                            >
                                全链路UDI
                                <span className="text-blue-600" data-oid="bftd9kh">
                                    合规管理
                                </span>
                                专家系统
                            </h1>
                            <p
                                className="text-xl text-gray-600 mb-8 leading-relaxed"
                                data-oid="8v9k6rl"
                            >
                                支持申报/下载DI数据，GS1标准兼容，全流程追溯能力，
                                与PDA硬件协同优势，助力医疗器械企业实现合规管理
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4" data-oid="9yvfir7">
                                <button
                                    className="px-8 py-4 bg-blue-600 text-white rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
                                    data-oid="kv_cfeu"
                                >
                                    观看产品演示
                                </button>
                                <button
                                    className="px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-lg text-lg font-semibold hover:bg-blue-50 transition-colors"
                                    data-oid="xfd4vgr"
                                >
                                    下载解决方案
                                </button>
                            </div>
                        </div>
                        <div className="relative" data-oid="1g.vs3r">
                            <div
                                className="bg-white rounded-2xl shadow-2xl p-8 border border-blue-100"
                                data-oid="6g4_gy:"
                            >
                                <div
                                    className="flex items-center justify-between mb-6"
                                    data-oid=":8o42iq"
                                >
                                    <h3
                                        className="text-lg font-semibold text-gray-800"
                                        data-oid="jcr7adg"
                                    >
                                        UDI管理控制台
                                    </h3>
                                    <div className="flex space-x-2" data-oid="ggh35s0">
                                        <div
                                            className="w-3 h-3 bg-red-400 rounded-full"
                                            data-oid="ecst21g"
                                        ></div>
                                        <div
                                            className="w-3 h-3 bg-yellow-400 rounded-full"
                                            data-oid="r0:wsyw"
                                        ></div>
                                        <div
                                            className="w-3 h-3 bg-green-400 rounded-full"
                                            data-oid="s3yvgwp"
                                        ></div>
                                    </div>
                                </div>
                                <div className="space-y-4" data-oid="jagosk9">
                                    <div
                                        className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200"
                                        data-oid="2026fd5"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="xhg717j">
                                            药监局数据库连接
                                        </span>
                                        <span
                                            className="text-green-600 font-semibold"
                                            data-oid="8j8l19z"
                                        >
                                            ✓ 已连接
                                        </span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200"
                                        data-oid="2hgbm5_"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="alhlf28">
                                            GS1标准兼容
                                        </span>
                                        <span
                                            className="text-blue-600 font-semibold"
                                            data-oid="c4f:z7n"
                                        >
                                            ✓ 已验证
                                        </span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200"
                                        data-oid="txw09ts"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="4b-6.dn">
                                            实时追溯监控
                                        </span>
                                        <span
                                            className="text-gray-600 font-semibold"
                                            data-oid="1ty0lkm"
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
                <section id="features" className="py-20 bg-white" data-oid="5_d7.oy">
                    <div className="max-w-7xl mx-auto px-6" data-oid="i2hq5dv">
                        <div className="text-center mb-16" data-oid="op4_iwf">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-4"
                                data-oid="gdsh66z"
                            >
                                UDI全流程功能展示
                            </h2>
                            <p className="text-xl text-gray-600" data-oid="qawmfon">
                                从申报到追溯，全链路数字化管理
                            </p>
                        </div>

                        <div
                            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
                            data-oid="u4u8i96"
                        >
                            {memoizedFeatures.map((feature, index) => (
                                <div
                                    key={feature.id}
                                    className="group cursor-pointer"
                                    data-oid=":nh3j1j"
                                >
                                    <div
                                        className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl border border-blue-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                                        data-oid="xvhbb24"
                                    >
                                        <div className="text-4xl mb-4" data-oid="pnu8oq4">
                                            {feature.icon}
                                        </div>
                                        <h3
                                            className="text-xl font-semibold text-gray-900 mb-3"
                                            data-oid="rt4mosa"
                                        >
                                            {feature.title}
                                        </h3>
                                        <p className="text-gray-600 mb-4" data-oid="sck_tii">
                                            {feature.description}
                                        </p>
                                        <div
                                            className="bg-green-100 text-green-800 text-sm font-medium px-3 py-2 rounded-lg"
                                            data-oid="38xuy3a"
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

            {/* Solutions Section */}
            {showSecondaryContent && (
                <section
                    id="solutions"
                    className="py-20 bg-gradient-to-r from-blue-50 to-indigo-50"
                    data-oid="4z_au8m"
                >
                    <div className="max-w-7xl mx-auto px-6" data-oid="fzyf0do">
                        <div className="text-center mb-16" data-oid="esawf:g">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-4"
                                data-oid="_t5ualo"
                            >
                                行业解决方案
                            </h2>
                            <p className="text-xl text-gray-600" data-oid="m:md-nx">
                                针对高风险医疗器械的专业化管理
                            </p>
                        </div>

                        <div className="grid lg:grid-cols-2 gap-8" data-oid="4nf2pa8">
                            {solutions.map((solution, index) => (
                                <div
                                    key={index}
                                    className="bg-white rounded-2xl p-8 shadow-lg border border-blue-100"
                                    data-oid="xfys5oi"
                                >
                                    <h3
                                        className="text-2xl font-semibold text-gray-900 mb-4"
                                        data-oid="5m44nhd"
                                    >
                                        {solution.title}
                                    </h3>
                                    <p className="text-gray-600 mb-6" data-oid="6jx11sn">
                                        {solution.description}
                                    </p>
                                    <div className="flex flex-wrap gap-2" data-oid="28t:93g">
                                        {solution.features.map((feature, idx) => (
                                            <span
                                                key={idx}
                                                className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                                                data-oid=":tj_vfl"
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
            <section id="compliance" className="py-20 bg-white" data-oid="s2fklpd">
                <div className="max-w-7xl mx-auto px-6" data-oid="tokygob">
                    <div className="grid lg:grid-cols-2 gap-12 items-center" data-oid="md:.3pa">
                        <div data-oid="5mg7hi8">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-6"
                                data-oid="yhiey.5"
                            >
                                合规指南与政策支持
                            </h2>
                            <div className="space-y-6" data-oid="r02.9tr">
                                <div className="flex items-start space-x-4" data-oid="dnxsryl">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="cr_1l46"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="xi49a:q"
                                        >
                                            1
                                        </span>
                                    </div>
                                    <div data-oid="dwycn_z">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="a.yk36d"
                                        >
                                            国家药监局2025年新规
                                        </h3>
                                        <p className="text-gray-600" data-oid="1rr63ro">
                                            实时更新政策动态，确保合规管理
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4" data-oid="nhb7ruc">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="hzb5vty"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="wj7x8st"
                                        >
                                            2
                                        </span>
                                    </div>
                                    <div data-oid="th5g9el">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="5.m.fi9"
                                        >
                                            GS1编码规则
                                        </h3>
                                        <p className="text-gray-600" data-oid="i2rhavz">
                                            中国93%器械企业采用的标准化编码
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4" data-oid="ve_th7x">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="dltz81j"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="4.m3qt2"
                                        >
                                            3
                                        </span>
                                    </div>
                                    <div data-oid="9da4yd2">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="p8hi2sz"
                                        >
                                            数据库操作指南
                                        </h3>
                                        <p className="text-gray-600" data-oid="k4tmsbb">
                                            详细的API对接文档和操作手册
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div
                            className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-8"
                            data-oid="1p_nx3r"
                        >
                            <h3
                                className="text-xl font-semibold text-gray-900 mb-6"
                                data-oid="3q-af2w"
                            >
                                免费资源下载
                            </h3>
                            <div className="space-y-4" data-oid="l6h6k1a">
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="c:8zcl9"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="lkyzdx."
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="916.crj"
                                        >
                                            药监局UDI数据库对接指南
                                        </span>
                                        <span className="text-blue-600" data-oid="gbc1wqm">
                                            📄
                                        </span>
                                    </div>
                                </div>
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="rnkd5m:"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid=".ffxa9_"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid=":ga3vm."
                                        >
                                            GS1赋码操作手册
                                        </span>
                                        <span className="text-blue-600" data-oid="5_:qm7_">
                                            📄
                                        </span>
                                    </div>
                                </div>
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="krgc680"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="jkfhpwb"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="leh-v-2"
                                        >
                                            2025年UDI新规解读
                                        </span>
                                        <span className="text-blue-600" data-oid="epnycjs">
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
            <section id="cases" className="py-20 bg-gray-50" data-oid="5wqupjy">
                <div className="max-w-7xl mx-auto px-6" data-oid="fsq..8t">
                    <div className="text-center mb-16" data-oid="67exzvm">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4" data-oid="csgp2rg">
                            客户成功案例
                        </h2>
                        <p className="text-xl text-gray-600" data-oid="7jt:j-k">
                            真实数据展示管理效率提升
                        </p>
                    </div>

                    <div
                        className="bg-white rounded-2xl shadow-xl p-8 border border-blue-100"
                        data-oid="lw-i2o9"
                    >
                        <div className="grid lg:grid-cols-3 gap-8" data-oid="_fe0sy-">
                            <div className="text-center" data-oid="ff382m-">
                                <div
                                    className="text-4xl font-bold text-blue-600 mb-2"
                                    data-oid=":v.bpp_"
                                >
                                    72小时 → 4小时
                                </div>
                                <p className="text-gray-600" data-oid="haa4ssb">
                                    召回响应时间大幅缩短
                                </p>
                            </div>
                            <div className="text-center" data-oid="d3htve1">
                                <div
                                    className="text-4xl font-bold text-green-600 mb-2"
                                    data-oid=":30vlei"
                                >
                                    50%
                                </div>
                                <p className="text-gray-600" data-oid="ft5uwux">
                                    注册效率提升
                                </p>
                            </div>
                            <div className="text-center" data-oid="50o2p2h">
                                <div
                                    className="text-4xl font-bold text-purple-600 mb-2"
                                    data-oid="y_i8za:"
                                >
                                    70%
                                </div>
                                <p className="text-gray-600" data-oid="-rr99lw">
                                    人工审核减少
                                </p>
                            </div>
                        </div>
                        <div className="mt-8 p-6 bg-blue-50 rounded-xl" data-oid="h7db2i4">
                            <p className="text-gray-700 italic text-center" data-oid="qzucitn">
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
                data-oid="nj0jxw5"
            >
                <div className="max-w-4xl mx-auto text-center px-6" data-oid="b9i-zfd">
                    <h2 className="text-4xl font-bold text-white mb-6" data-oid="hjas6gs">
                        开启您的UDI合规管理之旅
                    </h2>
                    <p className="text-xl text-blue-100 mb-8" data-oid="l0vxrj9">
                        专业技术支持，助您快速实现合规管理目标
                    </p>
                    <div
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                        data-oid=":-lmeko"
                    >
                        <button
                            className="px-8 py-4 bg-white text-blue-600 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg"
                            data-oid="57sf6th"
                        >
                            免费试用30天
                        </button>
                        <button
                            className="px-8 py-4 border-2 border-white text-white rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
                            data-oid="k26cr8q"
                        >
                            预约专家咨询
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12" data-oid="xpsebzl">
                <div className="max-w-7xl mx-auto px-6" data-oid="d41_syr">
                    <div className="grid md:grid-cols-4 gap-8" data-oid=".s5spja">
                        <div data-oid="s6jdagf">
                            <div className="flex items-center space-x-3 mb-4" data-oid="8o:z230">
                                <Image
                                    src="/logo.png"
                                    alt="南通灵西智码科技有限公司"
                                    width={32}
                                    height={32}
                                    className="w-8 h-8"
                                    data-oid="iahsul:"
                                />

                                <span className="text-lg font-semibold" data-oid="1y6rwph">
                                    南通灵西智码科技有限公司
                                </span>
                            </div>
                            <p className="text-gray-400" data-oid="d9_t25g">
                                南通灵西智码科技有限公司 - 全链路UDI合规管理解决方案提供商
                            </p>
                        </div>
                        <div data-oid="7eo4rky">
                            <h3 className="font-semibold mb-4" data-oid="aei:oc8">
                                产品功能
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="0hv8txv">
                                <li data-oid="c4itccf">UDI申报管理</li>
                                <li data-oid="-c4shzi">多级包装管理</li>
                                <li data-oid="6zfawtf">PDA移动应用</li>
                                <li data-oid="j6aunk.">全流程追溯</li>
                            </ul>
                        </div>
                        <div data-oid="p5x.9.t">
                            <h3 className="font-semibold mb-4" data-oid="j1mgp3h">
                                解决方案
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="r90-90y">
                                <li data-oid="6-_pza4">植入类高值耗材</li>
                                <li data-oid="boe5xj3">冷链医疗器械</li>
                                <li data-oid="yaxih8u">三甲医院管理</li>
                                <li data-oid="dahzqtg">生产企业合规</li>
                            </ul>
                        </div>
                        <div data-oid="wtyh2wf">
                            <h3 className="font-semibold mb-4" data-oid="ry9chqz">
                                联系我们
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="ab.kiua">
                                <li data-oid="umns9.x">技术支持热线</li>
                                <li data-oid="e6fp6vw">在线客服咨询</li>
                                <li data-oid="smdnxeh">邮件：support@udi.com</li>
                                <li data-oid="yy942xm">微信：UDI专家</li>
                            </ul>
                        </div>
                    </div>
                    <div
                        className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400"
                        data-oid="5u49-ul"
                    >
                        <p data-oid="-ln_eoi">
                            © 2025 南通灵西智码科技有限公司. 保留所有权利. | 隐私政策 | 服务条款
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
