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
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white" data-oid="9dx.kym">
            {/* Header */}
            <header className="bg-white shadow-sm border-b border-blue-100" data-oid="xahasuk">
                <div className="max-w-7xl mx-auto px-6 py-4" data-oid="5sfuavv">
                    <nav className="flex justify-between items-center" data-oid=".3-qrln">
                        <div className="flex items-center space-x-3" data-oid="qs_vfe_">
                            <Image
                                src="/logo.png"
                                alt="南通灵西智码科技有限公司"
                                width={40}
                                height={40}
                                className="w-10 h-10"
                                data-oid="5:jp.ir"
                            />

                            <span
                                className="text-xl font-semibold text-gray-800"
                                data-oid="2mk-kcd"
                            >
                                南通灵西智码科技有限公司
                            </span>
                        </div>
                        <div className="hidden md:flex space-x-8" data-oid="71-h:_5">
                            <a
                                href="#features"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="wn8d677"
                            >
                                产品功能
                            </a>
                            <a
                                href="#solutions"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="dedhz:1"
                            >
                                解决方案
                            </a>
                            <a
                                href="#compliance"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="ls9xx.t"
                            >
                                合规指南
                            </a>
                            <a
                                href="#cases"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="gsmw.25"
                            >
                                客户案例
                            </a>
                        </div>
                        <div className="flex space-x-4" data-oid="ypqzhm-">
                            <button
                                className="px-4 py-2 text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
                                data-oid="yum_br1"
                            >
                                免费试用
                            </button>
                            <button
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                                data-oid="w.enmm7"
                            >
                                立即咨询
                            </button>
                        </div>
                    </nav>
                </div>
            </header>

            {/* Hero Section */}
            <section className="py-20 px-6" data-oid="ph.56gv">
                <div className="max-w-7xl mx-auto" data-oid="jg7_47j">
                    <div className="grid lg:grid-cols-2 gap-12 items-center" data-oid="py8g2kb">
                        <div
                            className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                            data-oid="eo9:f3r"
                        >
                            <div
                                className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium mb-6"
                                data-oid="38rn1ua"
                            >
                                🎯 与国家药监局数据库无缝对接
                            </div>
                            <h1
                                className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6"
                                data-oid="6n6c0t3"
                            >
                                全链路UDI
                                <span className="text-blue-600" data-oid="aivzr75">
                                    合规管理
                                </span>
                                专家系统
                            </h1>
                            <p
                                className="text-xl text-gray-600 mb-8 leading-relaxed"
                                data-oid="bbsnj30"
                            >
                                支持申报/下载DI数据，GS1标准兼容，全流程追溯能力，
                                与PDA硬件协同优势，助力医疗器械企业实现合规管理
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4" data-oid="1:2uhe5">
                                <button
                                    className="px-8 py-4 bg-blue-600 text-white rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
                                    data-oid="15_mdr:"
                                >
                                    观看产品演示
                                </button>
                                <button
                                    className="px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-lg text-lg font-semibold hover:bg-blue-50 transition-colors"
                                    data-oid="43jnjvv"
                                >
                                    下载解决方案
                                </button>
                            </div>
                        </div>
                        <div className="relative" data-oid="luv-6it">
                            <div
                                className="bg-white rounded-2xl shadow-2xl p-8 border border-blue-100"
                                data-oid="5.b-1b4"
                            >
                                <div
                                    className="flex items-center justify-between mb-6"
                                    data-oid="p4xh-k6"
                                >
                                    <h3
                                        className="text-lg font-semibold text-gray-800"
                                        data-oid="iq6d329"
                                    >
                                        UDI管理控制台
                                    </h3>
                                    <div className="flex space-x-2" data-oid="o2831ff">
                                        <div
                                            className="w-3 h-3 bg-red-400 rounded-full"
                                            data-oid="w6:d968"
                                        ></div>
                                        <div
                                            className="w-3 h-3 bg-yellow-400 rounded-full"
                                            data-oid="gjhugv_"
                                        ></div>
                                        <div
                                            className="w-3 h-3 bg-green-400 rounded-full"
                                            data-oid="2mylo4p"
                                        ></div>
                                    </div>
                                </div>
                                <div className="space-y-4" data-oid="-31lnrt">
                                    <div
                                        className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200"
                                        data-oid=":qw6.le"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="vc0i15t">
                                            药监局数据库连接
                                        </span>
                                        <span
                                            className="text-green-600 font-semibold"
                                            data-oid="goepz:y"
                                        >
                                            ✓ 已连接
                                        </span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200"
                                        data-oid="i0gf617"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="qijdbcf">
                                            GS1标准兼容
                                        </span>
                                        <span
                                            className="text-blue-600 font-semibold"
                                            data-oid="8mg2elq"
                                        >
                                            ✓ 已验证
                                        </span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200"
                                        data-oid="kkhf7aw"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="0pu8ky_">
                                            实时追溯监控
                                        </span>
                                        <span
                                            className="text-gray-600 font-semibold"
                                            data-oid="-uqkocf"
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
            <section id="features" className="py-20 bg-white" data-oid="krtxc6x">
                <div className="max-w-7xl mx-auto px-6" data-oid="1xh:t5c">
                    <div className="text-center mb-16" data-oid="7idt4.0">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4" data-oid="rhvtou0">
                            UDI全流程功能展示
                        </h2>
                        <p className="text-xl text-gray-600" data-oid="1d8-6rh">
                            从申报到追溯，全链路数字化管理
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8" data-oid="l9oen20">
                        {features.map((feature, index) => (
                            <div
                                key={feature.id}
                                className="group cursor-pointer"
                                data-oid="z0zms4z"
                            >
                                <div
                                    className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl border border-blue-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                                    data-oid="8qg:cdh"
                                >
                                    <div className="text-4xl mb-4" data-oid="flrgqr0">
                                        {feature.icon}
                                    </div>
                                    <h3
                                        className="text-xl font-semibold text-gray-900 mb-3"
                                        data-oid="v3wz0:h"
                                    >
                                        {feature.title}
                                    </h3>
                                    <p className="text-gray-600 mb-4" data-oid="gmo49ov">
                                        {feature.description}
                                    </p>
                                    <div
                                        className="bg-green-100 text-green-800 text-sm font-medium px-3 py-2 rounded-lg"
                                        data-oid="zx5d2o."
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
                data-oid="k:4i04n"
            >
                <div className="max-w-7xl mx-auto px-6" data-oid="jfmwhi5">
                    <div className="text-center mb-16" data-oid="zwctmyz">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4" data-oid="38eqvq4">
                            行业解决方案
                        </h2>
                        <p className="text-xl text-gray-600" data-oid="o64d3o0">
                            针对高风险医疗器械的专业化管理
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-8" data-oid="e-3peax">
                        {solutions.map((solution, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-2xl p-8 shadow-lg border border-blue-100"
                                data-oid="9xor0rv"
                            >
                                <h3
                                    className="text-2xl font-semibold text-gray-900 mb-4"
                                    data-oid="hn_:4tt"
                                >
                                    {solution.title}
                                </h3>
                                <p className="text-gray-600 mb-6" data-oid=":sxwvh:">
                                    {solution.description}
                                </p>
                                <div className="flex flex-wrap gap-2" data-oid="q61awt4">
                                    {solution.features.map((feature, idx) => (
                                        <span
                                            key={idx}
                                            className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                                            data-oid="xb28i-z"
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
            <section id="compliance" className="py-20 bg-white" data-oid="2dm7qo3">
                <div className="max-w-7xl mx-auto px-6" data-oid=".cqtxsg">
                    <div className="grid lg:grid-cols-2 gap-12 items-center" data-oid="w0u1v3z">
                        <div data-oid="9j7c2cs">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-6"
                                data-oid="wqgwlie"
                            >
                                合规指南与政策支持
                            </h2>
                            <div className="space-y-6" data-oid="394jmb5">
                                <div className="flex items-start space-x-4" data-oid="5.akp4j">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="qc048-9"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid=".5ru113"
                                        >
                                            1
                                        </span>
                                    </div>
                                    <div data-oid="y6t3o:5">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="aes-fyx"
                                        >
                                            国家药监局2025年新规
                                        </h3>
                                        <p className="text-gray-600" data-oid="6.uf1b9">
                                            实时更新政策动态，确保合规管理
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4" data-oid="xuda_:9">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="10lqc82"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="g.v9keg"
                                        >
                                            2
                                        </span>
                                    </div>
                                    <div data-oid="-i12z18">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="qd0ryj8"
                                        >
                                            GS1编码规则
                                        </h3>
                                        <p className="text-gray-600" data-oid="q2r_clh">
                                            中国93%器械企业采用的标准化编码
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4" data-oid="8yu70pk">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="p9lt1zq"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="5jsicss"
                                        >
                                            3
                                        </span>
                                    </div>
                                    <div data-oid="s_0.j32">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="q:rbyci"
                                        >
                                            数据库操作指南
                                        </h3>
                                        <p className="text-gray-600" data-oid="r4dcd67">
                                            详细的API对接文档和操作手册
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div
                            className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-8"
                            data-oid="89md5me"
                        >
                            <h3
                                className="text-xl font-semibold text-gray-900 mb-6"
                                data-oid="4-v779a"
                            >
                                免费资源下载
                            </h3>
                            <div className="space-y-4" data-oid="sfh:dkx">
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="mdn.ag8"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="f:qw-3e"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="xeodz09"
                                        >
                                            药监局UDI数据库对接指南
                                        </span>
                                        <span className="text-blue-600" data-oid="90l12ws">
                                            📄
                                        </span>
                                    </div>
                                </div>
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="nkfmzva"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="yd7sezw"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="dn-mi1w"
                                        >
                                            GS1赋码操作手册
                                        </span>
                                        <span className="text-blue-600" data-oid="kqxp.ah">
                                            📄
                                        </span>
                                    </div>
                                </div>
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="kc_3d6m"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="qanmc_:"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="1qiwb3i"
                                        >
                                            2025年UDI新规解读
                                        </span>
                                        <span className="text-blue-600" data-oid="9xsn5vu">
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
            <section id="cases" className="py-20 bg-gray-50" data-oid="_wud5xi">
                <div className="max-w-7xl mx-auto px-6" data-oid="x2jiomr">
                    <div className="text-center mb-16" data-oid="tgnsocg">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4" data-oid=".7:e3tt">
                            客户成功案例
                        </h2>
                        <p className="text-xl text-gray-600" data-oid="i:_1rkg">
                            真实数据展示管理效率提升
                        </p>
                    </div>

                    <div
                        className="bg-white rounded-2xl shadow-xl p-8 border border-blue-100"
                        data-oid="xhq2l3e"
                    >
                        <div className="grid lg:grid-cols-3 gap-8" data-oid=":s8:f-b">
                            <div className="text-center" data-oid="2evs-ve">
                                <div
                                    className="text-4xl font-bold text-blue-600 mb-2"
                                    data-oid="nof__d:"
                                >
                                    72小时 → 4小时
                                </div>
                                <p className="text-gray-600" data-oid="oywa2ex">
                                    召回响应时间大幅缩短
                                </p>
                            </div>
                            <div className="text-center" data-oid="zqmwbyp">
                                <div
                                    className="text-4xl font-bold text-green-600 mb-2"
                                    data-oid="sur98.0"
                                >
                                    50%
                                </div>
                                <p className="text-gray-600" data-oid="a6h.cy8">
                                    注册效率提升
                                </p>
                            </div>
                            <div className="text-center" data-oid="ysala4m">
                                <div
                                    className="text-4xl font-bold text-purple-600 mb-2"
                                    data-oid="s1xj.cx"
                                >
                                    70%
                                </div>
                                <p className="text-gray-600" data-oid="_6czp2l">
                                    人工审核减少
                                </p>
                            </div>
                        </div>
                        <div className="mt-8 p-6 bg-blue-50 rounded-xl" data-oid="vz937fx">
                            <p className="text-gray-700 italic text-center" data-oid="oxny51x">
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
                data-oid="t_zun.5"
            >
                <div className="max-w-4xl mx-auto text-center px-6" data-oid="su0cm:p">
                    <h2 className="text-4xl font-bold text-white mb-6" data-oid="68.cxe2">
                        开启您的UDI合规管理之旅
                    </h2>
                    <p className="text-xl text-blue-100 mb-8" data-oid="l11ulto">
                        专业技术支持，助您快速实现合规管理目标
                    </p>
                    <div
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                        data-oid="k-tc.pc"
                    >
                        <button
                            className="px-8 py-4 bg-white text-blue-600 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg"
                            data-oid="dd0b428"
                        >
                            免费试用30天
                        </button>
                        <button
                            className="px-8 py-4 border-2 border-white text-white rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
                            data-oid="hhilswr"
                        >
                            预约专家咨询
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12" data-oid="04n38x-">
                <div className="max-w-7xl mx-auto px-6" data-oid="6ay770k">
                    <div className="grid md:grid-cols-4 gap-8" data-oid="dp-x:4:">
                        <div data-oid="ylxv7er">
                            <div className="flex items-center space-x-3 mb-4" data-oid="m1ls1b9">
                                <Image
                                    src="/logo.png"
                                    alt="南通灵西智码科技有限公司"
                                    width={32}
                                    height={32}
                                    className="w-8 h-8"
                                    data-oid="e9zrl6n"
                                />

                                <span className="text-lg font-semibold" data-oid="v9cnknb">
                                    南通灵西智码科技有限公司
                                </span>
                            </div>
                            <p className="text-gray-400" data-oid="lo4x174">
                                南通灵西智码科技有限公司 - 全链路UDI合规管理解决方案提供商
                            </p>
                        </div>
                        <div data-oid=":247lj1">
                            <h3 className="font-semibold mb-4" data-oid="u4__0yb">
                                产品功能
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="n4.lhc_">
                                <li data-oid="0ji.ge6">UDI申报管理</li>
                                <li data-oid="azyrkse">多级包装管理</li>
                                <li data-oid="80ic95d">PDA移动应用</li>
                                <li data-oid="9:o-pyc">全流程追溯</li>
                            </ul>
                        </div>
                        <div data-oid="oxnzu.k">
                            <h3 className="font-semibold mb-4" data-oid="td1:86i">
                                解决方案
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="qsa.tjd">
                                <li data-oid="pwnerh_">植入类高值耗材</li>
                                <li data-oid="lym29y1">冷链医疗器械</li>
                                <li data-oid="mbv2mq9">三甲医院管理</li>
                                <li data-oid="v0npqqg">生产企业合规</li>
                            </ul>
                        </div>
                        <div data-oid="tpddch5">
                            <h3 className="font-semibold mb-4" data-oid="6bkp:vm">
                                联系我们
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="ax2esdh">
                                <li data-oid="o5crivq">技术支持热线</li>
                                <li data-oid="1t1lttt">在线客服咨询</li>
                                <li data-oid=":dy.7iz">邮件：support@udi.com</li>
                                <li data-oid="wr7ag86">微信：UDI专家</li>
                            </ul>
                        </div>
                    </div>
                    <div
                        className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400"
                        data-oid="_dhx4w_"
                    >
                        <p data-oid="w8d9wr4">
                            © 2025 南通灵西智码科技有限公司. 保留所有权利. | 隐私政策 | 服务条款
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
