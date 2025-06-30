'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function UDIImplementationPlan() {
    const [activeSection, setActiveSection] = useState('overview');

    const sections = [
        { id: 'overview', title: '项目概述', icon: '📋' },
        { id: 'objectives', title: '实施目标与范围', icon: '🎯' },
        { id: 'regulations', title: '法规要求分析', icon: '📜' },
        { id: 'analysis', title: '现状调研与差距分析', icon: '🔍' },
        { id: 'strategy', title: '实施策略与方案', icon: '📊' },
        { id: 'organization', title: '组织架构与职责', icon: '👥' },
        { id: 'timeline', title: '实施计划与时间表', icon: '📅' },
        { id: 'risks', title: '风险评估与应对', icon: '⚠️' },
        { id: 'quality', title: '质量管控', icon: '✅' },
        { id: 'training', title: '培训计划', icon: '📚' },
        { id: 'evaluation', title: '效果评估', icon: '📈' },
        { id: 'appendix', title: '附录', icon: '📎' },
    ];

    const scrollToSection = (sectionId: string) => {
        setActiveSection(sectionId);
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div className="min-h-screen bg-gray-50" data-oid="neverum">
            {/* Header */}
            <header
                className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50"
                data-oid="5wski_g"
            >
                <div className="max-w-7xl mx-auto px-6 py-4" data-oid="1-pb4re">
                    <div className="flex justify-between items-center" data-oid="m4:o2x1">
                        <div className="flex items-center space-x-3" data-oid="xab3k_6">
                            <Link
                                href="/"
                                className="flex items-center space-x-3"
                                data-oid="eawpy88"
                            >
                                <Image
                                    src="/logo.png"
                                    alt="南通灵西智码科技有限公司"
                                    width={40}
                                    height={40}
                                    className="w-10 h-10"
                                    data-oid="wlzogle"
                                />

                                <span
                                    className="text-xl font-semibold text-gray-800"
                                    data-oid="zw.pffj"
                                >
                                    南通灵西智码科技有限公司
                                </span>
                            </Link>
                        </div>
                        <div className="flex items-center space-x-4" data-oid="o_xma8y">
                            <span className="text-sm text-gray-600" data-oid="4uzkbkd">
                                UDI实施方案模板
                            </span>
                            <Link
                                href="/"
                                className="px-4 py-2 text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
                                data-oid="fvg0evg"
                            >
                                返回首页
                            </Link>
                        </div>
                    </div>
                </div>
            </header>

            <div className="max-w-7xl mx-auto px-6 py-8" data-oid="4l5evo2">
                <div className="grid lg:grid-cols-4 gap-8" data-oid="aajekhi">
                    {/* Sidebar Navigation */}
                    <div className="lg:col-span-1" data-oid="8-lx.x8">
                        <div
                            className="bg-white rounded-lg shadow-sm border border-gray-200 sticky top-24"
                            data-oid="ekf0f:l"
                        >
                            <div className="p-6" data-oid=".yfsjpi">
                                <h3
                                    className="text-lg font-semibold text-gray-900 mb-4"
                                    data-oid="6cgd-wk"
                                >
                                    目录导航
                                </h3>
                                <nav className="space-y-2" data-oid="fxqy1h3">
                                    {sections.map((section) => (
                                        <button
                                            key={section.id}
                                            onClick={() => scrollToSection(section.id)}
                                            className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors flex items-center space-x-2 ${
                                                activeSection === section.id
                                                    ? 'bg-blue-50 text-blue-700 border border-blue-200'
                                                    : 'text-gray-600 hover:bg-gray-50'
                                            }`}
                                            data-oid="1.-yh:4"
                                        >
                                            <span data-oid="a9i_5oj">{section.icon}</span>
                                            <span data-oid="ux_s55a">{section.title}</span>
                                        </button>
                                    ))}
                                </nav>
                            </div>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="lg:col-span-3" data-oid="bjlrofp">
                        <div
                            className="bg-white rounded-lg shadow-sm border border-gray-200"
                            data-oid="8p4gb.9"
                        >
                            {/* Document Header */}
                            <div
                                className="p-8 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-indigo-50"
                                data-oid="341oeoe"
                            >
                                <h1
                                    className="text-3xl font-bold text-gray-900 mb-4"
                                    data-oid="u7.pq:m"
                                >
                                    医疗器械UDI实施方案模板
                                </h1>
                                <div
                                    className="grid md:grid-cols-2 gap-4 text-sm text-gray-600"
                                    data-oid="chjuas_"
                                >
                                    <div data-oid="d8wmxo_">
                                        <p data-oid="dhdunio">
                                            <strong data-oid="0h0_0.j">文档版本：</strong> v3.0
                                        </p>
                                        <p data-oid="ogv:l91">
                                            <strong data-oid="aqb-b05">编制单位：</strong>{' '}
                                            南通灵西智码科技有限公司
                                        </p>
                                    </div>
                                    <div data-oid="hmraqu8">
                                        <p data-oid="1w6nnki">
                                            <strong data-oid="3wqi1o2">编制日期：</strong> 2025年1月
                                        </p>
                                        <p data-oid="zhfc.:c">
                                            <strong data-oid="ilo-2-x">适用范围：</strong>{' '}
                                            医疗器械生产企业UDI合规实施
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="p-8 space-y-12" data-oid="4rdkex7">
                                {/* 1. 项目概述 */}
                                <section id="overview" className="scroll-mt-24" data-oid="rmbob11">
                                    <h2
                                        className="text-2xl font-bold text-gray-900 mb-6 flex items-center"
                                        data-oid="hxu-.c1"
                                    >
                                        <span className="mr-3" data-oid=":qtquut">
                                            📋
                                        </span>
                                        1. 项目概述
                                    </h2>

                                    <div className="space-y-6" data-oid="q640v-9">
                                        <div data-oid="c3oabj3">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="a9-n36l"
                                            >
                                                1.1 项目背景
                                            </h3>
                                            <p
                                                className="text-gray-600 leading-relaxed"
                                                data-oid="nx7ekh_"
                                            >
                                                根据国家药品监督管理局《医疗器械唯一标识系统规则》（国家药监局令第53号）和相关配套文件要求，
                                                医疗器械生产企业需在规定时间内完成UDI系统实施，实现医疗器械全生命周期追溯管理。
                                            </p>
                                        </div>

                                        <div data-oid="85i:r1v">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid=".orf57a"
                                            >
                                                1.2 项目目标
                                            </h3>
                                            <div
                                                className="grid md:grid-cols-2 gap-4"
                                                data-oid="u6.kulm"
                                            >
                                                <div
                                                    className="bg-blue-50 p-4 rounded-lg border border-blue-200"
                                                    data-oid="ran9thj"
                                                >
                                                    <h4
                                                        className="font-medium text-blue-900 mb-2"
                                                        data-oid=".10m1ly"
                                                    >
                                                        合规目标
                                                    </h4>
                                                    <p
                                                        className="text-blue-700 text-sm"
                                                        data-oid=".7fxuv8"
                                                    >
                                                        满足国家药监局UDI法规要求
                                                    </p>
                                                </div>
                                                <div
                                                    className="bg-green-50 p-4 rounded-lg border border-green-200"
                                                    data-oid="3x0_d.x"
                                                >
                                                    <h4
                                                        className="font-medium text-green-900 mb-2"
                                                        data-oid="grvhxi3"
                                                    >
                                                        管理目标
                                                    </h4>
                                                    <p
                                                        className="text-green-700 text-sm"
                                                        data-oid="jhwm.01"
                                                    >
                                                        建立完善的产品追溯体系
                                                    </p>
                                                </div>
                                                <div
                                                    className="bg-purple-50 p-4 rounded-lg border border-purple-200"
                                                    data-oid="z65j4y9"
                                                >
                                                    <h4
                                                        className="font-medium text-purple-900 mb-2"
                                                        data-oid="99ne0jo"
                                                    >
                                                        效率目标
                                                    </h4>
                                                    <p
                                                        className="text-purple-700 text-sm"
                                                        data-oid="54o6871"
                                                    >
                                                        提升供应链管理效率
                                                    </p>
                                                </div>
                                                <div
                                                    className="bg-orange-50 p-4 rounded-lg border border-orange-200"
                                                    data-oid="qldh8b-"
                                                >
                                                    <h4
                                                        className="font-medium text-orange-900 mb-2"
                                                        data-oid="tddaa:m"
                                                    >
                                                        质量目标
                                                    </h4>
                                                    <p
                                                        className="text-orange-700 text-sm"
                                                        data-oid="b6vp-pl"
                                                    >
                                                        增强产品质量控制能力
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        <div data-oid="qfxisx_">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="e6cyz:r"
                                            >
                                                1.3 实施原则
                                            </h3>
                                            <div className="space-y-3" data-oid="fxyjy:t">
                                                {[
                                                    { title: '合规性', desc: '严格遵循法规要求' },
                                                    { title: '系统性', desc: '全流程统一规划' },
                                                    { title: '实用性', desc: '结合企业实际情况' },
                                                    { title: '前瞻性', desc: '考虑未来发展需求' },
                                                ].map((principle, index) => (
                                                    <div
                                                        key={index}
                                                        className="flex items-center space-x-3"
                                                        data-oid="itmjvlf"
                                                    >
                                                        <div
                                                            className="w-2 h-2 bg-blue-600 rounded-full"
                                                            data-oid="d_qvr8e"
                                                        ></div>
                                                        <span
                                                            className="font-medium text-gray-800"
                                                            data-oid="x:uwjd9"
                                                        >
                                                            {principle.title}：
                                                        </span>
                                                        <span
                                                            className="text-gray-600"
                                                            data-oid="u5s_0ys"
                                                        >
                                                            {principle.desc}
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                {/* 2. 实施目标与范围 */}
                                <section
                                    id="objectives"
                                    className="scroll-mt-24"
                                    data-oid="2g-z:r0"
                                >
                                    <h2
                                        className="text-2xl font-bold text-gray-900 mb-6 flex items-center"
                                        data-oid="kw240.k"
                                    >
                                        <span className="mr-3" data-oid="o2ii3x6">
                                            🎯
                                        </span>
                                        2. 实施目标与范围
                                    </h2>

                                    <div className="space-y-6" data-oid="w35cn2w">
                                        <div data-oid="v9:27sr">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="g3pzqn3"
                                            >
                                                2.1 总体目标
                                            </h3>
                                            <p className="text-gray-600 mb-4" data-oid="n94q.b3">
                                                建立符合法规要求的UDI系统，实现：
                                            </p>
                                            <ul
                                                className="space-y-2 text-gray-600"
                                                data-oid="y2itl07"
                                            >
                                                <li
                                                    className="flex items-start space-x-2"
                                                    data-oid="4xi6asr"
                                                >
                                                    <span
                                                        className="text-blue-600 mt-1"
                                                        data-oid="ct85znc"
                                                    >
                                                        •
                                                    </span>
                                                    <span data-oid="8fwpaic">
                                                        产品唯一标识的生成、赋予和管理
                                                    </span>
                                                </li>
                                                <li
                                                    className="flex items-start space-x-2"
                                                    data-oid="n1g57rv"
                                                >
                                                    <span
                                                        className="text-blue-600 mt-1"
                                                        data-oid="b:qm:.1"
                                                    >
                                                        •
                                                    </span>
                                                    <span data-oid="o5gmxgd">
                                                        UDI数据库的建立和维护
                                                    </span>
                                                </li>
                                                <li
                                                    className="flex items-start space-x-2"
                                                    data-oid="26b87fe"
                                                >
                                                    <span
                                                        className="text-blue-600 mt-1"
                                                        data-oid="est04e4"
                                                    >
                                                        •
                                                    </span>
                                                    <span data-oid="n_r57p:">
                                                        产品追溯体系的完善
                                                    </span>
                                                </li>
                                                <li
                                                    className="flex items-start space-x-2"
                                                    data-oid="n55tyle"
                                                >
                                                    <span
                                                        className="text-blue-600 mt-1"
                                                        data-oid="q.id8cn"
                                                    >
                                                        •
                                                    </span>
                                                    <span data-oid="887qc3w">
                                                        供应链各环节的信息互联互通
                                                    </span>
                                                </li>
                                            </ul>
                                        </div>

                                        <div data-oid="8ys:36h">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="86bilgk"
                                            >
                                                2.2 实施范围
                                            </h3>
                                            <div
                                                className="grid md:grid-cols-3 gap-6"
                                                data-oid="sqd8vir"
                                            >
                                                <div
                                                    className="bg-gray-50 p-4 rounded-lg"
                                                    data-oid="qtl3g.c"
                                                >
                                                    <h4
                                                        className="font-medium text-gray-900 mb-3"
                                                        data-oid="g:ye9si"
                                                    >
                                                        产品范围
                                                    </h4>
                                                    <ul
                                                        className="space-y-1 text-sm text-gray-600"
                                                        data-oid="qbxzure"
                                                    >
                                                        <li data-oid="b9p9rhx">• 第三类医疗器械</li>
                                                        <li data-oid="el9zebo">• 第二类医疗器械</li>
                                                        <li data-oid="yk4aufj">• 第一类医疗器械</li>
                                                    </ul>
                                                </div>
                                                <div
                                                    className="bg-gray-50 p-4 rounded-lg"
                                                    data-oid="c.mp6-5"
                                                >
                                                    <h4
                                                        className="font-medium text-gray-900 mb-3"
                                                        data-oid="dg.bcvj"
                                                    >
                                                        业务范围
                                                    </h4>
                                                    <ul
                                                        className="space-y-1 text-sm text-gray-600"
                                                        data-oid="ygzaxdz"
                                                    >
                                                        <li data-oid="zq9sv6d">• 产品注册管理</li>
                                                        <li data-oid="wr0rzwa">• 生产过程管理</li>
                                                        <li data-oid="tds8.3.">• 质量管理</li>
                                                        <li data-oid="h5b5kc3">• 销售管理</li>
                                                        <li data-oid="5y882..">• 售后服务管理</li>
                                                    </ul>
                                                </div>
                                                <div
                                                    className="bg-gray-50 p-4 rounded-lg"
                                                    data-oid="h_mb_3r"
                                                >
                                                    <h4
                                                        className="font-medium text-gray-900 mb-3"
                                                        data-oid="dilsot:"
                                                    >
                                                        系统范围
                                                    </h4>
                                                    <ul
                                                        className="space-y-1 text-sm text-gray-600"
                                                        data-oid="jckl89q"
                                                    >
                                                        <li data-oid="jmrp7j3">• UDI编码系统</li>
                                                        <li data-oid="8xw.ucj">• 生产管理系统</li>
                                                        <li data-oid="gt38:vj">• 质量管理系统</li>
                                                        <li data-oid="ke7j4tn">• 仓储管理系统</li>
                                                        <li data-oid="1pys4z8">• 销售管理系统</li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                {/* 3. 法规要求分析 */}
                                <section
                                    id="regulations"
                                    className="scroll-mt-24"
                                    data-oid=":7hyzsr"
                                >
                                    <h2
                                        className="text-2xl font-bold text-gray-900 mb-6 flex items-center"
                                        data-oid="e.b:18s"
                                    >
                                        <span className="mr-3" data-oid="c2rt6.z">
                                            📜
                                        </span>
                                        3. 法规要求分析
                                    </h2>

                                    <div className="space-y-6" data-oid="i3z-93.">
                                        <div data-oid="sj29gst">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="51ut_ga"
                                            >
                                                3.1 核心法规文件
                                            </h3>
                                            <div className="overflow-x-auto" data-oid="261qml3">
                                                <table
                                                    className="w-full border border-gray-200 rounded-lg"
                                                    data-oid="majatie"
                                                >
                                                    <thead
                                                        className="bg-gray-50"
                                                        data-oid="xzlz7u3"
                                                    >
                                                        <tr data-oid="8q0el14">
                                                            <th
                                                                className="px-4 py-3 text-left text-sm font-medium text-gray-900 border-b"
                                                                data-oid="4r1v-dm"
                                                            >
                                                                法规文件
                                                            </th>
                                                            <th
                                                                className="px-4 py-3 text-left text-sm font-medium text-gray-900 border-b"
                                                                data-oid="_vrvzo:"
                                                            >
                                                                发布机构
                                                            </th>
                                                            <th
                                                                className="px-4 py-3 text-left text-sm font-medium text-gray-900 border-b"
                                                                data-oid="imt922-"
                                                            >
                                                                主要内容
                                                            </th>
                                                        </tr>
                                                    </thead>
                                                    <tbody
                                                        className="divide-y divide-gray-200"
                                                        data-oid="xa._x5n"
                                                    >
                                                        <tr data-oid="dzu_dkk">
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-900"
                                                                data-oid="8gxw:ca"
                                                            >
                                                                《医疗器械唯一标识系统规则》
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="bt.8x4r"
                                                            >
                                                                国家药监局
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="7:3krpb"
                                                            >
                                                                UDI系统基本要求
                                                            </td>
                                                        </tr>
                                                        <tr data-oid="w07vg6v">
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-900"
                                                                data-oid="1q.kj.4"
                                                            >
                                                                《医疗器械唯一标识数据库基本数据集》
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid=".36.5i-"
                                                            >
                                                                国家药监局
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="7_i:xlu"
                                                            >
                                                                数据要求规范
                                                            </td>
                                                        </tr>
                                                        <tr data-oid="qidi2eo">
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-900"
                                                                data-oid="j5bg0sv"
                                                            >
                                                                《医疗器械唯一标识系统试点工作方案》
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="ius.lhd"
                                                            >
                                                                国家药监局
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="6x3w5zk"
                                                            >
                                                                试点实施指导
                                                            </td>
                                                        </tr>
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>

                                        <div data-oid="_sh9l3:">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid=":9zj3-z"
                                            >
                                                3.2 关键要求解读
                                            </h3>
                                            <div className="space-y-4" data-oid="zu5z26i">
                                                <div
                                                    className="bg-blue-50 p-4 rounded-lg border border-blue-200"
                                                    data-oid="dp-1uuf"
                                                >
                                                    <h4
                                                        className="font-medium text-blue-900 mb-2"
                                                        data-oid="qkse-nu"
                                                    >
                                                        UDI码制要求
                                                    </h4>
                                                    <ul
                                                        className="text-blue-700 text-sm space-y-1"
                                                        data-oid="w4usx2i"
                                                    >
                                                        <li data-oid="h:tl4ra">
                                                            • 产品标识（DI）：唯一且稳定
                                                        </li>
                                                        <li data-oid="0rf74gm">
                                                            • 生产标识（PI）：可变信息
                                                        </li>
                                                        <li data-oid="t5ipirn">
                                                            • 编码机构：GS1、HIBC、ICCBBA
                                                        </li>
                                                    </ul>
                                                </div>
                                                <div
                                                    className="bg-green-50 p-4 rounded-lg border border-green-200"
                                                    data-oid="ygssbjx"
                                                >
                                                    <h4
                                                        className="font-medium text-green-900 mb-2"
                                                        data-oid="7._9kvg"
                                                    >
                                                        时间节点要求
                                                    </h4>
                                                    <ul
                                                        className="text-green-700 text-sm space-y-1"
                                                        data-oid="439vj5t"
                                                    >
                                                        <li data-oid="ahk3auy">
                                                            • 第三类医疗器械：2021年1月1日起
                                                        </li>
                                                        <li data-oid="ri96j7q">
                                                            • 第二类医疗器械：2022年6月1日起
                                                        </li>
                                                        <li data-oid="jkbjik6">
                                                            • 第一类医疗器械：2023年6月1日起
                                                        </li>
                                                    </ul>
                                                </div>
                                                <div
                                                    className="bg-purple-50 p-4 rounded-lg border border-purple-200"
                                                    data-oid="lb5psx9"
                                                >
                                                    <h4
                                                        className="font-medium text-purple-900 mb-2"
                                                        data-oid="gbork9c"
                                                    >
                                                        标识载体要求
                                                    </h4>
                                                    <ul
                                                        className="text-purple-700 text-sm space-y-1"
                                                        data-oid="g49ujyf"
                                                    >
                                                        <li data-oid="u:gjodm">• 人工可读形式</li>
                                                        <li data-oid="x9l-n0b">
                                                            • 机器可读形式（条形码/二维码）
                                                        </li>
                                                        <li data-oid="keoyrw7">
                                                            • 载体选择与产品特性匹配
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                {/* 4. 现状调研与差距分析 */}
                                <section id="analysis" className="scroll-mt-24" data-oid="sdi5z1v">
                                    <h2
                                        className="text-2xl font-bold text-gray-900 mb-6 flex items-center"
                                        data-oid="77h.g05"
                                    >
                                        <span className="mr-3" data-oid="7986.:k">
                                            🔍
                                        </span>
                                        4. 现状调研与差距分析
                                    </h2>

                                    <div className="space-y-6" data-oid=":ui37dc">
                                        <div data-oid="4gjjpmy">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="7:tg8k_"
                                            >
                                                4.1 现状调研
                                            </h3>
                                            <div
                                                className="grid md:grid-cols-3 gap-6"
                                                data-oid="-lk9us1"
                                            >
                                                <div
                                                    className="bg-gray-50 p-4 rounded-lg"
                                                    data-oid="48qfo_x"
                                                >
                                                    <h4
                                                        className="font-medium text-gray-900 mb-3"
                                                        data-oid="4xekk7z"
                                                    >
                                                        产品情况调研
                                                    </h4>
                                                    <div
                                                        className="space-y-2 text-sm text-gray-600"
                                                        data-oid="otbnuea"
                                                    >
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="3x.t05j"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="l4j2meb"
                                                            />

                                                            <span data-oid="mk:jp27">
                                                                产品注册证清单
                                                            </span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="-.triab"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="3xu4:9d"
                                                            />

                                                            <span data-oid="qugu8tk">
                                                                产品技术要求
                                                            </span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="u_5p8fi"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="i1grbt9"
                                                            />

                                                            <span data-oid="wmpkgvb">
                                                                现有编码体系
                                                            </span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="riblalz"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="ssxoc33"
                                                            />

                                                            <span data-oid="hhth3.d">
                                                                包装标识现状
                                                            </span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="t_h6.c8"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid=".fv1t:7"
                                                            />

                                                            <span data-oid="kax968v">
                                                                生产工艺流程
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div
                                                    className="bg-gray-50 p-4 rounded-lg"
                                                    data-oid="y-8ibrh"
                                                >
                                                    <h4
                                                        className="font-medium text-gray-900 mb-3"
                                                        data-oid="0cmwpwz"
                                                    >
                                                        信息系统调研
                                                    </h4>
                                                    <div
                                                        className="space-y-2 text-sm text-gray-600"
                                                        data-oid="37u2u-i"
                                                    >
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="uvt-_yj"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="_gzqpwj"
                                                            />

                                                            <span data-oid="1:hqe2u">
                                                                ERP系统现状
                                                            </span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="nhqwvyy"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="ye8bjl7"
                                                            />

                                                            <span data-oid="agpe0.a">
                                                                生产管理系统
                                                            </span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="p8_cjaw"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="dfarejl"
                                                            />

                                                            <span data-oid="9f0:f:j">
                                                                质量管理系统
                                                            </span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="3obxcb5"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="ezu-3kx"
                                                            />

                                                            <span data-oid="w_kvnkv">
                                                                仓储管理系统
                                                            </span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="onbj5tn"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="q5e256u"
                                                            />

                                                            <span data-oid="ohsb6k3">
                                                                数据接口能力
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div
                                                    className="bg-gray-50 p-4 rounded-lg"
                                                    data-oid="o3z5.4t"
                                                >
                                                    <h4
                                                        className="font-medium text-gray-900 mb-3"
                                                        data-oid="1u619sm"
                                                    >
                                                        组织管理调研
                                                    </h4>
                                                    <div
                                                        className="space-y-2 text-sm text-gray-600"
                                                        data-oid=".bzhs54"
                                                    >
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="..l-gan"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="wybyyoq"
                                                            />

                                                            <span data-oid="6oxq-e-">组织架构</span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="8jo7o6."
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="0fm5k5d"
                                                            />

                                                            <span data-oid="09n1._q">人员配置</span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="fyzbb-v"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="hs_xe.n"
                                                            />

                                                            <span data-oid="9xq0te9">管理制度</span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="0q329gc"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="7epnwxq"
                                                            />

                                                            <span data-oid="tp0mibl">操作流程</span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="nff9sh3"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="p9l1p55"
                                                            />

                                                            <span data-oid="_up2ini">培训需求</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div data-oid="d9zg_vn">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="b_kb:pm"
                                            >
                                                4.2 差距分析
                                            </h3>
                                            <div className="space-y-4" data-oid="xoy5hz6">
                                                <div data-oid="-x.qiu:">
                                                    <h4
                                                        className="font-medium text-gray-900 mb-3"
                                                        data-oid="qm:3.m9"
                                                    >
                                                        技术差距
                                                    </h4>
                                                    <div
                                                        className="overflow-x-auto"
                                                        data-oid="gn235b6"
                                                    >
                                                        <table
                                                            className="w-full border border-gray-200 rounded-lg"
                                                            data-oid="bwg7_o:"
                                                        >
                                                            <thead
                                                                className="bg-gray-50"
                                                                data-oid="esqm_ar"
                                                            >
                                                                <tr data-oid="enqdkwx">
                                                                    <th
                                                                        className="px-4 py-3 text-left text-sm font-medium text-gray-900"
                                                                        data-oid="4x3mcgr"
                                                                    >
                                                                        现状
                                                                    </th>
                                                                    <th
                                                                        className="px-4 py-3 text-left text-sm font-medium text-gray-900"
                                                                        data-oid="v2dhlrw"
                                                                    >
                                                                        目标要求
                                                                    </th>
                                                                    <th
                                                                        className="px-4 py-3 text-left text-sm font-medium text-gray-900"
                                                                        data-oid="xs_te.0"
                                                                    >
                                                                        差距
                                                                    </th>
                                                                    <th
                                                                        className="px-4 py-3 text-left text-sm font-medium text-gray-900"
                                                                        data-oid="p4rrhp2"
                                                                    >
                                                                        改进措施
                                                                    </th>
                                                                </tr>
                                                            </thead>
                                                            <tbody
                                                                className="divide-y divide-gray-200"
                                                                data-oid="x:fm7ot"
                                                            >
                                                                <tr data-oid="yd:capk">
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-gray-600"
                                                                        data-oid="90:9f8e"
                                                                    >
                                                                        内部编码体系
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-gray-600"
                                                                        data-oid="8eui:bo"
                                                                    >
                                                                        UDI标准编码
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-red-600"
                                                                        data-oid="u01ecyd"
                                                                    >
                                                                        编码规则不符合
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-blue-600"
                                                                        data-oid="astx-w4"
                                                                    >
                                                                        重新设计编码体系
                                                                    </td>
                                                                </tr>
                                                                <tr data-oid="1dcl7:0">
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-gray-600"
                                                                        data-oid="18regtq"
                                                                    >
                                                                        手工标识
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-gray-600"
                                                                        data-oid=":cbz2n5"
                                                                    >
                                                                        自动化标识
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-red-600"
                                                                        data-oid="-hzad92"
                                                                    >
                                                                        缺乏自动化设备
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-blue-600"
                                                                        data-oid="4bdmpqq"
                                                                    >
                                                                        采购标识设备
                                                                    </td>
                                                                </tr>
                                                                <tr data-oid="xmtupbe">
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-gray-600"
                                                                        data-oid="n7c_yjn"
                                                                    >
                                                                        独立系统
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-gray-600"
                                                                        data-oid="n7ce8hn"
                                                                    >
                                                                        集成系统
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-red-600"
                                                                        data-oid="4z_.wll"
                                                                    >
                                                                        系统间缺乏集成
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-blue-600"
                                                                        data-oid="elsiqfp"
                                                                    >
                                                                        开发接口程序
                                                                    </td>
                                                                </tr>
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                {/* 5. 实施策略与方案 */}
                                <section id="strategy" className="scroll-mt-24" data-oid="70o8_9i">
                                    <h2
                                        className="text-2xl font-bold text-gray-900 mb-6 flex items-center"
                                        data-oid="77g4zv1"
                                    >
                                        <span className="mr-3" data-oid="jhryisp">
                                            📊
                                        </span>
                                        5. 实施策略与方案
                                    </h2>

                                    <div className="space-y-6" data-oid="aawgsfv">
                                        <div data-oid="zng-cvg">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="-sxy6mq"
                                            >
                                                5.1 实施策略
                                            </h3>
                                            <div
                                                className="grid md:grid-cols-2 gap-6"
                                                data-oid="7t_l09l"
                                            >
                                                <div
                                                    className="bg-blue-50 p-4 rounded-lg border border-blue-200"
                                                    data-oid="gw:2l-x"
                                                >
                                                    <h4
                                                        className="font-medium text-blue-900 mb-3"
                                                        data-oid="rkt6u2t"
                                                    >
                                                        分阶段实施
                                                    </h4>
                                                    <ul
                                                        className="text-blue-700 text-sm space-y-1"
                                                        data-oid="-4zthdd"
                                                    >
                                                        <li data-oid="5v0fj6i">
                                                            • 第一阶段：基础建设（3个月）
                                                        </li>
                                                        <li data-oid="cfavg.x">
                                                            • 第二阶段：试点实施（2个月）
                                                        </li>
                                                        <li data-oid="z_3j.bn">
                                                            • 第三阶段：全面推广（3个月）
                                                        </li>
                                                        <li data-oid="dj::o3n">
                                                            • 第四阶段：优化完善（2个月）
                                                        </li>
                                                    </ul>
                                                </div>
                                                <div
                                                    className="bg-green-50 p-4 rounded-lg border border-green-200"
                                                    data-oid="vn:_:7f"
                                                >
                                                    <h4
                                                        className="font-medium text-green-900 mb-3"
                                                        data-oid="p7rqesv"
                                                    >
                                                        分产品推进
                                                    </h4>
                                                    <ul
                                                        className="text-green-700 text-sm space-y-1"
                                                        data-oid="ea7zpai"
                                                    >
                                                        <li data-oid="3nt1b6p">
                                                            • 优先级1：第三类医疗器械
                                                        </li>
                                                        <li data-oid="h_bp_d8">
                                                            • 优先级2：第二类医疗器械
                                                        </li>
                                                        <li data-oid="oy.4zdk">
                                                            • 优先级3：第一类医疗器械
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>

                                        <div data-oid="-oqivt_">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="._hhak5"
                                            >
                                                5.2 技术方案
                                            </h3>
                                            <div className="space-y-4" data-oid="0dvg90q">
                                                <div
                                                    className="bg-gray-50 p-4 rounded-lg"
                                                    data-oid="q15-9t6"
                                                >
                                                    <h4
                                                        className="font-medium text-gray-900 mb-2"
                                                        data-oid="e.3ij_h"
                                                    >
                                                        UDI编码方案
                                                    </h4>
                                                    <div
                                                        className="text-sm text-gray-600 space-y-1"
                                                        data-oid="cupbvsm"
                                                    >
                                                        <p data-oid="a966nk0">编码标准：GS1</p>
                                                        <p data-oid="x1yjbvj">编码结构：GTIN-14</p>
                                                        <p data-oid="ej7e0wd">
                                                            DI分配原则：一个规格型号一个DI
                                                        </p>
                                                        <p data-oid=".m.qq79">
                                                            PI包含信息：生产日期、批号、序列号、失效日期
                                                        </p>
                                                    </div>
                                                </div>
                                                <div
                                                    className="bg-gray-50 p-4 rounded-lg"
                                                    data-oid="hf9au5n"
                                                >
                                                    <h4
                                                        className="font-medium text-gray-900 mb-2"
                                                        data-oid="ekg1pr:"
                                                    >
                                                        系统架构方案
                                                    </h4>
                                                    <div
                                                        className="text-sm text-gray-600"
                                                        data-oid="_-8muko"
                                                    >
                                                        <div
                                                            className="space-y-1"
                                                            data-oid="z9op644"
                                                        >
                                                            <p data-oid="6gw5iww">
                                                                ├── UDI管理平台（核心）
                                                            </p>
                                                            <p data-oid="vru.4dp">
                                                                ├── 编码生成模块
                                                            </p>
                                                            <p data-oid="tv4ddz6">
                                                                ├── 标识打印模块
                                                            </p>
                                                            <p data-oid="9f5_1tt">
                                                                ├── 数据采集模块
                                                            </p>
                                                            <p data-oid="dsli-gm">
                                                                ├── 追溯查询模块
                                                            </p>
                                                            <p data-oid="x7.undo">
                                                                └── 接口集成模块
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                {/* 6. 组织架构与职责 */}
                                <section
                                    id="organization"
                                    className="scroll-mt-24"
                                    data-oid="0c2onfd"
                                >
                                    <h2
                                        className="text-2xl font-bold text-gray-900 mb-6 flex items-center"
                                        data-oid="c-4ybsa"
                                    >
                                        <span className="mr-3" data-oid="6qk7dyd">
                                            👥
                                        </span>
                                        6. 组织架构与职责
                                    </h2>

                                    <div className="space-y-6" data-oid="_aey_fu">
                                        <div data-oid="bg9chlb">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="h0cq54y"
                                            >
                                                6.1 项目组织架构
                                            </h3>
                                            <div
                                                className="bg-gray-50 p-6 rounded-lg"
                                                data-oid="9fwgq6w"
                                            >
                                                <div
                                                    className="text-sm text-gray-700 space-y-2"
                                                    data-oid="ddll42m"
                                                >
                                                    <div className="font-medium" data-oid="kqusohf">
                                                        UDI实施项目组
                                                    </div>
                                                    <div className="ml-4" data-oid="e68h:hr">
                                                        <div data-oid="fi0hbii">
                                                            ├── 项目指导委员会
                                                        </div>
                                                        <div
                                                            className="ml-4 space-y-1"
                                                            data-oid=":itgy34"
                                                        >
                                                            <div data-oid="2wkco:v">
                                                                │ ├── 总经理（主任委员）
                                                            </div>
                                                            <div data-oid="ha4rxju">
                                                                │ ├── 质量负责人
                                                            </div>
                                                            <div data-oid="nwhpnz3">
                                                                │ ├── 生产负责人
                                                            </div>
                                                            <div data-oid="v2s6wt7">
                                                                │ └── 技术负责人
                                                            </div>
                                                        </div>
                                                        <div data-oid="h6zzfr.">
                                                            ├── 项目执行小组
                                                        </div>
                                                        <div
                                                            className="ml-4 space-y-1"
                                                            data-oid="2p3v7qs"
                                                        >
                                                            <div data-oid="4ky.nql">
                                                                │ ├── 项目经理
                                                            </div>
                                                            <div data-oid="ntn3njf">
                                                                │ ├── 技术组长
                                                            </div>
                                                            <div data-oid="rb53per">
                                                                │ ├── 生产组长
                                                            </div>
                                                            <div data-oid="8olz1aj">
                                                                │ ├── 质量组长
                                                            </div>
                                                            <div data-oid="r-sk76i">
                                                                │ └── 销售组长
                                                            </div>
                                                        </div>
                                                        <div data-oid="f6110-g">└── 专业工作组</div>
                                                        <div
                                                            className="ml-4 space-y-1"
                                                            data-oid="besx6s:"
                                                        >
                                                            <div data-oid="d5dp-7r">
                                                                {' '}
                                                                ├── 系统开发组
                                                            </div>
                                                            <div data-oid="rbpzuc7">
                                                                {' '}
                                                                ├── 设备实施组
                                                            </div>
                                                            <div data-oid="m77u1xs">
                                                                {' '}
                                                                ├── 培训推广组
                                                            </div>
                                                            <div data-oid="c_jn63g">
                                                                {' '}
                                                                └── 验证测试组
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div data-oid="c43e10w">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="cpwnww7"
                                            >
                                                6.2 职责分工
                                            </h3>
                                            <div
                                                className="grid md:grid-cols-3 gap-6"
                                                data-oid="lq583j1"
                                            >
                                                <div
                                                    className="bg-blue-50 p-4 rounded-lg border border-blue-200"
                                                    data-oid="8cn3:0r"
                                                >
                                                    <h4
                                                        className="font-medium text-blue-900 mb-3"
                                                        data-oid="ljmi8-h"
                                                    >
                                                        项目指导委员会
                                                    </h4>
                                                    <ul
                                                        className="text-blue-700 text-sm space-y-1"
                                                        data-oid="0x6zm0n"
                                                    >
                                                        <li data-oid="1f1qmfp">• 项目重大决策</li>
                                                        <li data-oid="xp4zqsp">• 资源配置协调</li>
                                                        <li data-oid="a5ney4o">• 进度监督检查</li>
                                                        <li data-oid="qh9k4rc">• 问题解决指导</li>
                                                    </ul>
                                                </div>
                                                <div
                                                    className="bg-green-50 p-4 rounded-lg border border-green-200"
                                                    data-oid="nckhw8r"
                                                >
                                                    <h4
                                                        className="font-medium text-green-900 mb-3"
                                                        data-oid="8n:s-yj"
                                                    >
                                                        项目执行小组
                                                    </h4>
                                                    <ul
                                                        className="text-green-700 text-sm space-y-1"
                                                        data-oid="5p74qjz"
                                                    >
                                                        <li data-oid="m_-ti9t">• 项目具体实施</li>
                                                        <li data-oid="fvu7ooa">• 计划制定执行</li>
                                                        <li data-oid="6gszpay">• 进度跟踪汇报</li>
                                                        <li data-oid="bzo8n5s">• 问题收集反馈</li>
                                                    </ul>
                                                </div>
                                                <div
                                                    className="bg-purple-50 p-4 rounded-lg border border-purple-200"
                                                    data-oid="c:ki48p"
                                                >
                                                    <h4
                                                        className="font-medium text-purple-900 mb-3"
                                                        data-oid="xo83.6d"
                                                    >
                                                        专业工作组
                                                    </h4>
                                                    <ul
                                                        className="text-purple-700 text-sm space-y-1"
                                                        data-oid="rxmjq3p"
                                                    >
                                                        <li data-oid="-nicjx7">• 专业技术支持</li>
                                                        <li data-oid="63ru8es">• 具体任务执行</li>
                                                        <li data-oid="-4pj3av">• 技术方案制定</li>
                                                        <li data-oid="bxedfzs">• 成果验收评价</li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                {/* 7. 实施计划与时间表 */}
                                <section id="timeline" className="scroll-mt-24" data-oid="3f4qll0">
                                    <h2
                                        className="text-2xl font-bold text-gray-900 mb-6 flex items-center"
                                        data-oid="tgx:0_i"
                                    >
                                        <span className="mr-3" data-oid="8xqcba6">
                                            📅
                                        </span>
                                        7. 实施计划与时间表
                                    </h2>

                                    <div className="space-y-6" data-oid="cnzvur2">
                                        <div data-oid="idp4-zx">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="vq8q0t:"
                                            >
                                                7.1 总体进度计划
                                            </h3>
                                            <div className="overflow-x-auto" data-oid="ymunkkv">
                                                <table
                                                    className="w-full border border-gray-200 rounded-lg"
                                                    data-oid="vm0.3f4"
                                                >
                                                    <thead
                                                        className="bg-gray-50"
                                                        data-oid="pmktxp_"
                                                    >
                                                        <tr data-oid="iqsp-xv">
                                                            <th
                                                                className="px-4 py-3 text-left text-sm font-medium text-gray-900"
                                                                data-oid="2dobf-k"
                                                            >
                                                                阶段
                                                            </th>
                                                            <th
                                                                className="px-4 py-3 text-left text-sm font-medium text-gray-900"
                                                                data-oid="alya2iu"
                                                            >
                                                                时间
                                                            </th>
                                                            <th
                                                                className="px-4 py-3 text-left text-sm font-medium text-gray-900"
                                                                data-oid="y.oedvi"
                                                            >
                                                                主要任务
                                                            </th>
                                                            <th
                                                                className="px-4 py-3 text-left text-sm font-medium text-gray-900"
                                                                data-oid="9wm0z_n"
                                                            >
                                                                里程碑
                                                            </th>
                                                        </tr>
                                                    </thead>
                                                    <tbody
                                                        className="divide-y divide-gray-200"
                                                        data-oid="pfqpwzz"
                                                    >
                                                        <tr data-oid="osumgqm">
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-900"
                                                                data-oid="beh8b:t"
                                                            >
                                                                准备阶段
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="vbg5o2p"
                                                            >
                                                                Month 1
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="pqulw-d"
                                                            >
                                                                项目启动、现状调研
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-green-600"
                                                                data-oid="ji7ea.h"
                                                            >
                                                                调研报告完成
                                                            </td>
                                                        </tr>
                                                        <tr data-oid="yxpxt_c">
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-900"
                                                                data-oid="wxd5wx6"
                                                            >
                                                                设计阶段
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="z7ev8mj"
                                                            >
                                                                Month 2-3
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="nqpkd8h"
                                                            >
                                                                方案设计、系统开发
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-green-600"
                                                                data-oid="3ahro7a"
                                                            >
                                                                技术方案确定
                                                            </td>
                                                        </tr>
                                                        <tr data-oid="usk14xk">
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-900"
                                                                data-oid="4:mquev"
                                                            >
                                                                实施阶段
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="2w_gxnj"
                                                            >
                                                                Month 4-6
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="s.mjysc"
                                                            >
                                                                系统部署、试点运行
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-green-600"
                                                                data-oid="jifj3vo"
                                                            >
                                                                试点成功
                                                            </td>
                                                        </tr>
                                                        <tr data-oid="z77r49p">
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-900"
                                                                data-oid="qq2o93w"
                                                            >
                                                                推广阶段
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="knnrj.a"
                                                            >
                                                                Month 7-9
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="tn20u35"
                                                            >
                                                                全面推广、培训验收
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-green-600"
                                                                data-oid="0i_ssvs"
                                                            >
                                                                全面上线
                                                            </td>
                                                        </tr>
                                                        <tr data-oid="hne1ur8">
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-900"
                                                                data-oid="hdszr5h"
                                                            >
                                                                完善阶段
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="kealxf2"
                                                            >
                                                                Month 10
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="y1o.sq7"
                                                            >
                                                                优化完善、经验总结
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-green-600"
                                                                data-oid="djgo5cu"
                                                            >
                                                                项目验收
                                                            </td>
                                                        </tr>
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                {/* 8. 风险评估与应对 */}
                                <section id="risks" className="scroll-mt-24" data-oid="axo6fqe">
                                    <h2
                                        className="text-2xl font-bold text-gray-900 mb-6 flex items-center"
                                        data-oid="txd8:5k"
                                    >
                                        <span className="mr-3" data-oid="1n3nf2v">
                                            ⚠️
                                        </span>
                                        8. 风险评估与应对
                                    </h2>

                                    <div className="space-y-6" data-oid=":_7i0oc">
                                        <div data-oid="ec83s8t">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="a.vb7c."
                                            >
                                                8.1 风险识别
                                            </h3>
                                            <div className="space-y-4" data-oid="tq.7n9v">
                                                <div data-oid="e:5bexo">
                                                    <h4
                                                        className="font-medium text-gray-900 mb-3"
                                                        data-oid="lc5a4ba"
                                                    >
                                                        技术风险
                                                    </h4>
                                                    <div
                                                        className="overflow-x-auto"
                                                        data-oid="a73ro_x"
                                                    >
                                                        <table
                                                            className="w-full border border-gray-200 rounded-lg"
                                                            data-oid="l79sltp"
                                                        >
                                                            <thead
                                                                className="bg-gray-50"
                                                                data-oid="_-b2.wn"
                                                            >
                                                                <tr data-oid=".0ewcsu">
                                                                    <th
                                                                        className="px-4 py-3 text-left text-sm font-medium text-gray-900"
                                                                        data-oid="154sv._"
                                                                    >
                                                                        风险
                                                                    </th>
                                                                    <th
                                                                        className="px-4 py-3 text-left text-sm font-medium text-gray-900"
                                                                        data-oid="n8jqc4n"
                                                                    >
                                                                        可能性
                                                                    </th>
                                                                    <th
                                                                        className="px-4 py-3 text-left text-sm font-medium text-gray-900"
                                                                        data-oid="_vyu6zj"
                                                                    >
                                                                        影响度
                                                                    </th>
                                                                    <th
                                                                        className="px-4 py-3 text-left text-sm font-medium text-gray-900"
                                                                        data-oid="kma8:qi"
                                                                    >
                                                                        风险等级
                                                                    </th>
                                                                    <th
                                                                        className="px-4 py-3 text-left text-sm font-medium text-gray-900"
                                                                        data-oid="sjz_:7m"
                                                                    >
                                                                        应对措施
                                                                    </th>
                                                                </tr>
                                                            </thead>
                                                            <tbody
                                                                className="divide-y divide-gray-200"
                                                                data-oid="8wce0zi"
                                                            >
                                                                <tr data-oid="jqxte_m">
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-gray-900"
                                                                        data-oid="1usxe7t"
                                                                    >
                                                                        系统集成困难
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-yellow-600"
                                                                        data-oid="p4g_dr8"
                                                                    >
                                                                        中
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-red-600"
                                                                        data-oid="cpfs61j"
                                                                    >
                                                                        高
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-red-600"
                                                                        data-oid="avknse4"
                                                                    >
                                                                        高
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-blue-600"
                                                                        data-oid="92hrxiv"
                                                                    >
                                                                        提前做好接口设计
                                                                    </td>
                                                                </tr>
                                                                <tr data-oid="li3lphw">
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-gray-900"
                                                                        data-oid="0o2bcl."
                                                                    >
                                                                        数据迁移风险
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-green-600"
                                                                        data-oid="n945liw"
                                                                    >
                                                                        低
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-red-600"
                                                                        data-oid="7nj3wm9"
                                                                    >
                                                                        高
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-yellow-600"
                                                                        data-oid="4.y.gkw"
                                                                    >
                                                                        中
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-blue-600"
                                                                        data-oid="r9bwxa_"
                                                                    >
                                                                        制定详细迁移方案
                                                                    </td>
                                                                </tr>
                                                                <tr data-oid="pf6dqy:">
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-gray-900"
                                                                        data-oid="_6gu2bd"
                                                                    >
                                                                        设备故障风险
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-green-600"
                                                                        data-oid="kabdn4m"
                                                                    >
                                                                        低
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-yellow-600"
                                                                        data-oid="7-.z88t"
                                                                    >
                                                                        中
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-green-600"
                                                                        data-oid="peqlghp"
                                                                    >
                                                                        低
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-blue-600"
                                                                        data-oid="8w:d6tf"
                                                                    >
                                                                        建立备份机制
                                                                    </td>
                                                                </tr>
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div data-oid="lvjxgvl">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="zgea6ip"
                                            >
                                                8.2 风险应对策略
                                            </h3>
                                            <div
                                                className="grid md:grid-cols-2 gap-6"
                                                data-oid="0ufn.cg"
                                            >
                                                <div
                                                    className="bg-blue-50 p-4 rounded-lg border border-blue-200"
                                                    data-oid="4g5jm.u"
                                                >
                                                    <h4
                                                        className="font-medium text-blue-900 mb-3"
                                                        data-oid="c8x8j3o"
                                                    >
                                                        风险预防
                                                    </h4>
                                                    <ul
                                                        className="text-blue-700 text-sm space-y-1"
                                                        data-oid="imd.-y5"
                                                    >
                                                        <li data-oid="3r1iye6">• 充分的前期调研</li>
                                                        <li data-oid="41_lk:3">• 详细的方案设计</li>
                                                        <li data-oid="beryf3l">• 严格的质量控制</li>
                                                        <li data-oid="at7qwmb">• 完善的测试验证</li>
                                                    </ul>
                                                </div>
                                                <div
                                                    className="bg-green-50 p-4 rounded-lg border border-green-200"
                                                    data-oid=".t06aa3"
                                                >
                                                    <h4
                                                        className="font-medium text-green-900 mb-3"
                                                        data-oid="otpag7e"
                                                    >
                                                        风险缓解
                                                    </h4>
                                                    <ul
                                                        className="text-green-700 text-sm space-y-1"
                                                        data-oid="le0-ilt"
                                                    >
                                                        <li data-oid="7pznlpz">
                                                            • 建立风险监控机制
                                                        </li>
                                                        <li data-oid="nje.euz">
                                                            • 制定应急处理预案
                                                        </li>
                                                        <li data-oid="gmhdre9">
                                                            • 保持与专家的沟通
                                                        </li>
                                                        <li data-oid="34e.yrm">
                                                            • 及时调整实施策略
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                {/* 9. 质量管控 */}
                                <section id="quality" className="scroll-mt-24" data-oid=":id2uwi">
                                    <h2
                                        className="text-2xl font-bold text-gray-900 mb-6 flex items-center"
                                        data-oid="1:gruzf"
                                    >
                                        <span className="mr-3" data-oid="b9luvup">
                                            ✅
                                        </span>
                                        9. 质量管控
                                    </h2>

                                    <div className="space-y-6" data-oid="-h6yi_-">
                                        <div data-oid="t7yuq1m">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="hsq8207"
                                            >
                                                9.1 质量管理体系
                                            </h3>
                                            <div className="space-y-4" data-oid="x.7mht3">
                                                <div
                                                    className="bg-blue-50 p-4 rounded-lg border border-blue-200"
                                                    data-oid=".oepny."
                                                >
                                                    <h4
                                                        className="font-medium text-blue-900 mb-2"
                                                        data-oid="j9usgwb"
                                                    >
                                                        质量方针
                                                    </h4>
                                                    <p
                                                        className="text-blue-700 text-sm"
                                                        data-oid="n48lu:d"
                                                    >
                                                        确保UDI实施满足法规要求，建立可靠的产品追溯体系，持续改进质量管理水平。
                                                    </p>
                                                </div>
                                                <div
                                                    className="bg-green-50 p-4 rounded-lg border border-green-200"
                                                    data-oid="bggupjk"
                                                >
                                                    <h4
                                                        className="font-medium text-green-900 mb-2"
                                                        data-oid="dy7b5rh"
                                                    >
                                                        质量目标
                                                    </h4>
                                                    <ul
                                                        className="text-green-700 text-sm space-y-1"
                                                        data-oid="ys2x27c"
                                                    >
                                                        <li data-oid="w97on57">
                                                            • 系统功能符合率：100%
                                                        </li>
                                                        <li data-oid="xqlpbf9">
                                                            • 数据准确率：≥99.9%
                                                        </li>
                                                        <li data-oid="wj_s1ig">
                                                            • 系统可用率：≥99%
                                                        </li>
                                                        <li data-oid="85hagcw">
                                                            • 用户满意度：≥90%
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>

                                        <div data-oid="sg8t-ez">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="e8n8cot"
                                            >
                                                9.2 质量控制措施
                                            </h3>
                                            <div
                                                className="grid md:grid-cols-3 gap-6"
                                                data-oid="6dchsz3"
                                            >
                                                <div
                                                    className="bg-gray-50 p-4 rounded-lg"
                                                    data-oid="mm8y_pr"
                                                >
                                                    <h4
                                                        className="font-medium text-gray-900 mb-3"
                                                        data-oid="3mo7st7"
                                                    >
                                                        设计质量控制
                                                    </h4>
                                                    <ul
                                                        className="text-gray-600 text-sm space-y-1"
                                                        data-oid="4eaazau"
                                                    >
                                                        <li data-oid="k.eo8bp">• 方案评审机制</li>
                                                        <li data-oid="bgr:7_:">• 技术标准检查</li>
                                                        <li data-oid="2g.0pog">• 专家论证评价</li>
                                                    </ul>
                                                </div>
                                                <div
                                                    className="bg-gray-50 p-4 rounded-lg"
                                                    data-oid="_013wk2"
                                                >
                                                    <h4
                                                        className="font-medium text-gray-900 mb-3"
                                                        data-oid="c6hk5n0"
                                                    >
                                                        实施质量控制
                                                    </h4>
                                                    <ul
                                                        className="text-gray-600 text-sm space-y-1"
                                                        data-oid="irafr1j"
                                                    >
                                                        <li data-oid="fqc-35s">• 阶段性验收</li>
                                                        <li data-oid="ehdx0wo">• 里程碑检查</li>
                                                        <li data-oid="l._vm9h">• 持续监督检查</li>
                                                    </ul>
                                                </div>
                                                <div
                                                    className="bg-gray-50 p-4 rounded-lg"
                                                    data-oid="qyav4ye"
                                                >
                                                    <h4
                                                        className="font-medium text-gray-900 mb-3"
                                                        data-oid="nkekzh-"
                                                    >
                                                        成果质量控制
                                                    </h4>
                                                    <ul
                                                        className="text-gray-600 text-sm space-y-1"
                                                        data-oid="z1ops4x"
                                                    >
                                                        <li data-oid="acl4euc">• 功能测试验证</li>
                                                        <li data-oid="vy5_91k">• 性能测试验证</li>
                                                        <li data-oid="..4ok-i">• 用户验收测试</li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                {/* 10. 培训计划 */}
                                <section id="training" className="scroll-mt-24" data-oid="vs0t5df">
                                    <h2
                                        className="text-2xl font-bold text-gray-900 mb-6 flex items-center"
                                        data-oid="0:9op-7"
                                    >
                                        <span className="mr-3" data-oid="1rztmkl">
                                            📚
                                        </span>
                                        10. 培训计划
                                    </h2>

                                    <div className="space-y-6" data-oid="faqpc:x">
                                        <div data-oid="mjo:ml:">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="dv.itka"
                                            >
                                                10.1 培训体系
                                            </h3>
                                            <div
                                                className="grid md:grid-cols-3 gap-6"
                                                data-oid="x3ycvwe"
                                            >
                                                <div
                                                    className="bg-blue-50 p-4 rounded-lg border border-blue-200"
                                                    data-oid="ynwl3t2"
                                                >
                                                    <h4
                                                        className="font-medium text-blue-900 mb-2"
                                                        data-oid="e56h1x5"
                                                    >
                                                        高级管理层
                                                    </h4>
                                                    <p
                                                        className="text-blue-700 text-sm"
                                                        data-oid="j-g88b7"
                                                    >
                                                        政策法规、管理要求
                                                    </p>
                                                </div>
                                                <div
                                                    className="bg-green-50 p-4 rounded-lg border border-green-200"
                                                    data-oid="tk4glbz"
                                                >
                                                    <h4
                                                        className="font-medium text-green-900 mb-2"
                                                        data-oid="9_c.m6h"
                                                    >
                                                        中级管理层
                                                    </h4>
                                                    <p
                                                        className="text-green-700 text-sm"
                                                        data-oid="h:4zq39"
                                                    >
                                                        业务流程、操作规范
                                                    </p>
                                                </div>
                                                <div
                                                    className="bg-purple-50 p-4 rounded-lg border border-purple-200"
                                                    data-oid="rk3ztjz"
                                                >
                                                    <h4
                                                        className="font-medium text-purple-900 mb-2"
                                                        data-oid="wn43-rp"
                                                    >
                                                        基层操作员
                                                    </h4>
                                                    <p
                                                        className="text-purple-700 text-sm"
                                                        data-oid="pkibf1m"
                                                    >
                                                        具体操作、注意事项
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        <div data-oid="7ztsu4q">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid=".dj9f6s"
                                            >
                                                10.2 培训实施计划
                                            </h3>
                                            <div className="overflow-x-auto" data-oid="rofp:_d">
                                                <table
                                                    className="w-full border border-gray-200 rounded-lg"
                                                    data-oid="f4ycd8z"
                                                >
                                                    <thead
                                                        className="bg-gray-50"
                                                        data-oid="cyuksc4"
                                                    >
                                                        <tr data-oid="7w0j_i.">
                                                            <th
                                                                className="px-4 py-3 text-left text-sm font-medium text-gray-900"
                                                                data-oid="2d.5:08"
                                                            >
                                                                阶段
                                                            </th>
                                                            <th
                                                                className="px-4 py-3 text-left text-sm font-medium text-gray-900"
                                                                data-oid="_adh-qc"
                                                            >
                                                                培训对象
                                                            </th>
                                                            <th
                                                                className="px-4 py-3 text-left text-sm font-medium text-gray-900"
                                                                data-oid="gz470ni"
                                                            >
                                                                培训内容
                                                            </th>
                                                            <th
                                                                className="px-4 py-3 text-left text-sm font-medium text-gray-900"
                                                                data-oid="za_xs56"
                                                            >
                                                                培训方式
                                                            </th>
                                                            <th
                                                                className="px-4 py-3 text-left text-sm font-medium text-gray-900"
                                                                data-oid="r5txasl"
                                                            >
                                                                时间安排
                                                            </th>
                                                        </tr>
                                                    </thead>
                                                    <tbody
                                                        className="divide-y divide-gray-200"
                                                        data-oid="7ebqm::"
                                                    >
                                                        <tr data-oid="_qzwx_1">
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-900"
                                                                data-oid="q2uqdvf"
                                                            >
                                                                启动阶段
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="b3frreg"
                                                            >
                                                                项目组成员
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="v5b:sot"
                                                            >
                                                                UDI政策法规
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="2hqiv.m"
                                                            >
                                                                集中授课
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="9ipbj8r"
                                                            >
                                                                2天
                                                            </td>
                                                        </tr>
                                                        <tr data-oid="u8v4-8d">
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-900"
                                                                data-oid="6hve4b:"
                                                            >
                                                                实施阶段
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="7o5miar"
                                                            >
                                                                业务人员
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="bfpik:-"
                                                            >
                                                                系统操作
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="2gsydd6"
                                                            >
                                                                分批培训
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="h2t2xjf"
                                                            >
                                                                5天
                                                            </td>
                                                        </tr>
                                                        <tr data-oid="pwtaq-6">
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-900"
                                                                data-oid="k_f8apu"
                                                            >
                                                                推广阶段
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="2ldvgm8"
                                                            >
                                                                全体员工
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="o33aqv:"
                                                            >
                                                                操作规范
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="6e26ogc"
                                                            >
                                                                现场指导
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="vhs4iq-"
                                                            >
                                                                10天
                                                            </td>
                                                        </tr>
                                                        <tr data-oid="fd_7-mz">
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-900"
                                                                data-oid="d8pjcub"
                                                            >
                                                                运行阶段
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="y-d463."
                                                            >
                                                                新员工
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid=".0t8qvu"
                                                            >
                                                                综合培训
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="vtt.tcs"
                                                            >
                                                                定期培训
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="-pv5.4:"
                                                            >
                                                                持续
                                                            </td>
                                                        </tr>
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                {/* 11. 效果评估 */}
                                <section
                                    id="evaluation"
                                    className="scroll-mt-24"
                                    data-oid="4yqtas6"
                                >
                                    <h2
                                        className="text-2xl font-bold text-gray-900 mb-6 flex items-center"
                                        data-oid="z0ema58"
                                    >
                                        <span className="mr-3" data-oid="ix9q9:_">
                                            📈
                                        </span>
                                        11. 效果评估
                                    </h2>

                                    <div className="space-y-6" data-oid=".oe145d">
                                        <div data-oid="tplom6u">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="p7z2lfu"
                                            >
                                                11.1 评估指标体系
                                            </h3>
                                            <div
                                                className="grid md:grid-cols-3 gap-6"
                                                data-oid="l9vfcj."
                                            >
                                                <div
                                                    className="bg-blue-50 p-4 rounded-lg border border-blue-200"
                                                    data-oid="i:4s9db"
                                                >
                                                    <h4
                                                        className="font-medium text-blue-900 mb-3"
                                                        data-oid=":xyu4x_"
                                                    >
                                                        合规性指标
                                                    </h4>
                                                    <ul
                                                        className="text-blue-700 text-sm space-y-1"
                                                        data-oid="ou2t-ac"
                                                    >
                                                        <li data-oid=":10reic">
                                                            • UDI码制符合率：100%
                                                        </li>
                                                        <li data-oid="eavzl:0">
                                                            • 数据库提交及时率：100%
                                                        </li>
                                                        <li data-oid="lemrdex">
                                                            • 标识载体规范率：100%
                                                        </li>
                                                        <li data-oid="2f3s3k0">
                                                            • 法规要求满足率：100%
                                                        </li>
                                                    </ul>
                                                </div>
                                                <div
                                                    className="bg-green-50 p-4 rounded-lg border border-green-200"
                                                    data-oid="_n050ft"
                                                >
                                                    <h4
                                                        className="font-medium text-green-900 mb-3"
                                                        data-oid="go-gv_t"
                                                    >
                                                        功能性指标
                                                    </h4>
                                                    <ul
                                                        className="text-green-700 text-sm space-y-1"
                                                        data-oid="hy-zyn-"
                                                    >
                                                        <li data-oid="l1.s:06">
                                                            • 系统功能完整性：≥95%
                                                        </li>
                                                        <li data-oid="lakr:.t">
                                                            • 数据处理准确性：≥99.9%
                                                        </li>
                                                        <li data-oid="ja0jz8e">
                                                            • 系统响应时间：≤3秒
                                                        </li>
                                                        <li data-oid="1k:088g">
                                                            • 系统可用率：≥99%
                                                        </li>
                                                    </ul>
                                                </div>
                                                <div
                                                    className="bg-purple-50 p-4 rounded-lg border border-purple-200"
                                                    data-oid="l-9m_5x"
                                                >
                                                    <h4
                                                        className="font-medium text-purple-900 mb-3"
                                                        data-oid="ybo:u_2"
                                                    >
                                                        效益性指标
                                                    </h4>
                                                    <ul
                                                        className="text-purple-700 text-sm space-y-1"
                                                        data-oid="r.62ecr"
                                                    >
                                                        <li data-oid="40oge9q">
                                                            • 追溯效率提升：≥50%
                                                        </li>
                                                        <li data-oid="f47u8k9">
                                                            • 库存管理精度：≥98%
                                                        </li>
                                                        <li data-oid="q-1::l5">
                                                            • 召回响应时间：缩短70%
                                                        </li>
                                                        <li data-oid="m0h2lyv">
                                                            • 客户满意度：≥90%
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>

                                        <div data-oid="6q0_imy">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="zzvq6cv"
                                            >
                                                11.2 评估方法
                                            </h3>
                                            <div
                                                className="grid md:grid-cols-2 gap-6"
                                                data-oid="dzcnmjb"
                                            >
                                                <div
                                                    className="bg-gray-50 p-4 rounded-lg"
                                                    data-oid="_oi1ct6"
                                                >
                                                    <h4
                                                        className="font-medium text-gray-900 mb-3"
                                                        data-oid="8jvxc-3"
                                                    >
                                                        定量评估
                                                    </h4>
                                                    <ul
                                                        className="text-gray-600 text-sm space-y-1"
                                                        data-oid="h_j0_.y"
                                                    >
                                                        <li data-oid="qjq6gex">• 数据统计分析</li>
                                                        <li data-oid="-tsvpmz">• 系统性能监控</li>
                                                        <li data-oid="ge1xn6j">• 业务指标对比</li>
                                                        <li data-oid="dp0c-p_">• 成本效益分析</li>
                                                    </ul>
                                                </div>
                                                <div
                                                    className="bg-gray-50 p-4 rounded-lg"
                                                    data-oid="hpxd03k"
                                                >
                                                    <h4
                                                        className="font-medium text-gray-900 mb-3"
                                                        data-oid="7_c5c::"
                                                    >
                                                        定性评估
                                                    </h4>
                                                    <ul
                                                        className="text-gray-600 text-sm space-y-1"
                                                        data-oid="h1v6uud"
                                                    >
                                                        <li data-oid="2a.ucw2">• 用户满意度调查</li>
                                                        <li data-oid="yu0-z-c">• 专家评价意见</li>
                                                        <li data-oid="8iqqyqe">• 管理层反馈</li>
                                                        <li data-oid="k2jzwqd">• 第三方评估</li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                {/* 12. 附录 */}
                                <section id="appendix" className="scroll-mt-24" data-oid="ixj.j2z">
                                    <h2
                                        className="text-2xl font-bold text-gray-900 mb-6 flex items-center"
                                        data-oid="mlcf.j."
                                    >
                                        <span className="mr-3" data-oid="4abn-e3">
                                            📎
                                        </span>
                                        12. 附录
                                    </h2>

                                    <div className="space-y-6" data-oid=".22djin">
                                        <div data-oid="0qwi105">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="mo778dl"
                                            >
                                                12.1 相关法规文件清单
                                            </h3>
                                            <div
                                                className="bg-gray-50 p-4 rounded-lg"
                                                data-oid="jj-v44n"
                                            >
                                                <ol
                                                    className="text-gray-600 text-sm space-y-2"
                                                    data-oid="0691y:g"
                                                >
                                                    <li data-oid="oh8zp85">
                                                        1.
                                                        《医疗器械唯一标识系统规则》（国家药监局令第53号）
                                                    </li>
                                                    <li data-oid="8zouyl:">
                                                        2. 《医疗器械唯一标识数据库基本数据集》
                                                    </li>
                                                    <li data-oid="wgzj_8-">
                                                        3. 《医疗器械唯一标识系统试点工作方案》
                                                    </li>
                                                    <li data-oid="-t21kat">
                                                        4.
                                                        《关于做好第一批实施医疗器械唯一标识工作有关事项的通告》
                                                    </li>
                                                </ol>
                                            </div>
                                        </div>

                                        <div data-oid="usi9:83">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="rjcnb_0"
                                            >
                                                12.2 检查清单
                                            </h3>
                                            <div
                                                className="grid md:grid-cols-2 gap-6"
                                                data-oid="27r7qua"
                                            >
                                                <div
                                                    className="bg-blue-50 p-4 rounded-lg border border-blue-200"
                                                    data-oid="44.5wi0"
                                                >
                                                    <h4
                                                        className="font-medium text-blue-900 mb-3"
                                                        data-oid="_vrtvtn"
                                                    >
                                                        UDI合规检查清单
                                                    </h4>
                                                    <div
                                                        className="space-y-2 text-sm text-blue-700"
                                                        data-oid="h2scrl:"
                                                    >
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="x6b_1fp"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="n.4n3ot"
                                                            />

                                                            <span data-oid="obndu.e">
                                                                产品DI编码是否唯一
                                                            </span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="uzilp12"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="yyjt3tn"
                                                            />

                                                            <span data-oid="wadlv2a">
                                                                生产PI信息是否完整
                                                            </span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="r-p4fe_"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="vthvhjq"
                                                            />

                                                            <span data-oid="oseggal">
                                                                标识载体是否规范
                                                            </span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="ro4f2kq"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid=".skid-f"
                                                            />

                                                            <span data-oid=".nrgv6v">
                                                                数据库提交是否及时
                                                            </span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="inh:kpm"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="9_fkf-2"
                                                            />

                                                            <span data-oid="1:3bpbi">
                                                                追溯信息是否准确
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div
                                                    className="bg-green-50 p-4 rounded-lg border border-green-200"
                                                    data-oid="th_dzjj"
                                                >
                                                    <h4
                                                        className="font-medium text-green-900 mb-3"
                                                        data-oid="pt.pc_o"
                                                    >
                                                        系统验收检查清单
                                                    </h4>
                                                    <div
                                                        className="space-y-2 text-sm text-green-700"
                                                        data-oid="rf1r-u4"
                                                    >
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="vx9o551"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="f0k_lb9"
                                                            />

                                                            <span data-oid="3pzpntw">
                                                                编码生成功能
                                                            </span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="60fcbdb"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="7am61tf"
                                                            />

                                                            <span data-oid="415scj0">
                                                                标识打印功能
                                                            </span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="hqttysf"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="u-eoh5k"
                                                            />

                                                            <span data-oid="t0z:t8t">
                                                                数据采集功能
                                                            </span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="y6lq-60"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid=":6yuyah"
                                                            />

                                                            <span data-oid="nzkpnj4">
                                                                追溯查询功能
                                                            </span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="olo9wd8"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid=".eepu3p"
                                                            />

                                                            <span data-oid=".aa8shs">
                                                                数据导入导出功能
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div data-oid="0fh3kem">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="jwrfw4o"
                                            >
                                                12.3 联系方式
                                            </h3>
                                            <div
                                                className="grid md:grid-cols-2 gap-6"
                                                data-oid="vf_2d8x"
                                            >
                                                <div
                                                    className="bg-gray-50 p-4 rounded-lg"
                                                    data-oid="dqvupmi"
                                                >
                                                    <h4
                                                        className="font-medium text-gray-900 mb-3"
                                                        data-oid="ns6n00a"
                                                    >
                                                        项目团队联系方式
                                                    </h4>
                                                    <div
                                                        className="space-y-2 text-sm text-gray-600"
                                                        data-oid=".addb26"
                                                    >
                                                        <p data-oid="jkklmgv">
                                                            <strong data-oid="-l0l0-g">
                                                                项目经理：
                                                            </strong>{' '}
                                                            [姓名] [电话] [邮箱]
                                                        </p>
                                                        <p data-oid="o:tj14f">
                                                            <strong data-oid="rx-5ag-">
                                                                技术负责人：
                                                            </strong>{' '}
                                                            [姓名] [电话] [邮箱]
                                                        </p>
                                                        <p data-oid="vg7ijaa">
                                                            <strong data-oid="8uwno2h">
                                                                业务负责人：
                                                            </strong>{' '}
                                                            [姓名] [电话] [邮箱]
                                                        </p>
                                                    </div>
                                                </div>
                                                <div
                                                    className="bg-gray-50 p-4 rounded-lg"
                                                    data-oid="-p2p-mk"
                                                >
                                                    <h4
                                                        className="font-medium text-gray-900 mb-3"
                                                        data-oid="biuaoii"
                                                    >
                                                        外部支持联系方式
                                                    </h4>
                                                    <div
                                                        className="space-y-2 text-sm text-gray-600"
                                                        data-oid="r36cyvr"
                                                    >
                                                        <p data-oid="4py4ct6">
                                                            <strong data-oid="766h83w">
                                                                中国物品编码中心：
                                                            </strong>{' '}
                                                            010-84295058
                                                        </p>
                                                        <p data-oid="ik2.3d.">
                                                            <strong data-oid="rvn3ofi">
                                                                国家药监局：
                                                            </strong>{' '}
                                                            010-88330866
                                                        </p>
                                                        <p data-oid="lsx27cq">
                                                            <strong data-oid="x0cbogx">
                                                                技术服务商：
                                                            </strong>{' '}
                                                            [联系方式]
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </section>
                            </div>

                            {/* Document Footer */}
                            <div
                                className="p-8 border-t border-gray-200 bg-gray-50 text-center"
                                data-oid="ug8lin."
                            >
                                <p
                                    className="text-lg font-semibold text-gray-900 mb-2"
                                    data-oid="0r059sd"
                                >
                                    文档结束
                                </p>
                                <p className="text-sm text-gray-600 italic" data-oid="7i323-k">
                                    *本模板可根据企业实际情况进行调整和完善*
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
