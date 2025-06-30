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
        <div className="min-h-screen bg-gray-50" data-oid="kc2bhro">
            {/* Header */}
            <header
                className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50"
                data-oid="2gbv4:o"
            >
                <div className="max-w-7xl mx-auto px-6 py-4" data-oid="4gm_9zh">
                    <div className="flex justify-between items-center" data-oid=".yvq5:8">
                        <div className="flex items-center space-x-3" data-oid="yjick1e">
                            <Link
                                href="/"
                                className="flex items-center space-x-3"
                                data-oid="n-.kqni"
                            >
                                <Image
                                    src="/logo.png"
                                    alt="南通灵西智码科技有限公司"
                                    width={40}
                                    height={40}
                                    className="w-10 h-10"
                                    data-oid="2:..4cn"
                                />

                                <span
                                    className="text-xl font-semibold text-gray-800"
                                    data-oid="a246pk8"
                                >
                                    南通灵西智码科技有限公司
                                </span>
                            </Link>
                        </div>
                        <div className="flex items-center space-x-4" data-oid="ea:-f44">
                            <span className="text-sm text-gray-600" data-oid="y58nj.t">
                                UDI实施方案模板
                            </span>
                            <Link
                                href="/"
                                className="px-4 py-2 text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
                                data-oid="2d24.n."
                            >
                                返回首页
                            </Link>
                        </div>
                    </div>
                </div>
            </header>

            <div className="max-w-7xl mx-auto px-6 py-8" data-oid="0nqn3x6">
                <div className="grid lg:grid-cols-4 gap-8" data-oid="gr41ywg">
                    {/* Sidebar Navigation */}
                    <div className="lg:col-span-1" data-oid="uwkh51o">
                        <div
                            className="bg-white rounded-lg shadow-sm border border-gray-200 sticky top-24"
                            data-oid="3xn5s6u"
                        >
                            <div className="p-6" data-oid="fjhco7-">
                                <h3
                                    className="text-lg font-semibold text-gray-900 mb-4"
                                    data-oid="u3_2gv-"
                                >
                                    目录导航
                                </h3>
                                <nav className="space-y-2" data-oid="ivofym_">
                                    {sections.map((section) => (
                                        <button
                                            key={section.id}
                                            onClick={() => scrollToSection(section.id)}
                                            className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors flex items-center space-x-2 ${
                                                activeSection === section.id
                                                    ? 'bg-blue-50 text-blue-700 border border-blue-200'
                                                    : 'text-gray-600 hover:bg-gray-50'
                                            }`}
                                            data-oid="9btos-b"
                                        >
                                            <span data-oid=".ioh30g">{section.icon}</span>
                                            <span data-oid="1a53uv4">{section.title}</span>
                                        </button>
                                    ))}
                                </nav>
                            </div>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="lg:col-span-3" data-oid="fr8.5ah">
                        <div
                            className="bg-white rounded-lg shadow-sm border border-gray-200"
                            data-oid="at7hu8o"
                        >
                            {/* Document Header */}
                            <div
                                className="p-8 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-indigo-50"
                                data-oid="vea1wmd"
                            >
                                <h1
                                    className="text-3xl font-bold text-gray-900 mb-4"
                                    data-oid="rmexr::"
                                >
                                    医疗器械UDI实施方案模板
                                </h1>
                                <div
                                    className="grid md:grid-cols-2 gap-4 text-sm text-gray-600"
                                    data-oid="49oyyku"
                                >
                                    <div data-oid="gzx74nd">
                                        <p data-oid="0_riczp">
                                            <strong data-oid=".h6wgi-">文档版本：</strong> v3.0
                                        </p>
                                        <p data-oid="2asm3r3">
                                            <strong data-oid="xenikuk">编制单位：</strong>{' '}
                                            南通灵西智码科技有限公司
                                        </p>
                                    </div>
                                    <div data-oid="ca:fdur">
                                        <p data-oid="1xo_8xq">
                                            <strong data-oid="-2luoxb">编制日期：</strong> 2025年1月
                                        </p>
                                        <p data-oid="pibq5ag">
                                            <strong data-oid="zlb_7fd">适用范围：</strong>{' '}
                                            医疗器械生产企业UDI合规实施
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="p-8 space-y-12" data-oid="9vm2p.t">
                                {/* 1. 项目概述 */}
                                <section id="overview" className="scroll-mt-24" data-oid="ybvc_pi">
                                    <h2
                                        className="text-2xl font-bold text-gray-900 mb-6 flex items-center"
                                        data-oid="kf3s.lw"
                                    >
                                        <span className="mr-3" data-oid="7-wnb.z">
                                            📋
                                        </span>
                                        1. 项目概述
                                    </h2>

                                    <div className="space-y-6" data-oid="nn11dun">
                                        <div data-oid="quu40u_">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="wshcm:l"
                                            >
                                                1.1 项目背景
                                            </h3>
                                            <p
                                                className="text-gray-600 leading-relaxed"
                                                data-oid="l_fy_lv"
                                            >
                                                根据国家药品监督管理局《医疗器械唯一标识系统规则》（国家药监局令第53号）和相关配套文件要求，
                                                医疗器械生产企业需在规定时间内完成UDI系统实施，实现医疗器械全生命周期追溯管理。
                                            </p>
                                        </div>

                                        <div data-oid="oenbf.a">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="dm.p35:"
                                            >
                                                1.2 项目目标
                                            </h3>
                                            <div
                                                className="grid md:grid-cols-2 gap-4"
                                                data-oid="ipw_.x9"
                                            >
                                                <div
                                                    className="bg-blue-50 p-4 rounded-lg border border-blue-200"
                                                    data-oid="lx8vgme"
                                                >
                                                    <h4
                                                        className="font-medium text-blue-900 mb-2"
                                                        data-oid="xtlk.25"
                                                    >
                                                        合规目标
                                                    </h4>
                                                    <p
                                                        className="text-blue-700 text-sm"
                                                        data-oid="cva85:e"
                                                    >
                                                        满足国家药监局UDI法规要求
                                                    </p>
                                                </div>
                                                <div
                                                    className="bg-green-50 p-4 rounded-lg border border-green-200"
                                                    data-oid="opdwk8x"
                                                >
                                                    <h4
                                                        className="font-medium text-green-900 mb-2"
                                                        data-oid="lrl.mzn"
                                                    >
                                                        管理目标
                                                    </h4>
                                                    <p
                                                        className="text-green-700 text-sm"
                                                        data-oid="72l1aq0"
                                                    >
                                                        建立完善的产品追溯体系
                                                    </p>
                                                </div>
                                                <div
                                                    className="bg-purple-50 p-4 rounded-lg border border-purple-200"
                                                    data-oid="ygj3vyl"
                                                >
                                                    <h4
                                                        className="font-medium text-purple-900 mb-2"
                                                        data-oid="-ntercq"
                                                    >
                                                        效率目标
                                                    </h4>
                                                    <p
                                                        className="text-purple-700 text-sm"
                                                        data-oid="7oso55o"
                                                    >
                                                        提升供应链管理效率
                                                    </p>
                                                </div>
                                                <div
                                                    className="bg-orange-50 p-4 rounded-lg border border-orange-200"
                                                    data-oid=":sgdvw-"
                                                >
                                                    <h4
                                                        className="font-medium text-orange-900 mb-2"
                                                        data-oid="cyk9crg"
                                                    >
                                                        质量目标
                                                    </h4>
                                                    <p
                                                        className="text-orange-700 text-sm"
                                                        data-oid="jz3iiki"
                                                    >
                                                        增强产品质量控制能力
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        <div data-oid="8b34o_0">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="n5s9:-j"
                                            >
                                                1.3 实施原则
                                            </h3>
                                            <div className="space-y-3" data-oid="huw:cyp">
                                                {[
                                                    { title: '合规性', desc: '严格遵循法规要求' },
                                                    { title: '系统性', desc: '全流程统一规划' },
                                                    { title: '实用性', desc: '结合企业实际情况' },
                                                    { title: '前瞻性', desc: '考虑未来发展需求' },
                                                ].map((principle, index) => (
                                                    <div
                                                        key={index}
                                                        className="flex items-center space-x-3"
                                                        data-oid="3lrm4ey"
                                                    >
                                                        <div
                                                            className="w-2 h-2 bg-blue-600 rounded-full"
                                                            data-oid="_mv0g04"
                                                        ></div>
                                                        <span
                                                            className="font-medium text-gray-800"
                                                            data-oid="r7b3eq4"
                                                        >
                                                            {principle.title}：
                                                        </span>
                                                        <span
                                                            className="text-gray-600"
                                                            data-oid="ewxexp_"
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
                                    data-oid="pu9cwm4"
                                >
                                    <h2
                                        className="text-2xl font-bold text-gray-900 mb-6 flex items-center"
                                        data-oid="dup:m7z"
                                    >
                                        <span className="mr-3" data-oid="_107f7t">
                                            🎯
                                        </span>
                                        2. 实施目标与范围
                                    </h2>

                                    <div className="space-y-6" data-oid="b3.fb5j">
                                        <div data-oid="7_m:9u8">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="dx0i6a_"
                                            >
                                                2.1 总体目标
                                            </h3>
                                            <p className="text-gray-600 mb-4" data-oid="g_uf8n5">
                                                建立符合法规要求的UDI系统，实现：
                                            </p>
                                            <ul
                                                className="space-y-2 text-gray-600"
                                                data-oid="d5skie5"
                                            >
                                                <li
                                                    className="flex items-start space-x-2"
                                                    data-oid="vj51x1w"
                                                >
                                                    <span
                                                        className="text-blue-600 mt-1"
                                                        data-oid="8ii3jxw"
                                                    >
                                                        •
                                                    </span>
                                                    <span data-oid="nqvyza1">
                                                        产品唯一标识的生成、赋予和管理
                                                    </span>
                                                </li>
                                                <li
                                                    className="flex items-start space-x-2"
                                                    data-oid=":tl5ysy"
                                                >
                                                    <span
                                                        className="text-blue-600 mt-1"
                                                        data-oid="xs80:-4"
                                                    >
                                                        •
                                                    </span>
                                                    <span data-oid="jdd7ctc">
                                                        UDI数据库的建立和维护
                                                    </span>
                                                </li>
                                                <li
                                                    className="flex items-start space-x-2"
                                                    data-oid="4eqxobe"
                                                >
                                                    <span
                                                        className="text-blue-600 mt-1"
                                                        data-oid="7s:_zj:"
                                                    >
                                                        •
                                                    </span>
                                                    <span data-oid="ika611i">
                                                        产品追溯体系的完善
                                                    </span>
                                                </li>
                                                <li
                                                    className="flex items-start space-x-2"
                                                    data-oid="i:l:wf1"
                                                >
                                                    <span
                                                        className="text-blue-600 mt-1"
                                                        data-oid="q0fsd0j"
                                                    >
                                                        •
                                                    </span>
                                                    <span data-oid="z.6_zz3">
                                                        供应链各环节的信息互联互通
                                                    </span>
                                                </li>
                                            </ul>
                                        </div>

                                        <div data-oid="h_:ji8r">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="d0o2888"
                                            >
                                                2.2 实施范围
                                            </h3>
                                            <div
                                                className="grid md:grid-cols-3 gap-6"
                                                data-oid="o0an7k7"
                                            >
                                                <div
                                                    className="bg-gray-50 p-4 rounded-lg"
                                                    data-oid="auofif_"
                                                >
                                                    <h4
                                                        className="font-medium text-gray-900 mb-3"
                                                        data-oid="b9gg6f4"
                                                    >
                                                        产品范围
                                                    </h4>
                                                    <ul
                                                        className="space-y-1 text-sm text-gray-600"
                                                        data-oid="91sjmwt"
                                                    >
                                                        <li data-oid="31cihwo">• 第三类医疗器械</li>
                                                        <li data-oid="knrnqp:">• 第二类医疗器械</li>
                                                        <li data-oid="zqqdlq_">• 第一类医疗器械</li>
                                                    </ul>
                                                </div>
                                                <div
                                                    className="bg-gray-50 p-4 rounded-lg"
                                                    data-oid="8416m_e"
                                                >
                                                    <h4
                                                        className="font-medium text-gray-900 mb-3"
                                                        data-oid="bs.frll"
                                                    >
                                                        业务范围
                                                    </h4>
                                                    <ul
                                                        className="space-y-1 text-sm text-gray-600"
                                                        data-oid="it3ygol"
                                                    >
                                                        <li data-oid="rqa9inp">• 产品注册管理</li>
                                                        <li data-oid="xv2jszb">• 生产过程管理</li>
                                                        <li data-oid="k-zhr-m">• 质量管理</li>
                                                        <li data-oid="v3aleok">• 销售管理</li>
                                                        <li data-oid="133l4lg">• 售后服务管理</li>
                                                    </ul>
                                                </div>
                                                <div
                                                    className="bg-gray-50 p-4 rounded-lg"
                                                    data-oid="r1.g40l"
                                                >
                                                    <h4
                                                        className="font-medium text-gray-900 mb-3"
                                                        data-oid="xlaf:7q"
                                                    >
                                                        系统范围
                                                    </h4>
                                                    <ul
                                                        className="space-y-1 text-sm text-gray-600"
                                                        data-oid="qkuw_ak"
                                                    >
                                                        <li data-oid="12l6-9a">• UDI编码系统</li>
                                                        <li data-oid="p2nx1ys">• 生产管理系统</li>
                                                        <li data-oid="dxtr33-">• 质量管理系统</li>
                                                        <li data-oid="itph_o-">• 仓储管理系统</li>
                                                        <li data-oid="svan-5y">• 销售管理系统</li>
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
                                    data-oid="uo4:6r0"
                                >
                                    <h2
                                        className="text-2xl font-bold text-gray-900 mb-6 flex items-center"
                                        data-oid="206t0qr"
                                    >
                                        <span className="mr-3" data-oid="j4qd6x2">
                                            📜
                                        </span>
                                        3. 法规要求分析
                                    </h2>

                                    <div className="space-y-6" data-oid="srpji-c">
                                        <div data-oid="4mcwppi">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="hn4lkx8"
                                            >
                                                3.1 核心法规文件
                                            </h3>
                                            <div className="overflow-x-auto" data-oid="-y::tj5">
                                                <table
                                                    className="w-full border border-gray-200 rounded-lg"
                                                    data-oid="g-ziy6:"
                                                >
                                                    <thead
                                                        className="bg-gray-50"
                                                        data-oid="812kgg1"
                                                    >
                                                        <tr data-oid="f508602">
                                                            <th
                                                                className="px-4 py-3 text-left text-sm font-medium text-gray-900 border-b"
                                                                data-oid=".bpcicd"
                                                            >
                                                                法规文件
                                                            </th>
                                                            <th
                                                                className="px-4 py-3 text-left text-sm font-medium text-gray-900 border-b"
                                                                data-oid="crprmb2"
                                                            >
                                                                发布机构
                                                            </th>
                                                            <th
                                                                className="px-4 py-3 text-left text-sm font-medium text-gray-900 border-b"
                                                                data-oid="ewvnthz"
                                                            >
                                                                主要内容
                                                            </th>
                                                        </tr>
                                                    </thead>
                                                    <tbody
                                                        className="divide-y divide-gray-200"
                                                        data-oid="6sugxvz"
                                                    >
                                                        <tr data-oid="49-yim-">
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-900"
                                                                data-oid="x3u3bhh"
                                                            >
                                                                《医疗器械唯一标识系统规则》
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="7v:283."
                                                            >
                                                                国家药监局
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="w:gm61e"
                                                            >
                                                                UDI系统基本要求
                                                            </td>
                                                        </tr>
                                                        <tr data-oid=":fv.ocn">
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-900"
                                                                data-oid="rdnfxbb"
                                                            >
                                                                《医疗器械唯一标识数据库基本数据集》
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid=":l-0.8q"
                                                            >
                                                                国家药监局
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="6ze2:8g"
                                                            >
                                                                数据要求规范
                                                            </td>
                                                        </tr>
                                                        <tr data-oid="-al99eb">
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-900"
                                                                data-oid="byxq2:w"
                                                            >
                                                                《医疗器械唯一标识系统试点工作方案》
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="t5bi5-k"
                                                            >
                                                                国家药监局
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="e:.al6o"
                                                            >
                                                                试点实施指导
                                                            </td>
                                                        </tr>
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>

                                        <div data-oid="6ppl27r">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="tqt25d7"
                                            >
                                                3.2 关键要求解读
                                            </h3>
                                            <div className="space-y-4" data-oid="0bbmr9h">
                                                <div
                                                    className="bg-blue-50 p-4 rounded-lg border border-blue-200"
                                                    data-oid="3d-.ev9"
                                                >
                                                    <h4
                                                        className="font-medium text-blue-900 mb-2"
                                                        data-oid="klyp3fm"
                                                    >
                                                        UDI码制要求
                                                    </h4>
                                                    <ul
                                                        className="text-blue-700 text-sm space-y-1"
                                                        data-oid="abt33.y"
                                                    >
                                                        <li data-oid="ixl6:cl">
                                                            • 产品标识（DI）：唯一且稳定
                                                        </li>
                                                        <li data-oid="vjbhfoc">
                                                            • 生产标识（PI）：可变信息
                                                        </li>
                                                        <li data-oid="-h3duo0">
                                                            • 编码机构：GS1、HIBC、ICCBBA
                                                        </li>
                                                    </ul>
                                                </div>
                                                <div
                                                    className="bg-green-50 p-4 rounded-lg border border-green-200"
                                                    data-oid="haxukro"
                                                >
                                                    <h4
                                                        className="font-medium text-green-900 mb-2"
                                                        data-oid="54xt88l"
                                                    >
                                                        时间节点要求
                                                    </h4>
                                                    <ul
                                                        className="text-green-700 text-sm space-y-1"
                                                        data-oid="07l4p.4"
                                                    >
                                                        <li data-oid="_j4q46p">
                                                            • 第三类医疗器械：2021年1月1日起
                                                        </li>
                                                        <li data-oid="5lzsdvq">
                                                            • 第二类医疗器械：2022年6月1日起
                                                        </li>
                                                        <li data-oid="megz-x-">
                                                            • 第一类医疗器械：2023年6月1日起
                                                        </li>
                                                    </ul>
                                                </div>
                                                <div
                                                    className="bg-purple-50 p-4 rounded-lg border border-purple-200"
                                                    data-oid="q0bj0o:"
                                                >
                                                    <h4
                                                        className="font-medium text-purple-900 mb-2"
                                                        data-oid="mi.4fi8"
                                                    >
                                                        标识载体要求
                                                    </h4>
                                                    <ul
                                                        className="text-purple-700 text-sm space-y-1"
                                                        data-oid=".5vwrqg"
                                                    >
                                                        <li data-oid="q85x8vk">• 人工可读形式</li>
                                                        <li data-oid="sr4yw3h">
                                                            • 机器可读形式（条形码/二维码）
                                                        </li>
                                                        <li data-oid="5l9870q">
                                                            • 载体选择与产品特性匹配
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                {/* 4. 现状调研与差距分析 */}
                                <section id="analysis" className="scroll-mt-24" data-oid="fcoe0p5">
                                    <h2
                                        className="text-2xl font-bold text-gray-900 mb-6 flex items-center"
                                        data-oid="::k6459"
                                    >
                                        <span className="mr-3" data-oid="ni13kay">
                                            🔍
                                        </span>
                                        4. 现状调研与差距分析
                                    </h2>

                                    <div className="space-y-6" data-oid="-dmep62">
                                        <div data-oid="89ln1_v">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="8k0-y5r"
                                            >
                                                4.1 现状调研
                                            </h3>
                                            <div
                                                className="grid md:grid-cols-3 gap-6"
                                                data-oid="i0qd:bl"
                                            >
                                                <div
                                                    className="bg-gray-50 p-4 rounded-lg"
                                                    data-oid="azcc38k"
                                                >
                                                    <h4
                                                        className="font-medium text-gray-900 mb-3"
                                                        data-oid="m1s6_4z"
                                                    >
                                                        产品情况调研
                                                    </h4>
                                                    <div
                                                        className="space-y-2 text-sm text-gray-600"
                                                        data-oid="ie-g-h6"
                                                    >
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="l5hty0y"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="d96z83-"
                                                            />

                                                            <span data-oid="8zen0i3">
                                                                产品注册证清单
                                                            </span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="wsey37q"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="1rmhk5c"
                                                            />

                                                            <span data-oid="-:bmo.d">
                                                                产品技术要求
                                                            </span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="7jbwp_i"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="tjti:pl"
                                                            />

                                                            <span data-oid="06rrqcz">
                                                                现有编码体系
                                                            </span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="trwxhlm"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="5jfym75"
                                                            />

                                                            <span data-oid="sozpu9:">
                                                                包装标识现状
                                                            </span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="sj9sav8"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="aifoiu0"
                                                            />

                                                            <span data-oid="-dob:_4">
                                                                生产工艺流程
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div
                                                    className="bg-gray-50 p-4 rounded-lg"
                                                    data-oid="7903232"
                                                >
                                                    <h4
                                                        className="font-medium text-gray-900 mb-3"
                                                        data-oid="groz-93"
                                                    >
                                                        信息系统调研
                                                    </h4>
                                                    <div
                                                        className="space-y-2 text-sm text-gray-600"
                                                        data-oid="d979y75"
                                                    >
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="cuc_l8e"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="j1ldbxs"
                                                            />

                                                            <span data-oid="1j5e-.1">
                                                                ERP系统现状
                                                            </span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="_y:9:qm"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="0u82ifd"
                                                            />

                                                            <span data-oid="moaip-c">
                                                                生产管理系统
                                                            </span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="7s7i_8n"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="db-:fo5"
                                                            />

                                                            <span data-oid="pxn7-10">
                                                                质量管理系统
                                                            </span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="0e-15sz"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="z4j_x3p"
                                                            />

                                                            <span data-oid="xeek6j8">
                                                                仓储管理系统
                                                            </span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="2v40hmh"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="x5e634."
                                                            />

                                                            <span data-oid="imojrph">
                                                                数据接口能力
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div
                                                    className="bg-gray-50 p-4 rounded-lg"
                                                    data-oid=":jgj8:z"
                                                >
                                                    <h4
                                                        className="font-medium text-gray-900 mb-3"
                                                        data-oid="y_67dwf"
                                                    >
                                                        组织管理调研
                                                    </h4>
                                                    <div
                                                        className="space-y-2 text-sm text-gray-600"
                                                        data-oid="wbl8q.k"
                                                    >
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="6e5t0m0"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="tjuzp.6"
                                                            />

                                                            <span data-oid="wwr-2oy">组织架构</span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="bkif1eb"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="d75_v16"
                                                            />

                                                            <span data-oid="r29jy_y">人员配置</span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="n4u11dc"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="1u:i-1i"
                                                            />

                                                            <span data-oid="cr5rmba">管理制度</span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="_yqdtun"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="6vf6eu6"
                                                            />

                                                            <span data-oid="ov26u2v">操作流程</span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="pvo3lye"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="ap84gf5"
                                                            />

                                                            <span data-oid="e-093ca">培训需求</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div data-oid="tc0h32f">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="6_ml-gu"
                                            >
                                                4.2 差距分析
                                            </h3>
                                            <div className="space-y-4" data-oid="q3or4.r">
                                                <div data-oid="ggf-trt">
                                                    <h4
                                                        className="font-medium text-gray-900 mb-3"
                                                        data-oid="g4sdp4i"
                                                    >
                                                        技术差距
                                                    </h4>
                                                    <div
                                                        className="overflow-x-auto"
                                                        data-oid="036z0r0"
                                                    >
                                                        <table
                                                            className="w-full border border-gray-200 rounded-lg"
                                                            data-oid="_pvj_9j"
                                                        >
                                                            <thead
                                                                className="bg-gray-50"
                                                                data-oid="iie72_p"
                                                            >
                                                                <tr data-oid="ac1:mxw">
                                                                    <th
                                                                        className="px-4 py-3 text-left text-sm font-medium text-gray-900"
                                                                        data-oid="maz--:m"
                                                                    >
                                                                        现状
                                                                    </th>
                                                                    <th
                                                                        className="px-4 py-3 text-left text-sm font-medium text-gray-900"
                                                                        data-oid="8t.iql3"
                                                                    >
                                                                        目标要求
                                                                    </th>
                                                                    <th
                                                                        className="px-4 py-3 text-left text-sm font-medium text-gray-900"
                                                                        data-oid="c_m.12b"
                                                                    >
                                                                        差距
                                                                    </th>
                                                                    <th
                                                                        className="px-4 py-3 text-left text-sm font-medium text-gray-900"
                                                                        data-oid="uifdr.w"
                                                                    >
                                                                        改进措施
                                                                    </th>
                                                                </tr>
                                                            </thead>
                                                            <tbody
                                                                className="divide-y divide-gray-200"
                                                                data-oid="dgze3ha"
                                                            >
                                                                <tr data-oid="dwd1l6t">
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-gray-600"
                                                                        data-oid="7w:6j0n"
                                                                    >
                                                                        内部编码体系
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-gray-600"
                                                                        data-oid="h9vrn9q"
                                                                    >
                                                                        UDI标准编码
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-red-600"
                                                                        data-oid="f-j5xdt"
                                                                    >
                                                                        编码规则不符合
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-blue-600"
                                                                        data-oid="-_skbdo"
                                                                    >
                                                                        重新设计编码体系
                                                                    </td>
                                                                </tr>
                                                                <tr data-oid="efc_lcb">
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-gray-600"
                                                                        data-oid="3d7a460"
                                                                    >
                                                                        手工标识
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-gray-600"
                                                                        data-oid="_t:jnzm"
                                                                    >
                                                                        自动化标识
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-red-600"
                                                                        data-oid=":oioxiq"
                                                                    >
                                                                        缺乏自动化设备
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-blue-600"
                                                                        data-oid="5ydm8le"
                                                                    >
                                                                        采购标识设备
                                                                    </td>
                                                                </tr>
                                                                <tr data-oid="31qm9jp">
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-gray-600"
                                                                        data-oid="y4:1qrc"
                                                                    >
                                                                        独立系统
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-gray-600"
                                                                        data-oid="fo3jp12"
                                                                    >
                                                                        集成系统
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-red-600"
                                                                        data-oid="p0y7xxr"
                                                                    >
                                                                        系统间缺乏集成
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-blue-600"
                                                                        data-oid="t57bra_"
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
                                <section id="strategy" className="scroll-mt-24" data-oid="sqk-ux4">
                                    <h2
                                        className="text-2xl font-bold text-gray-900 mb-6 flex items-center"
                                        data-oid="iuhygn5"
                                    >
                                        <span className="mr-3" data-oid="qply-a8">
                                            📊
                                        </span>
                                        5. 实施策略与方案
                                    </h2>

                                    <div className="space-y-6" data-oid="vk9grxi">
                                        <div data-oid="r.jmmwt">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="wkt.1zd"
                                            >
                                                5.1 实施策略
                                            </h3>
                                            <div
                                                className="grid md:grid-cols-2 gap-6"
                                                data-oid="0:jb0su"
                                            >
                                                <div
                                                    className="bg-blue-50 p-4 rounded-lg border border-blue-200"
                                                    data-oid="ckm5vv_"
                                                >
                                                    <h4
                                                        className="font-medium text-blue-900 mb-3"
                                                        data-oid="hkz0t3n"
                                                    >
                                                        分阶段实施
                                                    </h4>
                                                    <ul
                                                        className="text-blue-700 text-sm space-y-1"
                                                        data-oid="rd15u_9"
                                                    >
                                                        <li data-oid="jmeyy4l">
                                                            • 第一阶段：基础建设（3个月）
                                                        </li>
                                                        <li data-oid="arh8hsj">
                                                            • 第二阶段：试点实施（2个月）
                                                        </li>
                                                        <li data-oid="tmobl2l">
                                                            • 第三阶段：全面推广（3个月）
                                                        </li>
                                                        <li data-oid="h:w3acw">
                                                            • 第四阶段：优化完善（2个月）
                                                        </li>
                                                    </ul>
                                                </div>
                                                <div
                                                    className="bg-green-50 p-4 rounded-lg border border-green-200"
                                                    data-oid="2sdp8mc"
                                                >
                                                    <h4
                                                        className="font-medium text-green-900 mb-3"
                                                        data-oid="3-3d5u2"
                                                    >
                                                        分产品推进
                                                    </h4>
                                                    <ul
                                                        className="text-green-700 text-sm space-y-1"
                                                        data-oid="0cgl3o."
                                                    >
                                                        <li data-oid="twigixs">
                                                            • 优先级1：第三类医疗器械
                                                        </li>
                                                        <li data-oid="oi:slvy">
                                                            • 优先级2：第二类医疗器械
                                                        </li>
                                                        <li data-oid="q-9d-::">
                                                            • 优先级3：第一类医疗器械
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>

                                        <div data-oid="k0c2gf4">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="ryx1-9x"
                                            >
                                                5.2 技术方案
                                            </h3>
                                            <div className="space-y-4" data-oid="ngk_x8.">
                                                <div
                                                    className="bg-gray-50 p-4 rounded-lg"
                                                    data-oid="dcpka5b"
                                                >
                                                    <h4
                                                        className="font-medium text-gray-900 mb-2"
                                                        data-oid="3v4rkbx"
                                                    >
                                                        UDI编码方案
                                                    </h4>
                                                    <div
                                                        className="text-sm text-gray-600 space-y-1"
                                                        data-oid="65mtwkz"
                                                    >
                                                        <p data-oid="s:tve7q">编码标准：GS1</p>
                                                        <p data-oid="78q5lmy">编码结构：GTIN-14</p>
                                                        <p data-oid="pry.9qa">
                                                            DI分配原则：一个规格型号一个DI
                                                        </p>
                                                        <p data-oid="55xk9yt">
                                                            PI包含信息：生产日期、批号、序列号、失效日期
                                                        </p>
                                                    </div>
                                                </div>
                                                <div
                                                    className="bg-gray-50 p-4 rounded-lg"
                                                    data-oid="738o0o:"
                                                >
                                                    <h4
                                                        className="font-medium text-gray-900 mb-2"
                                                        data-oid="u.c01la"
                                                    >
                                                        系统架构方案
                                                    </h4>
                                                    <div
                                                        className="text-sm text-gray-600"
                                                        data-oid="m88je4c"
                                                    >
                                                        <div
                                                            className="space-y-1"
                                                            data-oid=":-:mv.g"
                                                        >
                                                            <p data-oid="7ih.qp5">
                                                                ├── UDI管理平台（核心）
                                                            </p>
                                                            <p data-oid="tvdoqok">
                                                                ├── 编码生成模块
                                                            </p>
                                                            <p data-oid="1ll3ni:">
                                                                ├── 标识打印模块
                                                            </p>
                                                            <p data-oid="9ge6nrn">
                                                                ├── 数据采集模块
                                                            </p>
                                                            <p data-oid="_:eyo9z">
                                                                ├── 追溯查询模块
                                                            </p>
                                                            <p data-oid="msecys.">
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
                                    data-oid="ljg1p.u"
                                >
                                    <h2
                                        className="text-2xl font-bold text-gray-900 mb-6 flex items-center"
                                        data-oid="kzn1jst"
                                    >
                                        <span className="mr-3" data-oid="gk:91sw">
                                            👥
                                        </span>
                                        6. 组织架构与职责
                                    </h2>

                                    <div className="space-y-6" data-oid="_i--89j">
                                        <div data-oid="e6bn6uh">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="0qp3ic:"
                                            >
                                                6.1 项目组织架构
                                            </h3>
                                            <div
                                                className="bg-gray-50 p-6 rounded-lg"
                                                data-oid="ej61z93"
                                            >
                                                <div
                                                    className="text-sm text-gray-700 space-y-2"
                                                    data-oid="7njdp9w"
                                                >
                                                    <div className="font-medium" data-oid="wphc7pa">
                                                        UDI实施项目组
                                                    </div>
                                                    <div className="ml-4" data-oid="mj.hbkr">
                                                        <div data-oid="49vbfo1">
                                                            ├── 项目指导委员会
                                                        </div>
                                                        <div
                                                            className="ml-4 space-y-1"
                                                            data-oid="mxb4-u:"
                                                        >
                                                            <div data-oid=":bynns0">
                                                                │ ├── 总经理（主任委员）
                                                            </div>
                                                            <div data-oid="-.29xme">
                                                                │ ├── 质量负责人
                                                            </div>
                                                            <div data-oid="6rcfjxo">
                                                                │ ├── 生产负责人
                                                            </div>
                                                            <div data-oid=":wk5fx4">
                                                                │ └── 技术负责人
                                                            </div>
                                                        </div>
                                                        <div data-oid="5c-g_q:">
                                                            ├── 项目执行小组
                                                        </div>
                                                        <div
                                                            className="ml-4 space-y-1"
                                                            data-oid="n0ipz_4"
                                                        >
                                                            <div data-oid="yy8u9sd">
                                                                │ ├── 项目经理
                                                            </div>
                                                            <div data-oid="ha9u-v-">
                                                                │ ├── 技术组长
                                                            </div>
                                                            <div data-oid="foh7-h0">
                                                                │ ├── 生产组长
                                                            </div>
                                                            <div data-oid="cb-nwai">
                                                                │ ├── 质量组长
                                                            </div>
                                                            <div data-oid="2if6x_.">
                                                                │ └── 销售组长
                                                            </div>
                                                        </div>
                                                        <div data-oid="1n56bbk">└── 专业工作组</div>
                                                        <div
                                                            className="ml-4 space-y-1"
                                                            data-oid="iyj.wft"
                                                        >
                                                            <div data-oid="dz3e.y:">
                                                                {' '}
                                                                ├── 系统开发组
                                                            </div>
                                                            <div data-oid="g-o0rtl">
                                                                {' '}
                                                                ├── 设备实施组
                                                            </div>
                                                            <div data-oid="wfj7n0q">
                                                                {' '}
                                                                ├── 培训推广组
                                                            </div>
                                                            <div data-oid="lio:_ry">
                                                                {' '}
                                                                └── 验证测试组
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div data-oid="f91homf">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="2sk9j:w"
                                            >
                                                6.2 职责分工
                                            </h3>
                                            <div
                                                className="grid md:grid-cols-3 gap-6"
                                                data-oid="yanve.o"
                                            >
                                                <div
                                                    className="bg-blue-50 p-4 rounded-lg border border-blue-200"
                                                    data-oid="_4y:krg"
                                                >
                                                    <h4
                                                        className="font-medium text-blue-900 mb-3"
                                                        data-oid="qugp4xv"
                                                    >
                                                        项目指导委员会
                                                    </h4>
                                                    <ul
                                                        className="text-blue-700 text-sm space-y-1"
                                                        data-oid="q31wgc2"
                                                    >
                                                        <li data-oid="031zujp">• 项目重大决策</li>
                                                        <li data-oid="g3u5fek">• 资源配置协调</li>
                                                        <li data-oid="ppm38o8">• 进度监督检查</li>
                                                        <li data-oid="-tmyaxc">• 问题解决指导</li>
                                                    </ul>
                                                </div>
                                                <div
                                                    className="bg-green-50 p-4 rounded-lg border border-green-200"
                                                    data-oid="54yu-6j"
                                                >
                                                    <h4
                                                        className="font-medium text-green-900 mb-3"
                                                        data-oid="3llyyfr"
                                                    >
                                                        项目执行小组
                                                    </h4>
                                                    <ul
                                                        className="text-green-700 text-sm space-y-1"
                                                        data-oid="onn7bnr"
                                                    >
                                                        <li data-oid="ld0rhp0">• 项目具体实施</li>
                                                        <li data-oid="irw-f6-">• 计划制定执行</li>
                                                        <li data-oid="nuo3kxy">• 进度跟踪汇报</li>
                                                        <li data-oid="hqlxmq.">• 问题收集反馈</li>
                                                    </ul>
                                                </div>
                                                <div
                                                    className="bg-purple-50 p-4 rounded-lg border border-purple-200"
                                                    data-oid="2jkuatv"
                                                >
                                                    <h4
                                                        className="font-medium text-purple-900 mb-3"
                                                        data-oid="ew6eqw5"
                                                    >
                                                        专业工作组
                                                    </h4>
                                                    <ul
                                                        className="text-purple-700 text-sm space-y-1"
                                                        data-oid="ya8sbjn"
                                                    >
                                                        <li data-oid="sj04454">• 专业技术支持</li>
                                                        <li data-oid="cmdkrdp">• 具体任务执行</li>
                                                        <li data-oid="dj7ttcb">• 技术方案制定</li>
                                                        <li data-oid="zxls53t">• 成果验收评价</li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                {/* 7. 实施计划与时间表 */}
                                <section id="timeline" className="scroll-mt-24" data-oid="_v5m6m5">
                                    <h2
                                        className="text-2xl font-bold text-gray-900 mb-6 flex items-center"
                                        data-oid="b2z1.p:"
                                    >
                                        <span className="mr-3" data-oid="f39scbd">
                                            📅
                                        </span>
                                        7. 实施计划与时间表
                                    </h2>

                                    <div className="space-y-6" data-oid="_dm660w">
                                        <div data-oid="j95ns0p">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="05sk07m"
                                            >
                                                7.1 总体进度计划
                                            </h3>
                                            <div className="overflow-x-auto" data-oid="ahlmnvg">
                                                <table
                                                    className="w-full border border-gray-200 rounded-lg"
                                                    data-oid="eboetf9"
                                                >
                                                    <thead
                                                        className="bg-gray-50"
                                                        data-oid="6p8u5qh"
                                                    >
                                                        <tr data-oid="6sblkn2">
                                                            <th
                                                                className="px-4 py-3 text-left text-sm font-medium text-gray-900"
                                                                data-oid="e:8k.l."
                                                            >
                                                                阶段
                                                            </th>
                                                            <th
                                                                className="px-4 py-3 text-left text-sm font-medium text-gray-900"
                                                                data-oid="bzzms9r"
                                                            >
                                                                时间
                                                            </th>
                                                            <th
                                                                className="px-4 py-3 text-left text-sm font-medium text-gray-900"
                                                                data-oid="-pwqd92"
                                                            >
                                                                主要任务
                                                            </th>
                                                            <th
                                                                className="px-4 py-3 text-left text-sm font-medium text-gray-900"
                                                                data-oid="s6h3mb2"
                                                            >
                                                                里程碑
                                                            </th>
                                                        </tr>
                                                    </thead>
                                                    <tbody
                                                        className="divide-y divide-gray-200"
                                                        data-oid="hu-jp4p"
                                                    >
                                                        <tr data-oid="beh2zgh">
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-900"
                                                                data-oid="ke9g1-2"
                                                            >
                                                                准备阶段
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="x.x5p9-"
                                                            >
                                                                Month 1
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="th8wk2o"
                                                            >
                                                                项目启动、现状调研
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-green-600"
                                                                data-oid="ehkf_g."
                                                            >
                                                                调研报告完成
                                                            </td>
                                                        </tr>
                                                        <tr data-oid="6vvlm4g">
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-900"
                                                                data-oid="8rffcic"
                                                            >
                                                                设计阶段
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="zn2w3tg"
                                                            >
                                                                Month 2-3
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="n_y5e7:"
                                                            >
                                                                方案设计、系统开发
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-green-600"
                                                                data-oid="c4wjtqz"
                                                            >
                                                                技术方案确定
                                                            </td>
                                                        </tr>
                                                        <tr data-oid="3jpkf5.">
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-900"
                                                                data-oid="83vwd9k"
                                                            >
                                                                实施阶段
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="4n298to"
                                                            >
                                                                Month 4-6
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="5kf7ug_"
                                                            >
                                                                系统部署、试点运行
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-green-600"
                                                                data-oid="xx40yok"
                                                            >
                                                                试点成功
                                                            </td>
                                                        </tr>
                                                        <tr data-oid="tytybt:">
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-900"
                                                                data-oid="a.0tnqr"
                                                            >
                                                                推广阶段
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid=".fbg9m1"
                                                            >
                                                                Month 7-9
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="6y0gfoi"
                                                            >
                                                                全面推广、培训验收
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-green-600"
                                                                data-oid="xis45zk"
                                                            >
                                                                全面上线
                                                            </td>
                                                        </tr>
                                                        <tr data-oid="c:ux8mo">
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-900"
                                                                data-oid="3nn_89s"
                                                            >
                                                                完善阶段
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="z72wzb."
                                                            >
                                                                Month 10
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="lwbt5w:"
                                                            >
                                                                优化完善、经验总结
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-green-600"
                                                                data-oid="092kvdm"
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
                                <section id="risks" className="scroll-mt-24" data-oid="5xyptg_">
                                    <h2
                                        className="text-2xl font-bold text-gray-900 mb-6 flex items-center"
                                        data-oid="f-6dw0k"
                                    >
                                        <span className="mr-3" data-oid="sye6ugd">
                                            ⚠️
                                        </span>
                                        8. 风险评估与应对
                                    </h2>

                                    <div className="space-y-6" data-oid="b0zc3sl">
                                        <div data-oid="9x5iz-0">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="mjx201u"
                                            >
                                                8.1 风险识别
                                            </h3>
                                            <div className="space-y-4" data-oid="m-s28n2">
                                                <div data-oid="qvxg6qw">
                                                    <h4
                                                        className="font-medium text-gray-900 mb-3"
                                                        data-oid="m9lk2a1"
                                                    >
                                                        技术风险
                                                    </h4>
                                                    <div
                                                        className="overflow-x-auto"
                                                        data-oid="kvt0d-o"
                                                    >
                                                        <table
                                                            className="w-full border border-gray-200 rounded-lg"
                                                            data-oid="6invb7_"
                                                        >
                                                            <thead
                                                                className="bg-gray-50"
                                                                data-oid="v6vo-i3"
                                                            >
                                                                <tr data-oid="ilet.d.">
                                                                    <th
                                                                        className="px-4 py-3 text-left text-sm font-medium text-gray-900"
                                                                        data-oid="u1htgij"
                                                                    >
                                                                        风险
                                                                    </th>
                                                                    <th
                                                                        className="px-4 py-3 text-left text-sm font-medium text-gray-900"
                                                                        data-oid="y9bu:3k"
                                                                    >
                                                                        可能性
                                                                    </th>
                                                                    <th
                                                                        className="px-4 py-3 text-left text-sm font-medium text-gray-900"
                                                                        data-oid="._2sv3k"
                                                                    >
                                                                        影响度
                                                                    </th>
                                                                    <th
                                                                        className="px-4 py-3 text-left text-sm font-medium text-gray-900"
                                                                        data-oid="z2:9jqj"
                                                                    >
                                                                        风险等级
                                                                    </th>
                                                                    <th
                                                                        className="px-4 py-3 text-left text-sm font-medium text-gray-900"
                                                                        data-oid="zl:3nq9"
                                                                    >
                                                                        应对措施
                                                                    </th>
                                                                </tr>
                                                            </thead>
                                                            <tbody
                                                                className="divide-y divide-gray-200"
                                                                data-oid="7tfq.l7"
                                                            >
                                                                <tr data-oid="5ugo9hb">
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-gray-900"
                                                                        data-oid="dmew2-5"
                                                                    >
                                                                        系统集成困难
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-yellow-600"
                                                                        data-oid="2owjs:t"
                                                                    >
                                                                        中
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-red-600"
                                                                        data-oid="hplm7l:"
                                                                    >
                                                                        高
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-red-600"
                                                                        data-oid="sjlxulj"
                                                                    >
                                                                        高
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-blue-600"
                                                                        data-oid="c4thewr"
                                                                    >
                                                                        提前做好接口设计
                                                                    </td>
                                                                </tr>
                                                                <tr data-oid="6q8g8f.">
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-gray-900"
                                                                        data-oid="4ak8br-"
                                                                    >
                                                                        数据迁移风险
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-green-600"
                                                                        data-oid="xixergy"
                                                                    >
                                                                        低
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-red-600"
                                                                        data-oid="2ze.krz"
                                                                    >
                                                                        高
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-yellow-600"
                                                                        data-oid="njnfam-"
                                                                    >
                                                                        中
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-blue-600"
                                                                        data-oid="d_9p3q-"
                                                                    >
                                                                        制定详细迁移方案
                                                                    </td>
                                                                </tr>
                                                                <tr data-oid="91qiwi-">
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-gray-900"
                                                                        data-oid="jeouj.a"
                                                                    >
                                                                        设备故障风险
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-green-600"
                                                                        data-oid="y8v77pp"
                                                                    >
                                                                        低
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-yellow-600"
                                                                        data-oid="s1f4dfz"
                                                                    >
                                                                        中
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-green-600"
                                                                        data-oid="avw:904"
                                                                    >
                                                                        低
                                                                    </td>
                                                                    <td
                                                                        className="px-4 py-3 text-sm text-blue-600"
                                                                        data-oid="j18scgy"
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

                                        <div data-oid="0.wlp2v">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="aryw:jo"
                                            >
                                                8.2 风险应对策略
                                            </h3>
                                            <div
                                                className="grid md:grid-cols-2 gap-6"
                                                data-oid="z.0aout"
                                            >
                                                <div
                                                    className="bg-blue-50 p-4 rounded-lg border border-blue-200"
                                                    data-oid="ky1j-j9"
                                                >
                                                    <h4
                                                        className="font-medium text-blue-900 mb-3"
                                                        data-oid="g8umu6l"
                                                    >
                                                        风险预防
                                                    </h4>
                                                    <ul
                                                        className="text-blue-700 text-sm space-y-1"
                                                        data-oid="mrauoyq"
                                                    >
                                                        <li data-oid="7xex49:">• 充分的前期调研</li>
                                                        <li data-oid="-eo-ysq">• 详细的方案设计</li>
                                                        <li data-oid="1g59y1n">• 严格的质量控制</li>
                                                        <li data-oid="21gqbz8">• 完善的测试验证</li>
                                                    </ul>
                                                </div>
                                                <div
                                                    className="bg-green-50 p-4 rounded-lg border border-green-200"
                                                    data-oid="rb832t1"
                                                >
                                                    <h4
                                                        className="font-medium text-green-900 mb-3"
                                                        data-oid=".709fq5"
                                                    >
                                                        风险缓解
                                                    </h4>
                                                    <ul
                                                        className="text-green-700 text-sm space-y-1"
                                                        data-oid="plw01ln"
                                                    >
                                                        <li data-oid="not4kv_">
                                                            • 建立风险监控机制
                                                        </li>
                                                        <li data-oid="m1gu5.8">
                                                            • 制定应急处理预案
                                                        </li>
                                                        <li data-oid="rcu89dd">
                                                            • 保持与专家的沟通
                                                        </li>
                                                        <li data-oid="2niaikm">
                                                            • 及时调整实施策略
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                {/* 9. 质量管控 */}
                                <section id="quality" className="scroll-mt-24" data-oid="zaispjj">
                                    <h2
                                        className="text-2xl font-bold text-gray-900 mb-6 flex items-center"
                                        data-oid="ygmkz96"
                                    >
                                        <span className="mr-3" data-oid="e_bt_cg">
                                            ✅
                                        </span>
                                        9. 质量管控
                                    </h2>

                                    <div className="space-y-6" data-oid="a6zu4l2">
                                        <div data-oid="640cv1g">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="mdrq55l"
                                            >
                                                9.1 质量管理体系
                                            </h3>
                                            <div className="space-y-4" data-oid="-_mi10f">
                                                <div
                                                    className="bg-blue-50 p-4 rounded-lg border border-blue-200"
                                                    data-oid="zd8eeli"
                                                >
                                                    <h4
                                                        className="font-medium text-blue-900 mb-2"
                                                        data-oid="3yu4_xn"
                                                    >
                                                        质量方针
                                                    </h4>
                                                    <p
                                                        className="text-blue-700 text-sm"
                                                        data-oid="y6pon7j"
                                                    >
                                                        确保UDI实施满足法规要求，建立可靠的产品追溯体系，持续改进质量管理水平。
                                                    </p>
                                                </div>
                                                <div
                                                    className="bg-green-50 p-4 rounded-lg border border-green-200"
                                                    data-oid="q3tu.43"
                                                >
                                                    <h4
                                                        className="font-medium text-green-900 mb-2"
                                                        data-oid="q27gv6."
                                                    >
                                                        质量目标
                                                    </h4>
                                                    <ul
                                                        className="text-green-700 text-sm space-y-1"
                                                        data-oid="::n50c8"
                                                    >
                                                        <li data-oid="zo-p7ut">
                                                            • 系统功能符合率：100%
                                                        </li>
                                                        <li data-oid="01lq3mr">
                                                            • 数据准确率：≥99.9%
                                                        </li>
                                                        <li data-oid="hfxc9-p">
                                                            • 系统可用率：≥99%
                                                        </li>
                                                        <li data-oid="u57k3zx">
                                                            • 用户满意度：≥90%
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>

                                        <div data-oid="9d2t9gu">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="mv4_x0u"
                                            >
                                                9.2 质量控制措施
                                            </h3>
                                            <div
                                                className="grid md:grid-cols-3 gap-6"
                                                data-oid="6wz4.g9"
                                            >
                                                <div
                                                    className="bg-gray-50 p-4 rounded-lg"
                                                    data-oid="5:-50up"
                                                >
                                                    <h4
                                                        className="font-medium text-gray-900 mb-3"
                                                        data-oid="oxzs5.d"
                                                    >
                                                        设计质量控制
                                                    </h4>
                                                    <ul
                                                        className="text-gray-600 text-sm space-y-1"
                                                        data-oid="48-c287"
                                                    >
                                                        <li data-oid=".t3m4ou">• 方案评审机制</li>
                                                        <li data-oid="8qz:se.">• 技术标准检查</li>
                                                        <li data-oid="o6spf-u">• 专家论证评价</li>
                                                    </ul>
                                                </div>
                                                <div
                                                    className="bg-gray-50 p-4 rounded-lg"
                                                    data-oid="fc23.9y"
                                                >
                                                    <h4
                                                        className="font-medium text-gray-900 mb-3"
                                                        data-oid="1977gjf"
                                                    >
                                                        实施质量控制
                                                    </h4>
                                                    <ul
                                                        className="text-gray-600 text-sm space-y-1"
                                                        data-oid="q8lcth0"
                                                    >
                                                        <li data-oid="ha-d7nn">• 阶段性验收</li>
                                                        <li data-oid="0oo_ptf">• 里程碑检查</li>
                                                        <li data-oid="7y_8s9r">• 持续监督检查</li>
                                                    </ul>
                                                </div>
                                                <div
                                                    className="bg-gray-50 p-4 rounded-lg"
                                                    data-oid="vrbir3i"
                                                >
                                                    <h4
                                                        className="font-medium text-gray-900 mb-3"
                                                        data-oid="wuh_5ii"
                                                    >
                                                        成果质量控制
                                                    </h4>
                                                    <ul
                                                        className="text-gray-600 text-sm space-y-1"
                                                        data-oid="erwu..n"
                                                    >
                                                        <li data-oid="33p9.me">• 功能测试验证</li>
                                                        <li data-oid="._ydon4">• 性能测试验证</li>
                                                        <li data-oid="0yc5abq">• 用户验收测试</li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                {/* 10. 培训计划 */}
                                <section id="training" className="scroll-mt-24" data-oid="-9..g91">
                                    <h2
                                        className="text-2xl font-bold text-gray-900 mb-6 flex items-center"
                                        data-oid="h9z930o"
                                    >
                                        <span className="mr-3" data-oid="0oxb6x5">
                                            📚
                                        </span>
                                        10. 培训计划
                                    </h2>

                                    <div className="space-y-6" data-oid="ga_iu6.">
                                        <div data-oid="6u76bi6">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="80qr.su"
                                            >
                                                10.1 培训体系
                                            </h3>
                                            <div
                                                className="grid md:grid-cols-3 gap-6"
                                                data-oid="fwtc4b:"
                                            >
                                                <div
                                                    className="bg-blue-50 p-4 rounded-lg border border-blue-200"
                                                    data-oid="28m8p02"
                                                >
                                                    <h4
                                                        className="font-medium text-blue-900 mb-2"
                                                        data-oid="a_6xaw6"
                                                    >
                                                        高级管理层
                                                    </h4>
                                                    <p
                                                        className="text-blue-700 text-sm"
                                                        data-oid="3onkill"
                                                    >
                                                        政策法规、管理要求
                                                    </p>
                                                </div>
                                                <div
                                                    className="bg-green-50 p-4 rounded-lg border border-green-200"
                                                    data-oid="z6l29kh"
                                                >
                                                    <h4
                                                        className="font-medium text-green-900 mb-2"
                                                        data-oid="833kv:0"
                                                    >
                                                        中级管理层
                                                    </h4>
                                                    <p
                                                        className="text-green-700 text-sm"
                                                        data-oid="-dx2kui"
                                                    >
                                                        业务流程、操作规范
                                                    </p>
                                                </div>
                                                <div
                                                    className="bg-purple-50 p-4 rounded-lg border border-purple-200"
                                                    data-oid="rfvb6_y"
                                                >
                                                    <h4
                                                        className="font-medium text-purple-900 mb-2"
                                                        data-oid="r0glb7r"
                                                    >
                                                        基层操作员
                                                    </h4>
                                                    <p
                                                        className="text-purple-700 text-sm"
                                                        data-oid="zknms03"
                                                    >
                                                        具体操作、注意事项
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        <div data-oid="90thkqu">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="7l.:ujm"
                                            >
                                                10.2 培训实施计划
                                            </h3>
                                            <div className="overflow-x-auto" data-oid="9y5j5to">
                                                <table
                                                    className="w-full border border-gray-200 rounded-lg"
                                                    data-oid="jfu1gmj"
                                                >
                                                    <thead
                                                        className="bg-gray-50"
                                                        data-oid="-6at90o"
                                                    >
                                                        <tr data-oid="6i--__k">
                                                            <th
                                                                className="px-4 py-3 text-left text-sm font-medium text-gray-900"
                                                                data-oid="tee80lg"
                                                            >
                                                                阶段
                                                            </th>
                                                            <th
                                                                className="px-4 py-3 text-left text-sm font-medium text-gray-900"
                                                                data-oid="b7-gtc-"
                                                            >
                                                                培训对象
                                                            </th>
                                                            <th
                                                                className="px-4 py-3 text-left text-sm font-medium text-gray-900"
                                                                data-oid="-icklx7"
                                                            >
                                                                培训内容
                                                            </th>
                                                            <th
                                                                className="px-4 py-3 text-left text-sm font-medium text-gray-900"
                                                                data-oid="kqpgl-v"
                                                            >
                                                                培训方式
                                                            </th>
                                                            <th
                                                                className="px-4 py-3 text-left text-sm font-medium text-gray-900"
                                                                data-oid="d7o4mub"
                                                            >
                                                                时间安排
                                                            </th>
                                                        </tr>
                                                    </thead>
                                                    <tbody
                                                        className="divide-y divide-gray-200"
                                                        data-oid="pqvv4v0"
                                                    >
                                                        <tr data-oid="nwhqvv2">
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-900"
                                                                data-oid="rfrjs-."
                                                            >
                                                                启动阶段
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="42732_:"
                                                            >
                                                                项目组成员
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="q9_n0r7"
                                                            >
                                                                UDI政策法规
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="gs3r5:t"
                                                            >
                                                                集中授课
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="a0-p9gn"
                                                            >
                                                                2天
                                                            </td>
                                                        </tr>
                                                        <tr data-oid="v69fdjd">
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-900"
                                                                data-oid="qqo753-"
                                                            >
                                                                实施阶段
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="ph2ac3_"
                                                            >
                                                                业务人员
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="1ewpcl4"
                                                            >
                                                                系统操作
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="1vxuovf"
                                                            >
                                                                分批培训
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="v.b0hut"
                                                            >
                                                                5天
                                                            </td>
                                                        </tr>
                                                        <tr data-oid=".g4_e1p">
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-900"
                                                                data-oid="s9x.r8p"
                                                            >
                                                                推广阶段
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="ccb5zjk"
                                                            >
                                                                全体员工
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="ksgtf.m"
                                                            >
                                                                操作规范
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="9z2tw:k"
                                                            >
                                                                现场指导
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="pr_au82"
                                                            >
                                                                10天
                                                            </td>
                                                        </tr>
                                                        <tr data-oid="8vqdts1">
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-900"
                                                                data-oid="6y5ph9r"
                                                            >
                                                                运行阶段
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="as18tp_"
                                                            >
                                                                新员工
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="p3bi1rw"
                                                            >
                                                                综合培训
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="erl873a"
                                                            >
                                                                定期培训
                                                            </td>
                                                            <td
                                                                className="px-4 py-3 text-sm text-gray-600"
                                                                data-oid="b7zfbwj"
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
                                    data-oid="d88o:tn"
                                >
                                    <h2
                                        className="text-2xl font-bold text-gray-900 mb-6 flex items-center"
                                        data-oid="qa_poii"
                                    >
                                        <span className="mr-3" data-oid="42xgm0c">
                                            📈
                                        </span>
                                        11. 效果评估
                                    </h2>

                                    <div className="space-y-6" data-oid="6iy:8-h">
                                        <div data-oid="kq-n0qa">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="tepe:8l"
                                            >
                                                11.1 评估指标体系
                                            </h3>
                                            <div
                                                className="grid md:grid-cols-3 gap-6"
                                                data-oid="e.jsvm9"
                                            >
                                                <div
                                                    className="bg-blue-50 p-4 rounded-lg border border-blue-200"
                                                    data-oid="jy0iue-"
                                                >
                                                    <h4
                                                        className="font-medium text-blue-900 mb-3"
                                                        data-oid="hcyhddj"
                                                    >
                                                        合规性指标
                                                    </h4>
                                                    <ul
                                                        className="text-blue-700 text-sm space-y-1"
                                                        data-oid="1b6f6rf"
                                                    >
                                                        <li data-oid="9_v:.c0">
                                                            • UDI码制符合率：100%
                                                        </li>
                                                        <li data-oid="7i0z1oa">
                                                            • 数据库提交及时率：100%
                                                        </li>
                                                        <li data-oid="9.a13z1">
                                                            • 标识载体规范率：100%
                                                        </li>
                                                        <li data-oid="45ls28s">
                                                            • 法规要求满足率：100%
                                                        </li>
                                                    </ul>
                                                </div>
                                                <div
                                                    className="bg-green-50 p-4 rounded-lg border border-green-200"
                                                    data-oid="39dv9u7"
                                                >
                                                    <h4
                                                        className="font-medium text-green-900 mb-3"
                                                        data-oid="82u7gxh"
                                                    >
                                                        功能性指标
                                                    </h4>
                                                    <ul
                                                        className="text-green-700 text-sm space-y-1"
                                                        data-oid="-79h6v3"
                                                    >
                                                        <li data-oid="wuxd59e">
                                                            • 系统功能完整性：≥95%
                                                        </li>
                                                        <li data-oid="7u2014f">
                                                            • 数据处理准确性：≥99.9%
                                                        </li>
                                                        <li data-oid="3vsp1vq">
                                                            • 系统响应时间：≤3秒
                                                        </li>
                                                        <li data-oid="jb.u9f-">
                                                            • 系统可用率：≥99%
                                                        </li>
                                                    </ul>
                                                </div>
                                                <div
                                                    className="bg-purple-50 p-4 rounded-lg border border-purple-200"
                                                    data-oid="dcfo9s9"
                                                >
                                                    <h4
                                                        className="font-medium text-purple-900 mb-3"
                                                        data-oid="rn_v0_1"
                                                    >
                                                        效益性指标
                                                    </h4>
                                                    <ul
                                                        className="text-purple-700 text-sm space-y-1"
                                                        data-oid="o9dguy:"
                                                    >
                                                        <li data-oid="dhhgy.c">
                                                            • 追溯效率提升：≥50%
                                                        </li>
                                                        <li data-oid="7.v3uhm">
                                                            • 库存管理精度：≥98%
                                                        </li>
                                                        <li data-oid="mgdp5rk">
                                                            • 召回响应时间：缩短70%
                                                        </li>
                                                        <li data-oid="bewkj88">
                                                            • 客户满意度：≥90%
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>

                                        <div data-oid="p815h5a">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="c57bd5b"
                                            >
                                                11.2 评估方法
                                            </h3>
                                            <div
                                                className="grid md:grid-cols-2 gap-6"
                                                data-oid="moy8mn9"
                                            >
                                                <div
                                                    className="bg-gray-50 p-4 rounded-lg"
                                                    data-oid="7tnx9nt"
                                                >
                                                    <h4
                                                        className="font-medium text-gray-900 mb-3"
                                                        data-oid="3:vyo9-"
                                                    >
                                                        定量评估
                                                    </h4>
                                                    <ul
                                                        className="text-gray-600 text-sm space-y-1"
                                                        data-oid="u9z76tf"
                                                    >
                                                        <li data-oid=":yq5y.w">• 数据统计分析</li>
                                                        <li data-oid="x2yfl79">• 系统性能监控</li>
                                                        <li data-oid="zgr9:9v">• 业务指标对比</li>
                                                        <li data-oid="x6ns5t2">• 成本效益分析</li>
                                                    </ul>
                                                </div>
                                                <div
                                                    className="bg-gray-50 p-4 rounded-lg"
                                                    data-oid="3j3gfh4"
                                                >
                                                    <h4
                                                        className="font-medium text-gray-900 mb-3"
                                                        data-oid="r:6-s.f"
                                                    >
                                                        定性评估
                                                    </h4>
                                                    <ul
                                                        className="text-gray-600 text-sm space-y-1"
                                                        data-oid="nw4ndql"
                                                    >
                                                        <li data-oid="e88d.fz">• 用户满意度调查</li>
                                                        <li data-oid="eze_vwb">• 专家评价意见</li>
                                                        <li data-oid="xn54t2g">• 管理层反馈</li>
                                                        <li data-oid="j:2u4r9">• 第三方评估</li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                {/* 12. 附录 */}
                                <section id="appendix" className="scroll-mt-24" data-oid="3o_rwbo">
                                    <h2
                                        className="text-2xl font-bold text-gray-900 mb-6 flex items-center"
                                        data-oid="s0397is"
                                    >
                                        <span className="mr-3" data-oid="2uen0wg">
                                            📎
                                        </span>
                                        12. 附录
                                    </h2>

                                    <div className="space-y-6" data-oid="9x3.:z7">
                                        <div data-oid="b8en84f">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="yef6_56"
                                            >
                                                12.1 相关法规文件清单
                                            </h3>
                                            <div
                                                className="bg-gray-50 p-4 rounded-lg"
                                                data-oid="9g:1kis"
                                            >
                                                <ol
                                                    className="text-gray-600 text-sm space-y-2"
                                                    data-oid="586j.7w"
                                                >
                                                    <li data-oid=".eg9zyj">
                                                        1.
                                                        《医疗器械唯一标识系统规则》（国家药监局令第53号）
                                                    </li>
                                                    <li data-oid="z2niwpv">
                                                        2. 《医疗器械唯一标识数据库基本数据集》
                                                    </li>
                                                    <li data-oid="zz68lf9">
                                                        3. 《医疗器械唯一标识系统试点工作方案》
                                                    </li>
                                                    <li data-oid="bgcuj.9">
                                                        4.
                                                        《关于做好第一批实施医疗器械唯一标识工作有关事项的通告》
                                                    </li>
                                                </ol>
                                            </div>
                                        </div>

                                        <div data-oid="uxjpvim">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid=":s7cb70"
                                            >
                                                12.2 检查清单
                                            </h3>
                                            <div
                                                className="grid md:grid-cols-2 gap-6"
                                                data-oid="-a10_61"
                                            >
                                                <div
                                                    className="bg-blue-50 p-4 rounded-lg border border-blue-200"
                                                    data-oid="b-a8u1i"
                                                >
                                                    <h4
                                                        className="font-medium text-blue-900 mb-3"
                                                        data-oid="kz:i446"
                                                    >
                                                        UDI合规检查清单
                                                    </h4>
                                                    <div
                                                        className="space-y-2 text-sm text-blue-700"
                                                        data-oid="mto87cr"
                                                    >
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="fcyyx1e"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="dgq4yde"
                                                            />

                                                            <span data-oid="rkcw-k9">
                                                                产品DI编码是否唯一
                                                            </span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="589g88w"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="y9f_o6l"
                                                            />

                                                            <span data-oid="qtkjnh0">
                                                                生产PI信息是否完整
                                                            </span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="44ptagl"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="o_icx9a"
                                                            />

                                                            <span data-oid="_yj2opv">
                                                                标识载体是否规范
                                                            </span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="z07x_af"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="74x9fcr"
                                                            />

                                                            <span data-oid="bysq11n">
                                                                数据库提交是否及时
                                                            </span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="em5pn36"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="l3h19ss"
                                                            />

                                                            <span data-oid="t.sdamk">
                                                                追溯信息是否准确
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div
                                                    className="bg-green-50 p-4 rounded-lg border border-green-200"
                                                    data-oid="0smlm8n"
                                                >
                                                    <h4
                                                        className="font-medium text-green-900 mb-3"
                                                        data-oid="6ydn_ae"
                                                    >
                                                        系统验收检查清单
                                                    </h4>
                                                    <div
                                                        className="space-y-2 text-sm text-green-700"
                                                        data-oid="nlz5-os"
                                                    >
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="moc8f.g"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="j-0-d0y"
                                                            />

                                                            <span data-oid="l--v290">
                                                                编码生成功能
                                                            </span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="gui.q_w"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="6d31hk1"
                                                            />

                                                            <span data-oid="h4f18am">
                                                                标识打印功能
                                                            </span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="wk.des."
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="ri9n32v"
                                                            />

                                                            <span data-oid="dl9hayo">
                                                                数据采集功能
                                                            </span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="rki-if-"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="j24cfmm"
                                                            />

                                                            <span data-oid="ywt2u3.">
                                                                追溯查询功能
                                                            </span>
                                                        </div>
                                                        <div
                                                            className="flex items-center space-x-2"
                                                            data-oid="lb7soft"
                                                        >
                                                            <input
                                                                type="checkbox"
                                                                className="rounded"
                                                                data-oid="7crlrt8"
                                                            />

                                                            <span data-oid="dre:pw9">
                                                                数据导入导出功能
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div data-oid="dih:l0m">
                                            <h3
                                                className="text-lg font-semibold text-gray-800 mb-3"
                                                data-oid="l93rwy4"
                                            >
                                                12.3 联系方式
                                            </h3>
                                            <div
                                                className="grid md:grid-cols-2 gap-6"
                                                data-oid="asiwuxs"
                                            >
                                                <div
                                                    className="bg-gray-50 p-4 rounded-lg"
                                                    data-oid="_3uz1ri"
                                                >
                                                    <h4
                                                        className="font-medium text-gray-900 mb-3"
                                                        data-oid="-on66f4"
                                                    >
                                                        项目团队联系方式
                                                    </h4>
                                                    <div
                                                        className="space-y-2 text-sm text-gray-600"
                                                        data-oid="ve9_aio"
                                                    >
                                                        <p data-oid="ixx4-m0">
                                                            <strong data-oid="d1jlj0j">
                                                                项目经理：
                                                            </strong>{' '}
                                                            [姓名] [电话] [邮箱]
                                                        </p>
                                                        <p data-oid="r4:sdqv">
                                                            <strong data-oid="y:3mlz4">
                                                                技术负责人：
                                                            </strong>{' '}
                                                            [姓名] [电话] [邮箱]
                                                        </p>
                                                        <p data-oid="xtc4itp">
                                                            <strong data-oid="jom_gt_">
                                                                业务负责人：
                                                            </strong>{' '}
                                                            [姓名] [电话] [邮箱]
                                                        </p>
                                                    </div>
                                                </div>
                                                <div
                                                    className="bg-gray-50 p-4 rounded-lg"
                                                    data-oid="tdfz2sm"
                                                >
                                                    <h4
                                                        className="font-medium text-gray-900 mb-3"
                                                        data-oid="wzb4qi8"
                                                    >
                                                        外部支持联系方式
                                                    </h4>
                                                    <div
                                                        className="space-y-2 text-sm text-gray-600"
                                                        data-oid="l5m_pg-"
                                                    >
                                                        <p data-oid="hueoahv">
                                                            <strong data-oid="f.hn.__">
                                                                中国物品编码中心：
                                                            </strong>{' '}
                                                            010-84295058
                                                        </p>
                                                        <p data-oid="vzqh5we">
                                                            <strong data-oid="uc3c8yt">
                                                                国家药监局：
                                                            </strong>{' '}
                                                            010-88330866
                                                        </p>
                                                        <p data-oid="3lbo6zt">
                                                            <strong data-oid="5nupc5r">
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
                                data-oid=".1aeznu"
                            >
                                <p
                                    className="text-lg font-semibold text-gray-900 mb-2"
                                    data-oid="x15lia-"
                                >
                                    文档结束
                                </p>
                                <p className="text-sm text-gray-600 italic" data-oid="waewmv:">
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
