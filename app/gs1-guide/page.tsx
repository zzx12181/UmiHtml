'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function GS1GuidePage() {
    const [activeSection, setActiveSection] = useState('概述');

    const sections = [
        { id: '概述', title: '概述' },
        { id: 'gs1编码体系介绍', title: 'GS1编码体系介绍' },
        { id: '医疗器械udi-di编码规则', title: '医疗器械UDI-DI编码规则' },
        { id: '赋码操作步骤', title: '赋码操作步骤' },
        { id: '编码验证方法', title: '编码验证方法' },
        { id: '常见问题解答', title: '常见问题解答' },
        { id: '实际案例分析', title: '实际案例分析' },
        { id: '附录', title: '附录' },
    ];

    const scrollToSection = (sectionId: string) => {
        setActiveSection(sectionId);
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    useEffect(() => {
        const handleScroll = () => {
            const scrollPosition = window.scrollY + 100;

            for (const section of sections) {
                const element = document.getElementById(section.id);
                if (element) {
                    const offsetTop = element.offsetTop;
                    const offsetBottom = offsetTop + element.offsetHeight;

                    if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
                        setActiveSection(section.id);
                        break;
                    }
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [sections]);

    return (
        <div className="min-h-screen bg-gray-50" data-oid="3mealmo">
            {/* Header */}
            <header
                className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50"
                data-oid="-15zop-"
            >
                <div className="max-w-7xl mx-auto px-6 py-4" data-oid="0bi3t6v">
                    <nav className="flex justify-between items-center" data-oid="g_2m8_y">
                        <Link href="/" className="flex items-center space-x-3" data-oid="pvst66d">
                            <Image
                                src="/logo.png"
                                alt="南通灵西智码科技有限公司"
                                width={40}
                                height={40}
                                className="w-10 h-10"
                                data-oid="c9j7tk-"
                            />

                            <span
                                className="text-xl font-semibold text-gray-800"
                                data-oid="n59sz7t"
                            >
                                南通灵西智码科技有限公司
                            </span>
                        </Link>
                        <Link
                            href="/download"
                            className="px-4 py-2 text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
                            data-oid="bsbbe8c"
                        >
                            返回下载页
                        </Link>
                    </nav>
                </div>
            </header>

            <div className="max-w-7xl mx-auto px-6 py-8" data-oid="via6942">
                <div className="flex gap-8" data-oid="h32wpsg">
                    {/* Sidebar Navigation */}
                    <div className="w-64 flex-shrink-0" data-oid="mvzwjkl">
                        <div
                            className="bg-white rounded-lg shadow-sm border border-gray-200 sticky top-24"
                            data-oid="apu2phm"
                        >
                            <div className="p-4 border-b border-gray-200" data-oid="t0twciq">
                                <h3 className="font-semibold text-gray-900" data-oid="d25crsi">
                                    目录导航
                                </h3>
                            </div>
                            <nav className="p-2" data-oid="v26v2qc">
                                {sections.map((section) => (
                                    <button
                                        key={section.id}
                                        onClick={() => scrollToSection(section.id)}
                                        className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                                            activeSection === section.id
                                                ? 'bg-blue-100 text-blue-700 font-medium'
                                                : 'text-gray-600 hover:bg-gray-100'
                                        }`}
                                        data-oid="rbvzrq5"
                                    >
                                        {section.title}
                                    </button>
                                ))}
                            </nav>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1" data-oid="5k3bvf0">
                        <div
                            className="bg-white rounded-lg shadow-sm border border-gray-200"
                            data-oid="8.me.19"
                        >
                            <div className="p-8" data-oid="8qtebxg">
                                {/* Document Header */}
                                <div
                                    className="text-center mb-8 pb-8 border-b border-gray-200"
                                    data-oid="5:rnl_k"
                                >
                                    <h1
                                        className="text-4xl font-bold text-gray-900 mb-4"
                                        data-oid="mwvl2ym"
                                    >
                                        GS1赋码操作指南
                                    </h1>
                                    <div className="text-gray-600 space-y-1" data-oid="mts291e">
                                        <p className="text-lg font-medium" data-oid="n6dba7s">
                                            南通灵西智码科技有限公司
                                        </p>
                                        <p data-oid="i_uy0ed">版本：v2.0</p>
                                        <p data-oid="38v6sz4">更新日期：2025年1月</p>
                                    </div>
                                </div>

                                {/* 概述 */}
                                <section id="概述" className="mb-12" data-oid="hf5hdpk">
                                    <h2
                                        className="text-3xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-blue-500"
                                        data-oid="l3af7gm"
                                    >
                                        概述
                                    </h2>

                                    <div className="space-y-6" data-oid="epzvj48">
                                        <div data-oid="s43wplt">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-3"
                                                data-oid="uwqnc3z"
                                            >
                                                什么是GS1
                                            </h3>
                                            <p
                                                className="text-gray-700 leading-relaxed"
                                                data-oid="k.j7pm_"
                                            >
                                                GS1是一个全球性的标准化组织，为各行各业提供标准化的标识系统。GS1标准被全球150多个国家和地区采用，在中国，93%的医疗器械企业采用GS1标准进行产品编码。
                                            </p>
                                        </div>

                                        <div data-oid="ee9-j5a">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-3"
                                                data-oid="r4kll_y"
                                            >
                                                UDI系统中的GS1标准
                                            </h3>
                                            <p
                                                className="text-gray-700 leading-relaxed"
                                                data-oid="j9lxhs7"
                                            >
                                                医疗器械唯一标识(UDI)系统中，GS1标准作为主要的编码发码机构之一，为医疗器械提供全球唯一的产品标识码(DI)和生产标识码(PI)。
                                            </p>
                                        </div>

                                        <div data-oid="8-kjhb8">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-3"
                                                data-oid="9bao42:"
                                            >
                                                本指南的目标
                                            </h3>
                                            <p className="text-gray-700 mb-3" data-oid="-sfscd1">
                                                本指南旨在帮助医疗器械企业：
                                            </p>
                                            <ul
                                                className="list-disc list-inside text-gray-700 space-y-1 ml-4"
                                                data-oid="i0-w88w"
                                            >
                                                <li data-oid="6ge3y4x">理解GS1编码规则和要求</li>
                                                <li data-oid="a5:k2_8">掌握正确的赋码操作流程</li>
                                                <li data-oid="0xgzlo2">解决常见的编码问题</li>
                                                <li data-oid="_.eof5n">确保UDI合规性</li>
                                            </ul>
                                        </div>
                                    </div>
                                </section>

                                {/* GS1编码体系介绍 */}
                                <section id="gs1编码体系介绍" className="mb-12" data-oid=":35m3sf">
                                    <h2
                                        className="text-3xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-blue-500"
                                        data-oid="gdh7cd9"
                                    >
                                        GS1编码体系介绍
                                    </h2>

                                    <div className="space-y-8" data-oid="z_go07u">
                                        <div data-oid="bw6oj5o">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-4"
                                                data-oid="5r24faf"
                                            >
                                                主要编码标准
                                            </h3>

                                            <div
                                                className="grid md:grid-cols-2 gap-6"
                                                data-oid="kv97h6v"
                                            >
                                                <div
                                                    className="bg-blue-50 p-4 rounded-lg"
                                                    data-oid=":7w3ag2"
                                                >
                                                    <h4
                                                        className="font-semibold text-blue-800 mb-2"
                                                        data-oid="nf7cjyl"
                                                    >
                                                        1. GTIN (Global Trade Item Number)
                                                    </h4>
                                                    <ul
                                                        className="text-sm text-blue-700 space-y-1"
                                                        data-oid="e2ydwbg"
                                                    >
                                                        <li data-oid="v2u9tiq">
                                                            <strong data-oid="rl:ajzg">
                                                                用途：
                                                            </strong>
                                                            用于医疗器械的DI编码
                                                        </li>
                                                        <li data-oid="1_fa648">
                                                            <strong data-oid="t-ymqrn">
                                                                结构：
                                                            </strong>
                                                            14位数字
                                                        </li>
                                                        <li data-oid="db-:tp_">
                                                            <strong data-oid="4-dxggx">
                                                                格式：
                                                            </strong>
                                                            <code
                                                                className="bg-white px-1 rounded"
                                                                data-oid="2_pvtq0"
                                                            >
                                                                (01)12345678901234
                                                            </code>
                                                        </li>
                                                    </ul>
                                                </div>

                                                <div
                                                    className="bg-green-50 p-4 rounded-lg"
                                                    data-oid="zml2z.9"
                                                >
                                                    <h4
                                                        className="font-semibold text-green-800 mb-2"
                                                        data-oid="9.9.rhh"
                                                    >
                                                        2. SSCC (Serial Shipping Container Code)
                                                    </h4>
                                                    <ul
                                                        className="text-sm text-green-700 space-y-1"
                                                        data-oid="810xfg4"
                                                    >
                                                        <li data-oid="6woo4p2">
                                                            <strong data-oid="hwwod1f">
                                                                用途：
                                                            </strong>
                                                            用于物流单元标识
                                                        </li>
                                                        <li data-oid="faarzez">
                                                            <strong data-oid="s:edy28">
                                                                结构：
                                                            </strong>
                                                            18位数字
                                                        </li>
                                                        <li data-oid="71jb5ui">
                                                            <strong data-oid="3112-4t">
                                                                格式：
                                                            </strong>
                                                            <code
                                                                className="bg-white px-1 rounded"
                                                                data-oid="ce9-fm2"
                                                            >
                                                                (00)123456789012345678
                                                            </code>
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>

                                            <div className="mt-6" data-oid="6l:zdc5">
                                                <h4
                                                    className="font-semibold text-gray-800 mb-3"
                                                    data-oid="sjzx1ob"
                                                >
                                                    3. 应用标识符(AI)
                                                </h4>
                                                <div
                                                    className="bg-gray-50 p-4 rounded-lg"
                                                    data-oid="_b8h4d6"
                                                >
                                                    <p
                                                        className="text-gray-700 mb-3"
                                                        data-oid="gheyw0x"
                                                    >
                                                        <strong data-oid="bjbuifm">定义：</strong>
                                                        用于标识数据元素的2-4位数字
                                                    </p>
                                                    <div
                                                        className="grid grid-cols-2 md:grid-cols-5 gap-2 text-sm"
                                                        data-oid=".ukztvz"
                                                    >
                                                        <div data-oid="42ytk63">
                                                            <code
                                                                className="bg-white px-2 py-1 rounded"
                                                                data-oid="mjkysz1"
                                                            >
                                                                (01)
                                                            </code>{' '}
                                                            GTIN
                                                        </div>
                                                        <div data-oid="9giv2ac">
                                                            <code
                                                                className="bg-white px-2 py-1 rounded"
                                                                data-oid="y:v4-nh"
                                                            >
                                                                (11)
                                                            </code>{' '}
                                                            生产日期
                                                        </div>
                                                        <div data-oid="vk_cd7d">
                                                            <code
                                                                className="bg-white px-2 py-1 rounded"
                                                                data-oid="e38og9o"
                                                            >
                                                                (17)
                                                            </code>{' '}
                                                            失效日期
                                                        </div>
                                                        <div data-oid="tj43p:a">
                                                            <code
                                                                className="bg-white px-2 py-1 rounded"
                                                                data-oid="r6qvsa:"
                                                            >
                                                                (10)
                                                            </code>{' '}
                                                            批号
                                                        </div>
                                                        <div data-oid="8iao-sc">
                                                            <code
                                                                className="bg-white px-2 py-1 rounded"
                                                                data-oid="_1t7wnj"
                                                            >
                                                                (21)
                                                            </code>{' '}
                                                            序列号
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div data-oid="1oiuy.z">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-4"
                                                data-oid="qsygxzh"
                                            >
                                                编码结构详解
                                            </h3>
                                            <div
                                                className="bg-gray-50 p-6 rounded-lg"
                                                data-oid="yi:hpei"
                                            >
                                                <h4
                                                    className="font-semibold mb-4 text-lg"
                                                    data-oid="5bsaiyr"
                                                >
                                                    GTIN-14编码结构详解
                                                </h4>

                                                {/* 结构概述 */}
                                                <div className="mb-6" data-oid="oy-xdhi">
                                                    <p
                                                        className="text-gray-700 mb-4"
                                                        data-oid="rst60qx"
                                                    >
                                                        GTIN-14是全球贸易项目代码的14位数字格式，由四个部分组成，每个部分都有特定的含义和作用：
                                                    </p>
                                                </div>

                                                {/* 可视化结构图 */}
                                                <div
                                                    className="bg-white p-6 rounded border mb-6"
                                                    data-oid="94xov9i"
                                                >
                                                    <h5
                                                        className="font-semibold mb-4 text-center"
                                                        data-oid="nfgnohq"
                                                    >
                                                        GTIN-14结构示意图
                                                    </h5>

                                                    {/* 示例数字 */}
                                                    <div
                                                        className="mb-4 flex justify-center"
                                                        data-oid="sflhslb"
                                                    >
                                                        <div
                                                            className="inline-flex gap-1"
                                                            data-oid=":ib_3-r"
                                                        >
                                                            {[
                                                                '0',
                                                                '6',
                                                                '9',
                                                                '0',
                                                                '1',
                                                                '2',
                                                                '3',
                                                                '4',
                                                                '5',
                                                                '6',
                                                                '7',
                                                                '8',
                                                                '9',
                                                                '0',
                                                            ].map((digit, idx) => (
                                                                <div
                                                                    key={idx}
                                                                    className={`text-center border-2 p-2 font-mono font-bold text-lg w-8 h-10 flex items-center justify-center ${
                                                                        idx === 0
                                                                            ? 'bg-red-100 border-red-300'
                                                                            : idx >= 1 && idx <= 7
                                                                              ? 'bg-green-100 border-green-300'
                                                                              : idx >= 8 &&
                                                                                  idx <= 12
                                                                                ? 'bg-yellow-100 border-yellow-300'
                                                                                : 'bg-purple-100 border-purple-300'
                                                                    }`}
                                                                    data-oid="cnu59sa"
                                                                >
                                                                    {digit}
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>

                                                    {/* 结构标识 */}
                                                    <div
                                                        className="grid grid-cols-4 gap-4 text-center"
                                                        data-oid="d9t9nk0"
                                                    >
                                                        <div
                                                            className="bg-red-50 p-3 rounded-lg border border-red-200"
                                                            data-oid="h6kufiq"
                                                        >
                                                            <div
                                                                className="font-semibold text-red-800 mb-1"
                                                                data-oid="_2f_mqu"
                                                            >
                                                                指示符
                                                            </div>
                                                            <div
                                                                className="text-sm text-red-600"
                                                                data-oid="e6bb9jo"
                                                            >
                                                                1位
                                                            </div>
                                                            <div
                                                                className="text-xs text-red-500 mt-1"
                                                                data-oid="xucgu28"
                                                            >
                                                                包装层级
                                                            </div>
                                                        </div>
                                                        <div
                                                            className="bg-green-50 p-3 rounded-lg border border-green-200"
                                                            data-oid="z_8u91o"
                                                        >
                                                            <div
                                                                className="font-semibold text-green-800 mb-1"
                                                                data-oid="zay96dk"
                                                            >
                                                                公司前缀
                                                            </div>
                                                            <div
                                                                className="text-sm text-green-600"
                                                                data-oid="d1v3vzu"
                                                            >
                                                                7位
                                                            </div>
                                                            <div
                                                                className="text-xs text-green-500 mt-1"
                                                                data-oid="g2e0:it"
                                                            >
                                                                GS1分配
                                                            </div>
                                                        </div>
                                                        <div
                                                            className="bg-yellow-50 p-3 rounded-lg border border-yellow-200"
                                                            data-oid="m3m_fzr"
                                                        >
                                                            <div
                                                                className="font-semibold text-yellow-800 mb-1"
                                                                data-oid="uqdpq:."
                                                            >
                                                                项目参考
                                                            </div>
                                                            <div
                                                                className="text-sm text-yellow-600"
                                                                data-oid="9onrnhb"
                                                            >
                                                                5位
                                                            </div>
                                                            <div
                                                                className="text-xs text-yellow-500 mt-1"
                                                                data-oid="c:jhweu"
                                                            >
                                                                企业分配
                                                            </div>
                                                        </div>
                                                        <div
                                                            className="bg-purple-50 p-3 rounded-lg border border-purple-200"
                                                            data-oid="st5.18_"
                                                        >
                                                            <div
                                                                className="font-semibold text-purple-800 mb-1"
                                                                data-oid="1fb88b2"
                                                            >
                                                                校验码
                                                            </div>
                                                            <div
                                                                className="text-sm text-purple-600"
                                                                data-oid="fjzkni4"
                                                            >
                                                                1位
                                                            </div>
                                                            <div
                                                                className="text-xs text-purple-500 mt-1"
                                                                data-oid="yu8p.i-"
                                                            >
                                                                MOD 10
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* 详细说明 */}
                                                <div className="space-y-6" data-oid="4g:pn80">
                                                    <div
                                                        className="bg-red-50 p-4 rounded-lg border border-red-200"
                                                        data-oid="x5-1rs3"
                                                    >
                                                        <h6
                                                            className="font-semibold text-red-800 mb-2 flex items-center"
                                                            data-oid="h67n41y"
                                                        >
                                                            <span
                                                                className="bg-red-200 text-red-800 px-2 py-1 rounded mr-2 text-sm"
                                                                data-oid="y9zfpfw"
                                                            >
                                                                1
                                                            </span>
                                                            指示符（Indicator）
                                                        </h6>
                                                        <div
                                                            className="text-red-700 space-y-2"
                                                            data-oid="u5:thur"
                                                        >
                                                            <p data-oid="6tbftjr">
                                                                <strong data-oid="clhzj7z">
                                                                    作用：
                                                                </strong>
                                                                标识不同的包装层级
                                                            </p>
                                                            <p data-oid="_.2pjhe">
                                                                <strong data-oid=":kysr_0">
                                                                    取值范围：
                                                                </strong>
                                                                0-9
                                                            </p>
                                                            <div data-oid="oy4v-l8">
                                                                <strong data-oid="qw-eo3c">
                                                                    常用值：
                                                                </strong>
                                                                <ul
                                                                    className="ml-4 mt-1 space-y-1"
                                                                    data-oid="h0z9b65"
                                                                >
                                                                    <li data-oid="39j4o_7">
                                                                        •
                                                                        0：基础包装（最小销售单元）
                                                                    </li>
                                                                    <li data-oid="3nh2d1w">
                                                                        • 1：中包装（如10支装）
                                                                    </li>
                                                                    <li data-oid="e-zimhg">
                                                                        • 2：外包装（如100支装）
                                                                    </li>
                                                                    <li data-oid="gbzz2cj">
                                                                        • 3-9：更大包装层级
                                                                    </li>
                                                                </ul>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div
                                                        className="bg-green-50 p-4 rounded-lg border border-green-200"
                                                        data-oid="hu5on:0"
                                                    >
                                                        <h6
                                                            className="font-semibold text-green-800 mb-2 flex items-center"
                                                            data-oid="4ds5f1c"
                                                        >
                                                            <span
                                                                className="bg-green-200 text-green-800 px-2 py-1 rounded mr-2 text-sm"
                                                                data-oid="3g:z4qo"
                                                            >
                                                                2-8
                                                            </span>
                                                            公司前缀（Company Prefix）
                                                        </h6>
                                                        <div
                                                            className="text-green-700 space-y-2"
                                                            data-oid="km3zdki"
                                                        >
                                                            <p data-oid="k9mzbir">
                                                                <strong data-oid="_bz-njt">
                                                                    作用：
                                                                </strong>
                                                                唯一标识企业身份
                                                            </p>
                                                            <p data-oid="9ekh--7">
                                                                <strong data-oid="kwwwudr">
                                                                    长度：
                                                                </strong>
                                                                7-10位（本例为7位：6901234）
                                                            </p>
                                                            <p data-oid="kgvz989">
                                                                <strong data-oid="do-8ggr">
                                                                    分配机构：
                                                                </strong>
                                                                中国物品编码中心（GS1 China）
                                                            </p>
                                                            <p data-oid="k5lbh8r">
                                                                <strong data-oid="ks4nnip">
                                                                    特点：
                                                                </strong>
                                                                全球唯一，一个企业对应一个公司前缀
                                                            </p>
                                                            <div
                                                                className="bg-white p-2 rounded border"
                                                                data-oid="7p4fxh3"
                                                            >
                                                                <strong data-oid="vit1m8d">
                                                                    申请流程：
                                                                </strong>
                                                                <ol
                                                                    className="ml-4 mt-1 space-y-1"
                                                                    data-oid="15xx.af"
                                                                >
                                                                    <li data-oid="9iccd1e">
                                                                        1. 向GS1中国提交申请
                                                                    </li>
                                                                    <li data-oid="p51t0w3">
                                                                        2. 提供企业资质材料
                                                                    </li>
                                                                    <li data-oid="2gg32jc">
                                                                        3. 缴纳年费
                                                                    </li>
                                                                    <li data-oid="7ad_s71">
                                                                        4. 获得公司前缀
                                                                    </li>
                                                                </ol>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div
                                                        className="bg-yellow-50 p-4 rounded-lg border border-yellow-200"
                                                        data-oid="54ke-fl"
                                                    >
                                                        <h6
                                                            className="font-semibold text-yellow-800 mb-2 flex items-center"
                                                            data-oid="8-dgb-a"
                                                        >
                                                            <span
                                                                className="bg-yellow-200 text-yellow-800 px-2 py-1 rounded mr-2 text-sm"
                                                                data-oid="6p0w0ij"
                                                            >
                                                                9-13
                                                            </span>
                                                            项目参考（Item Reference）
                                                        </h6>
                                                        <div
                                                            className="text-yellow-700 space-y-2"
                                                            data-oid="m19-:d-"
                                                        >
                                                            <p data-oid="j22u95r">
                                                                <strong data-oid="dg03r6m">
                                                                    作用：
                                                                </strong>
                                                                标识企业内部的具体产品
                                                            </p>
                                                            <p data-oid="2poz1mr">
                                                                <strong data-oid="m4a4._3">
                                                                    长度：
                                                                </strong>
                                                                3-6位（本例为5位：56789）
                                                            </p>
                                                            <p data-oid="nvzbole">
                                                                <strong data-oid="nhst1qx">
                                                                    分配权：
                                                                </strong>
                                                                企业自主分配和管理
                                                            </p>
                                                            <div
                                                                className="bg-white p-2 rounded border"
                                                                data-oid="on7srql"
                                                            >
                                                                <strong data-oid="npwopcj">
                                                                    分配建议：
                                                                </strong>
                                                                <ul
                                                                    className="ml-4 mt-1 space-y-1"
                                                                    data-oid="4vzzbw5"
                                                                >
                                                                    <li data-oid="46kodwo">
                                                                        • 按产品类别分段管理
                                                                    </li>
                                                                    <li data-oid=":xai5g0">
                                                                        • 预留扩展空间
                                                                    </li>
                                                                    <li data-oid="tev60sm">
                                                                        • 建立内部编码规则
                                                                    </li>
                                                                    <li data-oid=":7_1i.a">
                                                                        • 避免重复使用
                                                                    </li>
                                                                </ul>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div
                                                        className="bg-purple-50 p-4 rounded-lg border border-purple-200"
                                                        data-oid="921g-zb"
                                                    >
                                                        <h6
                                                            className="font-semibold text-purple-800 mb-2 flex items-center"
                                                            data-oid="nyf8ei0"
                                                        >
                                                            <span
                                                                className="bg-purple-200 text-purple-800 px-2 py-1 rounded mr-2 text-sm"
                                                                data-oid="eihyz0q"
                                                            >
                                                                14
                                                            </span>
                                                            校验码（Check Digit）
                                                        </h6>
                                                        <div
                                                            className="text-purple-700 space-y-2"
                                                            data-oid="38-l9aq"
                                                        >
                                                            <p data-oid="sg9euqj">
                                                                <strong data-oid="6yl2gk:">
                                                                    作用：
                                                                </strong>
                                                                验证GTIN的正确性，防止输入错误
                                                            </p>
                                                            <p data-oid="lsmcazk">
                                                                <strong data-oid="p6u07ju">
                                                                    算法：
                                                                </strong>
                                                                MOD 10算法
                                                            </p>
                                                            <div
                                                                className="bg-white p-3 rounded border"
                                                                data-oid="wrdtyvm"
                                                            >
                                                                <p data-oid="-k-dx39">
                                                                    <strong data-oid="6kq3saw">
                                                                        说明：
                                                                    </strong>
                                                                    校验码通过MOD
                                                                    10算法自动计算生成，用于验证GTIN的正确性。
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* 实际应用示例 */}
                                                <div
                                                    className="mt-6 bg-blue-50 p-4 rounded-lg border border-blue-200"
                                                    data-oid="4hcpedx"
                                                >
                                                    <h6
                                                        className="font-semibold text-blue-800 mb-3"
                                                        data-oid="i8psk80"
                                                    >
                                                        实际应用示例
                                                    </h6>
                                                    <div className="space-y-3" data-oid=".xo-8dg">
                                                        <div
                                                            className="bg-white p-3 rounded border"
                                                            data-oid="ct.g3u."
                                                        >
                                                            <div
                                                                className="font-mono text-lg mb-2"
                                                                data-oid="tc6hn8l"
                                                            >
                                                                06901234567890
                                                            </div>
                                                            <div
                                                                className="grid grid-cols-4 gap-2 text-sm"
                                                                data-oid="tsialyv"
                                                            >
                                                                <div data-oid="e._3rym">
                                                                    <span
                                                                        className="font-semibold"
                                                                        data-oid=":9xa:np"
                                                                    >
                                                                        0
                                                                    </span>{' '}
                                                                    - 基础包装
                                                                </div>
                                                                <div data-oid="r:kmjjb">
                                                                    <span
                                                                        className="font-semibold"
                                                                        data-oid="3-hjbyf"
                                                                    >
                                                                        6901234
                                                                    </span>{' '}
                                                                    - 某医疗器械公司
                                                                </div>
                                                                <div data-oid="p.022f:">
                                                                    <span
                                                                        className="font-semibold"
                                                                        data-oid="5yzeu.t"
                                                                    >
                                                                        56789
                                                                    </span>{' '}
                                                                    - 输液器产品
                                                                </div>
                                                                <div data-oid="cy93n08">
                                                                    <span
                                                                        className="font-semibold"
                                                                        data-oid="8a54j0s"
                                                                    >
                                                                        0
                                                                    </span>{' '}
                                                                    - 校验码
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div
                                                            className="text-sm text-blue-700"
                                                            data-oid="xaj:328"
                                                        >
                                                            <strong data-oid="tbfn4:a">
                                                                解读：
                                                            </strong>
                                                            这是某医疗器械公司生产的输液器产品的基础包装GTIN码
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                {/* 医疗器械UDI-DI编码规则 */}
                                <section
                                    id="医疗器械udi-di编码规则"
                                    className="mb-12"
                                    data-oid="tr9jkm9"
                                >
                                    <h2
                                        className="text-3xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-blue-500"
                                        data-oid="u-q842n"
                                    >
                                        医疗器械UDI-DI编码规则
                                    </h2>

                                    <div className="space-y-8" data-oid=":w48gt9">
                                        <div data-oid="tb::.tb">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-4"
                                                data-oid="xbss3no"
                                            >
                                                基本要求
                                            </h3>
                                            <div
                                                className="grid md:grid-cols-3 gap-4"
                                                data-oid="7hmlxd1"
                                            >
                                                <div
                                                    className="bg-blue-50 p-4 rounded-lg text-center"
                                                    data-oid="f39zr9-"
                                                >
                                                    <div
                                                        className="text-2xl mb-2"
                                                        data-oid="gpn59c_"
                                                    >
                                                        🔑
                                                    </div>
                                                    <h4
                                                        className="font-semibold text-blue-800"
                                                        data-oid="mds-w:a"
                                                    >
                                                        唯一性
                                                    </h4>
                                                    <p
                                                        className="text-sm text-blue-700"
                                                        data-oid="vun1qj5"
                                                    >
                                                        每个医疗器械规格型号对应唯一的DI
                                                    </p>
                                                </div>
                                                <div
                                                    className="bg-green-50 p-4 rounded-lg text-center"
                                                    data-oid="x5hjnnq"
                                                >
                                                    <div
                                                        className="text-2xl mb-2"
                                                        data-oid="nnw-xlv"
                                                    >
                                                        🔒
                                                    </div>
                                                    <h4
                                                        className="font-semibold text-green-800"
                                                        data-oid="e17j_ck"
                                                    >
                                                        稳定性
                                                    </h4>
                                                    <p
                                                        className="text-sm text-green-700"
                                                        data-oid="ch2f.q-"
                                                    >
                                                        DI在产品生命周期内保持不变
                                                    </p>
                                                </div>
                                                <div
                                                    className="bg-purple-50 p-4 rounded-lg text-center"
                                                    data-oid="_a-s0.b"
                                                >
                                                    <div
                                                        className="text-2xl mb-2"
                                                        data-oid=":2zmjrb"
                                                    >
                                                        🌍
                                                    </div>
                                                    <h4
                                                        className="font-semibold text-purple-800"
                                                        data-oid="yuysp3_"
                                                    >
                                                        全球性
                                                    </h4>
                                                    <p
                                                        className="text-sm text-purple-700"
                                                        data-oid="_kreai3"
                                                    >
                                                        遵循国际标准，确保全球唯一
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        <div data-oid="yc-0vga">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-4"
                                                data-oid="7lbyj_n"
                                            >
                                                DI编码原则
                                            </h3>

                                            <div className="space-y-6" data-oid="64.b6ye">
                                                <div
                                                    className="bg-gray-50 p-6 rounded-lg"
                                                    data-oid=".ovbpia"
                                                >
                                                    <h4
                                                        className="font-semibold text-gray-800 mb-3"
                                                        data-oid="m7sqb1p"
                                                    >
                                                        1. 一个规格型号一个DI
                                                    </h4>
                                                    <ul
                                                        className="text-gray-700 space-y-1"
                                                        data-oid="vtch63a"
                                                    >
                                                        <li data-oid="l:2vs4h">
                                                            •
                                                            不同规格、型号、尺寸的产品必须使用不同的DI
                                                        </li>
                                                        <li data-oid="7b_tff_">
                                                            • 相同规格型号的产品使用相同的DI
                                                        </li>
                                                    </ul>
                                                </div>

                                                <div
                                                    className="grid md:grid-cols-2 gap-6"
                                                    data-oid="b38k45j"
                                                >
                                                    <div
                                                        className="bg-green-50 p-4 rounded-lg"
                                                        data-oid="5lalny:"
                                                    >
                                                        <h4
                                                            className="font-semibold text-green-800 mb-3"
                                                            data-oid="pxdf6_2"
                                                        >
                                                            ✅ 影响DI分配的因素
                                                        </h4>
                                                        <ul
                                                            className="text-sm text-green-700 space-y-1"
                                                            data-oid="ppf_t56"
                                                        >
                                                            <li data-oid="o820-c7">• 产品名称</li>
                                                            <li data-oid="w96v86y">• 规格型号</li>
                                                            <li data-oid="10albkw">• 包装规格</li>
                                                            <li data-oid="wygjsea">• 灭菌方式</li>
                                                            <li data-oid="zxz9s:s">
                                                                • 使用期限（对于有失效期的产品）
                                                            </li>
                                                        </ul>
                                                    </div>

                                                    <div
                                                        className="bg-red-50 p-4 rounded-lg"
                                                        data-oid="v5db6rz"
                                                    >
                                                        <h4
                                                            className="font-semibold text-red-800 mb-3"
                                                            data-oid="yo84old"
                                                        >
                                                            ❌ 不影响DI分配的因素
                                                        </h4>
                                                        <ul
                                                            className="text-sm text-red-700 space-y-1"
                                                            data-oid="l-tv74n"
                                                        >
                                                            <li data-oid="hu6pfb:">• 生产批号</li>
                                                            <li data-oid="itj-8gc">• 生产日期</li>
                                                            <li data-oid="otae0s6">• 序列号</li>
                                                            <li data-oid="w44gcg3">
                                                                • 生产厂址（同一注册证下）
                                                            </li>
                                                        </ul>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div data-oid="yshuh_-">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-4"
                                                data-oid="h6e83gj"
                                            >
                                                编码实例
                                            </h3>
                                            <div
                                                className="bg-blue-50 p-6 rounded-lg"
                                                data-oid="qhx3f.d"
                                            >
                                                <h4
                                                    className="font-semibold text-blue-800 mb-4"
                                                    data-oid="vc4e7g_"
                                                >
                                                    示例产品：一次性使用输液器
                                                </h4>
                                                <div className="overflow-x-auto" data-oid="9jf46c8">
                                                    <table
                                                        className="w-full bg-white rounded border"
                                                        data-oid="qw2z0u0"
                                                    >
                                                        <thead
                                                            className="bg-blue-100"
                                                            data-oid="0d__aaz"
                                                        >
                                                            <tr data-oid="h9u9gws">
                                                                <th
                                                                    className="px-4 py-2 text-left"
                                                                    data-oid="tshm5z_"
                                                                >
                                                                    项目
                                                                </th>
                                                                <th
                                                                    className="px-4 py-2 text-left"
                                                                    data-oid="mht1lbn"
                                                                >
                                                                    值
                                                                </th>
                                                                <th
                                                                    className="px-4 py-2 text-left"
                                                                    data-oid="1:nr33i"
                                                                >
                                                                    说明
                                                                </th>
                                                            </tr>
                                                        </thead>
                                                        <tbody data-oid="463sizn">
                                                            <tr
                                                                className="border-t"
                                                                data-oid="qoqp8y0"
                                                            >
                                                                <td
                                                                    className="px-4 py-2 font-medium"
                                                                    data-oid="rh..7pb"
                                                                >
                                                                    产品名称
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2"
                                                                    data-oid="4pb--_b"
                                                                >
                                                                    一次性使用输液器
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 text-gray-600"
                                                                    data-oid="ftn1puu"
                                                                >
                                                                    基本产品名称
                                                                </td>
                                                            </tr>
                                                            <tr
                                                                className="border-t"
                                                                data-oid="6immq.8"
                                                            >
                                                                <td
                                                                    className="px-4 py-2 font-medium"
                                                                    data-oid="_eeatcw"
                                                                >
                                                                    规格
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2"
                                                                    data-oid="zzn355g"
                                                                >
                                                                    成人型
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 text-gray-600"
                                                                    data-oid="842mec7"
                                                                >
                                                                    规格信息
                                                                </td>
                                                            </tr>
                                                            <tr
                                                                className="border-t"
                                                                data-oid="1z33rct"
                                                            >
                                                                <td
                                                                    className="px-4 py-2 font-medium"
                                                                    data-oid="rt2014-"
                                                                >
                                                                    型号
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2"
                                                                    data-oid="lnjijo7"
                                                                >
                                                                    SL-001
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 text-gray-600"
                                                                    data-oid="c8ww00j"
                                                                >
                                                                    型号信息
                                                                </td>
                                                            </tr>
                                                            <tr
                                                                className="border-t"
                                                                data-oid="b1c7cwq"
                                                            >
                                                                <td
                                                                    className="px-4 py-2 font-medium"
                                                                    data-oid="16xgo9f"
                                                                >
                                                                    包装
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2"
                                                                    data-oid="qp5slgi"
                                                                >
                                                                    单支装
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 text-gray-600"
                                                                    data-oid="32dqiu-"
                                                                >
                                                                    包装规格
                                                                </td>
                                                            </tr>
                                                            <tr
                                                                className="border-t bg-yellow-50"
                                                                data-oid="fu:k7iw"
                                                            >
                                                                <td
                                                                    className="px-4 py-2 font-medium"
                                                                    data-oid="egs:vn2"
                                                                >
                                                                    DI
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 font-mono"
                                                                    data-oid=":xjuk:9"
                                                                >
                                                                    06901234567890
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 text-gray-600"
                                                                    data-oid="pv.dg31"
                                                                >
                                                                    对应的GTIN-14
                                                                </td>
                                                            </tr>
                                                        </tbody>
                                                    </table>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                {/* 赋码操作步骤 */}
                                <section id="赋码操作步骤" className="mb-12" data-oid="z.5ki5y">
                                    <h2
                                        className="text-3xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-blue-500"
                                        data-oid="3x3s-uw"
                                    >
                                        赋码操作步骤
                                    </h2>

                                    <div className="space-y-8" data-oid="w51wfvl">
                                        <div data-oid="odck93u">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-4"
                                                data-oid="din5bt0"
                                            >
                                                步骤一：准备工作
                                            </h3>

                                            <div
                                                className="grid md:grid-cols-2 gap-6"
                                                data-oid="xeyyalf"
                                            >
                                                <div
                                                    className="bg-blue-50 p-6 rounded-lg"
                                                    data-oid="2x:ii-r"
                                                >
                                                    <h4
                                                        className="font-semibold text-blue-800 mb-3"
                                                        data-oid=".-c2m.s"
                                                    >
                                                        1.1 获取GS1公司前缀
                                                    </h4>
                                                    <div
                                                        className="bg-white p-4 rounded border text-sm"
                                                        data-oid="hvulk02"
                                                    >
                                                        <p
                                                            className="font-medium mb-2"
                                                            data-oid=":dzgqkx"
                                                        >
                                                            联系方式：
                                                        </p>
                                                        <ul
                                                            className="space-y-1 text-gray-700"
                                                            data-oid="zxgjhz5"
                                                        >
                                                            <li data-oid="bw_tjtf">
                                                                • 中国物品编码中心
                                                            </li>
                                                            <li data-oid="n4ftb.5">
                                                                • 网址：www.gs1cn.org
                                                            </li>
                                                            <li data-oid="bl_97q8">
                                                                • 电话：010-84295058
                                                            </li>
                                                        </ul>
                                                    </div>
                                                </div>

                                                <div
                                                    className="bg-green-50 p-6 rounded-lg"
                                                    data-oid="559qobd"
                                                >
                                                    <h4
                                                        className="font-semibold text-green-800 mb-3"
                                                        data-oid="670r:d0"
                                                    >
                                                        1.2 产品信息整理
                                                    </h4>
                                                    <div
                                                        className="bg-white p-4 rounded border text-sm"
                                                        data-oid="e2eqeie"
                                                    >
                                                        <p
                                                            className="font-medium mb-2"
                                                            data-oid="eb1qbm_"
                                                        >
                                                            产品基本信息：
                                                        </p>
                                                        <ul
                                                            className="space-y-1 text-gray-700"
                                                            data-oid="6v1olz."
                                                        >
                                                            <li data-oid="k7kaum-">☐ 产品名称</li>
                                                            <li data-oid="t0nhf17">☐ 注册证号</li>
                                                            <li data-oid="fpnlv51">
                                                                ☐ 技术要求编号
                                                            </li>
                                                            <li data-oid="lbpb4b7">
                                                                ☐ 规格型号列表
                                                            </li>
                                                            <li data-oid="ip.8qjr">☐ 包装信息</li>
                                                            <li data-oid="e4078u-">☐ 灭菌方式</li>
                                                            <li data-oid="w50jhuv">☐ 使用期限</li>
                                                        </ul>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div data-oid="x7p_bsf">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-4"
                                                data-oid="twg92bl"
                                            >
                                                步骤二：DI编码分配
                                            </h3>

                                            <div className="space-y-6" data-oid="a::r249">
                                                <div data-oid="tao:rd3">
                                                    <h4
                                                        className="font-semibold text-gray-800 mb-3"
                                                        data-oid="f.t64qv"
                                                    >
                                                        2.1 确定编码策略
                                                    </h4>
                                                    <div
                                                        className="grid md:grid-cols-2 gap-4"
                                                        data-oid="etfsr:o"
                                                    >
                                                        <div
                                                            className="bg-blue-50 p-4 rounded-lg"
                                                            data-oid="h8vy.rd"
                                                        >
                                                            <h5
                                                                className="font-semibold text-blue-800 mb-2"
                                                                data-oid="06ltm12"
                                                            >
                                                                方案A：按产品系列编码
                                                            </h5>
                                                            <ul
                                                                className="text-sm text-blue-700 space-y-1"
                                                                data-oid="i_hc33."
                                                            >
                                                                <li data-oid="qhbbcjw">
                                                                    • 适用于产品种类较少的企业
                                                                </li>
                                                                <li data-oid="d-c:suj">
                                                                    • 编码简单，易于管理
                                                                </li>
                                                            </ul>
                                                        </div>
                                                        <div
                                                            className="bg-green-50 p-4 rounded-lg"
                                                            data-oid="xp-r2dr"
                                                        >
                                                            <h5
                                                                className="font-semibold text-green-800 mb-2"
                                                                data-oid="hlj6evn"
                                                            >
                                                                方案B：按产品类别编码
                                                            </h5>
                                                            <ul
                                                                className="text-sm text-green-700 space-y-1"
                                                                data-oid="f00oa5r"
                                                            >
                                                                <li data-oid="_0miytj">
                                                                    • 适用于产品种类较多的企业
                                                                </li>
                                                                <li data-oid="ekon24y">
                                                                    • 便于分类管理
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div data-oid="9-:uiah">
                                                    <h4
                                                        className="font-semibold text-gray-800 mb-3"
                                                        data-oid="rrt2-hm"
                                                    >
                                                        2.2 编码分配流程
                                                    </h4>
                                                    <div
                                                        className="bg-gray-50 p-6 rounded-lg"
                                                        data-oid="wea1itc"
                                                    >
                                                        <div
                                                            className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-7 gap-4"
                                                            data-oid="a92q7n."
                                                        >
                                                            {[
                                                                '产品信息收集',
                                                                '确定编码需求',
                                                                '分配项目参考号',
                                                                '计算校验码',
                                                                '生成完整GTIN',
                                                                '编码验证',
                                                                '编码注册',
                                                            ].map((step, index) => (
                                                                <div
                                                                    key={index}
                                                                    className="text-center"
                                                                    data-oid="q..f6c0"
                                                                >
                                                                    <div
                                                                        className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center mx-auto mb-2 text-sm font-bold"
                                                                        data-oid="ssdlzy-"
                                                                    >
                                                                        {index + 1}
                                                                    </div>
                                                                    <p
                                                                        className="text-xs text-gray-700"
                                                                        data-oid="zaisac_"
                                                                    >
                                                                        {step}
                                                                    </p>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div data-oid="ld.2wzk">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-4"
                                                data-oid="6ad47fe"
                                            >
                                                步骤三：PI编码规则
                                            </h3>

                                            <div
                                                className="grid md:grid-cols-2 gap-6"
                                                data-oid="7:lr57b"
                                            >
                                                <div className="space-y-4" data-oid="93720_f">
                                                    <div
                                                        className="bg-blue-50 p-4 rounded-lg"
                                                        data-oid="uvrbcez"
                                                    >
                                                        <h4
                                                            className="font-semibold text-blue-800 mb-2"
                                                            data-oid="bhktk2w"
                                                        >
                                                            批号编码(AI: 10)
                                                        </h4>
                                                        <div
                                                            className="bg-white p-3 rounded border font-mono text-sm"
                                                            data-oid="hz6qbia"
                                                        >
                                                            <p data-oid="4o-ch:e">格式：(10)批号</p>
                                                            <p data-oid="r4uqte9">
                                                                示例：(10)20250115A
                                                            </p>
                                                        </div>
                                                        <ul
                                                            className="text-sm text-blue-700 mt-2 space-y-1"
                                                            data-oid="-9nc7l4"
                                                        >
                                                            <li data-oid="1lg5n7t">
                                                                • 最多20个字符
                                                            </li>
                                                            <li data-oid="nf..zip">
                                                                • 可含字母、数字
                                                            </li>
                                                            <li data-oid="e0s0gvb">
                                                                • 企业内部唯一
                                                            </li>
                                                        </ul>
                                                    </div>

                                                    <div
                                                        className="bg-green-50 p-4 rounded-lg"
                                                        data-oid="272tenc"
                                                    >
                                                        <h4
                                                            className="font-semibold text-green-800 mb-2"
                                                            data-oid="bq426q-"
                                                        >
                                                            序列号编码(AI: 21)
                                                        </h4>
                                                        <div
                                                            className="bg-white p-3 rounded border font-mono text-sm"
                                                            data-oid="5vvn-lh"
                                                        >
                                                            <p data-oid="ddot54_">
                                                                格式：(21)序列号
                                                            </p>
                                                            <p data-oid="nk6:v1e">
                                                                示例：(21)ABC123456789
                                                            </p>
                                                        </div>
                                                        <ul
                                                            className="text-sm text-green-700 mt-2 space-y-1"
                                                            data-oid="5t_dlp0"
                                                        >
                                                            <li data-oid="bu62e5t">
                                                                • 最多20个字符
                                                            </li>
                                                            <li data-oid="sghgxav">
                                                                • 同一DI下唯一
                                                            </li>
                                                            <li data-oid="ap37v0s">
                                                                • 可含字母、数字、特殊字符
                                                            </li>
                                                        </ul>
                                                    </div>
                                                </div>

                                                <div className="space-y-4" data-oid="zh9kzlg">
                                                    <div
                                                        className="bg-yellow-50 p-4 rounded-lg"
                                                        data-oid="9dzxwoi"
                                                    >
                                                        <h4
                                                            className="font-semibold text-yellow-800 mb-2"
                                                            data-oid="ih_0e50"
                                                        >
                                                            生产日期编码(AI: 11)
                                                        </h4>
                                                        <div
                                                            className="bg-white p-3 rounded border font-mono text-sm"
                                                            data-oid="czsfm42"
                                                        >
                                                            <p data-oid="il2c3ol">
                                                                格式：(11)YYMMDD
                                                            </p>
                                                            <p data-oid="4xjezr7">
                                                                示例：(11)250115
                                                            </p>
                                                        </div>
                                                        <p
                                                            className="text-sm text-yellow-700 mt-2"
                                                            data-oid="ga.fq_a"
                                                        >
                                                            说明：表示2025年1月15日
                                                        </p>
                                                    </div>

                                                    <div
                                                        className="bg-red-50 p-4 rounded-lg"
                                                        data-oid="uvs7ehs"
                                                    >
                                                        <h4
                                                            className="font-semibold text-red-800 mb-2"
                                                            data-oid="2zx0nxs"
                                                        >
                                                            失效日期编码(AI: 17)
                                                        </h4>
                                                        <div
                                                            className="bg-white p-3 rounded border font-mono text-sm"
                                                            data-oid="y:ne98_"
                                                        >
                                                            <p data-oid="_try2ii">
                                                                格式：(17)YYMMDD
                                                            </p>
                                                            <p data-oid="lha32w2">
                                                                示例：(17)280115
                                                            </p>
                                                        </div>
                                                        <p
                                                            className="text-sm text-red-700 mt-2"
                                                            data-oid="7xvab_6"
                                                        >
                                                            说明：表示2028年1月15日
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div data-oid="jrdauqc">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-4"
                                                data-oid="d9760o9"
                                            >
                                                步骤四：完整UDI构建
                                            </h3>

                                            <div
                                                className="bg-gray-50 p-6 rounded-lg"
                                                data-oid="cnux-1r"
                                            >
                                                <div className="mb-4" data-oid="i6dl52s">
                                                    <h4
                                                        className="font-semibold text-gray-800 mb-2"
                                                        data-oid="xxcbqqx"
                                                    >
                                                        UDI组成
                                                    </h4>
                                                    <div
                                                        className="bg-white p-4 rounded border"
                                                        data-oid="ywqyipg"
                                                    >
                                                        <p
                                                            className="font-mono text-lg mb-2"
                                                            data-oid="vt1wf5f"
                                                        >
                                                            UDI = DI + PI
                                                        </p>
                                                        <ul
                                                            className="text-sm text-gray-700 space-y-1"
                                                            data-oid="opch2:0"
                                                        >
                                                            <li data-oid="3q1s7h0">
                                                                <strong data-oid="mj637ly">
                                                                    DI：
                                                                </strong>
                                                                设备标识符（必需）
                                                            </li>
                                                            <li data-oid="7810s79">
                                                                <strong data-oid="dkp2zhl">
                                                                    PI：
                                                                </strong>
                                                                生产标识符（根据产品类型可选）
                                                            </li>
                                                        </ul>
                                                    </div>
                                                </div>

                                                <div data-oid="8p.s.8f">
                                                    <h4
                                                        className="font-semibold text-gray-800 mb-2"
                                                        data-oid="z8rmvhx"
                                                    >
                                                        UDI示例
                                                    </h4>
                                                    <div
                                                        className="bg-white p-4 rounded border"
                                                        data-oid="a.75.qo"
                                                    >
                                                        <div
                                                            className="font-mono text-sm mb-4 p-3 bg-blue-50 rounded"
                                                            data-oid="p8emb84"
                                                        >
                                                            (01)06901234567890(11)250115(17)280115(10)LOT001(21)SN123456
                                                        </div>
                                                        <div
                                                            className="text-sm space-y-1"
                                                            data-oid=":-_wjj8"
                                                        >
                                                            <p data-oid="gwqouli">
                                                                <span
                                                                    className="font-mono bg-blue-100 px-1 rounded"
                                                                    data-oid="jqw1ug:"
                                                                >
                                                                    (01)06901234567890
                                                                </span>{' '}
                                                                ← DI部分
                                                            </p>
                                                            <p data-oid="zc47mpp">
                                                                <span
                                                                    className="font-mono bg-yellow-100 px-1 rounded"
                                                                    data-oid="xt:nl5y"
                                                                >
                                                                    (11)250115
                                                                </span>{' '}
                                                                ← 生产日期：2025年1月15日
                                                            </p>
                                                            <p data-oid="f-1psn0">
                                                                <span
                                                                    className="font-mono bg-red-100 px-1 rounded"
                                                                    data-oid="rp-i5-j"
                                                                >
                                                                    (17)280115
                                                                </span>{' '}
                                                                ← 失效日期：2028年1月15日
                                                            </p>
                                                            <p data-oid="3grb0o8">
                                                                <span
                                                                    className="font-mono bg-green-100 px-1 rounded"
                                                                    data-oid="hs6fclf"
                                                                >
                                                                    (10)LOT001
                                                                </span>{' '}
                                                                ← 批号：LOT001
                                                            </p>
                                                            <p data-oid="n3lvc8f">
                                                                <span
                                                                    className="font-mono bg-purple-100 px-1 rounded"
                                                                    data-oid="7b6:9pp"
                                                                >
                                                                    (21)SN123456
                                                                </span>{' '}
                                                                ← 序列号：SN123456
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                {/* 编码验证方法 */}
                                <section id="编码验证方法" className="mb-12" data-oid="vgb22o:">
                                    <h2
                                        className="text-3xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-blue-500"
                                        data-oid="j413u-1"
                                    >
                                        编码验证方法
                                    </h2>

                                    <div className="space-y-8" data-oid="i5kgubw">
                                        <div data-oid="5a83_kt">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-4"
                                                data-oid="v7x11_s"
                                            >
                                                验证工具
                                            </h3>

                                            <div
                                                className="grid md:grid-cols-2 gap-6"
                                                data-oid="i4itxqz"
                                            >
                                                <div
                                                    className="bg-blue-50 p-6 rounded-lg"
                                                    data-oid="y:001d4"
                                                >
                                                    <h4
                                                        className="font-semibold text-blue-800 mb-3"
                                                        data-oid="aorh6o7"
                                                    >
                                                        1. 在线验证工具
                                                    </h4>
                                                    <div
                                                        className="bg-white p-4 rounded border"
                                                        data-oid="tbirqvh"
                                                    >
                                                        <p
                                                            className="font-medium mb-2"
                                                            data-oid="i4:3lpw"
                                                        >
                                                            GS1中国官方验证：
                                                        </p>
                                                        <p
                                                            className="text-sm text-gray-700 mb-3"
                                                            data-oid="9eywr2a"
                                                        >
                                                            网址：www.gs1cn.org/service/check_gtin.jsp
                                                        </p>
                                                        <div className="text-sm" data-oid="4bqg087">
                                                            <p
                                                                className="font-medium mb-1"
                                                                data-oid="9-cc7dx"
                                                            >
                                                                功能：
                                                            </p>
                                                            <ul
                                                                className="text-gray-700 space-y-1"
                                                                data-oid="-o71vc9"
                                                            >
                                                                <li data-oid="gyvkpmn">
                                                                    • GTIN格式检查
                                                                </li>
                                                                <li data-oid="hlrrlrv">
                                                                    • 校验码验证
                                                                </li>
                                                                <li data-oid="n8jvhux">
                                                                    • 编码有效性确认
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div
                                                    className="bg-green-50 p-6 rounded-lg"
                                                    data-oid="w00af_p"
                                                >
                                                    <h4
                                                        className="font-semibold text-green-800 mb-3"
                                                        data-oid="0gsg:p_"
                                                    >
                                                        2. 软件验证工具
                                                    </h4>
                                                    <ul
                                                        className="text-sm text-green-700 space-y-2"
                                                        data-oid="3kk85ew"
                                                    >
                                                        <li data-oid="5rm:ucl">
                                                            • GS1条码验证软件
                                                        </li>
                                                        <li data-oid="w:9gsfd">
                                                            • 第三方编码验证工具
                                                        </li>
                                                        <li data-oid="8_ggddi">
                                                            • 企业内部验证系统
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>

                                        <div data-oid="bz_io9b">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-4"
                                                data-oid="voft7h0"
                                            >
                                                验证步骤
                                            </h3>

                                            <div className="space-y-4" data-oid="gb.nm2u">
                                                <div
                                                    className="bg-blue-50 p-4 rounded-lg"
                                                    data-oid="kwmn8ez"
                                                >
                                                    <h4
                                                        className="font-semibold text-blue-800 mb-2"
                                                        data-oid="ot8.i0t"
                                                    >
                                                        第一步：格式验证
                                                    </h4>
                                                    <p className="text-blue-700" data-oid="b7j:p_p">
                                                        验证GTIN是否为14位数字格式
                                                    </p>
                                                </div>

                                                <div
                                                    className="bg-green-50 p-4 rounded-lg"
                                                    data-oid="2udy4w3"
                                                >
                                                    <h4
                                                        className="font-semibold text-green-800 mb-2"
                                                        data-oid="jazfg.6"
                                                    >
                                                        第二步：校验码验证
                                                    </h4>
                                                    <p
                                                        className="text-green-700"
                                                        data-oid="6ktsibr"
                                                    >
                                                        使用MOD 10算法验证校验码是否正确
                                                    </p>
                                                </div>

                                                <div
                                                    className="bg-yellow-50 p-4 rounded-lg"
                                                    data-oid="g9knblr"
                                                >
                                                    <h4
                                                        className="font-semibold text-yellow-800 mb-2"
                                                        data-oid="gc9-3oq"
                                                    >
                                                        第三步：业务规则验证
                                                    </h4>
                                                    <ul
                                                        className="text-yellow-700 space-y-1"
                                                        data-oid="yymodl4"
                                                    >
                                                        <li data-oid="w-rn2tt">• 公司前缀有效性</li>
                                                        <li data-oid="1njvlkc">• 产品信息一致性</li>
                                                        <li data-oid="o126bc5">
                                                            • 编码使用权限确认
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                {/* 常见问题解答 */}
                                <section id="常见问题解答" className="mb-12" data-oid="b7dot2r">
                                    <h2
                                        className="text-3xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-blue-500"
                                        data-oid="w.9z0yo"
                                    >
                                        常见问题解答
                                    </h2>

                                    <div className="space-y-6" data-oid="v7s8g6:">
                                        {[
                                            {
                                                q: '如何确定一个产品是否需要分配新的DI？',
                                                a: (
                                                    <div className="space-y-4" data-oid="uw02v2a">
                                                        <div
                                                            className="grid md:grid-cols-2 gap-4"
                                                            data-oid="p1wymjl"
                                                        >
                                                            <div
                                                                className="bg-green-50 p-4 rounded-lg"
                                                                data-oid="6rf5av."
                                                            >
                                                                <h5
                                                                    className="font-semibold text-green-800 mb-2"
                                                                    data-oid="9o2s8gw"
                                                                >
                                                                    ✅ 需要新DI的情况：
                                                                </h5>
                                                                <ul
                                                                    className="text-sm text-green-700 space-y-1"
                                                                    data-oid="rkc0ly7"
                                                                >
                                                                    <li data-oid="j9olvkk">
                                                                        • 产品规格型号不同
                                                                    </li>
                                                                    <li data-oid=".wqh-_q">
                                                                        • 包装规格发生变化
                                                                    </li>
                                                                    <li data-oid="vk2lwl.">
                                                                        • 灭菌方式改变
                                                                    </li>
                                                                    <li data-oid="g54hc5f">
                                                                        •
                                                                        使用期限类型变化（从无期限变为有期限）
                                                                    </li>
                                                                </ul>
                                                            </div>
                                                            <div
                                                                className="bg-red-50 p-4 rounded-lg"
                                                                data-oid="zt61vfj"
                                                            >
                                                                <h5
                                                                    className="font-semibold text-red-800 mb-2"
                                                                    data-oid="pjg.n1f"
                                                                >
                                                                    ❌ 不需要新DI的情况：
                                                                </h5>
                                                                <ul
                                                                    className="text-sm text-red-700 space-y-1"
                                                                    data-oid="fi1sd2i"
                                                                >
                                                                    <li data-oid="nh1vtrx">
                                                                        • 仅生产批号不同
                                                                    </li>
                                                                    <li data-oid="-r0r0an">
                                                                        • 仅生产日期不同
                                                                    </li>
                                                                    <li data-oid="c.c1hos">
                                                                        • 仅序列号不同
                                                                    </li>
                                                                    <li data-oid="aeghuc.">
                                                                        • 生产地址变更（同一注册证）
                                                                    </li>
                                                                </ul>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ),
                                            },
                                            {
                                                q: '如何处理包装层级编码？',
                                                a: (
                                                    <div className="space-y-4" data-oid=".3ru1ye">
                                                        <p
                                                            className="text-gray-700"
                                                            data-oid="owu9qqb"
                                                        >
                                                            不同包装层级需要不同的GTIN：
                                                        </p>
                                                        <div
                                                            className="bg-white p-4 rounded border"
                                                            data-oid="5symkpc"
                                                        >
                                                            <div
                                                                className="space-y-2 font-mono text-sm"
                                                                data-oid="_y10m6c"
                                                            >
                                                                <p data-oid="4:4igzn">
                                                                    单支装输液器：
                                                                </p>
                                                                <p
                                                                    className="ml-4 text-blue-600"
                                                                    data-oid="9pk4-ac"
                                                                >
                                                                    DI: (01)06901234567890
                                                                </p>
                                                                <p data-oid="m8e._zy">
                                                                    10支装（中包装）：
                                                                </p>
                                                                <p
                                                                    className="ml-4 text-green-600"
                                                                    data-oid="0t:q4b_"
                                                                >
                                                                    DI: (01)16901234567899
                                                                </p>
                                                                <p data-oid="82fi-7z">
                                                                    100支装（外包装）：
                                                                </p>
                                                                <p
                                                                    className="ml-4 text-purple-600"
                                                                    data-oid="f1q5np2"
                                                                >
                                                                    DI: (01)26901234567898
                                                                </p>
                                                            </div>
                                                        </div>
                                                        <div
                                                            className="bg-yellow-50 p-3 rounded"
                                                            data-oid="loe-44j"
                                                        >
                                                            <p
                                                                className="text-sm text-yellow-800"
                                                                data-oid="5de5cha"
                                                            >
                                                                <strong data-oid="o:zll4_">
                                                                    注意：
                                                                </strong>
                                                                指示符不同表示不同的包装层级。
                                                            </p>
                                                        </div>
                                                    </div>
                                                ),
                                            },
                                        ].map((faq, index) => (
                                            <div
                                                key={index}
                                                className="bg-white border border-gray-200 rounded-lg p-6"
                                                data-oid="ju-3yys"
                                            >
                                                <h4
                                                    className="text-lg font-semibold text-gray-800 mb-4"
                                                    data-oid="m7qnhm7"
                                                >
                                                    Q{index + 1}: {faq.q}
                                                </h4>
                                                <div className="text-gray-700" data-oid=":jd28ow">
                                                    <strong data-oid="ubjxza:">
                                                        A{index + 1}：
                                                    </strong>
                                                    <div className="mt-2" data-oid="hapsm0m">
                                                        {faq.a}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </section>

                                {/* 实际案例分析 */}
                                <section id="实际案例分析" className="mb-12" data-oid="32:.m27">
                                    <h2
                                        className="text-3xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-blue-500"
                                        data-oid="91mwlmw"
                                    >
                                        实际案例分析
                                    </h2>

                                    <div className="space-y-8" data-oid="0mn9nyq">
                                        <div
                                            className="bg-blue-50 p-6 rounded-lg"
                                            data-oid="ug2im78"
                                        >
                                            <h3
                                                className="text-xl font-semibold text-blue-800 mb-4"
                                                data-oid="zbxfv_x"
                                            >
                                                案例一：一次性使用注射器
                                            </h3>

                                            <div className="space-y-4" data-oid="19p0av7">
                                                <div
                                                    className="bg-white p-4 rounded border"
                                                    data-oid="zwz5.a-"
                                                >
                                                    <h4
                                                        className="font-semibold mb-2"
                                                        data-oid="gcfp6ay"
                                                    >
                                                        产品信息：
                                                    </h4>
                                                    <ul
                                                        className="text-sm text-gray-700 space-y-1"
                                                        data-oid="nl0x3l_"
                                                    >
                                                        <li data-oid="i746u32">
                                                            • 产品名称：一次性使用无菌注射器
                                                        </li>
                                                        <li data-oid="qj-q_:o">
                                                            • 规格：1ml、2ml、5ml、10ml
                                                        </li>
                                                        <li data-oid="sjs1pkg">
                                                            • 包装：单支装、100支装
                                                        </li>
                                                        <li data-oid=":9t69bx">
                                                            • 灭菌方式：环氧乙烷灭菌
                                                        </li>
                                                    </ul>
                                                </div>

                                                <div
                                                    className="bg-white rounded border overflow-x-auto"
                                                    data-oid="j.az2ue"
                                                >
                                                    <table className="w-full" data-oid="04eevpi">
                                                        <thead
                                                            className="bg-blue-100"
                                                            data-oid=":p_6-3x"
                                                        >
                                                            <tr data-oid="p6-b4c9">
                                                                <th
                                                                    className="px-4 py-2 text-left"
                                                                    data-oid="79bxm5c"
                                                                >
                                                                    规格
                                                                </th>
                                                                <th
                                                                    className="px-4 py-2 text-left"
                                                                    data-oid="adxw27t"
                                                                >
                                                                    包装
                                                                </th>
                                                                <th
                                                                    className="px-4 py-2 text-left"
                                                                    data-oid="ixzy330"
                                                                >
                                                                    DI
                                                                </th>
                                                                <th
                                                                    className="px-4 py-2 text-left"
                                                                    data-oid="1hzsqbw"
                                                                >
                                                                    说明
                                                                </th>
                                                            </tr>
                                                        </thead>
                                                        <tbody
                                                            className="text-sm"
                                                            data-oid=":6k:5jk"
                                                        >
                                                            <tr
                                                                className="border-t"
                                                                data-oid="3gct6a6"
                                                            >
                                                                <td
                                                                    className="px-4 py-2"
                                                                    data-oid="9an-srg"
                                                                >
                                                                    1ml
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2"
                                                                    data-oid="m_98ytj"
                                                                >
                                                                    单支装
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 font-mono"
                                                                    data-oid="8xcob6a"
                                                                >
                                                                    (01)06901234567890
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 text-gray-600"
                                                                    data-oid="7afbbl:"
                                                                >
                                                                    基础编码
                                                                </td>
                                                            </tr>
                                                            <tr
                                                                className="border-t"
                                                                data-oid="fq5s3-i"
                                                            >
                                                                <td
                                                                    className="px-4 py-2"
                                                                    data-oid="vbdho4v"
                                                                >
                                                                    1ml
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2"
                                                                    data-oid="cr6gxio"
                                                                >
                                                                    100支装
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 font-mono"
                                                                    data-oid="czg_3ik"
                                                                >
                                                                    (01)16901234567897
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 text-gray-600"
                                                                    data-oid="3hfa714"
                                                                >
                                                                    指示符变为1
                                                                </td>
                                                            </tr>
                                                            <tr
                                                                className="border-t"
                                                                data-oid="-0a0k5o"
                                                            >
                                                                <td
                                                                    className="px-4 py-2"
                                                                    data-oid="d3r2:r:"
                                                                >
                                                                    2ml
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2"
                                                                    data-oid="xls9zgk"
                                                                >
                                                                    单支装
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 font-mono"
                                                                    data-oid="vztasa4"
                                                                >
                                                                    (01)06901234567906
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 text-gray-600"
                                                                    data-oid="dmy8n7x"
                                                                >
                                                                    项目参考号+1
                                                                </td>
                                                            </tr>
                                                            <tr
                                                                className="border-t"
                                                                data-oid="4:rw-z8"
                                                            >
                                                                <td
                                                                    className="px-4 py-2"
                                                                    data-oid="a7:wrwv"
                                                                >
                                                                    5ml
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2"
                                                                    data-oid="k1p6.2k"
                                                                >
                                                                    单支装
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 font-mono"
                                                                    data-oid="kifc-bk"
                                                                >
                                                                    (01)06901234567913
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 text-gray-600"
                                                                    data-oid=".3luhtq"
                                                                >
                                                                    项目参考号+2
                                                                </td>
                                                            </tr>
                                                        </tbody>
                                                    </table>
                                                </div>

                                                <div
                                                    className="bg-white p-4 rounded border"
                                                    data-oid="j2vb63o"
                                                >
                                                    <h4
                                                        className="font-semibold mb-2"
                                                        data-oid="boks0g9"
                                                    >
                                                        完整UDI示例：
                                                    </h4>
                                                    <div
                                                        className="text-sm space-y-2"
                                                        data-oid="rh3ucrs"
                                                    >
                                                        <p data-oid="9jze:w_">
                                                            产品：1ml注射器，单支装
                                                        </p>
                                                        <p data-oid="t0310h6">批号：LOT20250115</p>
                                                        <p data-oid="25e.rvh">
                                                            生产日期：2025年1月15日
                                                        </p>
                                                        <p data-oid="z-0y5p1">
                                                            失效日期：2028年1月15日
                                                        </p>
                                                        <div
                                                            className="bg-gray-100 p-3 rounded font-mono"
                                                            data-oid="u2objpc"
                                                        >
                                                            (01)06901234567890(11)250115(17)280115(10)LOT20250115
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div
                                            className="bg-green-50 p-6 rounded-lg"
                                            data-oid="3stxu1_"
                                        >
                                            <h3
                                                className="text-xl font-semibold text-green-800 mb-4"
                                                data-oid="j_w8a-:"
                                            >
                                                案例二：心脏起搏器（植入性器械）
                                            </h3>

                                            <div className="space-y-4" data-oid="r56z.i1">
                                                <div
                                                    className="bg-white p-4 rounded border"
                                                    data-oid="i1r-4w1"
                                                >
                                                    <h4
                                                        className="font-semibold mb-2"
                                                        data-oid="7okpcjf"
                                                    >
                                                        产品信息：
                                                    </h4>
                                                    <ul
                                                        className="text-sm text-gray-700 space-y-1"
                                                        data-oid="y8t7an3"
                                                    >
                                                        <li data-oid="r3-5c3g">
                                                            • 产品名称：植入式心脏起搏器
                                                        </li>
                                                        <li data-oid="b2nanck">
                                                            • 型号：PM-2024-A
                                                        </li>
                                                        <li data-oid="f_w2ge6">
                                                            • 类别：III类植入性器械
                                                        </li>
                                                        <li data-oid="60k998t">
                                                            • 要求：必须有序列号
                                                        </li>
                                                    </ul>
                                                </div>

                                                <div
                                                    className="bg-white p-4 rounded border"
                                                    data-oid="euclnvn"
                                                >
                                                    <h4
                                                        className="font-semibold mb-2"
                                                        data-oid="dcl7cw3"
                                                    >
                                                        编码方案：
                                                    </h4>
                                                    <div
                                                        className="bg-gray-100 p-3 rounded font-mono text-sm"
                                                        data-oid=".y2ghve"
                                                    >
                                                        <p data-oid="ln9:8wc">
                                                            DI：(01)06901234568001
                                                        </p>
                                                        <p data-oid="byto3qw">
                                                            PI：(11)250115(17)321231(10)BATCH001(21)SN2025010001
                                                        </p>
                                                    </div>
                                                    <div
                                                        className="mt-3 text-sm space-y-1"
                                                        data-oid="j1pzuz_"
                                                    >
                                                        <p data-oid="1.pk7.8">
                                                            • 生产日期：2025年1月15日
                                                        </p>
                                                        <p data-oid="1rp.ahx">
                                                            • 失效日期：2032年12月31日（7年有效期）
                                                        </p>
                                                        <p data-oid="t3lg5ec">• 批号：BATCH001</p>
                                                        <p data-oid="4jepxss">
                                                            • 序列号：SN2025010001（必需）
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                {/* 附录 */}
                                <section id="附录" className="mb-12" data-oid="37z4gph">
                                    <h2
                                        className="text-3xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-blue-500"
                                        data-oid="pa47uf:"
                                    >
                                        附录
                                    </h2>

                                    <div className="space-y-8" data-oid="m6maeqf">
                                        <div data-oid="lwc4ver">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-4"
                                                data-oid="s0ex5cx"
                                            >
                                                附录A：GS1应用标识符清单
                                            </h3>
                                            <div
                                                className="bg-white rounded border overflow-x-auto"
                                                data-oid="j480xzc"
                                            >
                                                <table className="w-full" data-oid="g-zz1hu">
                                                    <thead
                                                        className="bg-gray-100"
                                                        data-oid="qia.8vb"
                                                    >
                                                        <tr data-oid="58.f8fe">
                                                            <th
                                                                className="px-4 py-2 text-left"
                                                                data-oid="8z3la9e"
                                                            >
                                                                AI
                                                            </th>
                                                            <th
                                                                className="px-4 py-2 text-left"
                                                                data-oid="5frnmbw"
                                                            >
                                                                名称
                                                            </th>
                                                            <th
                                                                className="px-4 py-2 text-left"
                                                                data-oid="dxpznv7"
                                                            >
                                                                数据格式
                                                            </th>
                                                            <th
                                                                className="px-4 py-2 text-left"
                                                                data-oid="1:34o94"
                                                            >
                                                                长度
                                                            </th>
                                                            <th
                                                                className="px-4 py-2 text-left"
                                                                data-oid="36vfs62"
                                                            >
                                                                说明
                                                            </th>
                                                        </tr>
                                                    </thead>
                                                    <tbody className="text-sm" data-oid="pdmxgsc">
                                                        <tr className="border-t" data-oid="174gxn1">
                                                            <td
                                                                className="px-4 py-2 font-mono"
                                                                data-oid="djpr2s7"
                                                            >
                                                                00
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="9trp_a3"
                                                            >
                                                                SSCC
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="v4.2bgu"
                                                            >
                                                                n18
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="yfn9mll"
                                                            >
                                                                固定18位
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="_5d0_v2"
                                                            >
                                                                系列货运包装箱代码
                                                            </td>
                                                        </tr>
                                                        <tr className="border-t" data-oid="-04_oy7">
                                                            <td
                                                                className="px-4 py-2 font-mono"
                                                                data-oid=":3-tmqa"
                                                            >
                                                                01
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="vgruzyq"
                                                            >
                                                                GTIN
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="thb71bt"
                                                            >
                                                                n14
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="9u.:23a"
                                                            >
                                                                固定14位
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="lwoc--8"
                                                            >
                                                                全球贸易项目代码
                                                            </td>
                                                        </tr>
                                                        <tr className="border-t" data-oid="p6vtfbd">
                                                            <td
                                                                className="px-4 py-2 font-mono"
                                                                data-oid="-9jac:8"
                                                            >
                                                                10
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="alih6qr"
                                                            >
                                                                批号
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="nt4ouof"
                                                            >
                                                                an..20
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="71h4zjb"
                                                            >
                                                                可变，最多20字符
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="fue6cz_"
                                                            >
                                                                批号/批次号
                                                            </td>
                                                        </tr>
                                                        <tr className="border-t" data-oid="0pj88.b">
                                                            <td
                                                                className="px-4 py-2 font-mono"
                                                                data-oid="mb5zpj:"
                                                            >
                                                                11
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="145e0gn"
                                                            >
                                                                生产日期
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="op3tm3v"
                                                            >
                                                                n6
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="evya7nw"
                                                            >
                                                                固定6位
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="jbfo91y"
                                                            >
                                                                生产日期(YYMMDD)
                                                            </td>
                                                        </tr>
                                                        <tr className="border-t" data-oid="vyp-pp7">
                                                            <td
                                                                className="px-4 py-2 font-mono"
                                                                data-oid="h0hcx.f"
                                                            >
                                                                17
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid=".j_0pnl"
                                                            >
                                                                失效日期
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid=".4qubtb"
                                                            >
                                                                n6
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="-080rd4"
                                                            >
                                                                固定6位
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="032.4k:"
                                                            >
                                                                失效日期(YYMMDD)
                                                            </td>
                                                        </tr>
                                                        <tr className="border-t" data-oid="kjar0vn">
                                                            <td
                                                                className="px-4 py-2 font-mono"
                                                                data-oid="ha4_r2c"
                                                            >
                                                                21
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="x_f4acg"
                                                            >
                                                                序列号
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="_kjty:u"
                                                            >
                                                                an..20
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="2glr49f"
                                                            >
                                                                可变，最多20字符
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid=".mli2ze"
                                                            >
                                                                序列号
                                                            </td>
                                                        </tr>
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>

                                        <div data-oid="k1rddy4">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-4"
                                                data-oid="sta964."
                                            >
                                                附录C：联系方式
                                            </h3>
                                            <div
                                                className="grid md:grid-cols-3 gap-6"
                                                data-oid="4-cq4mi"
                                            >
                                                <div
                                                    className="bg-blue-50 p-4 rounded-lg"
                                                    data-oid="3ksz6ok"
                                                >
                                                    <h4
                                                        className="font-semibold text-blue-800 mb-2"
                                                        data-oid="hn:4djl"
                                                    >
                                                        技术支持
                                                    </h4>
                                                    <div
                                                        className="text-sm text-blue-700 space-y-1"
                                                        data-oid="k6oda6w"
                                                    >
                                                        <p data-oid="e2zpb71">
                                                            南通灵西智码科技有限公司
                                                        </p>
                                                        <p data-oid="6ju7vmg">电话：400-123-4567</p>
                                                        <p data-oid="0uhz2ji">
                                                            邮箱：support@udi.com
                                                        </p>
                                                        <p data-oid="notp7ri">微信：UDI专家</p>
                                                    </div>
                                                </div>

                                                <div
                                                    className="bg-green-50 p-4 rounded-lg"
                                                    data-oid="-1wg_fc"
                                                >
                                                    <h4
                                                        className="font-semibold text-green-800 mb-2"
                                                        data-oid="32ila2j"
                                                    >
                                                        GS1中国
                                                    </h4>
                                                    <div
                                                        className="text-sm text-green-700 space-y-1"
                                                        data-oid="_2-_hss"
                                                    >
                                                        <p data-oid="efvby7j">中国物品编码中心</p>
                                                        <p data-oid="jrhzrdi">
                                                            网址：www.gs1cn.org
                                                        </p>
                                                        <p data-oid="-9-czii">电话：010-84295058</p>
                                                    </div>
                                                </div>

                                                <div
                                                    className="bg-yellow-50 p-4 rounded-lg"
                                                    data-oid="5mn1wmt"
                                                >
                                                    <h4
                                                        className="font-semibold text-yellow-800 mb-2"
                                                        data-oid="a3:j-k1"
                                                    >
                                                        国家药监局
                                                    </h4>
                                                    <div
                                                        className="text-sm text-yellow-700 space-y-1"
                                                        data-oid="k2qo4mz"
                                                    >
                                                        <p data-oid="vda:ryk">UDI数据库：</p>
                                                        <p data-oid="i5yn9gj">
                                                            https://udi.nmpa.gov.cn/
                                                        </p>
                                                        <p data-oid="nwtcrqe">
                                                            咨询电话：010-88330815
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                {/* Document Footer */}
                                <div
                                    className="mt-12 pt-8 border-t border-gray-200 text-center text-gray-600"
                                    data-oid="kaayptw"
                                >
                                    <div className="space-y-2" data-oid="3x9i99p">
                                        <p data-oid="aplh6bb">
                                            <strong data-oid="96cymnc">文档信息</strong>
                                        </p>
                                        <p data-oid=".n-v49s">
                                            创建日期：2025年1月 | 最后更新：2025年1月 | 版本：v2.0
                                        </p>
                                        <p data-oid="f:stpx1">作者：南通灵西智码科技有限公司</p>
                                        <p data-oid="mf0gq_q">
                                            版权：© 2025 南通灵西智码科技有限公司
                                        </p>
                                        <p className="text-sm italic" data-oid="tbk-wdi">
                                            本指南仅供参考，具体实施请遵循最新的国家法规和标准要求。
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
