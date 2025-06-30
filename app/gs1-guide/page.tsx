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
        <div className="min-h-screen bg-gray-50" data-oid="67dco-1">
            {/* Header */}
            <header
                className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50"
                data-oid="fy-0py_"
            >
                <div className="max-w-7xl mx-auto px-6 py-4" data-oid="jwr5z1s">
                    <nav className="flex justify-between items-center" data-oid="c4leu6.">
                        <Link href="/" className="flex items-center space-x-3" data-oid="n7351ia">
                            <Image
                                src="/logo.png"
                                alt="南通灵西智码科技有限公司"
                                width={40}
                                height={40}
                                className="w-10 h-10"
                                data-oid="g8ijedz"
                            />

                            <span
                                className="text-xl font-semibold text-gray-800"
                                data-oid="8-csipa"
                            >
                                南通灵西智码科技有限公司
                            </span>
                        </Link>
                        <Link
                            href="/download"
                            className="px-4 py-2 text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
                            data-oid="xbqhr1b"
                        >
                            返回下载页
                        </Link>
                    </nav>
                </div>
            </header>

            <div className="max-w-7xl mx-auto px-6 py-8" data-oid="mtlpmh9">
                <div className="flex gap-8" data-oid="una88h_">
                    {/* Sidebar Navigation */}
                    <div className="w-64 flex-shrink-0" data-oid="icer1ld">
                        <div
                            className="bg-white rounded-lg shadow-sm border border-gray-200 sticky top-24"
                            data-oid="31klybl"
                        >
                            <div className="p-4 border-b border-gray-200" data-oid="z02uw10">
                                <h3 className="font-semibold text-gray-900" data-oid="_u6qy4p">
                                    目录导航
                                </h3>
                            </div>
                            <nav className="p-2" data-oid="5baq2ak">
                                {sections.map((section) => (
                                    <button
                                        key={section.id}
                                        onClick={() => scrollToSection(section.id)}
                                        className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                                            activeSection === section.id
                                                ? 'bg-blue-100 text-blue-700 font-medium'
                                                : 'text-gray-600 hover:bg-gray-100'
                                        }`}
                                        data-oid="vzdw4-o"
                                    >
                                        {section.title}
                                    </button>
                                ))}
                            </nav>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1" data-oid="7ogoqfx">
                        <div
                            className="bg-white rounded-lg shadow-sm border border-gray-200"
                            data-oid="ntnwx81"
                        >
                            <div className="p-8" data-oid="qreiv9.">
                                {/* Document Header */}
                                <div
                                    className="text-center mb-8 pb-8 border-b border-gray-200"
                                    data-oid="ikuk7.2"
                                >
                                    <h1
                                        className="text-4xl font-bold text-gray-900 mb-4"
                                        data-oid="-vuv0jh"
                                    >
                                        GS1赋码操作指南
                                    </h1>
                                    <div className="text-gray-600 space-y-1" data-oid="qbbdvq4">
                                        <p className="text-lg font-medium" data-oid="3v5v535">
                                            南通灵西智码科技有限公司
                                        </p>
                                        <p data-oid="h-qa-ve">版本：v2.0</p>
                                        <p data-oid="gfw78ca">更新日期：2025年1月</p>
                                    </div>
                                </div>

                                {/* 概述 */}
                                <section id="概述" className="mb-12" data-oid="5pdb2hs">
                                    <h2
                                        className="text-3xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-blue-500"
                                        data-oid="v:velyg"
                                    >
                                        概述
                                    </h2>

                                    <div className="space-y-6" data-oid="-ngok4z">
                                        <div data-oid="f3n1yq4">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-3"
                                                data-oid="--1enj4"
                                            >
                                                什么是GS1
                                            </h3>
                                            <p
                                                className="text-gray-700 leading-relaxed"
                                                data-oid=".lvbch-"
                                            >
                                                GS1是一个全球性的标准化组织，为各行各业提供标准化的标识系统。GS1标准被全球150多个国家和地区采用，在中国，93%的医疗器械企业采用GS1标准进行产品编码。
                                            </p>
                                        </div>

                                        <div data-oid="lqdim4g">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-3"
                                                data-oid="xkadf-j"
                                            >
                                                UDI系统中的GS1标准
                                            </h3>
                                            <p
                                                className="text-gray-700 leading-relaxed"
                                                data-oid="1r8q84k"
                                            >
                                                医疗器械唯一标识(UDI)系统中，GS1标准作为主要的编码发码机构之一，为医疗器械提供全球唯一的产品标识码(DI)和生产标识码(PI)。
                                            </p>
                                        </div>

                                        <div data-oid="::3ch:t">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-3"
                                                data-oid="ngfxcgi"
                                            >
                                                本指南的目标
                                            </h3>
                                            <p className="text-gray-700 mb-3" data-oid="l8yhk5.">
                                                本指南旨在帮助医疗器械企业：
                                            </p>
                                            <ul
                                                className="list-disc list-inside text-gray-700 space-y-1 ml-4"
                                                data-oid="cc7obtu"
                                            >
                                                <li data-oid="rdov-:l">理解GS1编码规则和要求</li>
                                                <li data-oid="kun.nd6">掌握正确的赋码操作流程</li>
                                                <li data-oid="c4bulpg">解决常见的编码问题</li>
                                                <li data-oid=".23cc8c">确保UDI合规性</li>
                                            </ul>
                                        </div>
                                    </div>
                                </section>

                                {/* GS1编码体系介绍 */}
                                <section id="gs1编码体系介绍" className="mb-12" data-oid="3an_acm">
                                    <h2
                                        className="text-3xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-blue-500"
                                        data-oid="pvotjy:"
                                    >
                                        GS1编码体系介绍
                                    </h2>

                                    <div className="space-y-8" data-oid="p:3hb:i">
                                        <div data-oid="0:kywlb">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-4"
                                                data-oid=":a2y6zu"
                                            >
                                                主要编码标准
                                            </h3>

                                            <div
                                                className="grid md:grid-cols-2 gap-6"
                                                data-oid="mnk2w:v"
                                            >
                                                <div
                                                    className="bg-blue-50 p-4 rounded-lg"
                                                    data-oid="6kd9n6p"
                                                >
                                                    <h4
                                                        className="font-semibold text-blue-800 mb-2"
                                                        data-oid="t2ai-91"
                                                    >
                                                        1. GTIN (Global Trade Item Number)
                                                    </h4>
                                                    <ul
                                                        className="text-sm text-blue-700 space-y-1"
                                                        data-oid="-oo2u40"
                                                    >
                                                        <li data-oid="0_wa4y0">
                                                            <strong data-oid="m_bli8j">
                                                                用途：
                                                            </strong>
                                                            用于医疗器械的DI编码
                                                        </li>
                                                        <li data-oid="wh57w64">
                                                            <strong data-oid="2s5gdwp">
                                                                结构：
                                                            </strong>
                                                            14位数字
                                                        </li>
                                                        <li data-oid="ld2bj1s">
                                                            <strong data-oid="43y8a-h">
                                                                格式：
                                                            </strong>
                                                            <code
                                                                className="bg-white px-1 rounded"
                                                                data-oid="hbiod6v"
                                                            >
                                                                (01)12345678901234
                                                            </code>
                                                        </li>
                                                    </ul>
                                                </div>

                                                <div
                                                    className="bg-green-50 p-4 rounded-lg"
                                                    data-oid="vy29jyx"
                                                >
                                                    <h4
                                                        className="font-semibold text-green-800 mb-2"
                                                        data-oid="y-687es"
                                                    >
                                                        2. SSCC (Serial Shipping Container Code)
                                                    </h4>
                                                    <ul
                                                        className="text-sm text-green-700 space-y-1"
                                                        data-oid="sho9iay"
                                                    >
                                                        <li data-oid="j9pjnio">
                                                            <strong data-oid="97lyt:z">
                                                                用途：
                                                            </strong>
                                                            用于物流单元标识
                                                        </li>
                                                        <li data-oid="hl1rby1">
                                                            <strong data-oid=":reqqkv">
                                                                结构：
                                                            </strong>
                                                            18位数字
                                                        </li>
                                                        <li data-oid="1edwnhe">
                                                            <strong data-oid="ba1.:3g">
                                                                格式：
                                                            </strong>
                                                            <code
                                                                className="bg-white px-1 rounded"
                                                                data-oid="8kru_fu"
                                                            >
                                                                (00)123456789012345678
                                                            </code>
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>

                                            <div className="mt-6" data-oid="o8-a.qx">
                                                <h4
                                                    className="font-semibold text-gray-800 mb-3"
                                                    data-oid="ldet:on"
                                                >
                                                    3. 应用标识符(AI)
                                                </h4>
                                                <div
                                                    className="bg-gray-50 p-4 rounded-lg"
                                                    data-oid="vt9.9oc"
                                                >
                                                    <p
                                                        className="text-gray-700 mb-3"
                                                        data-oid="csrtct-"
                                                    >
                                                        <strong data-oid="3lpz0d-">定义：</strong>
                                                        用于标识数据元素的2-4位数字
                                                    </p>
                                                    <div
                                                        className="grid grid-cols-2 md:grid-cols-5 gap-2 text-sm"
                                                        data-oid="6vdu7kv"
                                                    >
                                                        <div data-oid="kg3dch4">
                                                            <code
                                                                className="bg-white px-2 py-1 rounded"
                                                                data-oid="_1byqh."
                                                            >
                                                                (01)
                                                            </code>{' '}
                                                            GTIN
                                                        </div>
                                                        <div data-oid="wksuh8e">
                                                            <code
                                                                className="bg-white px-2 py-1 rounded"
                                                                data-oid="ug2_pi0"
                                                            >
                                                                (11)
                                                            </code>{' '}
                                                            生产日期
                                                        </div>
                                                        <div data-oid="34z7b6e">
                                                            <code
                                                                className="bg-white px-2 py-1 rounded"
                                                                data-oid="cekor92"
                                                            >
                                                                (17)
                                                            </code>{' '}
                                                            失效日期
                                                        </div>
                                                        <div data-oid="osm-8mh">
                                                            <code
                                                                className="bg-white px-2 py-1 rounded"
                                                                data-oid="-37c1va"
                                                            >
                                                                (10)
                                                            </code>{' '}
                                                            批号
                                                        </div>
                                                        <div data-oid="z8pvt1n">
                                                            <code
                                                                className="bg-white px-2 py-1 rounded"
                                                                data-oid="-pke-bf"
                                                            >
                                                                (21)
                                                            </code>{' '}
                                                            序列号
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div data-oid="hj1c8p.">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-4"
                                                data-oid="zw9yf2k"
                                            >
                                                编码结构详解
                                            </h3>
                                            <div
                                                className="bg-gray-50 p-6 rounded-lg"
                                                data-oid="2:hm2:o"
                                            >
                                                <h4
                                                    className="font-semibold mb-4 text-lg"
                                                    data-oid="7vm7r_h"
                                                >
                                                    GTIN-14编码结构详解
                                                </h4>

                                                {/* 结构概述 */}
                                                <div className="mb-6" data-oid="zui97:q">
                                                    <p
                                                        className="text-gray-700 mb-4"
                                                        data-oid="m6t-.4o"
                                                    >
                                                        GTIN-14是全球贸易项目代码的14位数字格式，由四个部分组成，每个部分都有特定的含义和作用：
                                                    </p>
                                                </div>

                                                {/* 可视化结构图 */}
                                                <div
                                                    className="bg-white p-6 rounded border mb-6"
                                                    data-oid="wsdhd.-"
                                                >
                                                    <h5
                                                        className="font-semibold mb-4 text-center"
                                                        data-oid="kedfcgq"
                                                    >
                                                        GTIN-14结构示意图
                                                    </h5>

                                                    {/* 示例数字 */}
                                                    <div
                                                        className="mb-4 flex justify-center"
                                                        data-oid="xn2jqc0"
                                                    >
                                                        <div
                                                            className="inline-flex gap-1"
                                                            data-oid="n3rmkgx"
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
                                                                    data-oid="288cv73"
                                                                >
                                                                    {digit}
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>

                                                    {/* 结构标识 */}
                                                    <div
                                                        className="grid grid-cols-4 gap-4 text-center"
                                                        data-oid="mb-qkqw"
                                                    >
                                                        <div
                                                            className="bg-red-50 p-3 rounded-lg border border-red-200"
                                                            data-oid=".l76b6a"
                                                        >
                                                            <div
                                                                className="font-semibold text-red-800 mb-1"
                                                                data-oid="h2y0jty"
                                                            >
                                                                指示符
                                                            </div>
                                                            <div
                                                                className="text-sm text-red-600"
                                                                data-oid="kt8b.1w"
                                                            >
                                                                1位
                                                            </div>
                                                            <div
                                                                className="text-xs text-red-500 mt-1"
                                                                data-oid="n.k-i:m"
                                                            >
                                                                包装层级
                                                            </div>
                                                        </div>
                                                        <div
                                                            className="bg-green-50 p-3 rounded-lg border border-green-200"
                                                            data-oid="5elzrlp"
                                                        >
                                                            <div
                                                                className="font-semibold text-green-800 mb-1"
                                                                data-oid="blfglne"
                                                            >
                                                                公司前缀
                                                            </div>
                                                            <div
                                                                className="text-sm text-green-600"
                                                                data-oid="e:8hlbm"
                                                            >
                                                                7位
                                                            </div>
                                                            <div
                                                                className="text-xs text-green-500 mt-1"
                                                                data-oid="jbo-kwy"
                                                            >
                                                                GS1分配
                                                            </div>
                                                        </div>
                                                        <div
                                                            className="bg-yellow-50 p-3 rounded-lg border border-yellow-200"
                                                            data-oid="vt2i9iy"
                                                        >
                                                            <div
                                                                className="font-semibold text-yellow-800 mb-1"
                                                                data-oid="h5-:fn0"
                                                            >
                                                                项目参考
                                                            </div>
                                                            <div
                                                                className="text-sm text-yellow-600"
                                                                data-oid="d5xt9-x"
                                                            >
                                                                5位
                                                            </div>
                                                            <div
                                                                className="text-xs text-yellow-500 mt-1"
                                                                data-oid="boqlo:c"
                                                            >
                                                                企业分配
                                                            </div>
                                                        </div>
                                                        <div
                                                            className="bg-purple-50 p-3 rounded-lg border border-purple-200"
                                                            data-oid="18q4v6n"
                                                        >
                                                            <div
                                                                className="font-semibold text-purple-800 mb-1"
                                                                data-oid="20l6ebc"
                                                            >
                                                                校验码
                                                            </div>
                                                            <div
                                                                className="text-sm text-purple-600"
                                                                data-oid="qyb04rj"
                                                            >
                                                                1位
                                                            </div>
                                                            <div
                                                                className="text-xs text-purple-500 mt-1"
                                                                data-oid="2:hijts"
                                                            >
                                                                MOD 10
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* 详细说明 */}
                                                <div className="space-y-6" data-oid="t4l9b3e">
                                                    <div
                                                        className="bg-red-50 p-4 rounded-lg border border-red-200"
                                                        data-oid=":wncxnx"
                                                    >
                                                        <h6
                                                            className="font-semibold text-red-800 mb-2 flex items-center"
                                                            data-oid="h2wh0dl"
                                                        >
                                                            <span
                                                                className="bg-red-200 text-red-800 px-2 py-1 rounded mr-2 text-sm"
                                                                data-oid="t5hjata"
                                                            >
                                                                1
                                                            </span>
                                                            指示符（Indicator）
                                                        </h6>
                                                        <div
                                                            className="text-red-700 space-y-2"
                                                            data-oid="b4cijzk"
                                                        >
                                                            <p data-oid="kk:ydyd">
                                                                <strong data-oid="zw_6no:">
                                                                    作用：
                                                                </strong>
                                                                标识不同的包装层级
                                                            </p>
                                                            <p data-oid="he5azfz">
                                                                <strong data-oid="a0iiwkg">
                                                                    取值范围：
                                                                </strong>
                                                                0-9
                                                            </p>
                                                            <div data-oid="xp91__v">
                                                                <strong data-oid="g7rjhe:">
                                                                    常用值：
                                                                </strong>
                                                                <ul
                                                                    className="ml-4 mt-1 space-y-1"
                                                                    data-oid="m4_n8w_"
                                                                >
                                                                    <li data-oid="k8a4ipg">
                                                                        •
                                                                        0：基础包装（最小销售单元）
                                                                    </li>
                                                                    <li data-oid="nb00.e_">
                                                                        • 1：中包装（如10支装）
                                                                    </li>
                                                                    <li data-oid="x2iyvr0">
                                                                        • 2：外包装（如100支装）
                                                                    </li>
                                                                    <li data-oid="v.uqsso">
                                                                        • 3-9：更大包装层级
                                                                    </li>
                                                                </ul>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div
                                                        className="bg-green-50 p-4 rounded-lg border border-green-200"
                                                        data-oid="fb-cp3j"
                                                    >
                                                        <h6
                                                            className="font-semibold text-green-800 mb-2 flex items-center"
                                                            data-oid="77p27gl"
                                                        >
                                                            <span
                                                                className="bg-green-200 text-green-800 px-2 py-1 rounded mr-2 text-sm"
                                                                data-oid="bhjb1.d"
                                                            >
                                                                2-8
                                                            </span>
                                                            公司前缀（Company Prefix）
                                                        </h6>
                                                        <div
                                                            className="text-green-700 space-y-2"
                                                            data-oid="5tyrlp8"
                                                        >
                                                            <p data-oid="l56mqrf">
                                                                <strong data-oid="8.vylpf">
                                                                    作用：
                                                                </strong>
                                                                唯一标识企业身份
                                                            </p>
                                                            <p data-oid="c_dhbec">
                                                                <strong data-oid=".xmizn9">
                                                                    长度：
                                                                </strong>
                                                                7-10位（本例为7位：6901234）
                                                            </p>
                                                            <p data-oid="9rznz1i">
                                                                <strong data-oid="cp1jr.4">
                                                                    分配机构：
                                                                </strong>
                                                                中国物品编码中心（GS1 China）
                                                            </p>
                                                            <p data-oid="974_12u">
                                                                <strong data-oid="0jrs2ip">
                                                                    特点：
                                                                </strong>
                                                                全球唯一，一个企业对应一个公司前缀
                                                            </p>
                                                            <div
                                                                className="bg-white p-2 rounded border"
                                                                data-oid="_hos:3a"
                                                            >
                                                                <strong data-oid="o8bov5a">
                                                                    申请流程：
                                                                </strong>
                                                                <ol
                                                                    className="ml-4 mt-1 space-y-1"
                                                                    data-oid="bz5.znz"
                                                                >
                                                                    <li data-oid="9ayxy8.">
                                                                        1. 向GS1中国提交申请
                                                                    </li>
                                                                    <li data-oid="yoff.d2">
                                                                        2. 提供企业资质材料
                                                                    </li>
                                                                    <li data-oid=".cm6fsh">
                                                                        3. 缴纳年费
                                                                    </li>
                                                                    <li data-oid="f_11w8.">
                                                                        4. 获得公司前缀
                                                                    </li>
                                                                </ol>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div
                                                        className="bg-yellow-50 p-4 rounded-lg border border-yellow-200"
                                                        data-oid="ilvrzcq"
                                                    >
                                                        <h6
                                                            className="font-semibold text-yellow-800 mb-2 flex items-center"
                                                            data-oid="bw.j0dw"
                                                        >
                                                            <span
                                                                className="bg-yellow-200 text-yellow-800 px-2 py-1 rounded mr-2 text-sm"
                                                                data-oid="io4m:i-"
                                                            >
                                                                9-13
                                                            </span>
                                                            项目参考（Item Reference）
                                                        </h6>
                                                        <div
                                                            className="text-yellow-700 space-y-2"
                                                            data-oid="h8ix5q2"
                                                        >
                                                            <p data-oid="8cfey9_">
                                                                <strong data-oid="f-3.tv-">
                                                                    作用：
                                                                </strong>
                                                                标识企业内部的具体产品
                                                            </p>
                                                            <p data-oid="kdoshm9">
                                                                <strong data-oid="f8r3.xs">
                                                                    长度：
                                                                </strong>
                                                                3-6位（本例为5位：56789）
                                                            </p>
                                                            <p data-oid="lbc1g7b">
                                                                <strong data-oid=".o:kvcm">
                                                                    分配权：
                                                                </strong>
                                                                企业自主分配和管理
                                                            </p>
                                                            <div
                                                                className="bg-white p-2 rounded border"
                                                                data-oid="kzvqh37"
                                                            >
                                                                <strong data-oid="s0i5fcc">
                                                                    分配建议：
                                                                </strong>
                                                                <ul
                                                                    className="ml-4 mt-1 space-y-1"
                                                                    data-oid="6o-qv49"
                                                                >
                                                                    <li data-oid="g7sz7jc">
                                                                        • 按产品类别分段管理
                                                                    </li>
                                                                    <li data-oid="hs7l6e4">
                                                                        • 预留扩展空间
                                                                    </li>
                                                                    <li data-oid="3m9a0rh">
                                                                        • 建立内部编码规则
                                                                    </li>
                                                                    <li data-oid="o76ppww">
                                                                        • 避免重复使用
                                                                    </li>
                                                                </ul>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div
                                                        className="bg-purple-50 p-4 rounded-lg border border-purple-200"
                                                        data-oid="gldj_97"
                                                    >
                                                        <h6
                                                            className="font-semibold text-purple-800 mb-2 flex items-center"
                                                            data-oid="htmk9j0"
                                                        >
                                                            <span
                                                                className="bg-purple-200 text-purple-800 px-2 py-1 rounded mr-2 text-sm"
                                                                data-oid="ekad070"
                                                            >
                                                                14
                                                            </span>
                                                            校验码（Check Digit）
                                                        </h6>
                                                        <div
                                                            className="text-purple-700 space-y-2"
                                                            data-oid="hpu4gl3"
                                                        >
                                                            <p data-oid="y:tsa2c">
                                                                <strong data-oid="r9efzj1">
                                                                    作用：
                                                                </strong>
                                                                验证GTIN的正确性，防止输入错误
                                                            </p>
                                                            <p data-oid="jedi93z">
                                                                <strong data-oid="mdc71js">
                                                                    算法：
                                                                </strong>
                                                                MOD 10算法
                                                            </p>
                                                            <div
                                                                className="bg-white p-3 rounded border"
                                                                data-oid="indpw88"
                                                            >
                                                                <p data-oid="tvcc7g4">
                                                                    <strong data-oid="m74esrx">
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
                                                    data-oid="_5s9m8_"
                                                >
                                                    <h6
                                                        className="font-semibold text-blue-800 mb-3"
                                                        data-oid="q6o3jg."
                                                    >
                                                        实际应用示例
                                                    </h6>
                                                    <div className="space-y-3" data-oid="nvtngvp">
                                                        <div
                                                            className="bg-white p-3 rounded border"
                                                            data-oid=".bdcr38"
                                                        >
                                                            <div
                                                                className="font-mono text-lg mb-2"
                                                                data-oid="wdfbnvo"
                                                            >
                                                                06901234567890
                                                            </div>
                                                            <div
                                                                className="grid grid-cols-4 gap-2 text-sm"
                                                                data-oid="2hlbm:c"
                                                            >
                                                                <div data-oid="bxgs4ok">
                                                                    <span
                                                                        className="font-semibold"
                                                                        data-oid="agg_66r"
                                                                    >
                                                                        0
                                                                    </span>{' '}
                                                                    - 基础包装
                                                                </div>
                                                                <div data-oid="dsc9hlc">
                                                                    <span
                                                                        className="font-semibold"
                                                                        data-oid="_78cd72"
                                                                    >
                                                                        6901234
                                                                    </span>{' '}
                                                                    - 某医疗器械公司
                                                                </div>
                                                                <div data-oid="90ipcco">
                                                                    <span
                                                                        className="font-semibold"
                                                                        data-oid="9bgninp"
                                                                    >
                                                                        56789
                                                                    </span>{' '}
                                                                    - 输液器产品
                                                                </div>
                                                                <div data-oid="s--.2f9">
                                                                    <span
                                                                        className="font-semibold"
                                                                        data-oid="99z_j.g"
                                                                    >
                                                                        0
                                                                    </span>{' '}
                                                                    - 校验码
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div
                                                            className="text-sm text-blue-700"
                                                            data-oid="lqv540q"
                                                        >
                                                            <strong data-oid="lcd61er">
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
                                    data-oid="zvck1hx"
                                >
                                    <h2
                                        className="text-3xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-blue-500"
                                        data-oid="9zoj66q"
                                    >
                                        医疗器械UDI-DI编码规则
                                    </h2>

                                    <div className="space-y-8" data-oid="b208x27">
                                        <div data-oid="tegj4uc">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-4"
                                                data-oid="qewic.9"
                                            >
                                                基本要求
                                            </h3>
                                            <div
                                                className="grid md:grid-cols-3 gap-4"
                                                data-oid="_p6gqfa"
                                            >
                                                <div
                                                    className="bg-blue-50 p-4 rounded-lg text-center"
                                                    data-oid="nre-l5."
                                                >
                                                    <div
                                                        className="text-2xl mb-2"
                                                        data-oid="1.l:y5t"
                                                    >
                                                        🔑
                                                    </div>
                                                    <h4
                                                        className="font-semibold text-blue-800"
                                                        data-oid="vn8xw6k"
                                                    >
                                                        唯一性
                                                    </h4>
                                                    <p
                                                        className="text-sm text-blue-700"
                                                        data-oid="uxs12kr"
                                                    >
                                                        每个医疗器械规格型号对应唯一的DI
                                                    </p>
                                                </div>
                                                <div
                                                    className="bg-green-50 p-4 rounded-lg text-center"
                                                    data-oid="qboqo4n"
                                                >
                                                    <div
                                                        className="text-2xl mb-2"
                                                        data-oid="jvqijm:"
                                                    >
                                                        🔒
                                                    </div>
                                                    <h4
                                                        className="font-semibold text-green-800"
                                                        data-oid="1n7-:9g"
                                                    >
                                                        稳定性
                                                    </h4>
                                                    <p
                                                        className="text-sm text-green-700"
                                                        data-oid="x:9_7xs"
                                                    >
                                                        DI在产品生命周期内保持不变
                                                    </p>
                                                </div>
                                                <div
                                                    className="bg-purple-50 p-4 rounded-lg text-center"
                                                    data-oid="7parv1z"
                                                >
                                                    <div
                                                        className="text-2xl mb-2"
                                                        data-oid=".l4wegu"
                                                    >
                                                        🌍
                                                    </div>
                                                    <h4
                                                        className="font-semibold text-purple-800"
                                                        data-oid="i50sxaa"
                                                    >
                                                        全球性
                                                    </h4>
                                                    <p
                                                        className="text-sm text-purple-700"
                                                        data-oid="4ytf3c4"
                                                    >
                                                        遵循国际标准，确保全球唯一
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        <div data-oid="tle:oru">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-4"
                                                data-oid="718oro9"
                                            >
                                                DI编码原则
                                            </h3>

                                            <div className="space-y-6" data-oid="2xb:iwh">
                                                <div
                                                    className="bg-gray-50 p-6 rounded-lg"
                                                    data-oid="17.mls:"
                                                >
                                                    <h4
                                                        className="font-semibold text-gray-800 mb-3"
                                                        data-oid="eidx20c"
                                                    >
                                                        1. 一个规格型号一个DI
                                                    </h4>
                                                    <ul
                                                        className="text-gray-700 space-y-1"
                                                        data-oid="q:ay0k6"
                                                    >
                                                        <li data-oid="_y43j._">
                                                            •
                                                            不同规格、型号、尺寸的产品必须使用不同的DI
                                                        </li>
                                                        <li data-oid="vfp7b8m">
                                                            • 相同规格型号的产品使用相同的DI
                                                        </li>
                                                    </ul>
                                                </div>

                                                <div
                                                    className="grid md:grid-cols-2 gap-6"
                                                    data-oid="rmjswrc"
                                                >
                                                    <div
                                                        className="bg-green-50 p-4 rounded-lg"
                                                        data-oid="wvyw:as"
                                                    >
                                                        <h4
                                                            className="font-semibold text-green-800 mb-3"
                                                            data-oid="ygiy3.3"
                                                        >
                                                            ✅ 影响DI分配的因素
                                                        </h4>
                                                        <ul
                                                            className="text-sm text-green-700 space-y-1"
                                                            data-oid="1k24n75"
                                                        >
                                                            <li data-oid="if2:wjw">• 产品名称</li>
                                                            <li data-oid="zmrcm0w">• 规格型号</li>
                                                            <li data-oid="gzne0ma">• 包装规格</li>
                                                            <li data-oid="dvzd_bw">• 灭菌方式</li>
                                                            <li data-oid="v564_k.">
                                                                • 使用期限（对于有失效期的产品）
                                                            </li>
                                                        </ul>
                                                    </div>

                                                    <div
                                                        className="bg-red-50 p-4 rounded-lg"
                                                        data-oid="mhyp4h-"
                                                    >
                                                        <h4
                                                            className="font-semibold text-red-800 mb-3"
                                                            data-oid="gh-c:3-"
                                                        >
                                                            ❌ 不影响DI分配的因素
                                                        </h4>
                                                        <ul
                                                            className="text-sm text-red-700 space-y-1"
                                                            data-oid="4efa9z4"
                                                        >
                                                            <li data-oid="u-s05ag">• 生产批号</li>
                                                            <li data-oid="6zuk_ho">• 生产日期</li>
                                                            <li data-oid="sbiovjr">• 序列号</li>
                                                            <li data-oid="__93ttu">
                                                                • 生产厂址（同一注册证下）
                                                            </li>
                                                        </ul>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div data-oid="8o_uxd9">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-4"
                                                data-oid="f6bu_mo"
                                            >
                                                编码实例
                                            </h3>
                                            <div
                                                className="bg-blue-50 p-6 rounded-lg"
                                                data-oid="0f95ugx"
                                            >
                                                <h4
                                                    className="font-semibold text-blue-800 mb-4"
                                                    data-oid="-zl8ac8"
                                                >
                                                    示例产品：一次性使用输液器
                                                </h4>
                                                <div className="overflow-x-auto" data-oid="qs4dxp2">
                                                    <table
                                                        className="w-full bg-white rounded border"
                                                        data-oid="jz9::nn"
                                                    >
                                                        <thead
                                                            className="bg-blue-100"
                                                            data-oid="-6jaftx"
                                                        >
                                                            <tr data-oid="54be-a8">
                                                                <th
                                                                    className="px-4 py-2 text-left"
                                                                    data-oid="qw30be0"
                                                                >
                                                                    项目
                                                                </th>
                                                                <th
                                                                    className="px-4 py-2 text-left"
                                                                    data-oid="qabj:g9"
                                                                >
                                                                    值
                                                                </th>
                                                                <th
                                                                    className="px-4 py-2 text-left"
                                                                    data-oid="q6z-2n."
                                                                >
                                                                    说明
                                                                </th>
                                                            </tr>
                                                        </thead>
                                                        <tbody data-oid="587zlt1">
                                                            <tr
                                                                className="border-t"
                                                                data-oid="ctev5j:"
                                                            >
                                                                <td
                                                                    className="px-4 py-2 font-medium"
                                                                    data-oid="agle0.h"
                                                                >
                                                                    产品名称
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2"
                                                                    data-oid="l291-wp"
                                                                >
                                                                    一次性使用输液器
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 text-gray-600"
                                                                    data-oid="pveoyg5"
                                                                >
                                                                    基本产品名称
                                                                </td>
                                                            </tr>
                                                            <tr
                                                                className="border-t"
                                                                data-oid="icy:whk"
                                                            >
                                                                <td
                                                                    className="px-4 py-2 font-medium"
                                                                    data-oid="hmi6fl9"
                                                                >
                                                                    规格
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2"
                                                                    data-oid="qwyp4b:"
                                                                >
                                                                    成人型
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 text-gray-600"
                                                                    data-oid="yv4ib3_"
                                                                >
                                                                    规格信息
                                                                </td>
                                                            </tr>
                                                            <tr
                                                                className="border-t"
                                                                data-oid="b_74ej3"
                                                            >
                                                                <td
                                                                    className="px-4 py-2 font-medium"
                                                                    data-oid="ajllg1-"
                                                                >
                                                                    型号
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2"
                                                                    data-oid="_3xfpot"
                                                                >
                                                                    SL-001
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 text-gray-600"
                                                                    data-oid="8lj5s31"
                                                                >
                                                                    型号信息
                                                                </td>
                                                            </tr>
                                                            <tr
                                                                className="border-t"
                                                                data-oid="38or3o3"
                                                            >
                                                                <td
                                                                    className="px-4 py-2 font-medium"
                                                                    data-oid="cdi9fgy"
                                                                >
                                                                    包装
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2"
                                                                    data-oid="6dldepk"
                                                                >
                                                                    单支装
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 text-gray-600"
                                                                    data-oid="6.-wmcm"
                                                                >
                                                                    包装规格
                                                                </td>
                                                            </tr>
                                                            <tr
                                                                className="border-t bg-yellow-50"
                                                                data-oid="xagvmi2"
                                                            >
                                                                <td
                                                                    className="px-4 py-2 font-medium"
                                                                    data-oid="6ah2fe5"
                                                                >
                                                                    DI
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 font-mono"
                                                                    data-oid="bnt2crp"
                                                                >
                                                                    06901234567890
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 text-gray-600"
                                                                    data-oid="unjg_:-"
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
                                <section id="赋码操作步骤" className="mb-12" data-oid="r8.nun1">
                                    <h2
                                        className="text-3xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-blue-500"
                                        data-oid="zf0qv1y"
                                    >
                                        赋码操作步骤
                                    </h2>

                                    <div className="space-y-8" data-oid="h6cv.:f">
                                        <div data-oid="od8bb6-">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-4"
                                                data-oid="zzvs.o0"
                                            >
                                                步骤一：准备工作
                                            </h3>

                                            <div
                                                className="grid md:grid-cols-2 gap-6"
                                                data-oid="9h16m60"
                                            >
                                                <div
                                                    className="bg-blue-50 p-6 rounded-lg"
                                                    data-oid="1_oeduu"
                                                >
                                                    <h4
                                                        className="font-semibold text-blue-800 mb-3"
                                                        data-oid="h3wzuao"
                                                    >
                                                        1.1 获取GS1公司前缀
                                                    </h4>
                                                    <div
                                                        className="bg-white p-4 rounded border text-sm"
                                                        data-oid="104y860"
                                                    >
                                                        <p
                                                            className="font-medium mb-2"
                                                            data-oid="1is-x3v"
                                                        >
                                                            联系方式：
                                                        </p>
                                                        <ul
                                                            className="space-y-1 text-gray-700"
                                                            data-oid="dteu02r"
                                                        >
                                                            <li data-oid="cyb1d5a">
                                                                • 中国物品编码中心
                                                            </li>
                                                            <li data-oid="avz-32.">
                                                                • 网址：www.gs1cn.org
                                                            </li>
                                                            <li data-oid="eskqz88">
                                                                • 电话：010-84295058
                                                            </li>
                                                        </ul>
                                                    </div>
                                                </div>

                                                <div
                                                    className="bg-green-50 p-6 rounded-lg"
                                                    data-oid="7hn4pqb"
                                                >
                                                    <h4
                                                        className="font-semibold text-green-800 mb-3"
                                                        data-oid="v1or6i0"
                                                    >
                                                        1.2 产品信息整理
                                                    </h4>
                                                    <div
                                                        className="bg-white p-4 rounded border text-sm"
                                                        data-oid="6:qsb.g"
                                                    >
                                                        <p
                                                            className="font-medium mb-2"
                                                            data-oid="c8hl7lc"
                                                        >
                                                            产品基本信息：
                                                        </p>
                                                        <ul
                                                            className="space-y-1 text-gray-700"
                                                            data-oid="oabhqxk"
                                                        >
                                                            <li data-oid="fc-hnmi">☐ 产品名称</li>
                                                            <li data-oid=".goervg">☐ 注册证号</li>
                                                            <li data-oid="i7qnw5p">
                                                                ☐ 技术要求编号
                                                            </li>
                                                            <li data-oid="9f2xw50">
                                                                ☐ 规格型号列表
                                                            </li>
                                                            <li data-oid="oyud:o4">☐ 包装信息</li>
                                                            <li data-oid="4oknr84">☐ 灭菌方式</li>
                                                            <li data-oid="la-o._4">☐ 使用期限</li>
                                                        </ul>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div data-oid="yaq:1_j">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-4"
                                                data-oid="oj6k2w:"
                                            >
                                                步骤二：DI编码分配
                                            </h3>

                                            <div className="space-y-6" data-oid="0ncukw9">
                                                <div data-oid="vgzqbrz">
                                                    <h4
                                                        className="font-semibold text-gray-800 mb-3"
                                                        data-oid="g1u70os"
                                                    >
                                                        2.1 确定编码策略
                                                    </h4>
                                                    <div
                                                        className="grid md:grid-cols-2 gap-4"
                                                        data-oid="iirpcmu"
                                                    >
                                                        <div
                                                            className="bg-blue-50 p-4 rounded-lg"
                                                            data-oid="62zbrmt"
                                                        >
                                                            <h5
                                                                className="font-semibold text-blue-800 mb-2"
                                                                data-oid="fyks6_y"
                                                            >
                                                                方案A：按产品系列编码
                                                            </h5>
                                                            <ul
                                                                className="text-sm text-blue-700 space-y-1"
                                                                data-oid="31swmq3"
                                                            >
                                                                <li data-oid="371e2v3">
                                                                    • 适用于产品种类较少的企业
                                                                </li>
                                                                <li data-oid="x0uhq8b">
                                                                    • 编码简单，易于管理
                                                                </li>
                                                            </ul>
                                                        </div>
                                                        <div
                                                            className="bg-green-50 p-4 rounded-lg"
                                                            data-oid="lu-otk:"
                                                        >
                                                            <h5
                                                                className="font-semibold text-green-800 mb-2"
                                                                data-oid="_z5l8je"
                                                            >
                                                                方案B：按产品类别编码
                                                            </h5>
                                                            <ul
                                                                className="text-sm text-green-700 space-y-1"
                                                                data-oid="636h2on"
                                                            >
                                                                <li data-oid="0fgn5u7">
                                                                    • 适用于产品种类较多的企业
                                                                </li>
                                                                <li data-oid="6znhn2s">
                                                                    • 便于分类管理
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div data-oid="w_f4s4q">
                                                    <h4
                                                        className="font-semibold text-gray-800 mb-3"
                                                        data-oid="wy9yj3g"
                                                    >
                                                        2.2 编码分配流程
                                                    </h4>
                                                    <div
                                                        className="bg-gray-50 p-6 rounded-lg"
                                                        data-oid="8626blc"
                                                    >
                                                        <div
                                                            className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-7 gap-4"
                                                            data-oid="zihqbps"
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
                                                                    data-oid="yvlm1_q"
                                                                >
                                                                    <div
                                                                        className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center mx-auto mb-2 text-sm font-bold"
                                                                        data-oid="cjb5ui5"
                                                                    >
                                                                        {index + 1}
                                                                    </div>
                                                                    <p
                                                                        className="text-xs text-gray-700"
                                                                        data-oid="jw6re5y"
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

                                        <div data-oid="3dw.u3c">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-4"
                                                data-oid="15vfpo."
                                            >
                                                步骤三：PI编码规则
                                            </h3>

                                            <div
                                                className="grid md:grid-cols-2 gap-6"
                                                data-oid="9dxbi73"
                                            >
                                                <div className="space-y-4" data-oid="_cs10:n">
                                                    <div
                                                        className="bg-blue-50 p-4 rounded-lg"
                                                        data-oid="kca9sdr"
                                                    >
                                                        <h4
                                                            className="font-semibold text-blue-800 mb-2"
                                                            data-oid="teb2:8t"
                                                        >
                                                            批号编码(AI: 10)
                                                        </h4>
                                                        <div
                                                            className="bg-white p-3 rounded border font-mono text-sm"
                                                            data-oid="-1kyvp1"
                                                        >
                                                            <p data-oid="0b56kkw">格式：(10)批号</p>
                                                            <p data-oid="wfyr1-2">
                                                                示例：(10)20250115A
                                                            </p>
                                                        </div>
                                                        <ul
                                                            className="text-sm text-blue-700 mt-2 space-y-1"
                                                            data-oid="07wq2wg"
                                                        >
                                                            <li data-oid="1pzdge8">
                                                                • 最多20个字符
                                                            </li>
                                                            <li data-oid="q4eq5dy">
                                                                • 可含字母、数字
                                                            </li>
                                                            <li data-oid="::qno9o">
                                                                • 企业内部唯一
                                                            </li>
                                                        </ul>
                                                    </div>

                                                    <div
                                                        className="bg-green-50 p-4 rounded-lg"
                                                        data-oid="_:vat70"
                                                    >
                                                        <h4
                                                            className="font-semibold text-green-800 mb-2"
                                                            data-oid="2va52qm"
                                                        >
                                                            序列号编码(AI: 21)
                                                        </h4>
                                                        <div
                                                            className="bg-white p-3 rounded border font-mono text-sm"
                                                            data-oid="72vlv16"
                                                        >
                                                            <p data-oid="5wqd2_i">
                                                                格式：(21)序列号
                                                            </p>
                                                            <p data-oid="qlquc4c">
                                                                示例：(21)ABC123456789
                                                            </p>
                                                        </div>
                                                        <ul
                                                            className="text-sm text-green-700 mt-2 space-y-1"
                                                            data-oid="-m.3x9s"
                                                        >
                                                            <li data-oid="pk8qg4t">
                                                                • 最多20个字符
                                                            </li>
                                                            <li data-oid="k1ose_l">
                                                                • 同一DI下唯一
                                                            </li>
                                                            <li data-oid="nb0wc8v">
                                                                • 可含字母、数字、特殊字符
                                                            </li>
                                                        </ul>
                                                    </div>
                                                </div>

                                                <div className="space-y-4" data-oid="64.jgw3">
                                                    <div
                                                        className="bg-yellow-50 p-4 rounded-lg"
                                                        data-oid="bhywj6h"
                                                    >
                                                        <h4
                                                            className="font-semibold text-yellow-800 mb-2"
                                                            data-oid="0qz1joz"
                                                        >
                                                            生产日期编码(AI: 11)
                                                        </h4>
                                                        <div
                                                            className="bg-white p-3 rounded border font-mono text-sm"
                                                            data-oid="krtx7-x"
                                                        >
                                                            <p data-oid="3mzdzk5">
                                                                格式：(11)YYMMDD
                                                            </p>
                                                            <p data-oid="hrm-bx4">
                                                                示例：(11)250115
                                                            </p>
                                                        </div>
                                                        <p
                                                            className="text-sm text-yellow-700 mt-2"
                                                            data-oid="_z7aige"
                                                        >
                                                            说明：表示2025年1月15日
                                                        </p>
                                                    </div>

                                                    <div
                                                        className="bg-red-50 p-4 rounded-lg"
                                                        data-oid="iagrvo0"
                                                    >
                                                        <h4
                                                            className="font-semibold text-red-800 mb-2"
                                                            data-oid="kl_467i"
                                                        >
                                                            失效日期编码(AI: 17)
                                                        </h4>
                                                        <div
                                                            className="bg-white p-3 rounded border font-mono text-sm"
                                                            data-oid="7apmfqw"
                                                        >
                                                            <p data-oid="ja71ltf">
                                                                格式：(17)YYMMDD
                                                            </p>
                                                            <p data-oid="vhxsly0">
                                                                示例：(17)280115
                                                            </p>
                                                        </div>
                                                        <p
                                                            className="text-sm text-red-700 mt-2"
                                                            data-oid="e-z23vt"
                                                        >
                                                            说明：表示2028年1月15日
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div data-oid="k141gc9">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-4"
                                                data-oid="f1dmm4z"
                                            >
                                                步骤四：完整UDI构建
                                            </h3>

                                            <div
                                                className="bg-gray-50 p-6 rounded-lg"
                                                data-oid="li2r-6u"
                                            >
                                                <div className="mb-4" data-oid="n6ew5as">
                                                    <h4
                                                        className="font-semibold text-gray-800 mb-2"
                                                        data-oid="h60-7g2"
                                                    >
                                                        UDI组成
                                                    </h4>
                                                    <div
                                                        className="bg-white p-4 rounded border"
                                                        data-oid="2.38dy6"
                                                    >
                                                        <p
                                                            className="font-mono text-lg mb-2"
                                                            data-oid="xoamshd"
                                                        >
                                                            UDI = DI + PI
                                                        </p>
                                                        <ul
                                                            className="text-sm text-gray-700 space-y-1"
                                                            data-oid="zlsphj0"
                                                        >
                                                            <li data-oid="l98qy8q">
                                                                <strong data-oid="8ogar3:">
                                                                    DI：
                                                                </strong>
                                                                设备标识符（必需）
                                                            </li>
                                                            <li data-oid="-.3lcom">
                                                                <strong data-oid="ly1:wpi">
                                                                    PI：
                                                                </strong>
                                                                生产标识符（根据产品类型可选）
                                                            </li>
                                                        </ul>
                                                    </div>
                                                </div>

                                                <div data-oid="gj8mxp8">
                                                    <h4
                                                        className="font-semibold text-gray-800 mb-2"
                                                        data-oid="90jde35"
                                                    >
                                                        UDI示例
                                                    </h4>
                                                    <div
                                                        className="bg-white p-4 rounded border"
                                                        data-oid="uolttwl"
                                                    >
                                                        <div
                                                            className="font-mono text-sm mb-4 p-3 bg-blue-50 rounded"
                                                            data-oid="r81zhv2"
                                                        >
                                                            (01)06901234567890(11)250115(17)280115(10)LOT001(21)SN123456
                                                        </div>
                                                        <div
                                                            className="text-sm space-y-1"
                                                            data-oid="s35sh:s"
                                                        >
                                                            <p data-oid="z4whetu">
                                                                <span
                                                                    className="font-mono bg-blue-100 px-1 rounded"
                                                                    data-oid="mb1hsqu"
                                                                >
                                                                    (01)06901234567890
                                                                </span>{' '}
                                                                ← DI部分
                                                            </p>
                                                            <p data-oid="wchj.xq">
                                                                <span
                                                                    className="font-mono bg-yellow-100 px-1 rounded"
                                                                    data-oid="dsf-e7b"
                                                                >
                                                                    (11)250115
                                                                </span>{' '}
                                                                ← 生产日期：2025年1月15日
                                                            </p>
                                                            <p data-oid="ele5ww8">
                                                                <span
                                                                    className="font-mono bg-red-100 px-1 rounded"
                                                                    data-oid="wo.ck4l"
                                                                >
                                                                    (17)280115
                                                                </span>{' '}
                                                                ← 失效日期：2028年1月15日
                                                            </p>
                                                            <p data-oid="710dscv">
                                                                <span
                                                                    className="font-mono bg-green-100 px-1 rounded"
                                                                    data-oid="_1yg70_"
                                                                >
                                                                    (10)LOT001
                                                                </span>{' '}
                                                                ← 批号：LOT001
                                                            </p>
                                                            <p data-oid="vaqgn7t">
                                                                <span
                                                                    className="font-mono bg-purple-100 px-1 rounded"
                                                                    data-oid="tm:a3lb"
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
                                <section id="编码验证方法" className="mb-12" data-oid="t:vza-j">
                                    <h2
                                        className="text-3xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-blue-500"
                                        data-oid="ziwlg9h"
                                    >
                                        编码验证方法
                                    </h2>

                                    <div className="space-y-8" data-oid="sf52zt4">
                                        <div data-oid="kqj4xtm">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-4"
                                                data-oid="2yae8:3"
                                            >
                                                验证工具
                                            </h3>

                                            <div
                                                className="grid md:grid-cols-2 gap-6"
                                                data-oid="fikcsvc"
                                            >
                                                <div
                                                    className="bg-blue-50 p-6 rounded-lg"
                                                    data-oid="ohvk-z6"
                                                >
                                                    <h4
                                                        className="font-semibold text-blue-800 mb-3"
                                                        data-oid="kiqz7c7"
                                                    >
                                                        1. 在线验证工具
                                                    </h4>
                                                    <div
                                                        className="bg-white p-4 rounded border"
                                                        data-oid="ek7df1_"
                                                    >
                                                        <p
                                                            className="font-medium mb-2"
                                                            data-oid="v120-7v"
                                                        >
                                                            GS1中国官方验证：
                                                        </p>
                                                        <p
                                                            className="text-sm text-gray-700 mb-3"
                                                            data-oid="z6m_zck"
                                                        >
                                                            网址：www.gs1cn.org/service/check_gtin.jsp
                                                        </p>
                                                        <div className="text-sm" data-oid="1vkb_xs">
                                                            <p
                                                                className="font-medium mb-1"
                                                                data-oid=".-:hbc1"
                                                            >
                                                                功能：
                                                            </p>
                                                            <ul
                                                                className="text-gray-700 space-y-1"
                                                                data-oid="_qtyghm"
                                                            >
                                                                <li data-oid="1h:9p71">
                                                                    • GTIN格式检查
                                                                </li>
                                                                <li data-oid="_hh66bp">
                                                                    • 校验码验证
                                                                </li>
                                                                <li data-oid="_maqamy">
                                                                    • 编码有效性确认
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div
                                                    className="bg-green-50 p-6 rounded-lg"
                                                    data-oid="rbp.n9n"
                                                >
                                                    <h4
                                                        className="font-semibold text-green-800 mb-3"
                                                        data-oid="5_ohy9c"
                                                    >
                                                        2. 软件验证工具
                                                    </h4>
                                                    <ul
                                                        className="text-sm text-green-700 space-y-2"
                                                        data-oid="y9miwhn"
                                                    >
                                                        <li data-oid="ajz1ju5">
                                                            • GS1条码验证软件
                                                        </li>
                                                        <li data-oid="4f5j42x">
                                                            • 第三方编码验证工具
                                                        </li>
                                                        <li data-oid=":bk1rjl">
                                                            • 企业内部验证系统
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>

                                        <div data-oid="dhzbucc">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-4"
                                                data-oid="y3ysjb:"
                                            >
                                                验证步骤
                                            </h3>

                                            <div className="space-y-4" data-oid="m2rumkf">
                                                <div
                                                    className="bg-blue-50 p-4 rounded-lg"
                                                    data-oid="a5lbyx1"
                                                >
                                                    <h4
                                                        className="font-semibold text-blue-800 mb-2"
                                                        data-oid="oyhk:x_"
                                                    >
                                                        第一步：格式验证
                                                    </h4>
                                                    <p className="text-blue-700" data-oid="ulcg:87">
                                                        验证GTIN是否为14位数字格式
                                                    </p>
                                                </div>

                                                <div
                                                    className="bg-green-50 p-4 rounded-lg"
                                                    data-oid="i2v5ny:"
                                                >
                                                    <h4
                                                        className="font-semibold text-green-800 mb-2"
                                                        data-oid="p85526e"
                                                    >
                                                        第二步：校验码验证
                                                    </h4>
                                                    <p
                                                        className="text-green-700"
                                                        data-oid="_.:0rfp"
                                                    >
                                                        使用MOD 10算法验证校验码是否正确
                                                    </p>
                                                </div>

                                                <div
                                                    className="bg-yellow-50 p-4 rounded-lg"
                                                    data-oid=".r:c_u9"
                                                >
                                                    <h4
                                                        className="font-semibold text-yellow-800 mb-2"
                                                        data-oid="fqveuic"
                                                    >
                                                        第三步：业务规则验证
                                                    </h4>
                                                    <ul
                                                        className="text-yellow-700 space-y-1"
                                                        data-oid="estqj1u"
                                                    >
                                                        <li data-oid="888i2ju">• 公司前缀有效性</li>
                                                        <li data-oid="d9wlb9n">• 产品信息一致性</li>
                                                        <li data-oid="o40m.4f">
                                                            • 编码使用权限确认
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                {/* 常见问题解答 */}
                                <section id="常见问题解答" className="mb-12" data-oid="wixexxv">
                                    <h2
                                        className="text-3xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-blue-500"
                                        data-oid="1z1sekk"
                                    >
                                        常见问题解答
                                    </h2>

                                    <div className="space-y-6" data-oid="_uqd_id">
                                        {[
                                            {
                                                q: '如何确定一个产品是否需要分配新的DI？',
                                                a: (
                                                    <div className="space-y-4" data-oid="oqe8qq4">
                                                        <div
                                                            className="grid md:grid-cols-2 gap-4"
                                                            data-oid="qom5qtr"
                                                        >
                                                            <div
                                                                className="bg-green-50 p-4 rounded-lg"
                                                                data-oid="5r6lefr"
                                                            >
                                                                <h5
                                                                    className="font-semibold text-green-800 mb-2"
                                                                    data-oid="7kom8h6"
                                                                >
                                                                    ✅ 需要新DI的情况：
                                                                </h5>
                                                                <ul
                                                                    className="text-sm text-green-700 space-y-1"
                                                                    data-oid="b_.ydzx"
                                                                >
                                                                    <li data-oid="mni:lur">
                                                                        • 产品规格型号不同
                                                                    </li>
                                                                    <li data-oid="me-qy2p">
                                                                        • 包装规格发生变化
                                                                    </li>
                                                                    <li data-oid="iiqb.yd">
                                                                        • 灭菌方式改变
                                                                    </li>
                                                                    <li data-oid="qw0lvtq">
                                                                        •
                                                                        使用期限类型变化（从无期限变为有期限）
                                                                    </li>
                                                                </ul>
                                                            </div>
                                                            <div
                                                                className="bg-red-50 p-4 rounded-lg"
                                                                data-oid="its6p3t"
                                                            >
                                                                <h5
                                                                    className="font-semibold text-red-800 mb-2"
                                                                    data-oid="u9johk."
                                                                >
                                                                    ❌ 不需要新DI的情况：
                                                                </h5>
                                                                <ul
                                                                    className="text-sm text-red-700 space-y-1"
                                                                    data-oid="xnq551o"
                                                                >
                                                                    <li data-oid="bi6c1jq">
                                                                        • 仅生产批号不同
                                                                    </li>
                                                                    <li data-oid="0alihbc">
                                                                        • 仅生产日期不同
                                                                    </li>
                                                                    <li data-oid="m0xg2wb">
                                                                        • 仅序列号不同
                                                                    </li>
                                                                    <li data-oid="nkrdq40">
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
                                                    <div className="space-y-4" data-oid="q-09t5i">
                                                        <p
                                                            className="text-gray-700"
                                                            data-oid="41tl-vz"
                                                        >
                                                            不同包装层级需要不同的GTIN：
                                                        </p>
                                                        <div
                                                            className="bg-white p-4 rounded border"
                                                            data-oid="akxgfk-"
                                                        >
                                                            <div
                                                                className="space-y-2 font-mono text-sm"
                                                                data-oid="nij.uz4"
                                                            >
                                                                <p data-oid="sn7w901">
                                                                    单支装输液器：
                                                                </p>
                                                                <p
                                                                    className="ml-4 text-blue-600"
                                                                    data-oid="r.ra3g:"
                                                                >
                                                                    DI: (01)06901234567890
                                                                </p>
                                                                <p data-oid="___31j1">
                                                                    10支装（中包装）：
                                                                </p>
                                                                <p
                                                                    className="ml-4 text-green-600"
                                                                    data-oid="yu73yrg"
                                                                >
                                                                    DI: (01)16901234567899
                                                                </p>
                                                                <p data-oid="-nbuejw">
                                                                    100支装（外包装）：
                                                                </p>
                                                                <p
                                                                    className="ml-4 text-purple-600"
                                                                    data-oid="4azcrdq"
                                                                >
                                                                    DI: (01)26901234567898
                                                                </p>
                                                            </div>
                                                        </div>
                                                        <div
                                                            className="bg-yellow-50 p-3 rounded"
                                                            data-oid="4msmv7t"
                                                        >
                                                            <p
                                                                className="text-sm text-yellow-800"
                                                                data-oid="2atwa8c"
                                                            >
                                                                <strong data-oid="lvynkd:">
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
                                                data-oid="rhe4174"
                                            >
                                                <h4
                                                    className="text-lg font-semibold text-gray-800 mb-4"
                                                    data-oid="m0hwvfb"
                                                >
                                                    Q{index + 1}: {faq.q}
                                                </h4>
                                                <div className="text-gray-700" data-oid="mkq9jbx">
                                                    <strong data-oid="-jhnste">
                                                        A{index + 1}：
                                                    </strong>
                                                    <div className="mt-2" data-oid="7.2v:nn">
                                                        {faq.a}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </section>

                                {/* 实际案例分析 */}
                                <section id="实际案例分析" className="mb-12" data-oid="f8.qlm9">
                                    <h2
                                        className="text-3xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-blue-500"
                                        data-oid=".:-exgp"
                                    >
                                        实际案例分析
                                    </h2>

                                    <div className="space-y-8" data-oid="jhebx02">
                                        <div
                                            className="bg-blue-50 p-6 rounded-lg"
                                            data-oid="8v.7:hy"
                                        >
                                            <h3
                                                className="text-xl font-semibold text-blue-800 mb-4"
                                                data-oid="z5s2mq4"
                                            >
                                                案例一：一次性使用注射器
                                            </h3>

                                            <div className="space-y-4" data-oid="07myo8z">
                                                <div
                                                    className="bg-white p-4 rounded border"
                                                    data-oid="z-:fa3i"
                                                >
                                                    <h4
                                                        className="font-semibold mb-2"
                                                        data-oid="t5eknnx"
                                                    >
                                                        产品信息：
                                                    </h4>
                                                    <ul
                                                        className="text-sm text-gray-700 space-y-1"
                                                        data-oid="jowcpll"
                                                    >
                                                        <li data-oid="7yaj_7s">
                                                            • 产品名称：一次性使用无菌注射器
                                                        </li>
                                                        <li data-oid="7.uieka">
                                                            • 规格：1ml、2ml、5ml、10ml
                                                        </li>
                                                        <li data-oid="_fn7_40">
                                                            • 包装：单支装、100支装
                                                        </li>
                                                        <li data-oid="jchn672">
                                                            • 灭菌方式：环氧乙烷灭菌
                                                        </li>
                                                    </ul>
                                                </div>

                                                <div
                                                    className="bg-white rounded border overflow-x-auto"
                                                    data-oid="-tbs9qi"
                                                >
                                                    <table className="w-full" data-oid="6yb4n1u">
                                                        <thead
                                                            className="bg-blue-100"
                                                            data-oid="g-eo7wd"
                                                        >
                                                            <tr data-oid="w80.k0m">
                                                                <th
                                                                    className="px-4 py-2 text-left"
                                                                    data-oid="ctjr750"
                                                                >
                                                                    规格
                                                                </th>
                                                                <th
                                                                    className="px-4 py-2 text-left"
                                                                    data-oid="kf:iq.7"
                                                                >
                                                                    包装
                                                                </th>
                                                                <th
                                                                    className="px-4 py-2 text-left"
                                                                    data-oid="15arxic"
                                                                >
                                                                    DI
                                                                </th>
                                                                <th
                                                                    className="px-4 py-2 text-left"
                                                                    data-oid="1ch-ygv"
                                                                >
                                                                    说明
                                                                </th>
                                                            </tr>
                                                        </thead>
                                                        <tbody
                                                            className="text-sm"
                                                            data-oid="23n:49t"
                                                        >
                                                            <tr
                                                                className="border-t"
                                                                data-oid="82nv5n3"
                                                            >
                                                                <td
                                                                    className="px-4 py-2"
                                                                    data-oid=".xkl0go"
                                                                >
                                                                    1ml
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2"
                                                                    data-oid="9z7j.-d"
                                                                >
                                                                    单支装
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 font-mono"
                                                                    data-oid="1c5ll55"
                                                                >
                                                                    (01)06901234567890
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 text-gray-600"
                                                                    data-oid="avl3_to"
                                                                >
                                                                    基础编码
                                                                </td>
                                                            </tr>
                                                            <tr
                                                                className="border-t"
                                                                data-oid="idmhdzc"
                                                            >
                                                                <td
                                                                    className="px-4 py-2"
                                                                    data-oid="--lb2v:"
                                                                >
                                                                    1ml
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2"
                                                                    data-oid="diafutm"
                                                                >
                                                                    100支装
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 font-mono"
                                                                    data-oid="ttu9.rh"
                                                                >
                                                                    (01)16901234567897
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 text-gray-600"
                                                                    data-oid="629xy-l"
                                                                >
                                                                    指示符变为1
                                                                </td>
                                                            </tr>
                                                            <tr
                                                                className="border-t"
                                                                data-oid="bxun44:"
                                                            >
                                                                <td
                                                                    className="px-4 py-2"
                                                                    data-oid="rg4e.qb"
                                                                >
                                                                    2ml
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2"
                                                                    data-oid="5zkpmko"
                                                                >
                                                                    单支装
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 font-mono"
                                                                    data-oid="6miq1us"
                                                                >
                                                                    (01)06901234567906
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 text-gray-600"
                                                                    data-oid="1jzodca"
                                                                >
                                                                    项目参考号+1
                                                                </td>
                                                            </tr>
                                                            <tr
                                                                className="border-t"
                                                                data-oid="h:-wxa7"
                                                            >
                                                                <td
                                                                    className="px-4 py-2"
                                                                    data-oid="_l678qw"
                                                                >
                                                                    5ml
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2"
                                                                    data-oid="2mo_779"
                                                                >
                                                                    单支装
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 font-mono"
                                                                    data-oid="eq7mo2i"
                                                                >
                                                                    (01)06901234567913
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 text-gray-600"
                                                                    data-oid="mh34hp6"
                                                                >
                                                                    项目参考号+2
                                                                </td>
                                                            </tr>
                                                        </tbody>
                                                    </table>
                                                </div>

                                                <div
                                                    className="bg-white p-4 rounded border"
                                                    data-oid="fwt0p46"
                                                >
                                                    <h4
                                                        className="font-semibold mb-2"
                                                        data-oid="mnxdrr-"
                                                    >
                                                        完整UDI示例：
                                                    </h4>
                                                    <div
                                                        className="text-sm space-y-2"
                                                        data-oid="ukqeblu"
                                                    >
                                                        <p data-oid="czpn5mx">
                                                            产品：1ml注射器，单支装
                                                        </p>
                                                        <p data-oid="ec334de">批号：LOT20250115</p>
                                                        <p data-oid="n9ml6um">
                                                            生产日期：2025年1月15日
                                                        </p>
                                                        <p data-oid="-5r3vrb">
                                                            失效日期：2028年1月15日
                                                        </p>
                                                        <div
                                                            className="bg-gray-100 p-3 rounded font-mono"
                                                            data-oid="1dojdkz"
                                                        >
                                                            (01)06901234567890(11)250115(17)280115(10)LOT20250115
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div
                                            className="bg-green-50 p-6 rounded-lg"
                                            data-oid="4w8jczw"
                                        >
                                            <h3
                                                className="text-xl font-semibold text-green-800 mb-4"
                                                data-oid="2l3aqr."
                                            >
                                                案例二：心脏起搏器（植入性器械）
                                            </h3>

                                            <div className="space-y-4" data-oid="yobv23j">
                                                <div
                                                    className="bg-white p-4 rounded border"
                                                    data-oid=":9aez.:"
                                                >
                                                    <h4
                                                        className="font-semibold mb-2"
                                                        data-oid="j9wp60e"
                                                    >
                                                        产品信息：
                                                    </h4>
                                                    <ul
                                                        className="text-sm text-gray-700 space-y-1"
                                                        data-oid="gsz_.qv"
                                                    >
                                                        <li data-oid="jt6k7tq">
                                                            • 产品名称：植入式心脏起搏器
                                                        </li>
                                                        <li data-oid="-ifh313">
                                                            • 型号：PM-2024-A
                                                        </li>
                                                        <li data-oid=":-b48xc">
                                                            • 类别：III类植入性器械
                                                        </li>
                                                        <li data-oid="r5564z_">
                                                            • 要求：必须有序列号
                                                        </li>
                                                    </ul>
                                                </div>

                                                <div
                                                    className="bg-white p-4 rounded border"
                                                    data-oid="mg_pseg"
                                                >
                                                    <h4
                                                        className="font-semibold mb-2"
                                                        data-oid="8xy61y."
                                                    >
                                                        编码方案：
                                                    </h4>
                                                    <div
                                                        className="bg-gray-100 p-3 rounded font-mono text-sm"
                                                        data-oid="eosazk5"
                                                    >
                                                        <p data-oid="lomf496">
                                                            DI：(01)06901234568001
                                                        </p>
                                                        <p data-oid="4do7-iy">
                                                            PI：(11)250115(17)321231(10)BATCH001(21)SN2025010001
                                                        </p>
                                                    </div>
                                                    <div
                                                        className="mt-3 text-sm space-y-1"
                                                        data-oid="dyoap8i"
                                                    >
                                                        <p data-oid="cih1n0v">
                                                            • 生产日期：2025年1月15日
                                                        </p>
                                                        <p data-oid="ca00xq2">
                                                            • 失效日期：2032年12月31日（7年有效期）
                                                        </p>
                                                        <p data-oid="m47dp:j">• 批号：BATCH001</p>
                                                        <p data-oid="hkr1f49">
                                                            • 序列号：SN2025010001（必需）
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                {/* 附录 */}
                                <section id="附录" className="mb-12" data-oid="b:ao5o8">
                                    <h2
                                        className="text-3xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-blue-500"
                                        data-oid="rh61mma"
                                    >
                                        附录
                                    </h2>

                                    <div className="space-y-8" data-oid="m5luirh">
                                        <div data-oid="i_ho.:-">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-4"
                                                data-oid="5.qx-i9"
                                            >
                                                附录A：GS1应用标识符清单
                                            </h3>
                                            <div
                                                className="bg-white rounded border overflow-x-auto"
                                                data-oid="mj6nup1"
                                            >
                                                <table className="w-full" data-oid="qhn6_5k">
                                                    <thead
                                                        className="bg-gray-100"
                                                        data-oid=".w0shtg"
                                                    >
                                                        <tr data-oid="mum3ma.">
                                                            <th
                                                                className="px-4 py-2 text-left"
                                                                data-oid="_uk8u_3"
                                                            >
                                                                AI
                                                            </th>
                                                            <th
                                                                className="px-4 py-2 text-left"
                                                                data-oid="alc2li1"
                                                            >
                                                                名称
                                                            </th>
                                                            <th
                                                                className="px-4 py-2 text-left"
                                                                data-oid="tm1gn37"
                                                            >
                                                                数据格式
                                                            </th>
                                                            <th
                                                                className="px-4 py-2 text-left"
                                                                data-oid="iy.t3s:"
                                                            >
                                                                长度
                                                            </th>
                                                            <th
                                                                className="px-4 py-2 text-left"
                                                                data-oid="p8j257n"
                                                            >
                                                                说明
                                                            </th>
                                                        </tr>
                                                    </thead>
                                                    <tbody className="text-sm" data-oid="w4nuxf8">
                                                        <tr className="border-t" data-oid="gc-hh:-">
                                                            <td
                                                                className="px-4 py-2 font-mono"
                                                                data-oid="imsixt6"
                                                            >
                                                                00
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="-_rpoi9"
                                                            >
                                                                SSCC
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="6sutely"
                                                            >
                                                                n18
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="a0g-.n."
                                                            >
                                                                固定18位
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="4epq3jv"
                                                            >
                                                                系列货运包装箱代码
                                                            </td>
                                                        </tr>
                                                        <tr className="border-t" data-oid="8.x0qit">
                                                            <td
                                                                className="px-4 py-2 font-mono"
                                                                data-oid="57tby.o"
                                                            >
                                                                01
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="ahfqxnm"
                                                            >
                                                                GTIN
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="3c92ho3"
                                                            >
                                                                n14
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="._7dp:t"
                                                            >
                                                                固定14位
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="joz322j"
                                                            >
                                                                全球贸易项目代码
                                                            </td>
                                                        </tr>
                                                        <tr className="border-t" data-oid="n7bt_ps">
                                                            <td
                                                                className="px-4 py-2 font-mono"
                                                                data-oid="mw4il6d"
                                                            >
                                                                10
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="zqvovk_"
                                                            >
                                                                批号
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="9q8fbir"
                                                            >
                                                                an..20
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="2_v5_jz"
                                                            >
                                                                可变，最多20字符
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="pm8o:t."
                                                            >
                                                                批号/批次号
                                                            </td>
                                                        </tr>
                                                        <tr className="border-t" data-oid="e.:fr1c">
                                                            <td
                                                                className="px-4 py-2 font-mono"
                                                                data-oid="sxpsrew"
                                                            >
                                                                11
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="q7:u0_4"
                                                            >
                                                                生产日期
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="_:l.vkw"
                                                            >
                                                                n6
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="nvfagvh"
                                                            >
                                                                固定6位
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="ta-qugl"
                                                            >
                                                                生产日期(YYMMDD)
                                                            </td>
                                                        </tr>
                                                        <tr className="border-t" data-oid="-.jbyh-">
                                                            <td
                                                                className="px-4 py-2 font-mono"
                                                                data-oid="f1y1hx5"
                                                            >
                                                                17
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="qezwlrq"
                                                            >
                                                                失效日期
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="ugo7df."
                                                            >
                                                                n6
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="8ze4fva"
                                                            >
                                                                固定6位
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="50lfcx5"
                                                            >
                                                                失效日期(YYMMDD)
                                                            </td>
                                                        </tr>
                                                        <tr className="border-t" data-oid="b3v5cj3">
                                                            <td
                                                                className="px-4 py-2 font-mono"
                                                                data-oid="c1:5-z2"
                                                            >
                                                                21
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="he0h3fw"
                                                            >
                                                                序列号
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="_5wz5vw"
                                                            >
                                                                an..20
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="z74z1ia"
                                                            >
                                                                可变，最多20字符
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="yihtxih"
                                                            >
                                                                序列号
                                                            </td>
                                                        </tr>
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>

                                        <div data-oid="die05gq">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-4"
                                                data-oid="dfaceyz"
                                            >
                                                附录C：联系方式
                                            </h3>
                                            <div
                                                className="grid md:grid-cols-3 gap-6"
                                                data-oid="_p8bs:-"
                                            >
                                                <div
                                                    className="bg-blue-50 p-4 rounded-lg"
                                                    data-oid="uyk5gsb"
                                                >
                                                    <h4
                                                        className="font-semibold text-blue-800 mb-2"
                                                        data-oid=".-s72dq"
                                                    >
                                                        技术支持
                                                    </h4>
                                                    <div
                                                        className="text-sm text-blue-700 space-y-1"
                                                        data-oid="uy1_3oe"
                                                    >
                                                        <p data-oid="pu.blv:">
                                                            南通灵西智码科技有限公司
                                                        </p>
                                                        <p data-oid="mygr3np">电话：400-123-4567</p>
                                                        <p data-oid=".ib-1z4">
                                                            邮箱：support@udi.com
                                                        </p>
                                                        <p data-oid="j.dd6f.">微信：UDI专家</p>
                                                    </div>
                                                </div>

                                                <div
                                                    className="bg-green-50 p-4 rounded-lg"
                                                    data-oid="xd.ty9n"
                                                >
                                                    <h4
                                                        className="font-semibold text-green-800 mb-2"
                                                        data-oid="1jejey3"
                                                    >
                                                        GS1中国
                                                    </h4>
                                                    <div
                                                        className="text-sm text-green-700 space-y-1"
                                                        data-oid=".lcazwr"
                                                    >
                                                        <p data-oid="3fyhlcn">中国物品编码中心</p>
                                                        <p data-oid="715c2:8">
                                                            网址：www.gs1cn.org
                                                        </p>
                                                        <p data-oid="2bxle8h">电话：010-84295058</p>
                                                    </div>
                                                </div>

                                                <div
                                                    className="bg-yellow-50 p-4 rounded-lg"
                                                    data-oid="ou6giw6"
                                                >
                                                    <h4
                                                        className="font-semibold text-yellow-800 mb-2"
                                                        data-oid="-ib_m7h"
                                                    >
                                                        国家药监局
                                                    </h4>
                                                    <div
                                                        className="text-sm text-yellow-700 space-y-1"
                                                        data-oid="8b2k._i"
                                                    >
                                                        <p data-oid="g8ff7fb">UDI数据库：</p>
                                                        <p data-oid="pfg44iy">
                                                            https://udi.nmpa.gov.cn/
                                                        </p>
                                                        <p data-oid="57:jz1w">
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
                                    data-oid="lgl-rmi"
                                >
                                    <div className="space-y-2" data-oid="jc3qhpp">
                                        <p data-oid="v38zg38">
                                            <strong data-oid="0xw6vc4">文档信息</strong>
                                        </p>
                                        <p data-oid="gzvsutu">
                                            创建日期：2025年1月 | 最后更新：2025年1月 | 版本：v2.0
                                        </p>
                                        <p data-oid="r.7w:75">作者：南通灵西智码科技有限公司</p>
                                        <p data-oid="olc.dpf">
                                            版权：© 2025 南通灵西智码科技有限公司
                                        </p>
                                        <p className="text-sm italic" data-oid="haaq0b4">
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
