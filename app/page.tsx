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
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white" data-oid="zxr_nt7">
            {/* Header */}
            <header className="bg-white shadow-sm border-b border-blue-100" data-oid="puhtwaw">
                <div className="max-w-7xl mx-auto px-6 py-4" data-oid="vg-ncvr">
                    <nav className="flex justify-between items-center" data-oid="19wmuol">
                        <div className="flex items-center space-x-3" data-oid="nzsnplr">
                            <Image
                                src="/logo.png"
                                alt="南通灵西智码科技有限公司"
                                width={40}
                                height={40}
                                className="w-10 h-10"
                                data-oid="waiekd1"
                            />

                            <span
                                className="text-xl font-semibold text-gray-800"
                                data-oid="faejrv8"
                            >
                                南通灵西智码科技有限公司
                            </span>
                        </div>
                        <div className="hidden md:flex space-x-8" data-oid="bp0tn0a">
                            <a
                                href="#features"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="l9-2ela"
                            >
                                产品功能
                            </a>
                            <a
                                href="#solutions"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="sehy3e6"
                            >
                                解决方案
                            </a>
                            <a
                                href="#compliance"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="4ehyz9y"
                            >
                                合规指南
                            </a>
                            <a
                                href="#cases"
                                className="text-gray-600 hover:text-blue-600 transition-colors"
                                data-oid="4jl3br8"
                            >
                                客户案例
                            </a>
                        </div>
                        <div className="flex space-x-4" data-oid="a-qft6w">
                            <button
                                className="px-4 py-2 text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
                                data-oid="h976px-"
                            >
                                免费试用
                            </button>
                            <button
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                                data-oid="q4ftb5a"
                            >
                                立即咨询
                            </button>
                        </div>
                    </nav>
                </div>
            </header>

            {/* Hero Section */}
            <section className="py-20 px-6" data-oid="uc_jl9j">
                <div className="max-w-7xl mx-auto" data-oid="ya:gu.b">
                    <div className="grid lg:grid-cols-2 gap-12 items-center" data-oid="lybeubr">
                        <div
                            className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                            data-oid="97xnj0d"
                        >
                            <div
                                className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium mb-6"
                                data-oid="iq-ey0h"
                            >
                                🎯 与国家药监局数据库无缝对接
                            </div>
                            <h1
                                className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6"
                                data-oid="_u4:.dg"
                            >
                                全链路UDI
                                <span className="text-blue-600" data-oid="1y.26u9">
                                    合规管理
                                </span>
                                专家系统
                            </h1>
                            <p
                                className="text-xl text-gray-600 mb-8 leading-relaxed"
                                data-oid="1zrp3rm"
                            >
                                支持申报/下载DI数据，GS1标准兼容，全流程追溯能力，
                                与PDA硬件协同优势，助力医疗器械企业实现合规管理
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4" data-oid="xv3.wng">
                                <button
                                    className="px-8 py-4 bg-blue-600 text-white rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
                                    data-oid="0aqic8h"
                                >
                                    观看产品演示
                                </button>
                                <button
                                    className="px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-lg text-lg font-semibold hover:bg-blue-50 transition-colors"
                                    data-oid="4w38sfy"
                                >
                                    下载解决方案
                                </button>
                            </div>
                        </div>
                        <div className="relative" data-oid="in5czrj">
                            <div
                                className="bg-white rounded-2xl shadow-2xl p-8 border border-blue-100"
                                data-oid="5fk85nc"
                            >
                                <div
                                    className="flex items-center justify-between mb-6"
                                    data-oid="5ygvc64"
                                >
                                    <h3
                                        className="text-lg font-semibold text-gray-800"
                                        data-oid="dytz3pw"
                                    >
                                        UDI管理控制台
                                    </h3>
                                    <div className="flex space-x-2" data-oid="lj8y:g0">
                                        <div
                                            className="w-3 h-3 bg-red-400 rounded-full"
                                            data-oid="jba7gtx"
                                        ></div>
                                        <div
                                            className="w-3 h-3 bg-yellow-400 rounded-full"
                                            data-oid="kax34-o"
                                        ></div>
                                        <div
                                            className="w-3 h-3 bg-green-400 rounded-full"
                                            data-oid="vdj3o_n"
                                        ></div>
                                    </div>
                                </div>
                                <div className="space-y-4" data-oid="mzxc_t8">
                                    <div
                                        className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200"
                                        data-oid="nonh4-g"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="nmt5.kg">
                                            药监局数据库连接
                                        </span>
                                        <span
                                            className="text-green-600 font-semibold"
                                            data-oid=".d:v_sd"
                                        >
                                            ✓ 已连接
                                        </span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200"
                                        data-oid="im.ozpp"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="blp8zrz">
                                            GS1标准兼容
                                        </span>
                                        <span
                                            className="text-blue-600 font-semibold"
                                            data-oid="r92vc_v"
                                        >
                                            ✓ 已验证
                                        </span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200"
                                        data-oid="t7o90:z"
                                    >
                                        <span className="text-sm text-gray-700" data-oid="70yr56f">
                                            实时追溯监控
                                        </span>
                                        <span
                                            className="text-gray-600 font-semibold"
                                            data-oid="8etbdw8"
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
                <section id="features" className="py-20 bg-white" data-oid="k3i3dvo">
                    <div className="max-w-7xl mx-auto px-6" data-oid="rfsym15">
                        <div className="text-center mb-16" data-oid=".-_q044">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-4"
                                data-oid="qtmxlsn"
                            >
                                UDI全流程功能展示
                            </h2>
                            <p className="text-xl text-gray-600" data-oid="9mr.g_:">
                                从申报到追溯，全链路数字化管理
                            </p>
                        </div>

                        <div
                            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
                            data-oid="a59q_hn"
                        >
                            {memoizedFeatures.map((feature, index) => (
                                <div
                                    key={feature.id}
                                    className="group cursor-pointer"
                                    data-oid="0bq19:1"
                                >
                                    <div
                                        className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl border border-blue-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                                        data-oid="o7h-j-d"
                                    >
                                        <div className="text-4xl mb-4" data-oid="8q1emd.">
                                            {feature.icon}
                                        </div>
                                        <h3
                                            className="text-xl font-semibold text-gray-900 mb-3"
                                            data-oid=":tgs-ci"
                                        >
                                            {feature.title}
                                        </h3>
                                        <p className="text-gray-600 mb-4" data-oid="79pa20:">
                                            {feature.description}
                                        </p>
                                        <div
                                            className="bg-green-100 text-green-800 text-sm font-medium px-3 py-2 rounded-lg"
                                            data-oid="-jd7au4"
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
                    data-oid="_bakfyq"
                >
                    <div className="max-w-7xl mx-auto px-6" data-oid="2ntcggg">
                        <div className="text-center mb-16" data-oid=".6p___5">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-4"
                                data-oid="x8:2-6-"
                            >
                                行业解决方案
                            </h2>
                            <p className="text-xl text-gray-600" data-oid="j-gl9g4">
                                针对高风险医疗器械的专业化管理
                            </p>
                        </div>

                        <div className="grid lg:grid-cols-2 gap-8" data-oid="puefcms">
                            {solutions.map((solution, index) => (
                                <div
                                    key={index}
                                    className="bg-white rounded-2xl p-8 shadow-lg border border-blue-100"
                                    data-oid="8qq1:2h"
                                >
                                    <h3
                                        className="text-2xl font-semibold text-gray-900 mb-4"
                                        data-oid="0-:sm52"
                                    >
                                        {solution.title}
                                    </h3>
                                    <p className="text-gray-600 mb-6" data-oid="j4uu6bj">
                                        {solution.description}
                                    </p>
                                    <div className="flex flex-wrap gap-2" data-oid="aq2gn3:">
                                        {solution.features.map((feature, idx) => (
                                            <span
                                                key={idx}
                                                className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                                                data-oid="mc17xwl"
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
            <section id="compliance" className="py-20 bg-white" data-oid="e59y9fk">
                <div className="max-w-7xl mx-auto px-6" data-oid="7zqvf0t">
                    <div className="grid lg:grid-cols-2 gap-12 items-center" data-oid="rbc.fcz">
                        <div data-oid="pru8ril">
                            <h2
                                className="text-4xl font-bold text-gray-900 mb-6"
                                data-oid="312gkeg"
                            >
                                合规指南与政策支持
                            </h2>
                            <div className="space-y-6" data-oid="187gox0">
                                <div className="flex items-start space-x-4" data-oid="2qci4hg">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="5zz.4e3"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="mn-2vup"
                                        >
                                            1
                                        </span>
                                    </div>
                                    <div data-oid="l40ixe6">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="52cabe:"
                                        >
                                            国家药监局2025年新规
                                        </h3>
                                        <p className="text-gray-600" data-oid="4cx:ivr">
                                            实时更新政策动态，确保合规管理
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4" data-oid="uf5m8l1">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="7k17hy3"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="ca7w0d5"
                                        >
                                            2
                                        </span>
                                    </div>
                                    <div data-oid="xfe9gyd">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="3nnkexn"
                                        >
                                            GS1编码规则
                                        </h3>
                                        <p className="text-gray-600" data-oid="5m:zrns">
                                            中国93%器械企业采用的标准化编码
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4" data-oid="r-n_und">
                                    <div
                                        className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0"
                                        data-oid="ke_8u4y"
                                    >
                                        <span
                                            className="text-white text-sm font-bold"
                                            data-oid="im.ondw"
                                        >
                                            3
                                        </span>
                                    </div>
                                    <div data-oid="cn8qm8k">
                                        <h3
                                            className="text-lg font-semibold text-gray-900 mb-2"
                                            data-oid="9jwtva9"
                                        >
                                            数据库操作指南
                                        </h3>
                                        <p className="text-gray-600" data-oid="85f:i0n">
                                            详细的API对接文档和操作手册
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div
                            className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-8"
                            data-oid="_b0xa4d"
                        >
                            <h3
                                className="text-xl font-semibold text-gray-900 mb-6"
                                data-oid="kr9no27"
                            >
                                免费资源下载
                            </h3>
                            <div className="space-y-4" data-oid="bi0ab.3">
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="kbr_r_w"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="3mimvd_"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="wlr7b_5"
                                        >
                                            药监局UDI数据库对接指南
                                        </span>
                                        <span className="text-blue-600" data-oid="ntt.klw">
                                            📄
                                        </span>
                                    </div>
                                </div>
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="cvp6tbd"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="y2:p.nk"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid="sm6jq-2"
                                        >
                                            GS1赋码操作手册
                                        </span>
                                        <span className="text-blue-600" data-oid="hk4zwk8">
                                            📄
                                        </span>
                                    </div>
                                </div>
                                <div
                                    className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="wnx-brs"
                                >
                                    <div
                                        className="flex items-center justify-between"
                                        data-oid="_5p4s9b"
                                    >
                                        <span
                                            className="font-medium text-gray-900"
                                            data-oid=".pd497b"
                                        >
                                            2025年UDI新规解读
                                        </span>
                                        <span className="text-blue-600" data-oid=":mthwvd">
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
            <section id="cases" className="py-20 bg-gray-50" data-oid="n8w00y1">
                <div className="max-w-7xl mx-auto px-6" data-oid="dcmn11u">
                    <div className="text-center mb-16" data-oid="cwiqu:9">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4" data-oid="lxk9uw.">
                            客户成功案例
                        </h2>
                        <p className="text-xl text-gray-600" data-oid="0al7fyv">
                            真实数据展示管理效率提升
                        </p>
                    </div>

                    <div
                        className="bg-white rounded-2xl shadow-xl p-8 border border-blue-100"
                        data-oid="gmkw38o"
                    >
                        <div className="grid lg:grid-cols-3 gap-8" data-oid="f:lr591">
                            <div className="text-center" data-oid="-el2kuu">
                                <div
                                    className="text-4xl font-bold text-blue-600 mb-2"
                                    data-oid="0x01y3a"
                                >
                                    72小时 → 4小时
                                </div>
                                <p className="text-gray-600" data-oid="3kg5t-0">
                                    召回响应时间大幅缩短
                                </p>
                            </div>
                            <div className="text-center" data-oid="thahtss">
                                <div
                                    className="text-4xl font-bold text-green-600 mb-2"
                                    data-oid="k09odfy"
                                >
                                    50%
                                </div>
                                <p className="text-gray-600" data-oid="yqflojt">
                                    注册效率提升
                                </p>
                            </div>
                            <div className="text-center" data-oid="f29_5x7">
                                <div
                                    className="text-4xl font-bold text-purple-600 mb-2"
                                    data-oid=".xev4kv"
                                >
                                    70%
                                </div>
                                <p className="text-gray-600" data-oid="kxovu-g">
                                    人工审核减少
                                </p>
                            </div>
                        </div>
                        <div className="mt-8 p-6 bg-blue-50 rounded-xl" data-oid="d2811jw">
                            <p className="text-gray-700 italic text-center" data-oid="yk4vy_d">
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
                data-oid="s:qnnrn"
            >
                <div className="max-w-4xl mx-auto text-center px-6" data-oid="_is:e0h">
                    <h2 className="text-4xl font-bold text-white mb-6" data-oid="8v8jdu-">
                        开启您的UDI合规管理之旅
                    </h2>
                    <p className="text-xl text-blue-100 mb-8" data-oid="exn2g2y">
                        专业技术支持，助您快速实现合规管理目标
                    </p>
                    <div
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                        data-oid="-hj8ru3"
                    >
                        <button
                            className="px-8 py-4 bg-white text-blue-600 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg"
                            data-oid="t4k_v.3"
                        >
                            免费试用30天
                        </button>
                        <button
                            className="px-8 py-4 border-2 border-white text-white rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
                            data-oid=".2lgufa"
                        >
                            预约专家咨询
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12" data-oid="ndqte8n">
                <div className="max-w-7xl mx-auto px-6" data-oid="muyoj43">
                    <div className="grid md:grid-cols-4 gap-8" data-oid="jv1rxd9">
                        <div data-oid="jfn8vz_">
                            <div className="flex items-center space-x-3 mb-4" data-oid="d9-fdog">
                                <Image
                                    src="/logo.png"
                                    alt="南通灵西智码科技有限公司"
                                    width={32}
                                    height={32}
                                    className="w-8 h-8"
                                    data-oid="bqk_pa4"
                                />

                                <span className="text-lg font-semibold" data-oid="jzlzl8k">
                                    南通灵西智码科技有限公司
                                </span>
                            </div>
                            <p className="text-gray-400" data-oid="o.rq8l4">
                                南通灵西智码科技有限公司 - 全链路UDI合规管理解决方案提供商
                            </p>
                        </div>
                        <div data-oid="shsczz:">
                            <h3 className="font-semibold mb-4" data-oid="i:.s-mh">
                                产品功能
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="rksti21">
                                <li data-oid="fx:klpz">UDI申报管理</li>
                                <li data-oid="z33jsin">多级包装管理</li>
                                <li data-oid="f11df8:">PDA移动应用</li>
                                <li data-oid="kzcmx45">全流程追溯</li>
                            </ul>
                        </div>
                        <div data-oid=".5t:_-8">
                            <h3 className="font-semibold mb-4" data-oid="124f_ip">
                                解决方案
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="tc28f7z">
                                <li data-oid="ogrci1r">植入类高值耗材</li>
                                <li data-oid="q:c5:z:">冷链医疗器械</li>
                                <li data-oid=":y157ri">三甲医院管理</li>
                                <li data-oid="rlggh_2">生产企业合规</li>
                            </ul>
                        </div>
                        <div data-oid=".s1bq_l">
                            <h3 className="font-semibold mb-4" data-oid="bsh87cc">
                                联系我们
                            </h3>
                            <ul className="space-y-2 text-gray-400" data-oid="_jl:fsx">
                                <li data-oid="pky:nl.">技术支持热线</li>
                                <li data-oid="p3wijyd">在线客服咨询</li>
                                <li data-oid="qmw.:oc">邮件：support@udi.com</li>
                                <li data-oid="s7d8wwp">微信：UDI专家</li>
                            </ul>
                        </div>
                    </div>
                    <div
                        className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400"
                        data-oid="03:8jd:"
                    >
                        <p data-oid="7e.swo:">
                            © 2025 南通灵西智码科技有限公司. 保留所有权利. | 隐私政策 | 服务条款
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
