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
        <div className="min-h-screen bg-gray-50" data-oid="m6::orr">
            {/* Header */}
            <header
                className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50"
                data-oid="tt3mwht"
            >
                <div className="max-w-7xl mx-auto px-6 py-4" data-oid="036e7ga">
                    <div className="flex justify-between items-center" data-oid="3h4c81h">
                        <div className="flex items-center space-x-3" data-oid=":hki_mb">
                            <Link
                                href="/"
                                className="flex items-center space-x-3"
                                data-oid="3s9t83h"
                            >
                                <Image
                                    src="/logo.png"
                                    alt="南通南联软件有限公司"
                                    width={40}
                                    height={40}
                                    className="w-10 h-10"
                                    data-oid=":lowob."
                                />

                                <span
                                    className="text-xl font-semibold text-gray-800"
                                    data-oid="ibg99xl"
                                >
                                    南通南联软件有限公司
                                </span>
                            </Link>
                        </div>
                        <div className="flex items-center space-x-4" data-oid="ecv6zo:">
                            <span className="text-sm text-gray-600" data-oid="29-ac31">
                                UDI实施方案模板
                            </span>
                            <Link
                                href="/"
                                className="px-4 py-2 text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
                                data-oid=".zrecw9"
                            >
                                返回首页
                            </Link>
                        </div>
                    </div>
                </div>
            </header>

            <div className="max-w-7xl mx-auto px-6 py-8" data-oid="iyxkqtt">
                <div className="grid lg:grid-cols-4 gap-8" data-oid="_pd164q">
                    {/* Sidebar Navigation */}
                    <div className="lg:col-span-1" data-oid="3o:omr_">
                        <div
                            className="bg-white rounded-lg shadow-sm border border-gray-200 sticky top-24"
                            data-oid="497e9ed"
                        >
                            <div className="p-6" data-oid="u5hoapa">
                                <h3
                                    className="text-lg font-semibold text-gray-900 mb-4"
                                    data-oid="g8k0:2l"
                                >
                                    目录导航
                                </h3>
                                <nav className="space-y-2" data-oid="1poqooj">
                                    {sections.map((section) => (
                                        <button
                                            key={section.id}
                                            onClick={() => scrollToSection(section.id)}
                                            className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors flex items-center space-x-2 ${
                                                activeSection === section.id
                                                    ? 'bg-blue-50 text-blue-700 border border-blue-200'
                                                    : 'text-gray-600 hover:bg-gray-50'
                                            }`}
                                            data-oid="z1pn6dj"
                                        >
                                            <span data-oid="j8o97xa">{section.icon}</span>
                                            <span data-oid="puel2_4">{section.title}</span>
                                        </button>
                                    ))}
                                </nav>
                            </div>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="lg:col-span-3" data-oid="idhfoj6">
                        <div
                            className="bg-white rounded-lg shadow-sm border border-gray-200"
                            data-oid="6-j1v-1"
                        >
                            {/* Document Header */}
                            <div
                                className="p-8 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-indigo-50"
                                data-oid="sn:srv6"
                            >
                                <h1
                                    className="text-3xl font-bold text-gray-900 mb-4"
                                    data-oid="4_kshqn"
                                >
                                    医疗器械UDI实施方案模板
                                </h1>
                                <div
                                    className="grid md:grid-cols-2 gap-4 text-sm text-gray-600"
                                    data-oid="oef1844"
                                >
                                    <div data-oid="89:35bk">
                                        <p data-oid="3wt56a7">
                                            <strong data-oid="dih_y0a">文档版本：</strong> v3.0
                                        </p>
                                        <p data-oid="8rov6b1">
                                            <strong data-oid="lls:v7_">编制单位：</strong>{' '}
                                            南通南联软件有限公司
                                        </p>
                                    </div>
                                    <div data-oid="0dzu:mw">
                                        <p data-oid="k3iiao7">
                                            <strong data-oid="sfqxg8h">编制日期：</strong> 2025年1月
                                        </p>
                                        <p data-oid="xtwb5qa">
                                            <strong data-oid="y:-8-fq">适用范围：</strong>{' '}
                                            医疗器械生产企业UDI合规实施
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="p-8 space-y-12" data-oid="95r0e8t">
                                {/* 1. 项目概述 */}
                                <section id="overview" className="scroll-mt-24" data-oid="8k4vyoq">
                                    <h2
                                        className="text-2xl font-bold text-gray-900 mb-6 flex items-center"
                                        data-oid="-4_m_ka"
                                    >
                                        <span className="mr-3" data-oid="w4pe699">
                                            📋
                                        </span>
                                        1. 项目概述
                                    </h2>

                                    <div className="space-y-6" data-oid="s:_.yl0">
                                        <div data-oid="d9sm:zu">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="pppz.4m"
                                            >
                                                1.1 项目背景
                                            </h3>
                                            <p
                                                className="text-gray-600 leading-relaxed"
                                                data-oid="8deb70_"
                                            >
                                                根据国家药品监督管理局《医疗器械唯一标识系统规则》（国家药监局令第53号）和相关配套文件要求，
                                                医疗器械生产企业需在规定时间内完成UDI系统实施，实现医疗器械全生命周期追溯管理。
                                            </p>
                                        </div>

                                        <div data-oid="efd:w42">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="ktz1a.2"
                                            >
                                                1.2 项目目标
                                            </h3>
                                            <div
                                                className="grid md:grid-cols-2 gap-4"
                                                data-oid="yv_te0."
                                            >
                                                <div
                                                    className="bg-blue-50 p-4 rounded-lg border border-blue-200"
                                                    data-oid="cqoai9r"
                                                >
                                                    <h4
                                                        className="font-medium text-blue-900 mb-2"
                                                        data-oid="11gnnpd"
                                                    >
                                                        合规目标
                                                    </h4>
                                                    <p
                                                        className="text-blue-700 text-sm"
                                                        data-oid="7houeb-"
                                                    >
                                                        满足国家药监局UDI法规要求
                                                    </p>
                                                </div>
                                                <div
                                                    className="bg-green-50 p-4 rounded-lg border border-green-200"
                                                    data-oid="tkd4_lg"
                                                >
                                                    <h4
                                                        className="font-medium text-green-900 mb-2"
                                                        data-oid="j-lcar7"
                                                    >
                                                        管理目标
                                                    </h4>
                                                    <p
                                                        className="text-green-700 text-sm"
                                                        data-oid="-o5rx5h"
                                                    >
                                                        建立完善的产品追溯体系
                                                    </p>
                                                </div>
                                                <div
                                                    className="bg-purple-50 p-4 rounded-lg border border-purple-200"
                                                    data-oid="_x4qu6h"
                                                >
                                                    <h4
                                                        className="font-medium text-purple-900 mb-2"
                                                        data-oid="-b8txhy"
                                                    >
                                                        效率目标
                                                    </h4>
                                                    <p
                                                        className="text-purple-700 text-sm"
                                                        data-oid="ux8jbj1"
                                                    >
                                                        提升供应链管理效率
                                                    </p>
                                                </div>
                                                <div
                                                    className="bg-orange-50 p-4 rounded-lg border border-orange-200"
                                                    data-oid="c1og.qw"
                                                >
                                                    <h4
                                                        className="font-medium text-orange-900 mb-2"
                                                        data-oid="srs5fr3"
                                                    >
                                                        质量目标
                                                    </h4>
                                                    <p
                                                        className="text-orange-700 text-sm"
                                                        data-oid="ji5e0eg"
                                                    >
                                                        增强产品质量控制能力
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        <div data-oid="tc3yjxi">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="g6.c27r"
                                            >
                                                1.3 实施原则
                                            </h3>
                                            <div className="space-y-3" data-oid="_to.juf">
                                                {[
                                                    { title: '合规性', desc: '严格遵循法规要求' },
                                                    { title: '系统性', desc: '全流程统一规划' },
                                                    { title: '实用性', desc: '结合企业实际情况' },
                                                    { title: '前瞻性', desc: '考虑未来发展需求' },
                                                ].map((principle, index) => (
                                                    <div
                                                        key={index}
                                                        className="flex items-center space-x-3"
                                                        data-oid="bygv95w"
                                                    >
                                                        <div
                                                            className="w-2 h-2 bg-blue-600 rounded-full"
                                                            data-oid="1tswdxw"
                                                        ></div>
                                                        <span
                                                            className="font-medium text-gray-800"
                                                            data-oid="_a1cvqq"
                                                        >
                                                            {principle.title}：
                                                        </span>
                                                        <span
                                                            className="text-gray-600"
                                                            data-oid="4odipk."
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
                                    data-oid="plmpc5t"
                                >
                                    <h2
                                        className="text-2xl font-bold text-gray-900 mb-6 flex items-center"
                                        data-oid="pqbpu3b"
                                    >
                                        <span className="mr-3" data-oid="-0liyl3">
                                            🎯
                                        </span>
                                        2. 实施目标与范围
                                    </h2>

                                    <div className="space-y-6" data-oid="rf0rf6o">
                                        <div data-oid="_r9nfy7">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="979j-si"
                                            >
                                                2.1 总体目标
                                            </h3>
                                            <p className="text-gray-600 mb-4" data-oid="kz2:ll7">
                                                建立符合法规要求的UDI系统，实现：
                                            </p>
                                            <ul
                                                className="space-y-2 text-gray-600"
                                                data-oid="be8b8qa"
                                            >
                                                <li
                                                    className="flex items-start space-x-2"
                                                    data-oid=".4sw8gl"
                                                >
                                                    <span
                                                        className="text-blue-600 mt-1"
                                                        data-oid="g7p0w:9"
                                                    >
                                                        •
                                                    </span>
                                                    <span data-oid="wmmi9ze">
                                                        产品唯一标识的生成、赋予和管理
                                                    </span>
                                                </li>
                                                <li
                                                    className="flex items-start space-x-2"
                                                    data-oid="qo.w.wz"
                                                >
                                                    <span
                                                        className="text-blue-600 mt-1"
                                                        data-oid="txm.5:x"
                                                    >
                                                        •
                                                    </span>
                                                    <span data-oid="2geov-b">
                                                        UDI数据库的建立和维护
                                                    </span>
                                                </li>
                                                <li
                                                    className="flex items-start space-x-2"
                                                    data-oid="15mnyeg"
                                                >
                                                    <span
                                                        className="text-blue-600 mt-1"
                                                        data-oid="3i.hsii"
                                                    >
                                                        •
                                                    </span>
                                                    <span data-oid="c-e:ugv">
                                                        产品追溯体系的完善
                                                    </span>
                                                </li>
                                                <li
                                                    className="flex items-start space-x-2"
                                                    data-oid="2:.y2tl"
                                                >
                                                    <span
                                                        className="text-blue-600 mt-1"
                                                        data-oid="_uvsn34"
                                                    >
                                                        •
                                                    </span>
                                                    <span data-oid="d8cis_1">
                                                        供应链各环节的信息互联互通
                                                    </span>
                                                </li>
                                            </ul>
                                        </div>

                                        <div data-oid="h7tu:o2">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="iofwkjj"
                                            >
                                                2.2 实施范围
                                            </h3>
                                            <div
                                                className="grid md:grid-cols-3 gap-6"
                                                data-oid="-w762xx"
                                            >
                                                <div
                                                    className="bg-gray-50 p-4 rounded-lg"
                                                    data-oid="i07xkwg"
                                                >
                                                    <h4
                                                        className="font-medium text-gray-900 mb-3"
                                                        data-oid="f:7ufis"
                                                    >
                                                        产品范围
                                                    </h4>
                                                    <ul
                                                        className="space-y-1 text-sm text-gray-600"
                                                        data-oid="fpzk1ox"
                                                    >
                                                        <li data-oid="xe99q6z">• 第三类医疗器械</li>
                                                        <li data-oid="czk2yf4">• 第二类医疗器械</li>
                                                        <li data-oid="wm2zz-1">• 第一类医疗器械</li>
                                                    </ul>
                                                </div>
                                                <div
                                                    className="bg-gray-50 p-4 rounded-lg"
                                                    data-oid="qgfakqr"
                                                >
                                                    <h4
                                                        className="font-medium text-gray-900 mb-3"
                                                        data-oid="wom-s6z"
                                                    >
                                                        业务范围
                                                    </h4>
                                                    <ul
                                                        className="space-y-1 text-sm text-gray-600"
                                                        data-oid="svsr96q"
                                                    >
                                                        <li data-oid="pxk_og:">• 产品注册管理</li>
                                                        <li data-oid="5t0-1e3">• 生产过程管理</li>
                                                        <li data-oid="d2:21d_">• 质量管理</li>
                                                        <li data-oid="gx2f8mn">• 销售管理</li>
                                                        <li data-oid="5ivzgfm">• 售后服务管理</li>
                                                    </ul>
                                                </div>
                                                <div
                                                    className="bg-gray-50 p-4 rounded-lg"
                                                    data-oid="4anrdzu"
                                                >
                                                    <h4
                                                        className="font-medium text-gray-900 mb-3"
                                                        data-oid="cyv_3ov"
                                                    >
                                                        系统范围
                                                    </h4>
                                                    <ul
                                                        className="space-y-1 text-sm text-gray-600"
                                                        data-oid="3_ldmpi"
                                                    >
                                                        <li data-oid="cgkn.4b">• UDI编码系统</li>
                                                        <li data-oid="qwcxygo">• 生产管理系统</li>
                                                        <li data-oid="b0h68ii">• 质量管理系统</li>
                                                        <li data-oid="ml4paw6">• 仓储管理系统</li>
                                                        <li data-oid="-puoao2">• 销售管理系统</li>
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
                                    data-oid="gb8i4r8"
                                >
                                    <h2
                                        className="text-2xl font-bold text-gray-900 mb-6 flex items-center"
                                        data-oid="ty8lkxk"
                                    >
                                        <span className="mr-3" data-oid="5tn:70j">
                                            📜
                                        </span>
                                        3. 法规要求分析
                                    </h2>

                                    <div className="space-y-6" data-oid="v2bzm8x">
                                        <div data-oid="0svpo.p">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="fdc5zbr"
                                            >
                                                3.1 核心法规文件
                                            </h3>
                                            <div className="overflow-x-auto" data-oid="-qnt2wm">
                                                <table
                                                    className="w-full border border-gray-200 rounded-lg"
                                                    data-oid="9mbwfkx"
                                                >
                                                    <thead
                                                        className="bg-gray-50"
                                                        data-oid="n46:he8"
                                                    >
                                                        <tr data-oid="_n.tjpt">
                                                            <th
                                                                className="px-4 py-3 text-left text-sm font-medium text-gray-900 border-b"
                                                                data-oid="bzrc75u"
                                                            >
                                                                法规文件
                                                            </th>
                                                            <th
                                                                className="px-4 py-3 text-left text-sm font-medium text-gray-900 border-b"
                                                                data-oid="a3rh6i2"
                                                            >
                                                                发布机构
                                                            </th>
                                                            <th
                                                                className="px-4 py-3 text-left text-sm font-medium text-gray-900 border-b"
                                                                data-oid="qcp42s0"
                                                            >
                                                                主要内容
                                                            </th>
                                                        </tr>
                                                    </thead>
                                                    <tbody
                                                        className="divide-y divide-gray-200"
                                                        data-oid="-j2t68n"
                                                    >
                                                        <tr data-oid="d6w.5ij">
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-900"
                                                                data-oid="y_.ceoy"
                                                            >
                                                                《医疗器械唯一标识系统规则》
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="yxvif:e"
                                                            >
                                                                国家药监局
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="3k8r679"
                                                            >
                                                                UDI系统基本要求
                                                            </td>
                                                        </tr>
                                                        <tr data-oid="_guc-qx">
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-900"
                                                                data-oid="s:v3qiy"
                                                            >
                                                                《医疗器械唯一标识数据库基本数据集》
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="8fk5_29"
                                                            >
                                                                国家药监局
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="zeov3he"
                                                            >
                                                                数据要求规范
                                                            </td>
                                                        </tr>
                                                        <tr data-oid="xn99q4k">
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-900"
                                                                data-oid="7yctf-s"
                                                            >
                                                                《医疗器械唯一标识系统试点工作方案》
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="mul5.n2"
                                                            >
                                                                国家药监局
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="eo-j6c6"
                                                            >
                                                                试点实施指导
                                                            </td>
                                                        </tr>
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>

                                        <div data-oid="-vxahb4">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="7drqzau"
                                            >
                                                3.2 关键要求解读
                                            </h3>
                                            <div className="space-y-4" data-oid="ojtakw:">
                                                <div
                                                    className="bg-blue-50 p-4 rounded-lg border border-blue-200"
                                                    data-oid="4vjp2jd"
                                                >
                                                    <h4
                                                        className="font-medium text-blue-900 mb-2"
                                                        data-oid="od6556w"
                                                    >
                                                        UDI码制要求
                                                    </h4>
                                                    <ul
                                                        className="text-blue-700 text-sm space-y-1"
                                                        data-oid="tm.z4nd"
                                                    >
                                                        <li data-oid="83._n73">
                                                            • 产品标识（DI）：唯一且稳定
                                                        </li>
                                                        <li data-oid="9g5ze:h">
                                                            • 生产标识（PI）：可变信息
                                                        </li>
                                                        <li data-oid="l_.k4v7">
                                                            • 编码机构：GS1、HIBC、ICCBBA
                                                        </li>
                                                    </ul>
                                                </div>
                                                <div
                                                    className="bg-green-50 p-4 rounded-lg border border-green-200"
                                                    data-oid="p6n_hkc"
                                                >
                                                    <h4
                                                        className="font-medium text-green-900 mb-2"
                                                        data-oid=":42d::z"
                                                    >
                                                        时间节点要求
                                                    </h4>
                                                    <ul
                                                        className="text-green-700 text-sm space-y-1"
                                                        data-oid="zg.-1j-"
                                                    >
                                                        <li data-oid="a842.x9">
                                                            • 第三类医疗器械：2021年1月1日起
                                                        </li>
                                                        <li data-oid="95.kh6e">
                                                            • 第二类医疗器械：2022年6月1日起
                                                        </li>
                                                        <li data-oid=":h2uy40">
                                                            • 第一类医疗器械：2023年6月1日起
                                                        </li>
                                                    </ul>
                                                </div>
                                                <div
                                                    className="bg-purple-50 p-4 rounded-lg border border-purple-200"
                                                    data-oid="elinnm5"
                                                >
                                                    <h4
                                                        className="font-medium text-purple-900 mb-2"
                                                        data-oid="0f5_qli"
                                                    >
                                                        标识载体要求
                                                    </h4>
                                                    <ul
                                                        className="text-purple-700 text-sm space-y-1"
                                                        data-oid="x4d944y"
                                                    >
                                                        <li data-oid="ysmkrot">• 人工可读形式</li>
                                                        <li data-oid="38ii575">
                                                            • 机器可读形式（条形码/二维码）
                                                        </li>
                                                        <li data-oid="k.0d06.">
                                                            • 载体选择与产品特性匹配
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                {/* 4. 现状调研与差距分析 */}
                                <section id="analysis" className="scroll-mt-24" data-oid="drbhp_2">
                                    <h2
                                        className="text-2xl font-bold text-gray-900 mb-6 flex items-center"
                                        data-oid="rdalyhh"
                                    >
                                        <span className="mr-3" data-oid="7z5w0yz">
                                            🔍
                                        </span>
                                        4. 现状调研与差距分析
                                    </h2>

                                    <div className="space-y-6" data-oid="v4id92_">
                                        <div data-oid="taz-t::">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="h6a1xgs"
                                            >
                                                4.1 现状调研
                                            </h3>
                                            <div
                                                className="grid md:grid-cols-3 gap-6"
                                                data-oid="g536bpo"
                                            >
                                                <div
                                                    className="bg-gray-50 p-4 rounded-lg"
                                                    data-oid="bq6:1e."
                                                >
                                                    <h4
                                                        className="font-medium text-gray-900 mb-3"
                                                        data-oid="us0pcg8"
                                                    >
                                                        产品情况调研
                                                    </h4>
                                                    <div
                                                        className="space-y-2 text-sm text-gray-600"
                                                        data-oid="f:3hu9j"
                                                    >
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="x2k-_h-"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="-jiwa0."
                                                            />

                                                            <span data-oid="9ognji.">
                                                                产品注册证清单
                                                            </span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="isvu35h"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="sdrqsyl"
                                                            />

                                                            <span data-oid="h-nlkhl">
                                                                产品技术要求
                                                            </span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="v:udlx:"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="qzhc8tb"
                                                            />

                                                            <span data-oid="cl3fdrz">
                                                                现有编码体系
                                                            </span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="g2oukts"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="v_w:4cs"
                                                            />

                                                            <span data-oid="a_2hq_c">
                                                                包装标识现状
                                                            </span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="vdlsnr0"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="xep2mqs"
                                                            />

                                                            <span data-oid="eym_o:z">
                                                                生产工艺流程
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div
                                                    className="bg-gray-50 p-4 rounded-lg"
                                                    data-oid="3:i.:x7"
                                                >
                                                    <h4
                                                        className="font-medium text-gray-900 mb-3"
                                                        data-oid="cfhg-:f"
                                                    >
                                                        信息系统调研
                                                    </h4>
                                                    <div
                                                        className="space-y-2 text-sm text-gray-600"
                                                        data-oid="jeoub3h"
                                                    >
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="k5s4v3e"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid=".2:-lc7"
                                                            />

                                                            <span data-oid="qklah5d">
                                                                ERP系统现状
                                                            </span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="547yhei"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="tjzjsap"
                                                            />

                                                            <span data-oid="53o8vb:">
                                                                生产管理系统
                                                            </span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="3f5k._y"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="uc0s7d7"
                                                            />

                                                            <span data-oid="d9ypt0o">
                                                                质量管理系统
                                                            </span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="_-k0e7:"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="jfkh.-5"
                                                            />

                                                            <span data-oid="s.kgsme">
                                                                仓储管理系统
                                                            </span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="l-l:__."
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="-7iiftz"
                                                            />

                                                            <span data-oid="67oh3gu">
                                                                数据接口能力
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div
                                                    className="bg-gray-50 p-4 rounded-lg"
                                                    data-oid="yxhf77t"
                                                >
                                                    <h4
                                                        className="font-medium text-gray-900 mb-3"
                                                        data-oid="en5khkv"
                                                    >
                                                        组织管理调研
                                                    </h4>
                                                    <div
                                                        className="space-y-2 text-sm text-gray-600"
                                                        data-oid="2mt0_8o"
                                                    >
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="dgv-8.u"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="ldbnmhj"
                                                            />

                                                            <span data-oid="vf0xa-v">组织架构</span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="e1marof"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="0_p1:r:"
                                                            />

                                                            <span data-oid="5fsvkbx">人员配置</span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="qul7i_3"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="rwvextn"
                                                            />

                                                            <span data-oid="m7b7h4q">管理制度</span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="glh1ft0"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="2z8953e"
                                                            />

                                                            <span data-oid="33zfzvf">操作流程</span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="6tiwy71"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid=".4nrp:d"
                                                            />

                                                            <span data-oid="o:_hw-b">培训需求</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div data-oid="7wz-8aj">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="y-7c5u_"
                                            >
                                                4.2 差距分析
                                            </h3>
                                            <div className="space-y-4" data-oid="4pac1uu">
                                                <div data-oid="yd9wvzc">
                                                    <h4
                                                        className="font-medium text-gray-900 mb-3"
                                                        data-oid="wgzc9s_"
                                                    >
                                                        技术差距
                                                    </h4>
                                                    <div
                                                        className="overflow-x-auto"
                                                        data-oid="u:32-sa"
                                                    >
                                                        <table
                                                            className="w-full border border-gray-200 rounded-lg"
                                                            data-oid="0eu.uap"
                                                        >
                                                            <thead
                                                                className="bg-gray-50"
                                                                data-oid="vms6n7o"
                                                            >
                                                                <tr data-oid="8ruf7lf">
                                                                    <th
                                                                        className="px-4 py-3 text-left text-sm font-medium text-gray-900"
                                                                        data-oid="2lllc::"
                                                                    >
                                                                        现状
                                                                    </th>
                                                                    <th
                                                                        className="px-4 py-3 text-left text-sm font-medium text-gray-900"
                                                                        data-oid="jvap5j_"
                                                                    >
                                                                        目标要求
                                                                    </th>
                                                                    <th
                                                                        className="px-4 py-3 text-left text-sm font-medium text-gray-900"
                                                                        data-oid="3ejan0r"
                                                                    >
                                                                        差距
                                                                    </th>
                                                                    <th
                                                                        className="px-4 py-3 text-left text-sm font-medium text-gray-900"
                                                                        data-oid="9.uo9sk"
                                                                    >
                                                                        改进措施
                                                                    </th>
                                                                </tr>
                                                            </thead>
                                                            <tbody
                                                                className="divide-y divide-gray-200"
                                                                data-oid=".o:q73f"
                                                            >
                                                                <tr data-oid="s_e2hm7">
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-gray-600"
                                                                        data-oid="26tis7y"
                                                                    >
                                                                        内部编码体系
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-gray-600"
                                                                        data-oid="prg1ne0"
                                                                    >
                                                                        UDI标准编码
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-red-600"
                                                                        data-oid=".pwlmbk"
                                                                    >
                                                                        编码规则不符合
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-blue-600"
                                                                        data-oid="hquk5.-"
                                                                    >
                                                                        重新设计编码体系
                                                                    </td>
                                                                </tr>
                                                                <tr data-oid="zlp9s4-">
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-gray-600"
                                                                        data-oid="di2mhfy"
                                                                    >
                                                                        手工标识
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-gray-600"
                                                                        data-oid="y37_le-"
                                                                    >
                                                                        自动化标识
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-red-600"
                                                                        data-oid="4c8t:rg"
                                                                    >
                                                                        缺乏自动化设备
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-blue-600"
                                                                        data-oid="7etkgzu"
                                                                    >
                                                                        采购标识设备
                                                                    </td>
                                                                </tr>
                                                                <tr data-oid="6vg.fd-">
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-gray-600"
                                                                        data-oid="5b7n7:l"
                                                                    >
                                                                        独立系统
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-gray-600"
                                                                        data-oid="u3lsmgi"
                                                                    >
                                                                        集成系统
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-red-600"
                                                                        data-oid="4.lzjrs"
                                                                    >
                                                                        系统间缺乏集成
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-blue-600"
                                                                        data-oid="8f_g9h2"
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
                                <section id="strategy" className="scroll-mt-24" data-oid="-pnrmhp">
                                    <h2
                                        className="text-2xl font-bold text-gray-900 mb-6 flex items-center"
                                        data-oid="_:70vm3"
                                    >
                                        <span className="mr-3" data-oid="tx8528p">
                                            📊
                                        </span>
                                        5. 实施策略与方案
                                    </h2>

                                    <div className="space-y-6" data-oid="unv6kkb">
                                        <div data-oid="j-k.5qu">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="rtrtt-."
                                            >
                                                5.1 实施策略
                                            </h3>
                                            <div
                                                className="grid md:grid-cols-2 gap-6"
                                                data-oid="c93i3rp"
                                            >
                                                <div
                                                    className="bg-blue-50 p-4 rounded-lg border border-blue-200"
                                                    data-oid="sdkl.at"
                                                >
                                                    <h4
                                                        className="font-medium text-blue-900 mb-3"
                                                        data-oid="4w6imh9"
                                                    >
                                                        分阶段实施
                                                    </h4>
                                                    <ul
                                                        className="text-blue-700 text-sm space-y-1"
                                                        data-oid="hfg57z_"
                                                    >
                                                        <li data-oid="::f668k">
                                                            • 第一阶段：基础建设（3个月）
                                                        </li>
                                                        <li data-oid="7fewisg">
                                                            • 第二阶段：试点实施（2个月）
                                                        </li>
                                                        <li data-oid="wemwy1-">
                                                            • 第三阶段：全面推广（3个月）
                                                        </li>
                                                        <li data-oid="k1qf0qy">
                                                            • 第四阶段：优化完善（2个月）
                                                        </li>
                                                    </ul>
                                                </div>
                                                <div
                                                    className="bg-green-50 p-4 rounded-lg border border-green-200"
                                                    data-oid="8inhzeh"
                                                >
                                                    <h4
                                                        className="font-medium text-green-900 mb-3"
                                                        data-oid="ntz3v9k"
                                                    >
                                                        分产品推进
                                                    </h4>
                                                    <ul
                                                        className="text-green-700 text-sm space-y-1"
                                                        data-oid="9we7clt"
                                                    >
                                                        <li data-oid="0jjh2hz">
                                                            • 优先级1：第三类医疗器械
                                                        </li>
                                                        <li data-oid="mnmsaj0">
                                                            • 优先级2：第二类医疗器械
                                                        </li>
                                                        <li data-oid="-e-5po9">
                                                            • 优先级3：第一类医疗器械
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>

                                        <div data-oid="25u6fa3">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="-3zdx-q"
                                            >
                                                5.2 技术方案
                                            </h3>
                                            <div className="space-y-4" data-oid="yr54lj2">
                                                <div
                                                    className="bg-gray-50 p-4 rounded-lg"
                                                    data-oid="5weoh47"
                                                >
                                                    <h4
                                                        className="font-medium text-gray-900 mb-2"
                                                        data-oid="7v3o828"
                                                    >
                                                        UDI编码方案
                                                    </h4>
                                                    <div
                                                        className="text-sm text-gray-600 space-y-1"
                                                        data-oid="rb173nk"
                                                    >
                                                        <p data-oid="stgeuz6">编码标准：GS1</p>
                                                        <p data-oid="ywt7p19">编码结构：GTIN-14</p>
                                                        <p data-oid="ro:4xkk">
                                                            DI分配原则：一个规格型号一个DI
                                                        </p>
                                                        <p data-oid="afsen4_">
                                                            PI包含信息：生产日期、批号、序列号、失效日期
                                                        </p>
                                                    </div>
                                                </div>
                                                <div
                                                    className="bg-gray-50 p-4 rounded-lg"
                                                    data-oid="hs11k7m"
                                                >
                                                    <h4
                                                        className="font-medium text-gray-900 mb-2"
                                                        data-oid="pvgej.s"
                                                    >
                                                        系统架构方案
                                                    </h4>
                                                    <div
                                                        className="text-sm text-gray-600"
                                                        data-oid="n-5ru9e"
                                                    >
                                                        <div
                                                            className="space-y-1"
                                                            data-oid="b.y1tai"
                                                        >
                                                            <p data-oid="maao29j">
                                                                ├── UDI管理平台（核心）
                                                            </p>
                                                            <p data-oid="bukj2-e">
                                                                ├── 编码生成模块
                                                            </p>
                                                            <p data-oid="ffju1cm">
                                                                ├── 标识打印模块
                                                            </p>
                                                            <p data-oid="6gdn6n9">
                                                                ├── 数据采集模块
                                                            </p>
                                                            <p data-oid=".r34w-m">
                                                                ├── 追溯查询模块
                                                            </p>
                                                            <p data-oid="1v9m3.1">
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
                                    data-oid="za71gd1"
                                >
                                    <h2
                                        className="text-2xl font-bold text-gray-900 mb-6 flex items-center"
                                        data-oid="ot.nst7"
                                    >
                                        <span className="mr-3" data-oid="widc91t">
                                            👥
                                        </span>
                                        6. 组织架构与职责
                                    </h2>

                                    <div className="space-y-6" data-oid="nwp1-js">
                                        <div data-oid="h065h73">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid=".lt6ctr"
                                            >
                                                6.1 项目组织架构
                                            </h3>
                                            <div
                                                className="bg-gray-50 p-6 rounded-lg"
                                                data-oid="m7hkjj."
                                            >
                                                <div
                                                    className="text-sm text-gray-700 space-y-2"
                                                    data-oid="7p-b_pb"
                                                >
                                                    <div className="font-medium" data-oid="hv8ikq5">
                                                        UDI实施项目组
                                                    </div>
                                                    <div className="ml-4" data-oid="f0__f9g">
                                                        <div data-oid="q8-fm.l">
                                                            ├── 项目指导委员会
                                                        </div>
                                                        <div
                                                            className="ml-4 space-y-1"
                                                            data-oid="idc15ni"
                                                        >
                                                            <div data-oid="07:25g3">
                                                                │ ├── 总经理（主任委员）
                                                            </div>
                                                            <div data-oid="pwawmft">
                                                                │ ├── 质量负责人
                                                            </div>
                                                            <div data-oid="c32.z21">
                                                                │ ├── 生产负责人
                                                            </div>
                                                            <div data-oid="q9hqwa8">
                                                                │ └── 技术负责人
                                                            </div>
                                                        </div>
                                                        <div data-oid="b:pvjzo">
                                                            ├── 项目执行小组
                                                        </div>
                                                        <div
                                                            className="ml-4 space-y-1"
                                                            data-oid="1scjbg2"
                                                        >
                                                            <div data-oid="z6fstoj">
                                                                │ ├── 项目经理
                                                            </div>
                                                            <div data-oid="7hy:f43">
                                                                │ ├── 技术组长
                                                            </div>
                                                            <div data-oid="7j5w8wf">
                                                                │ ├── 生产组长
                                                            </div>
                                                            <div data-oid="9qn3uyp">
                                                                │ ├── 质量组长
                                                            </div>
                                                            <div data-oid="7.:9ou3">
                                                                │ └── 销售组长
                                                            </div>
                                                        </div>
                                                        <div data-oid="e3hnyik">└── 专业工作组</div>
                                                        <div
                                                            className="ml-4 space-y-1"
                                                            data-oid="emrp7_v"
                                                        >
                                                            <div data-oid="y09yrke">
                                                                {' '}
                                                                ├── 系统开发组
                                                            </div>
                                                            <div data-oid="_mat3c2">
                                                                {' '}
                                                                ├── 设备实施组
                                                            </div>
                                                            <div data-oid="4dd9vjo">
                                                                {' '}
                                                                ├── 培训推广组
                                                            </div>
                                                            <div data-oid="z.-ai58">
                                                                {' '}
                                                                └── 验证测试组
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div data-oid="slkt.1v">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="lulik_1"
                                            >
                                                6.2 职责分工
                                            </h3>
                                            <div
                                                className="grid md:grid-cols-3 gap-6"
                                                data-oid="j-n.qaj"
                                            >
                                                <div
                                                    className="bg-blue-50 p-4 rounded-lg border border-blue-200"
                                                    data-oid="w_2n:3d"
                                                >
                                                    <h4
                                                        className="font-medium text-blue-900 mb-3"
                                                        data-oid=".qvde1j"
                                                    >
                                                        项目指导委员会
                                                    </h4>
                                                    <ul
                                                        className="text-blue-700 text-sm space-y-1"
                                                        data-oid="qhj1ej0"
                                                    >
                                                        <li data-oid="_whokkm">• 项目重大决策</li>
                                                        <li data-oid="l7:p_vr">• 资源配置协调</li>
                                                        <li data-oid="fk30-i3">• 进度监督检查</li>
                                                        <li data-oid="3n45gws">• 问题解决指导</li>
                                                    </ul>
                                                </div>
                                                <div
                                                    className="bg-green-50 p-4 rounded-lg border border-green-200"
                                                    data-oid="txewux0"
                                                >
                                                    <h4
                                                        className="font-medium text-green-900 mb-3"
                                                        data-oid="ip41ech"
                                                    >
                                                        项目执行小组
                                                    </h4>
                                                    <ul
                                                        className="text-green-700 text-sm space-y-1"
                                                        data-oid="23j-mo4"
                                                    >
                                                        <li data-oid="fcxqza3">• 项目具体实施</li>
                                                        <li data-oid="2d_:smn">• 计划制定执行</li>
                                                        <li data-oid="s9rlhyo">• 进度跟踪汇报</li>
                                                        <li data-oid="i0:yryn">• 问题收集反馈</li>
                                                    </ul>
                                                </div>
                                                <div
                                                    className="bg-purple-50 p-4 rounded-lg border border-purple-200"
                                                    data-oid="4e1p2ka"
                                                >
                                                    <h4
                                                        className="font-medium text-purple-900 mb-3"
                                                        data-oid="w49po:p"
                                                    >
                                                        专业工作组
                                                    </h4>
                                                    <ul
                                                        className="text-purple-700 text-sm space-y-1"
                                                        data-oid="3aiste4"
                                                    >
                                                        <li data-oid="t8l6yfc">• 专业技术支持</li>
                                                        <li data-oid="4g3:mgh">• 具体任务执行</li>
                                                        <li data-oid="e4orc2w">• 技术方案制定</li>
                                                        <li data-oid="ctnk5v-">• 成果验收评价</li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                {/* 7. 实施计划与时间表 */}
                                <section id="timeline" className="scroll-mt-24" data-oid="wlh67gc">
                                    <h2
                                        className="text-2xl font-bold text-gray-900 mb-6 flex items-center"
                                        data-oid="9b:9n1z"
                                    >
                                        <span className="mr-3" data-oid="zhh9-17">
                                            📅
                                        </span>
                                        7. 实施计划与时间表
                                    </h2>

                                    <div className="space-y-6" data-oid="q8cd5cb">
                                        <div data-oid="7yps.:6">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="janwcw1"
                                            >
                                                7.1 总体进度计划
                                            </h3>
                                            <div className="overflow-x-auto" data-oid=":yvckr_">
                                                <table
                                                    className="w-full border border-gray-200 rounded-lg"
                                                    data-oid="edwunl9"
                                                >
                                                    <thead
                                                        className="bg-gray-50"
                                                        data-oid="-v5udr2"
                                                    >
                                                        <tr data-oid=".b4-z3c">
                                                            <th
                                                                className="px-4 py-3 text-left text-sm font-medium text-gray-900"
                                                                data-oid="1-i43j9"
                                                            >
                                                                阶段
                                                            </th>
                                                            <th
                                                                className="px-4 py-3 text-left text-sm font-medium text-gray-900"
                                                                data-oid="eo-w8zh"
                                                            >
                                                                时间
                                                            </th>
                                                            <th
                                                                className="px-4 py-3 text-left text-sm font-medium text-gray-900"
                                                                data-oid="4ia01-q"
                                                            >
                                                                主要任务
                                                            </th>
                                                            <th
                                                                className="px-4 py-3 text-left text-sm font-medium text-gray-900"
                                                                data-oid="va2xq3z"
                                                            >
                                                                里程碑
                                                            </th>
                                                        </tr>
                                                    </thead>
                                                    <tbody
                                                        className="divide-y divide-gray-200"
                                                        data-oid="rz21di8"
                                                    >
                                                        <tr data-oid="_ejzy4z">
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-900"
                                                                data-oid="qhx-ohg"
                                                            >
                                                                准备阶段
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="7gnstte"
                                                            >
                                                                Month 1
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="a4x:1g7"
                                                            >
                                                                项目启动、现状调研
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-green-600"
                                                                data-oid="fnzw:xe"
                                                            >
                                                                调研报告完成
                                                            </td>
                                                        </tr>
                                                        <tr data-oid="afj.d4u">
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-900"
                                                                data-oid="dztkxnn"
                                                            >
                                                                设计阶段
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="sb.6rvm"
                                                            >
                                                                Month 2-3
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid=".345peg"
                                                            >
                                                                方案设计、系统开发
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-green-600"
                                                                data-oid="48mrd5u"
                                                            >
                                                                技术方案确定
                                                            </td>
                                                        </tr>
                                                        <tr data-oid="opqc4se">
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-900"
                                                                data-oid="s93lbjo"
                                                            >
                                                                实施阶段
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="r_501ir"
                                                            >
                                                                Month 4-6
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="m_mnm7n"
                                                            >
                                                                系统部署、试点运行
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-green-600"
                                                                data-oid="1.4940u"
                                                            >
                                                                试点成功
                                                            </td>
                                                        </tr>
                                                        <tr data-oid=".qo7w.k">
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-900"
                                                                data-oid="sc8vwb4"
                                                            >
                                                                推广阶段
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="ibuj0.e"
                                                            >
                                                                Month 7-9
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="5noncrp"
                                                            >
                                                                全面推广、培训验收
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-green-600"
                                                                data-oid="mhnxj4s"
                                                            >
                                                                全面上线
                                                            </td>
                                                        </tr>
                                                        <tr data-oid="zg9l2a0">
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-900"
                                                                data-oid="8tmfn0f"
                                                            >
                                                                完善阶段
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="rmuqzci"
                                                            >
                                                                Month 10
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="3ydhxv4"
                                                            >
                                                                优化完善、经验总结
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-green-600"
                                                                data-oid="zc7:om_"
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
                                <section id="risks" className="scroll-mt-24" data-oid="aelo7sw">
                                    <h2
                                        className="text-2xl font-bold text-gray-900 mb-6 flex items-center"
                                        data-oid="_9k6k_o"
                                    >
                                        <span className="mr-3" data-oid="o:rp::l">
                                            ⚠️
                                        </span>
                                        8. 风险评估与应对
                                    </h2>

                                    <div className="space-y-6" data-oid="83.k3gl">
                                        <div data-oid="d_radp6">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="zf0tmxd"
                                            >
                                                8.1 风险识别
                                            </h3>
                                            <div className="space-y-4" data-oid="p-5w3u9">
                                                <div data-oid="0jy-pli">
                                                    <h4
                                                        className="font-medium text-gray-900 mb-3"
                                                        data-oid="kigr7y_"
                                                    >
                                                        技术风险
                                                    </h4>
                                                    <div
                                                        className="overflow-x-auto"
                                                        data-oid="y:qyyin"
                                                    >
                                                        <table
                                                            className="w-full border border-gray-200 rounded-lg"
                                                            data-oid="otfg4qy"
                                                        >
                                                            <thead
                                                                className="bg-gray-50"
                                                                data-oid="y3yx4d:"
                                                            >
                                                                <tr data-oid="nqpd-sx">
                                                                    <th
                                                                        className="px-4 py-3 text-left text-sm font-medium text-gray-900"
                                                                        data-oid="m-w::xp"
                                                                    >
                                                                        风险
                                                                    </th>
                                                                    <th
                                                                        className="px-4 py-3 text-left text-sm font-medium text-gray-900"
                                                                        data-oid="t-d2ggr"
                                                                    >
                                                                        可能性
                                                                    </th>
                                                                    <th
                                                                        className="px-4 py-3 text-left text-sm font-medium text-gray-900"
                                                                        data-oid="6js1mm."
                                                                    >
                                                                        影响度
                                                                    </th>
                                                                    <th
                                                                        className="px-4 py-3 text-left text-sm font-medium text-gray-900"
                                                                        data-oid=":04rts3"
                                                                    >
                                                                        风险等级
                                                                    </th>
                                                                    <th
                                                                        className="px-4 py-3 text-left text-sm font-medium text-gray-900"
                                                                        data-oid="y-wh1dw"
                                                                    >
                                                                        应对措施
                                                                    </th>
                                                                </tr>
                                                            </thead>
                                                            <tbody
                                                                className="divide-y divide-gray-200"
                                                                data-oid="v3fxh3j"
                                                            >
                                                                <tr data-oid="661gf3q">
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-gray-900"
                                                                        data-oid="l6mqefz"
                                                                    >
                                                                        系统集成困难
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-yellow-600"
                                                                        data-oid="hrcatv5"
                                                                    >
                                                                        中
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-red-600"
                                                                        data-oid="lcp.fl1"
                                                                    >
                                                                        高
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-red-600"
                                                                        data-oid="wov8st6"
                                                                    >
                                                                        高
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-blue-600"
                                                                        data-oid="9k6i7b-"
                                                                    >
                                                                        提前做好接口设计
                                                                    </td>
                                                                </tr>
                                                                <tr data-oid="54aoe.v">
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-gray-900"
                                                                        data-oid="svmv.o0"
                                                                    >
                                                                        数据迁移风险
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-green-600"
                                                                        data-oid="xvql.b-"
                                                                    >
                                                                        低
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-red-600"
                                                                        data-oid="g_.my.m"
                                                                    >
                                                                        高
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-yellow-600"
                                                                        data-oid="id2ct.q"
                                                                    >
                                                                        中
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-blue-600"
                                                                        data-oid="55qaybz"
                                                                    >
                                                                        制定详细迁移方案
                                                                    </td>
                                                                </tr>
                                                                <tr data-oid="v.2.476">
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-gray-900"
                                                                        data-oid="spfzanm"
                                                                    >
                                                                        设备故障风险
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-green-600"
                                                                        data-oid="y18irse"
                                                                    >
                                                                        低
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-yellow-600"
                                                                        data-oid="tm2pi_w"
                                                                    >
                                                                        中
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-green-600"
                                                                        data-oid="motku5o"
                                                                    >
                                                                        低
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-blue-600"
                                                                        data-oid="b9gm9di"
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

                                        <div data-oid=":6aly9x">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="ghxxxia"
                                            >
                                                8.2 风险应对策略
                                            </h3>
                                            <div
                                                className="grid md:grid-cols-2 gap-6"
                                                data-oid="b:mvpz7"
                                            >
                                                <div
                                                    className="bg-blue-50 p-4 rounded-lg border border-blue-200"
                                                    data-oid="ma4zoyi"
                                                >
                                                    <h4
                                                        className="font-medium text-blue-900 mb-3"
                                                        data-oid="cqhe1_c"
                                                    >
                                                        风险预防
                                                    </h4>
                                                    <ul
                                                        className="text-blue-700 text-sm space-y-1"
                                                        data-oid="x9e7k_a"
                                                    >
                                                        <li data-oid="s:_tvt1">• 充分的前期调研</li>
                                                        <li data-oid="-qtmcmf">• 详细的方案设计</li>
                                                        <li data-oid="q6e3owd">• 严格的质量控制</li>
                                                        <li data-oid="ko036iz">• 完善的测试验证</li>
                                                    </ul>
                                                </div>
                                                <div
                                                    className="bg-green-50 p-4 rounded-lg border border-green-200"
                                                    data-oid="f1pn2s:"
                                                >
                                                    <h4
                                                        className="font-medium text-green-900 mb-3"
                                                        data-oid="2cewaxc"
                                                    >
                                                        风险缓解
                                                    </h4>
                                                    <ul
                                                        className="text-green-700 text-sm space-y-1"
                                                        data-oid="9inp.1g"
                                                    >
                                                        <li data-oid="2-s4byk">
                                                            • 建立风险监控机制
                                                        </li>
                                                        <li data-oid="ygovh.b">
                                                            • 制定应急处理预案
                                                        </li>
                                                        <li data-oid="k_d0bjf">
                                                            • 保持与专家的沟通
                                                        </li>
                                                        <li data-oid="wwblawp">
                                                            • 及时调整实施策略
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                {/* 9. 质量管控 */}
                                <section id="quality" className="scroll-mt-24" data-oid="op.z06r">
                                    <h2
                                        className="text-2xl font-bold text-gray-900 mb-6 flex items-center"
                                        data-oid="qq59arh"
                                    >
                                        <span className="mr-3" data-oid="bnm9466">
                                            ✅
                                        </span>
                                        9. 质量管控
                                    </h2>

                                    <div className="space-y-6" data-oid="pt8ksv5">
                                        <div data-oid="7hf1j48">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="a3psm0g"
                                            >
                                                9.1 质量管理体系
                                            </h3>
                                            <div className="space-y-4" data-oid="p-lhu.u">
                                                <div
                                                    className="bg-blue-50 p-4 rounded-lg border border-blue-200"
                                                    data-oid="wzykzj-"
                                                >
                                                    <h4
                                                        className="font-medium text-blue-900 mb-2"
                                                        data-oid="jqsqbu5"
                                                    >
                                                        质量方针
                                                    </h4>
                                                    <p
                                                        className="text-blue-700 text-sm"
                                                        data-oid="rpwsj3b"
                                                    >
                                                        确保UDI实施满足法规要求，建立可靠的产品追溯体系，持续改进质量管理水平。
                                                    </p>
                                                </div>
                                                <div
                                                    className="bg-green-50 p-4 rounded-lg border border-green-200"
                                                    data-oid="2snz1g5"
                                                >
                                                    <h4
                                                        className="font-medium text-green-900 mb-2"
                                                        data-oid="uumrr_."
                                                    >
                                                        质量目标
                                                    </h4>
                                                    <ul
                                                        className="text-green-700 text-sm space-y-1"
                                                        data-oid="k-8:gm1"
                                                    >
                                                        <li data-oid="n5mizrk">
                                                            • 系统功能符合率：100%
                                                        </li>
                                                        <li data-oid="mdu6d-1">
                                                            • 数据准确率：≥99.9%
                                                        </li>
                                                        <li data-oid="rzfie.4">
                                                            • 系统可用率：≥99%
                                                        </li>
                                                        <li data-oid="07dhsf3">
                                                            • 用户满意度：≥90%
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>

                                        <div data-oid="rsb0-bv">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="oxejqfr"
                                            >
                                                9.2 质量控制措施
                                            </h3>
                                            <div
                                                className="grid md:grid-cols-3 gap-6"
                                                data-oid="lp09_d."
                                            >
                                                <div
                                                    className="bg-gray-50 p-4 rounded-lg"
                                                    data-oid="q6.mvvb"
                                                >
                                                    <h4
                                                        className="font-medium text-gray-900 mb-3"
                                                        data-oid="v6z30u8"
                                                    >
                                                        设计质量控制
                                                    </h4>
                                                    <ul
                                                        className="text-gray-600 text-sm space-y-1"
                                                        data-oid="lswhv05"
                                                    >
                                                        <li data-oid="1vgnr-5">• 方案评审机制</li>
                                                        <li data-oid="gk50r3u">• 技术标准检查</li>
                                                        <li data-oid="14.hlaf">• 专家论证评价</li>
                                                    </ul>
                                                </div>
                                                <div
                                                    className="bg-gray-50 p-4 rounded-lg"
                                                    data-oid="a:8dmbs"
                                                >
                                                    <h4
                                                        className="font-medium text-gray-900 mb-3"
                                                        data-oid="ldpe.80"
                                                    >
                                                        实施质量控制
                                                    </h4>
                                                    <ul
                                                        className="text-gray-600 text-sm space-y-1"
                                                        data-oid="7fdt-t2"
                                                    >
                                                        <li data-oid="yyysmsp">• 阶段性验收</li>
                                                        <li data-oid="wipypp2">• 里程碑检查</li>
                                                        <li data-oid="z:6.1ug">• 持续监督检查</li>
                                                    </ul>
                                                </div>
                                                <div
                                                    className="bg-gray-50 p-4 rounded-lg"
                                                    data-oid="5n5_z-d"
                                                >
                                                    <h4
                                                        className="font-medium text-gray-900 mb-3"
                                                        data-oid="i55p_hc"
                                                    >
                                                        成果质量控制
                                                    </h4>
                                                    <ul
                                                        className="text-gray-600 text-sm space-y-1"
                                                        data-oid="i0:t83l"
                                                    >
                                                        <li data-oid="gxktbbi">• 功能测试验证</li>
                                                        <li data-oid="wksu5th">• 性能测试验证</li>
                                                        <li data-oid="ga0p78n">• 用户验收测试</li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                {/* 10. 培训计划 */}
                                <section id="training" className="scroll-mt-24" data-oid="._ym-y-">
                                    <h2
                                        className="text-2xl font-bold text-gray-900 mb-6 flex items-center"
                                        data-oid="fl89ot2"
                                    >
                                        <span className="mr-3" data-oid="zio7kxi">
                                            📚
                                        </span>
                                        10. 培训计划
                                    </h2>

                                    <div className="space-y-6" data-oid="9siunq1">
                                        <div data-oid="c303lx4">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="pipgrnc"
                                            >
                                                10.1 培训体系
                                            </h3>
                                            <div
                                                className="grid md:grid-cols-3 gap-6"
                                                data-oid="fx6_7ar"
                                            >
                                                <div
                                                    className="bg-blue-50 p-4 rounded-lg border border-blue-200"
                                                    data-oid="nk-sawn"
                                                >
                                                    <h4
                                                        className="font-medium text-blue-900 mb-2"
                                                        data-oid="kq2.89y"
                                                    >
                                                        高级管理层
                                                    </h4>
                                                    <p
                                                        className="text-blue-700 text-sm"
                                                        data-oid="9.qbaeq"
                                                    >
                                                        政策法规、管理要求
                                                    </p>
                                                </div>
                                                <div
                                                    className="bg-green-50 p-4 rounded-lg border border-green-200"
                                                    data-oid="bh:kow6"
                                                >
                                                    <h4
                                                        className="font-medium text-green-900 mb-2"
                                                        data-oid="04o_acu"
                                                    >
                                                        中级管理层
                                                    </h4>
                                                    <p
                                                        className="text-green-700 text-sm"
                                                        data-oid="gy1-l8i"
                                                    >
                                                        业务流程、操作规范
                                                    </p>
                                                </div>
                                                <div
                                                    className="bg-purple-50 p-4 rounded-lg border border-purple-200"
                                                    data-oid="c3:_:dd"
                                                >
                                                    <h4
                                                        className="font-medium text-purple-900 mb-2"
                                                        data-oid="gcq:v-p"
                                                    >
                                                        基层操作员
                                                    </h4>
                                                    <p
                                                        className="text-purple-700 text-sm"
                                                        data-oid="ye1x3yr"
                                                    >
                                                        具体操作、注意事项
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        <div data-oid="vx_a-4f">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="q:ak.wk"
                                            >
                                                10.2 培训实施计划
                                            </h3>
                                            <div className="overflow-x-auto" data-oid="zw:srqa">
                                                <table
                                                    className="w-full border border-gray-200 rounded-lg"
                                                    data-oid="s3m7nr8"
                                                >
                                                    <thead
                                                        className="bg-gray-50"
                                                        data-oid="qg2-5uh"
                                                    >
                                                        <tr data-oid="u7qvx0n">
                                                            <th
                                                                className="px-4 py-3 text-left text-sm font-medium text-gray-900"
                                                                data-oid="1:5s3nm"
                                                            >
                                                                阶段
                                                            </th>
                                                            <th
                                                                className="px-4 py-3 text-left text-sm font-medium text-gray-900"
                                                                data-oid="fswtsn:"
                                                            >
                                                                培训对象
                                                            </th>
                                                            <th
                                                                className="px-4 py-3 text-left text-sm font-medium text-gray-900"
                                                                data-oid="ynrw4u6"
                                                            >
                                                                培训内容
                                                            </th>
                                                            <th
                                                                className="px-4 py-3 text-left text-sm font-medium text-gray-900"
                                                                data-oid="kv4yi2t"
                                                            >
                                                                培训方式
                                                            </th>
                                                            <th
                                                                className="px-4 py-3 text-left text-sm font-medium text-gray-900"
                                                                data-oid="0px4hkj"
                                                            >
                                                                时间安排
                                                            </th>
                                                        </tr>
                                                    </thead>
                                                    <tbody
                                                        className="divide-y divide-gray-200"
                                                        data-oid="qyqmqh3"
                                                    >
                                                        <tr data-oid="aiddu43">
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-900"
                                                                data-oid="bgfz5_z"
                                                            >
                                                                启动阶段
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid=":m11q7f"
                                                            >
                                                                项目组成员
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid=":127fml"
                                                            >
                                                                UDI政策法规
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="d405.-m"
                                                            >
                                                                集中授课
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="niye-9x"
                                                            >
                                                                2天
                                                            </td>
                                                        </tr>
                                                        <tr data-oid="6uhp.b8">
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-900"
                                                                data-oid="c:qzo1h"
                                                            >
                                                                实施阶段
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="fhzr.0y"
                                                            >
                                                                业务人员
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="oi6lng-"
                                                            >
                                                                系统操作
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="dj55d-t"
                                                            >
                                                                分批培训
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="qqkymgm"
                                                            >
                                                                5天
                                                            </td>
                                                        </tr>
                                                        <tr data-oid="d0fimk8">
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-900"
                                                                data-oid="cxsb-x5"
                                                            >
                                                                推广阶段
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="d16i94f"
                                                            >
                                                                全体员工
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="0h-vnao"
                                                            >
                                                                操作规范
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="9h2y8fe"
                                                            >
                                                                现场指导
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="-7ryu1z"
                                                            >
                                                                10天
                                                            </td>
                                                        </tr>
                                                        <tr data-oid="56jewcx">
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-900"
                                                                data-oid="bghy_rx"
                                                            >
                                                                运行阶段
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="t.67zg8"
                                                            >
                                                                新员工
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="lsti61g"
                                                            >
                                                                综合培训
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid=":4c6sur"
                                                            >
                                                                定期培训
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="en407iu"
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
                                    data-oid="9i6ss:4"
                                >
                                    <h2
                                        className="text-2xl font-bold text-gray-900 mb-6 flex items-center"
                                        data-oid=".l0.75i"
                                    >
                                        <span className="mr-3" data-oid="f4i1_ge">
                                            📈
                                        </span>
                                        11. 效果评估
                                    </h2>

                                    <div className="space-y-6" data-oid="3pk05h3">
                                        <div data-oid="95a.nlj">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="8he3n_u"
                                            >
                                                11.1 评估指标体系
                                            </h3>
                                            <div
                                                className="grid md:grid-cols-3 gap-6"
                                                data-oid="-lrx-82"
                                            >
                                                <div
                                                    className="bg-blue-50 p-4 rounded-lg border border-blue-200"
                                                    data-oid="oyx68vs"
                                                >
                                                    <h4
                                                        className="font-medium text-blue-900 mb-3"
                                                        data-oid="454kwvi"
                                                    >
                                                        合规性指标
                                                    </h4>
                                                    <ul
                                                        className="text-blue-700 text-sm space-y-1"
                                                        data-oid="i9becqx"
                                                    >
                                                        <li data-oid="b9dxfg-">
                                                            • UDI码制符合率：100%
                                                        </li>
                                                        <li data-oid="d_bsskz">
                                                            • 数据库提交及时率：100%
                                                        </li>
                                                        <li data-oid=":yn1hr:">
                                                            • 标识载体规范率：100%
                                                        </li>
                                                        <li data-oid="alwc4fz">
                                                            • 法规要求满足率：100%
                                                        </li>
                                                    </ul>
                                                </div>
                                                <div
                                                    className="bg-green-50 p-4 rounded-lg border border-green-200"
                                                    data-oid="7rfhyp:"
                                                >
                                                    <h4
                                                        className="font-medium text-green-900 mb-3"
                                                        data-oid="pp3gdtj"
                                                    >
                                                        功能性指标
                                                    </h4>
                                                    <ul
                                                        className="text-green-700 text-sm space-y-1"
                                                        data-oid="d:om5m3"
                                                    >
                                                        <li data-oid="3.jfb2k">
                                                            • 系统功能完整性：≥95%
                                                        </li>
                                                        <li data-oid="abmbw25">
                                                            • 数据处理准确性：≥99.9%
                                                        </li>
                                                        <li data-oid="h-urs7w">
                                                            • 系统响应时间：≤3秒
                                                        </li>
                                                        <li data-oid="fzhcmhn">
                                                            • 系统可用率：≥99%
                                                        </li>
                                                    </ul>
                                                </div>
                                                <div
                                                    className="bg-purple-50 p-4 rounded-lg border border-purple-200"
                                                    data-oid="4g2yvoi"
                                                >
                                                    <h4
                                                        className="font-medium text-purple-900 mb-3"
                                                        data-oid="42tw_-d"
                                                    >
                                                        效益性指标
                                                    </h4>
                                                    <ul
                                                        className="text-purple-700 text-sm space-y-1"
                                                        data-oid="x5fvikf"
                                                    >
                                                        <li data-oid="in14su2">
                                                            • 追溯效率提升：≥50%
                                                        </li>
                                                        <li data-oid="ajx7ob1">
                                                            • 库存管理精度：≥98%
                                                        </li>
                                                        <li data-oid=".l.ui3c">
                                                            • 召回响应时间：缩短70%
                                                        </li>
                                                        <li data-oid="-a:l4z.">
                                                            • 客户满意度：≥90%
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>

                                        <div data-oid="5kt6sxs">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="bmb0efi"
                                            >
                                                11.2 评估方法
                                            </h3>
                                            <div
                                                className="grid md:grid-cols-2 gap-6"
                                                data-oid="6_6u1ds"
                                            >
                                                <div
                                                    className="bg-gray-50 p-4 rounded-lg"
                                                    data-oid="iz7_o1k"
                                                >
                                                    <h4
                                                        className="font-medium text-gray-900 mb-3"
                                                        data-oid="xf7-qsb"
                                                    >
                                                        定量评估
                                                    </h4>
                                                    <ul
                                                        className="text-gray-600 text-sm space-y-1"
                                                        data-oid="nj65fmm"
                                                    >
                                                        <li data-oid="5hsg0xh">• 数据统计分析</li>
                                                        <li data-oid="-89hqva">• 系统性能监控</li>
                                                        <li data-oid="zbkjpye">• 业务指标对比</li>
                                                        <li data-oid="-o._6eu">• 成本效益分析</li>
                                                    </ul>
                                                </div>
                                                <div
                                                    className="bg-gray-50 p-4 rounded-lg"
                                                    data-oid="wlxrre9"
                                                >
                                                    <h4
                                                        className="font-medium text-gray-900 mb-3"
                                                        data-oid="cq_8up9"
                                                    >
                                                        定性评估
                                                    </h4>
                                                    <ul
                                                        className="text-gray-600 text-sm space-y-1"
                                                        data-oid="9f8q_9y"
                                                    >
                                                        <li data-oid="m491g99">• 用户满意度调查</li>
                                                        <li data-oid="dbfs-g-">• 专家评价意见</li>
                                                        <li data-oid="qhmsphb">• 管理层反馈</li>
                                                        <li data-oid="6snycms">• 第三方评估</li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                {/* 12. 附录 */}
                                <section id="appendix" className="scroll-mt-24" data-oid="tmylwxw">
                                    <h2
                                        className="text-2xl font-bold text-gray-900 mb-6 flex items-center"
                                        data-oid="xv46bd8"
                                    >
                                        <span className="mr-3" data-oid="j7h735q">
                                            📎
                                        </span>
                                        12. 附录
                                    </h2>

                                    <div className="space-y-6" data-oid="jzn0t-g">
                                        <div data-oid="4yusih5">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="vc3nxe8"
                                            >
                                                12.1 相关法规文件清单
                                            </h3>
                                            <div
                                                className="bg-gray-50 p-4 rounded-lg"
                                                data-oid="2i_p_s:"
                                            >
                                                <ol
                                                    className="text-gray-600 text-sm space-y-2"
                                                    data-oid="fgb_:ye"
                                                >
                                                    <li data-oid="5z9cc:z">
                                                        1.
                                                        《医疗器械唯一标识系统规则》（国家药监局令第53号）
                                                    </li>
                                                    <li data-oid="c00y4:5">
                                                        2. 《医疗器械唯一标识数据库基本数据集》
                                                    </li>
                                                    <li data-oid="f4asjp8">
                                                        3. 《医疗器械唯一标识系统试点工作方案》
                                                    </li>
                                                    <li data-oid="2r5-t1x">
                                                        4.
                                                        《关于做好第一批实施医疗器械唯一标识工作有关事项的通告》
                                                    </li>
                                                </ol>
                                            </div>
                                        </div>

                                        <div data-oid="f_tu95x">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="r5-7trs"
                                            >
                                                12.2 检查清单
                                            </h3>
                                            <div
                                                className="grid md:grid-cols-2 gap-6"
                                                data-oid="514ndy2"
                                            >
                                                <div
                                                    className="bg-blue-50 p-4 rounded-lg border border-blue-200"
                                                    data-oid="z_fc9w_"
                                                >
                                                    <h4
                                                        className="font-medium text-blue-900 mb-3"
                                                        data-oid="mrh9tje"
                                                    >
                                                        UDI合规检查清单
                                                    </h4>
                                                    <div
                                                        className="space-y-2 text-sm text-blue-700"
                                                        data-oid="lvb.wvk"
                                                    >
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="0f-v7rp"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="v7r_esg"
                                                            />

                                                            <span data-oid="ink1qop">
                                                                产品DI编码是否唯一
                                                            </span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="5yjetnt"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="74ob6qf"
                                                            />

                                                            <span data-oid="a7ztehp">
                                                                生产PI信息是否完整
                                                            </span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid=".p-9pqa"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="vf4kh55"
                                                            />

                                                            <span data-oid="ajigzj3">
                                                                标识载体是否规范
                                                            </span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="6-e9_:q"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="ddoboyi"
                                                            />

                                                            <span data-oid="e6oa_4p">
                                                                数据库提交是否及时
                                                            </span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="1otkhc0"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="4h7.31:"
                                                            />

                                                            <span data-oid="od7.e19">
                                                                追溯信息是否准确
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div
                                                    className="bg-green-50 p-4 rounded-lg border border-green-200"
                                                    data-oid="9ga9c8x"
                                                >
                                                    <h4
                                                        className="font-medium text-green-900 mb-3"
                                                        data-oid="r5i3spy"
                                                    >
                                                        系统验收检查清单
                                                    </h4>
                                                    <div
                                                        className="space-y-2 text-sm text-green-700"
                                                        data-oid="vtx47mo"
                                                    >
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="i1q6.n9"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="aj_h1ez"
                                                            />

                                                            <span data-oid="6g0pllm">
                                                                编码生成功能
                                                            </span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="nnthe::"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="dsz1lbh"
                                                            />

                                                            <span data-oid="tm15mtd">
                                                                标识打印功能
                                                            </span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="hkyeki:"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="bf83db1"
                                                            />

                                                            <span data-oid="mn:owq-">
                                                                数据采集功能
                                                            </span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="_zyecqu"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="xgimxz."
                                                            />

                                                            <span data-oid="q5ovs:6">
                                                                追溯查询功能
                                                            </span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="wyjh53l"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="pyjc269"
                                                            />

                                                            <span data-oid="tlvxrpg">
                                                                数据导入导出功能
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </section>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
