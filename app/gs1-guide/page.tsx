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
        <div className="min-h-screen bg-gray-50" data-oid="wb3eb18">
            {/* Header */}
            <header
                className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50"
                data-oid="l37yrnd"
            >
                <div className="max-w-7xl mx-auto px-6 py-4" data-oid="23ekp8r">
                    <nav className="flex justify-between items-center" data-oid="f6k0-n5">
                        <Link href="/" className="flex items-center space-x-3" data-oid="afpwm2s">
                            <Image
                                src="/logo.png"
                                alt="南通南联软件有限公司"
                                width={40}
                                height={40}
                                className="w-10 h-10"
                                data-oid="_.:7.1v"
                            />

                            <span
                                className="text-xl font-semibold text-gray-800"
                                data-oid="qhz46fg"
                            >
                                南通南联软件有限公司
                            </span>
                        </Link>
                        <Link
                            href="/download"
                            className="px-4 py-2 text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
                            data-oid=":o1.odd"
                        >
                            返回下载页
                        </Link>
                    </nav>
                </div>
            </header>

            <div className="max-w-7xl mx-auto px-6 py-8" data-oid="uccy72b">
                <div className="flex gap-8" data-oid="qktnf8o">
                    {/* Sidebar Navigation */}
                    <div className="w-64 flex-shrink-0" data-oid="-sxkyl0">
                        <div
                            className="bg-white rounded-lg shadow-sm border border-gray-200 sticky top-24"
                            data-oid="dsa11nn"
                        >
                            <div className="p-4 border-b border-gray-200" data-oid="jhq_l33">
                                <h3 className="font-semibold text-gray-900" data-oid="jim51gx">
                                    目录导航
                                </h3>
                            </div>
                            <nav className="p-2" data-oid="klqceja">
                                {sections.map((section) => (
                                    <button
                                        key={section.id}
                                        onClick={() => scrollToSection(section.id)}
                                        className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                                            activeSection === section.id
                                                ? 'bg-blue-100 text-blue-700 font-medium'
                                                : 'text-gray-600 hover:bg-gray-100'
                                        }`}
                                        data-oid="fqa9v:t"
                                    >
                                        {section.title}
                                    </button>
                                ))}
                            </nav>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1" data-oid=":_islxu">
                        <div
                            className="bg-white rounded-lg shadow-sm border border-gray-200"
                            data-oid="ar9q:do"
                        >
                            <div className="p-8" data-oid="k8knz7.">
                                {/* Document Header */}
                                <div
                                    className="text-center mb-8 pb-8 border-b border-gray-200"
                                    data-oid=".52xsu1"
                                >
                                    <h1
                                        className="text-4xl font-bold text-gray-900 mb-4"
                                        data-oid="uep:uhz"
                                    >
                                        GS1赋码操作指南
                                    </h1>
                                    <div className="text-gray-600 space-y-1" data-oid="--xmuy.">
                                        <p className="text-lg font-medium" data-oid="uledtaa">
                                            南通南联软件有限公司
                                        </p>
                                        <p data-oid="_-ifsmj">版本：v2.0</p>
                                        <p data-oid="3.q9zct">更新日期：2025年1月</p>
                                    </div>
                                </div>

                                {/* 概述 */}
                                <section id="概述" className="mb-12" data-oid="x5jzdd:">
                                    <h2
                                        className="text-3xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-blue-500"
                                        data-oid="hfhpggq"
                                    >
                                        概述
                                    </h2>

                                    <div className="space-y-6" data-oid="140hlwd">
                                        <div data-oid="hwtmonw">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-3"
                                                data-oid="z8i9iua"
                                            >
                                                什么是GS1
                                            </h3>
                                            <p
                                                className="text-gray-700 leading-relaxed"
                                                data-oid="djgqg2k"
                                            >
                                                GS1是一个全球性的标准化组织，为各行各业提供标准化的标识系统。GS1标准被全球150多个国家和地区采用，在中国，93%的医疗器械企业采用GS1标准进行产品编码。
                                            </p>
                                        </div>

                                        <div data-oid="l7frmjo">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-3"
                                                data-oid="lg5.l1p"
                                            >
                                                UDI系统中的GS1标准
                                            </h3>
                                            <p
                                                className="text-gray-700 leading-relaxed"
                                                data-oid="xcx8.2t"
                                            >
                                                医疗器械唯一标识(UDI)系统中，GS1标准作为主要的编码发码机构之一，为医疗器械提供全球唯一的产品标识码(DI)和生产标识码(PI)。
                                            </p>
                                        </div>

                                        <div data-oid="ecgh9yg">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-3"
                                                data-oid="nby35wb"
                                            >
                                                本指南的目标
                                            </h3>
                                            <p className="text-gray-700 mb-3" data-oid="wif08mh">
                                                本指南旨在帮助医疗器械企业：
                                            </p>
                                            <ul
                                                className="list-disc list-inside text-gray-700 space-y-1 ml-4"
                                                data-oid=":7bntym"
                                            >
                                                <li data-oid="k:6kx8u">理解GS1编码规则和要求</li>
                                                <li data-oid="o.no3gq">掌握正确的赋码操作流程</li>
                                                <li data-oid="n60iywf">解决常见的编码问题</li>
                                                <li data-oid="-xwg8yn">确保UDI合规性</li>
                                            </ul>
                                        </div>
                                    </div>
                                </section>

                                {/* GS1编码体系介绍 */}
                                <section id="gs1编码体系介绍" className="mb-12" data-oid="ywq_:zl">
                                    <h2
                                        className="text-3xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-blue-500"
                                        data-oid="5a.b9r:"
                                    >
                                        GS1编码体系介绍
                                    </h2>

                                    <div className="space-y-8" data-oid="ty2e3lw">
                                        <div data-oid="c_mu4:1">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-4"
                                                data-oid="4ydgynz"
                                            >
                                                主要编码标准
                                            </h3>

                                            <div
                                                className="grid md:grid-cols-2 gap-6"
                                                data-oid=".qlv_7x"
                                            >
                                                <div
                                                    className="bg-blue-50 p-4 rounded-lg"
                                                    data-oid="9wpm7i-"
                                                >
                                                    <h4
                                                        className="font-semibold text-blue-800 mb-2"
                                                        data-oid="d7t:vny"
                                                    >
                                                        1. GTIN (Global Trade Item Number)
                                                    </h4>
                                                    <ul
                                                        className="text-sm text-blue-700 space-y-1"
                                                        data-oid="pzl0am2"
                                                    >
                                                        <li data-oid="139-bi7">
                                                            <strong data-oid="x.psohm">
                                                                用途：
                                                            </strong>
                                                            用于医疗器械的DI编码
                                                        </li>
                                                        <li data-oid="rr3dhvq">
                                                            <strong data-oid="7uct4kd">
                                                                结构：
                                                            </strong>
                                                            14位数字
                                                        </li>
                                                        <li data-oid="8s0vv3:">
                                                            <strong data-oid="tu.8u_u">
                                                                格式：
                                                            </strong>
                                                            <code
                                                                className="bg-white px-1 rounded"
                                                                data-oid="0y6fwqx"
                                                            >
                                                                (01)12345678901234
                                                            </code>
                                                        </li>
                                                    </ul>
                                                </div>

                                                <div
                                                    className="bg-green-50 p-4 rounded-lg"
                                                    data-oid="t07n0r3"
                                                >
                                                    <h4
                                                        className="font-semibold text-green-800 mb-2"
                                                        data-oid=":djsl2w"
                                                    >
                                                        2. SSCC (Serial Shipping Container Code)
                                                    </h4>
                                                    <ul
                                                        className="text-sm text-green-700 space-y-1"
                                                        data-oid="9ch62:8"
                                                    >
                                                        <li data-oid="dy:0j_3">
                                                            <strong data-oid="75hi4hh">
                                                                用途：
                                                            </strong>
                                                            用于物流单元标识
                                                        </li>
                                                        <li data-oid="-3f:i7h">
                                                            <strong data-oid="dc_1_xw">
                                                                结构：
                                                            </strong>
                                                            18位数字
                                                        </li>
                                                        <li data-oid="y4t_ejn">
                                                            <strong data-oid="jh101t6">
                                                                格式：
                                                            </strong>
                                                            <code
                                                                className="bg-white px-1 rounded"
                                                                data-oid="wk93i5t"
                                                            >
                                                                (00)123456789012345678
                                                            </code>
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>

                                            <div className="mt-6" data-oid="gnh57hz">
                                                <h4
                                                    className="font-semibold text-gray-800 mb-3"
                                                    data-oid="whnesjw"
                                                >
                                                    3. 应用标识符(AI)
                                                </h4>
                                                <div
                                                    className="bg-gray-50 p-4 rounded-lg"
                                                    data-oid="3ig4xz0"
                                                >
                                                    <p
                                                        className="text-gray-700 mb-3"
                                                        data-oid="yp50ji_"
                                                    >
                                                        <strong data-oid="nuvn0lv">定义：</strong>
                                                        用于标识数据元素的2-4位数字
                                                    </p>
                                                    <div
                                                        className="grid grid-cols-2 md:grid-cols-5 gap-2 text-sm"
                                                        data-oid="-7_72-8"
                                                    >
                                                        <div data-oid="zyohwcv">
                                                            <code
                                                                className="bg-white px-2 py-1 rounded"
                                                                data-oid="rb2ui4p"
                                                            >
                                                                (01)
                                                            </code>{' '}
                                                            GTIN
                                                        </div>
                                                        <div data-oid="s4-t6fq">
                                                            <code
                                                                className="bg-white px-2 py-1 rounded"
                                                                data-oid=":b._g0c"
                                                            >
                                                                (11)
                                                            </code>{' '}
                                                            生产日期
                                                        </div>
                                                        <div data-oid="h4a9hij">
                                                            <code
                                                                className="bg-white px-2 py-1 rounded"
                                                                data-oid="3c-y6qv"
                                                            >
                                                                (17)
                                                            </code>{' '}
                                                            失效日期
                                                        </div>
                                                        <div data-oid="kn3t972">
                                                            <code
                                                                className="bg-white px-2 py-1 rounded"
                                                                data-oid="0nguetw"
                                                            >
                                                                (10)
                                                            </code>{' '}
                                                            批号
                                                        </div>
                                                        <div data-oid="cke396u">
                                                            <code
                                                                className="bg-white px-2 py-1 rounded"
                                                                data-oid="cb0-gvf"
                                                            >
                                                                (21)
                                                            </code>{' '}
                                                            序列号
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div data-oid="ispf4:0">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-4"
                                                data-oid="kjhukcz"
                                            >
                                                编码结构详解
                                            </h3>
                                            <div
                                                className="bg-gray-50 p-6 rounded-lg"
                                                data-oid="ooiy6o4"
                                            >
                                                <h4
                                                    className="font-semibold mb-4 text-lg"
                                                    data-oid="lbrqog0"
                                                >
                                                    GTIN-14编码结构详解
                                                </h4>

                                                {/* 结构概述 */}
                                                <div className="mb-6" data-oid="z9:omoz">
                                                    <p
                                                        className="text-gray-700 mb-4"
                                                        data-oid="regtkpm"
                                                    >
                                                        GTIN-14是全球贸易项目代码的14位数字格式，由四个部分组成，每个部分都有特定的含义和作用：
                                                    </p>
                                                </div>

                                                {/* 可视化结构图 */}
                                                <div
                                                    className="bg-white p-6 rounded border mb-6"
                                                    data-oid="6z9f6rl"
                                                >
                                                    <h5
                                                        className="font-semibold mb-4 text-center"
                                                        data-oid="czj4m4r"
                                                    >
                                                        GTIN-14结构示意图
                                                    </h5>

                                                    {/* 示例数字 */}
                                                    <div
                                                        className="mb-4 flex justify-center"
                                                        data-oid=".dsx-b7"
                                                    >
                                                        <div
                                                            className="inline-flex gap-1"
                                                            data-oid="zfnhe06"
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
                                                                    data-oid="sa2uof0"
                                                                >
                                                                    {digit}
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>

                                                    {/* 结构标识 */}
                                                    <div
                                                        className="grid grid-cols-4 gap-4 text-center"
                                                        data-oid=".pefet6"
                                                    >
                                                        <div
                                                            className="bg-red-50 p-3 rounded-lg border border-red-200"
                                                            data-oid="yl7a.h3"
                                                        >
                                                            <div
                                                                className="font-semibold text-red-800 mb-1"
                                                                data-oid="t3gtmn-"
                                                            >
                                                                指示符
                                                            </div>
                                                            <div
                                                                className="text-sm text-red-600"
                                                                data-oid="74.l3z9"
                                                            >
                                                                1位
                                                            </div>
                                                            <div
                                                                className="text-xs text-red-500 mt-1"
                                                                data-oid="n5mztcr"
                                                            >
                                                                包装层级
                                                            </div>
                                                        </div>
                                                        <div
                                                            className="bg-green-50 p-3 rounded-lg border border-green-200"
                                                            data-oid=".93atia"
                                                        >
                                                            <div
                                                                className="font-semibold text-green-800 mb-1"
                                                                data-oid="u1loi3z"
                                                            >
                                                                公司前缀
                                                            </div>
                                                            <div
                                                                className="text-sm text-green-600"
                                                                data-oid="f2btqr7"
                                                            >
                                                                7位
                                                            </div>
                                                            <div
                                                                className="text-xs text-green-500 mt-1"
                                                                data-oid=".6dc6g9"
                                                            >
                                                                GS1分配
                                                            </div>
                                                        </div>
                                                        <div
                                                            className="bg-yellow-50 p-3 rounded-lg border border-yellow-200"
                                                            data-oid="n--qd9w"
                                                        >
                                                            <div
                                                                className="font-semibold text-yellow-800 mb-1"
                                                                data-oid="z1i.i.6"
                                                            >
                                                                项目参考
                                                            </div>
                                                            <div
                                                                className="text-sm text-yellow-600"
                                                                data-oid="ug1hy_j"
                                                            >
                                                                5位
                                                            </div>
                                                            <div
                                                                className="text-xs text-yellow-500 mt-1"
                                                                data-oid=":.gdosd"
                                                            >
                                                                企业分配
                                                            </div>
                                                        </div>
                                                        <div
                                                            className="bg-purple-50 p-3 rounded-lg border border-purple-200"
                                                            data-oid="3knr4mt"
                                                        >
                                                            <div
                                                                className="font-semibold text-purple-800 mb-1"
                                                                data-oid="3z.h6n8"
                                                            >
                                                                校验码
                                                            </div>
                                                            <div
                                                                className="text-sm text-purple-600"
                                                                data-oid="fp6h6jo"
                                                            >
                                                                1位
                                                            </div>
                                                            <div
                                                                className="text-xs text-purple-500 mt-1"
                                                                data-oid="u:v:c58"
                                                            >
                                                                MOD 10
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* 详细说明 */}
                                                <div className="space-y-6" data-oid="ygiob32">
                                                    <div
                                                        className="bg-red-50 p-4 rounded-lg border border-red-200"
                                                        data-oid="x2gx:.h"
                                                    >
                                                        <h6
                                                            className="font-semibold text-red-800 mb-2 flex items-center"
                                                            data-oid="n003xre"
                                                        >
                                                            <span
                                                                className="bg-red-200 text-red-800 px-2 py-1 rounded mr-2 text-sm"
                                                                data-oid=":4h:jiw"
                                                            >
                                                                1
                                                            </span>
                                                            指示符（Indicator）
                                                        </h6>
                                                        <div
                                                            className="text-red-700 space-y-2"
                                                            data-oid="1hd8oah"
                                                        >
                                                            <p data-oid="-twqmi5">
                                                                <strong data-oid="-8hr4f:">
                                                                    作用：
                                                                </strong>
                                                                标识不同的包装层级
                                                            </p>
                                                            <p data-oid="e2oztq1">
                                                                <strong data-oid="jjljbwi">
                                                                    取值范围：
                                                                </strong>
                                                                0-9
                                                            </p>
                                                            <div data-oid="5_.qeo-">
                                                                <strong data-oid="cwsbs9g">
                                                                    常用值：
                                                                </strong>
                                                                <ul
                                                                    className="ml-4 mt-1 space-y-1"
                                                                    data-oid="96_6847"
                                                                >
                                                                    <li data-oid="0_2u2r9">
                                                                        •
                                                                        0：基础包装（最小销售单元）
                                                                    </li>
                                                                    <li data-oid="o:q8bc0">
                                                                        • 1：中包装（如10支装）
                                                                    </li>
                                                                    <li data-oid="pd:br31">
                                                                        • 2：外包装（如100支装）
                                                                    </li>
                                                                    <li data-oid=".s25rqx">
                                                                        • 3-9：更大包装层级
                                                                    </li>
                                                                </ul>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div
                                                        className="bg-green-50 p-4 rounded-lg border border-green-200"
                                                        data-oid="73bxsqe"
                                                    >
                                                        <h6
                                                            className="font-semibold text-green-800 mb-2 flex items-center"
                                                            data-oid="2lx:sc6"
                                                        >
                                                            <span
                                                                className="bg-green-200 text-green-800 px-2 py-1 rounded mr-2 text-sm"
                                                                data-oid="cf1ug_f"
                                                            >
                                                                2-8
                                                            </span>
                                                            公司前缀（Company Prefix）
                                                        </h6>
                                                        <div
                                                            className="text-green-700 space-y-2"
                                                            data-oid="_7tlfff"
                                                        >
                                                            <p data-oid=".rdv6b5">
                                                                <strong data-oid="qmnva5h">
                                                                    作用：
                                                                </strong>
                                                                唯一标识企业身份
                                                            </p>
                                                            <p data-oid="c2k.9rl">
                                                                <strong data-oid="0cdatf9">
                                                                    长度：
                                                                </strong>
                                                                7-10位（本例为7位：6901234）
                                                            </p>
                                                            <p data-oid="2g82cki">
                                                                <strong data-oid="hfcy-.n">
                                                                    分配机构：
                                                                </strong>
                                                                中国物品编码中心（GS1 China）
                                                            </p>
                                                            <p data-oid="-lu8_1y">
                                                                <strong data-oid="xcnyvd.">
                                                                    特点：
                                                                </strong>
                                                                全球唯一，一个企业对应一个公司前缀
                                                            </p>
                                                            <div
                                                                className="bg-white p-2 rounded border"
                                                                data-oid="5u_oy7l"
                                                            >
                                                                <strong data-oid="d159eou">
                                                                    申请流程：
                                                                </strong>
                                                                <ol
                                                                    className="ml-4 mt-1 space-y-1"
                                                                    data-oid=".x3ehxp"
                                                                >
                                                                    <li data-oid="hvki.1b">
                                                                        1. 向GS1中国提交申请
                                                                    </li>
                                                                    <li data-oid="q0c3s5x">
                                                                        2. 提供企业资质材料
                                                                    </li>
                                                                    <li data-oid="u97yjz.">
                                                                        3. 缴纳年费
                                                                    </li>
                                                                    <li data-oid="1emieg9">
                                                                        4. 获得公司前缀
                                                                    </li>
                                                                </ol>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div
                                                        className="bg-yellow-50 p-4 rounded-lg border border-yellow-200"
                                                        data-oid="vcov3mj"
                                                    >
                                                        <h6
                                                            className="font-semibold text-yellow-800 mb-2 flex items-center"
                                                            data-oid="9huqeib"
                                                        >
                                                            <span
                                                                className="bg-yellow-200 text-yellow-800 px-2 py-1 rounded mr-2 text-sm"
                                                                data-oid="fah-cck"
                                                            >
                                                                9-13
                                                            </span>
                                                            项目参考（Item Reference）
                                                        </h6>
                                                        <div
                                                            className="text-yellow-700 space-y-2"
                                                            data-oid="b320f86"
                                                        >
                                                            <p data-oid="9sf07:i">
                                                                <strong data-oid="k3z-5yx">
                                                                    作用：
                                                                </strong>
                                                                标识企业内部的具体产品
                                                            </p>
                                                            <p data-oid="5n_:a_k">
                                                                <strong data-oid="ye.dydj">
                                                                    长度：
                                                                </strong>
                                                                3-6位（本例为5位：56789）
                                                            </p>
                                                            <p data-oid="amg5x_4">
                                                                <strong data-oid="qjuk8p4">
                                                                    分配权：
                                                                </strong>
                                                                企业自主分配和管理
                                                            </p>
                                                            <div
                                                                className="bg-white p-2 rounded border"
                                                                data-oid="ziopyyh"
                                                            >
                                                                <strong data-oid="xko8j5v">
                                                                    分配建议：
                                                                </strong>
                                                                <ul
                                                                    className="ml-4 mt-1 space-y-1"
                                                                    data-oid="vl6.372"
                                                                >
                                                                    <li data-oid="7z.:b23">
                                                                        • 按产品类别分段管理
                                                                    </li>
                                                                    <li data-oid="fuhfl:g">
                                                                        • 预留扩展空间
                                                                    </li>
                                                                    <li data-oid="8acfwo1">
                                                                        • 建立内部编码规则
                                                                    </li>
                                                                    <li data-oid="nygqq-o">
                                                                        • 避免重复使用
                                                                    </li>
                                                                </ul>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div
                                                        className="bg-purple-50 p-4 rounded-lg border border-purple-200"
                                                        data-oid="g0_l.sk"
                                                    >
                                                        <h6
                                                            className="font-semibold text-purple-800 mb-2 flex items-center"
                                                            data-oid="501akwv"
                                                        >
                                                            <span
                                                                className="bg-purple-200 text-purple-800 px-2 py-1 rounded mr-2 text-sm"
                                                                data-oid="k729284"
                                                            >
                                                                14
                                                            </span>
                                                            校验码（Check Digit）
                                                        </h6>
                                                        <div
                                                            className="text-purple-700 space-y-2"
                                                            data-oid="eyq7qzl"
                                                        >
                                                            <p data-oid="qkx55gr">
                                                                <strong data-oid="1eg73ee">
                                                                    作用：
                                                                </strong>
                                                                验证GTIN的正确性，防止输入错误
                                                            </p>
                                                            <p data-oid="0802y2c">
                                                                <strong data-oid="sxuzyql">
                                                                    算法：
                                                                </strong>
                                                                MOD 10算法
                                                            </p>
                                                            <div
                                                                className="bg-white p-3 rounded border"
                                                                data-oid="7i4bw3d"
                                                            >
                                                                <p data-oid="mwwt:25">
                                                                    <strong data-oid="lyabxqv">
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
                                                    data-oid="bt6o2q7"
                                                >
                                                    <h6
                                                        className="font-semibold text-blue-800 mb-3"
                                                        data-oid="bar4fzz"
                                                    >
                                                        实际应用示例
                                                    </h6>
                                                    <div className="space-y-3" data-oid="n84k:x_">
                                                        <div
                                                            className="bg-white p-3 rounded border"
                                                            data-oid="ev_a4he"
                                                        >
                                                            <div
                                                                className="font-mono text-lg mb-2"
                                                                data-oid="0qvkt1x"
                                                            >
                                                                06901234567890
                                                            </div>
                                                            <div
                                                                className="grid grid-cols-4 gap-2 text-sm"
                                                                data-oid="th90jy6"
                                                            >
                                                                <div data-oid="-p70co8">
                                                                    <span
                                                                        className="font-semibold"
                                                                        data-oid=".mrxcp6"
                                                                    >
                                                                        0
                                                                    </span>{' '}
                                                                    - 基础包装
                                                                </div>
                                                                <div data-oid="1a4o76e">
                                                                    <span
                                                                        className="font-semibold"
                                                                        data-oid="71u8.a-"
                                                                    >
                                                                        6901234
                                                                    </span>{' '}
                                                                    - 某医疗器械公司
                                                                </div>
                                                                <div data-oid="sh6x:im">
                                                                    <span
                                                                        className="font-semibold"
                                                                        data-oid="m8qv_91"
                                                                    >
                                                                        56789
                                                                    </span>{' '}
                                                                    - 输液器产品
                                                                </div>
                                                                <div data-oid="s8nayii">
                                                                    <span
                                                                        className="font-semibold"
                                                                        data-oid="6u_oqm:"
                                                                    >
                                                                        0
                                                                    </span>{' '}
                                                                    - 校验码
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div
                                                            className="text-sm text-blue-700"
                                                            data-oid="rmc8nsr"
                                                        >
                                                            <strong data-oid="jkm3xm5">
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
                                    data-oid="nw1azne"
                                >
                                    <h2
                                        className="text-3xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-blue-500"
                                        data-oid="7je0ytl"
                                    >
                                        医疗器械UDI-DI编码规则
                                    </h2>

                                    <div className="space-y-8" data-oid="gw-4jg5">
                                        <div data-oid="vxbn_r5">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-4"
                                                data-oid="x76-.jw"
                                            >
                                                基本要求
                                            </h3>
                                            <div
                                                className="grid md:grid-cols-3 gap-4"
                                                data-oid="9c4oi1j"
                                            >
                                                <div
                                                    className="bg-blue-50 p-4 rounded-lg text-center"
                                                    data-oid="87mlhqm"
                                                >
                                                    <div
                                                        className="text-2xl mb-2"
                                                        data-oid="sxl25x."
                                                    >
                                                        🔑
                                                    </div>
                                                    <h4
                                                        className="font-semibold text-blue-800"
                                                        data-oid="rr-xu9p"
                                                    >
                                                        唯一性
                                                    </h4>
                                                    <p
                                                        className="text-sm text-blue-700"
                                                        data-oid="1n99rad"
                                                    >
                                                        每个医疗器械规格型号对应唯一的DI
                                                    </p>
                                                </div>
                                                <div
                                                    className="bg-green-50 p-4 rounded-lg text-center"
                                                    data-oid="5elvn6:"
                                                >
                                                    <div
                                                        className="text-2xl mb-2"
                                                        data-oid="zalsb0v"
                                                    >
                                                        🔒
                                                    </div>
                                                    <h4
                                                        className="font-semibold text-green-800"
                                                        data-oid="z6krkol"
                                                    >
                                                        稳定性
                                                    </h4>
                                                    <p
                                                        className="text-sm text-green-700"
                                                        data-oid="4g8zp_r"
                                                    >
                                                        DI在产品生命周期内保持不变
                                                    </p>
                                                </div>
                                                <div
                                                    className="bg-purple-50 p-4 rounded-lg text-center"
                                                    data-oid="no6i9km"
                                                >
                                                    <div
                                                        className="text-2xl mb-2"
                                                        data-oid="51b733m"
                                                    >
                                                        🌍
                                                    </div>
                                                    <h4
                                                        className="font-semibold text-purple-800"
                                                        data-oid="_kc0kqc"
                                                    >
                                                        全球性
                                                    </h4>
                                                    <p
                                                        className="text-sm text-purple-700"
                                                        data-oid="j4opfap"
                                                    >
                                                        遵循国际标准，确保全球唯一
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        <div data-oid="zu95-ce">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-4"
                                                data-oid="mj81-86"
                                            >
                                                DI编码原则
                                            </h3>

                                            <div className="space-y-6" data-oid="w8v_eru">
                                                <div
                                                    className="bg-gray-50 p-6 rounded-lg"
                                                    data-oid="yx0xc8y"
                                                >
                                                    <h4
                                                        className="font-semibold text-gray-800 mb-3"
                                                        data-oid="cq0314h"
                                                    >
                                                        1. 一个规格型号一个DI
                                                    </h4>
                                                    <ul
                                                        className="text-gray-700 space-y-1"
                                                        data-oid="jfnd84r"
                                                    >
                                                        <li data-oid="ipkugrk">
                                                            •
                                                            不同规格、型号、尺寸的产品必须使用不同的DI
                                                        </li>
                                                        <li data-oid="z.qagts">
                                                            • 相同规格型号的产品使用相同的DI
                                                        </li>
                                                    </ul>
                                                </div>

                                                <div
                                                    className="grid md:grid-cols-2 gap-6"
                                                    data-oid="hk-.ieh"
                                                >
                                                    <div
                                                        className="bg-green-50 p-4 rounded-lg"
                                                        data-oid="29-2dy8"
                                                    >
                                                        <h4
                                                            className="font-semibold text-green-800 mb-3"
                                                            data-oid="tdrd.9o"
                                                        >
                                                            ✅ 影响DI分配的因素
                                                        </h4>
                                                        <ul
                                                            className="text-sm text-green-700 space-y-1"
                                                            data-oid="hlhsci0"
                                                        >
                                                            <li data-oid="bvcweon">• 产品名称</li>
                                                            <li data-oid="k:yy69h">• 规格型号</li>
                                                            <li data-oid="ry_0zn9">• 包装规格</li>
                                                            <li data-oid="fdncwq1">• 灭菌方式</li>
                                                            <li data-oid="1csi468">
                                                                • 使用期限（对于有失效期的产品）
                                                            </li>
                                                        </ul>
                                                    </div>

                                                    <div
                                                        className="bg-red-50 p-4 rounded-lg"
                                                        data-oid="j_oekk0"
                                                    >
                                                        <h4
                                                            className="font-semibold text-red-800 mb-3"
                                                            data-oid="l9ilfen"
                                                        >
                                                            ❌ 不影响DI分配的因素
                                                        </h4>
                                                        <ul
                                                            className="text-sm text-red-700 space-y-1"
                                                            data-oid="xrzgsux"
                                                        >
                                                            <li data-oid="axyuj:y">• 生产批号</li>
                                                            <li data-oid="h8qj654">• 生产日期</li>
                                                            <li data-oid="gqasezx">• 序列号</li>
                                                            <li data-oid="a2_idtj">
                                                                • 生产厂址（同一注册证下）
                                                            </li>
                                                        </ul>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div data-oid="hl_k.od">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-4"
                                                data-oid="_yh-_kg"
                                            >
                                                编码实例
                                            </h3>
                                            <div
                                                className="bg-blue-50 p-6 rounded-lg"
                                                data-oid="8oj8d:l"
                                            >
                                                <h4
                                                    className="font-semibold text-blue-800 mb-4"
                                                    data-oid="k4n8bbr"
                                                >
                                                    示例产品：一次性使用输液器
                                                </h4>
                                                <div className="overflow-x-auto" data-oid="dfkfvlt">
                                                    <table
                                                        className="w-full bg-white rounded border"
                                                        data-oid="cp9k3:e"
                                                    >
                                                        <thead
                                                            className="bg-blue-100"
                                                            data-oid="sfwbn3_"
                                                        >
                                                            <tr data-oid="7te_5tx">
                                                                <th
                                                                    className="px-4 py-2 text-left"
                                                                    data-oid="mkj:tk9"
                                                                >
                                                                    项目
                                                                </th>
                                                                <th
                                                                    className="px-4 py-2 text-left"
                                                                    data-oid="i.:9x.:"
                                                                >
                                                                    值
                                                                </th>
                                                                <th
                                                                    className="px-4 py-2 text-left"
                                                                    data-oid="qvk2m2o"
                                                                >
                                                                    说明
                                                                </th>
                                                            </tr>
                                                        </thead>
                                                        <tbody data-oid="9bryjls">
                                                            <tr
                                                                className="border-t"
                                                                data-oid="6tzri_j"
                                                            >
                                                                <td
                                                                    className="px-4 py-2 font-medium"
                                                                    data-oid="nawr67d"
                                                                >
                                                                    产品名称
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2"
                                                                    data-oid="elqggx:"
                                                                >
                                                                    一次性使用输液器
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 text-gray-600"
                                                                    data-oid="5-s--zs"
                                                                >
                                                                    基本产品名称
                                                                </td>
                                                            </tr>
                                                            <tr
                                                                className="border-t"
                                                                data-oid="_s6u6qm"
                                                            >
                                                                <td
                                                                    className="px-4 py-2 font-medium"
                                                                    data-oid="91_3wdj"
                                                                >
                                                                    规格
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2"
                                                                    data-oid="ck5vh_f"
                                                                >
                                                                    成人型
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 text-gray-600"
                                                                    data-oid="mu30wuf"
                                                                >
                                                                    规格信息
                                                                </td>
                                                            </tr>
                                                            <tr
                                                                className="border-t"
                                                                data-oid="dt7s3.e"
                                                            >
                                                                <td
                                                                    className="px-4 py-2 font-medium"
                                                                    data-oid="9wy3jfo"
                                                                >
                                                                    型号
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2"
                                                                    data-oid="sszypmv"
                                                                >
                                                                    SL-001
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 text-gray-600"
                                                                    data-oid="v:68.w3"
                                                                >
                                                                    型号信息
                                                                </td>
                                                            </tr>
                                                            <tr
                                                                className="border-t"
                                                                data-oid="d-q0z3g"
                                                            >
                                                                <td
                                                                    className="px-4 py-2 font-medium"
                                                                    data-oid="6c15s-6"
                                                                >
                                                                    包装
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2"
                                                                    data-oid="9whkqyb"
                                                                >
                                                                    单支装
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 text-gray-600"
                                                                    data-oid="64.kfhs"
                                                                >
                                                                    包装规格
                                                                </td>
                                                            </tr>
                                                            <tr
                                                                className="border-t bg-yellow-50"
                                                                data-oid="01m9dwq"
                                                            >
                                                                <td
                                                                    className="px-4 py-2 font-medium"
                                                                    data-oid="fz:sql3"
                                                                >
                                                                    DI
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 font-mono"
                                                                    data-oid="kxm:7qy"
                                                                >
                                                                    06901234567890
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 text-gray-600"
                                                                    data-oid="m7xlou6"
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
                                <section id="赋码操作步骤" className="mb-12" data-oid=":cy0a63">
                                    <h2
                                        className="text-3xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-blue-500"
                                        data-oid="3v494:s"
                                    >
                                        赋码操作步骤
                                    </h2>

                                    <div className="space-y-8" data-oid=".:zm5qh">
                                        <div data-oid="2gmd529">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-4"
                                                data-oid="5u587ts"
                                            >
                                                步骤一：准备工作
                                            </h3>

                                            <div
                                                className="grid md:grid-cols-2 gap-6"
                                                data-oid="6cs383k"
                                            >
                                                <div
                                                    className="bg-blue-50 p-6 rounded-lg"
                                                    data-oid="7p27bct"
                                                >
                                                    <h4
                                                        className="font-semibold text-blue-800 mb-3"
                                                        data-oid=":lrfv_8"
                                                    >
                                                        1.1 获取GS1公司前缀
                                                    </h4>
                                                    <div
                                                        className="bg-white p-4 rounded border text-sm"
                                                        data-oid=":5.hbhe"
                                                    >
                                                        <p
                                                            className="font-medium mb-2"
                                                            data-oid="_vsfe0c"
                                                        >
                                                            联系方式：
                                                        </p>
                                                        <ul
                                                            className="space-y-1 text-gray-700"
                                                            data-oid="jh5ml-4"
                                                        >
                                                            <li data-oid="p:4bs2g">
                                                                • 中国物品编码中心
                                                            </li>
                                                            <li data-oid="w:p8460">
                                                                • 网址：www.gs1cn.org
                                                            </li>
                                                            <li data-oid="0:9r:eu">
                                                                • 电话：010-84295058
                                                            </li>
                                                        </ul>
                                                    </div>
                                                </div>

                                                <div
                                                    className="bg-green-50 p-6 rounded-lg"
                                                    data-oid="2a0l6xc"
                                                >
                                                    <h4
                                                        className="font-semibold text-green-800 mb-3"
                                                        data-oid="d6q7jx6"
                                                    >
                                                        1.2 产品信息整理
                                                    </h4>
                                                    <div
                                                        className="bg-white p-4 rounded border text-sm"
                                                        data-oid="a1vdial"
                                                    >
                                                        <p
                                                            className="font-medium mb-2"
                                                            data-oid="6mid50a"
                                                        >
                                                            产品基本信息：
                                                        </p>
                                                        <ul
                                                            className="space-y-1 text-gray-700"
                                                            data-oid="1xsxd25"
                                                        >
                                                            <li data-oid="e-hsqfg">☐ 产品名称</li>
                                                            <li data-oid="20mr0br">☐ 注册证号</li>
                                                            <li data-oid="g-c6ofb">
                                                                ☐ 技术要求编号
                                                            </li>
                                                            <li data-oid="3t29sgw">
                                                                ☐ 规格型号列表
                                                            </li>
                                                            <li data-oid="prf8b6p">☐ 包装信息</li>
                                                            <li data-oid="t7qpv8-">☐ 灭菌方式</li>
                                                            <li data-oid="m:90cco">☐ 使用期限</li>
                                                        </ul>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div data-oid="_9fcu3-">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-4"
                                                data-oid="j9rsu7c"
                                            >
                                                步骤二：DI编码分配
                                            </h3>

                                            <div className="space-y-6" data-oid="i35j.k9">
                                                <div data-oid="g:jy9ku">
                                                    <h4
                                                        className="font-semibold text-gray-800 mb-3"
                                                        data-oid="kt:tt61"
                                                    >
                                                        2.1 确定编码策略
                                                    </h4>
                                                    <div
                                                        className="grid md:grid-cols-2 gap-4"
                                                        data-oid="_cfg2xt"
                                                    >
                                                        <div
                                                            className="bg-blue-50 p-4 rounded-lg"
                                                            data-oid="gta--h."
                                                        >
                                                            <h5
                                                                className="font-semibold text-blue-800 mb-2"
                                                                data-oid="udlh4ml"
                                                            >
                                                                方案A：按产品系列编码
                                                            </h5>
                                                            <ul
                                                                className="text-sm text-blue-700 space-y-1"
                                                                data-oid="ky9lbma"
                                                            >
                                                                <li data-oid="9b:i-4v">
                                                                    • 适用于产品种类较少的企业
                                                                </li>
                                                                <li data-oid="wyp76pk">
                                                                    • 编码简单，易于管理
                                                                </li>
                                                            </ul>
                                                        </div>
                                                        <div
                                                            className="bg-green-50 p-4 rounded-lg"
                                                            data-oid="n1d-.aw"
                                                        >
                                                            <h5
                                                                className="font-semibold text-green-800 mb-2"
                                                                data-oid="1oqyikp"
                                                            >
                                                                方案B：按产品类别编码
                                                            </h5>
                                                            <ul
                                                                className="text-sm text-green-700 space-y-1"
                                                                data-oid="s2:0w-4"
                                                            >
                                                                <li data-oid="x.y4j89">
                                                                    • 适用于产品种类较多的企业
                                                                </li>
                                                                <li data-oid="p0_d9mg">
                                                                    • 便于分类管理
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div data-oid="bv-yjqx">
                                                    <h4
                                                        className="font-semibold text-gray-800 mb-3"
                                                        data-oid="c5zr_pc"
                                                    >
                                                        2.2 编码分配流程
                                                    </h4>
                                                    <div
                                                        className="bg-gray-50 p-6 rounded-lg"
                                                        data-oid="0logr23"
                                                    >
                                                        <div
                                                            className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-7 gap-4"
                                                            data-oid=".d0jv.p"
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
                                                                    data-oid="p8me8if"
                                                                >
                                                                    <div
                                                                        className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center mx-auto mb-2 text-sm font-bold"
                                                                        data-oid="7.ht7jx"
                                                                    >
                                                                        {index + 1}
                                                                    </div>
                                                                    <p
                                                                        className="text-xs text-gray-700"
                                                                        data-oid="7jfpypy"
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

                                        <div data-oid="wqu3-ne">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-4"
                                                data-oid="aofn_pj"
                                            >
                                                步骤三：PI编码规则
                                            </h3>

                                            <div
                                                className="grid md:grid-cols-2 gap-6"
                                                data-oid="jc07-xu"
                                            >
                                                <div className="space-y-4" data-oid="y.7n9pp">
                                                    <div
                                                        className="bg-blue-50 p-4 rounded-lg"
                                                        data-oid="0o:5-i_"
                                                    >
                                                        <h4
                                                            className="font-semibold text-blue-800 mb-2"
                                                            data-oid="t0ile0s"
                                                        >
                                                            批号编码(AI: 10)
                                                        </h4>
                                                        <div
                                                            className="bg-white p-3 rounded border font-mono text-sm"
                                                            data-oid="n9:qlw6"
                                                        >
                                                            <p data-oid="dl9u11:">格式：(10)批号</p>
                                                            <p data-oid="6fxca48">
                                                                示例：(10)20250115A
                                                            </p>
                                                        </div>
                                                        <ul
                                                            className="text-sm text-blue-700 mt-2 space-y-1"
                                                            data-oid="bknnea9"
                                                        >
                                                            <li data-oid="z0op.s_">
                                                                • 最多20个字符
                                                            </li>
                                                            <li data-oid="7g12vo-">
                                                                • 可含字母、数字
                                                            </li>
                                                            <li data-oid="zd7lbut">
                                                                • 企业内部唯一
                                                            </li>
                                                        </ul>
                                                    </div>

                                                    <div
                                                        className="bg-green-50 p-4 rounded-lg"
                                                        data-oid="i:7nayn"
                                                    >
                                                        <h4
                                                            className="font-semibold text-green-800 mb-2"
                                                            data-oid="4n1fnwj"
                                                        >
                                                            序列号编码(AI: 21)
                                                        </h4>
                                                        <div
                                                            className="bg-white p-3 rounded border font-mono text-sm"
                                                            data-oid="qi3f91w"
                                                        >
                                                            <p data-oid="2mrcv5w">
                                                                格式：(21)序列号
                                                            </p>
                                                            <p data-oid="d5rbxa.">
                                                                示例：(21)ABC123456789
                                                            </p>
                                                        </div>
                                                        <ul
                                                            className="text-sm text-green-700 mt-2 space-y-1"
                                                            data-oid="8p25lei"
                                                        >
                                                            <li data-oid="btnyspa">
                                                                • 最多20个字符
                                                            </li>
                                                            <li data-oid="x:u:jc2">
                                                                • 同一DI下唯一
                                                            </li>
                                                            <li data-oid="ji6cg5s">
                                                                • 可含字母、数字、特殊字符
                                                            </li>
                                                        </ul>
                                                    </div>
                                                </div>

                                                <div className="space-y-4" data-oid="z8ecf1m">
                                                    <div
                                                        className="bg-yellow-50 p-4 rounded-lg"
                                                        data-oid="xsulrgq"
                                                    >
                                                        <h4
                                                            className="font-semibold text-yellow-800 mb-2"
                                                            data-oid="8dbwihe"
                                                        >
                                                            生产日期编码(AI: 11)
                                                        </h4>
                                                        <div
                                                            className="bg-white p-3 rounded border font-mono text-sm"
                                                            data-oid="mc.ht08"
                                                        >
                                                            <p data-oid="em012gd">
                                                                格式：(11)YYMMDD
                                                            </p>
                                                            <p data-oid="kh7k5ch">
                                                                示例：(11)250115
                                                            </p>
                                                        </div>
                                                        <p
                                                            className="text-sm text-yellow-700 mt-2"
                                                            data-oid="k9ry9-m"
                                                        >
                                                            说明：表示2025年1月15日
                                                        </p>
                                                    </div>

                                                    <div
                                                        className="bg-red-50 p-4 rounded-lg"
                                                        data-oid="yk8271u"
                                                    >
                                                        <h4
                                                            className="font-semibold text-red-800 mb-2"
                                                            data-oid="f0njp1h"
                                                        >
                                                            失效日期编码(AI: 17)
                                                        </h4>
                                                        <div
                                                            className="bg-white p-3 rounded border font-mono text-sm"
                                                            data-oid="axuke97"
                                                        >
                                                            <p data-oid="ogol1io">
                                                                格式：(17)YYMMDD
                                                            </p>
                                                            <p data-oid="d2bb6v5">
                                                                示例：(17)280115
                                                            </p>
                                                        </div>
                                                        <p
                                                            className="text-sm text-red-700 mt-2"
                                                            data-oid="8vk_l3i"
                                                        >
                                                            说明：表示2028年1月15日
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div data-oid="j4fek5w">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-4"
                                                data-oid="qz.9-tk"
                                            >
                                                步骤四：完整UDI构建
                                            </h3>

                                            <div
                                                className="bg-gray-50 p-6 rounded-lg"
                                                data-oid="l::7jvh"
                                            >
                                                <div className="mb-4" data-oid="l.u301q">
                                                    <h4
                                                        className="font-semibold text-gray-800 mb-2"
                                                        data-oid="lc-n735"
                                                    >
                                                        UDI组成
                                                    </h4>
                                                    <div
                                                        className="bg-white p-4 rounded border"
                                                        data-oid="q9d4egb"
                                                    >
                                                        <p
                                                            className="font-mono text-lg mb-2"
                                                            data-oid="ny4.hyz"
                                                        >
                                                            UDI = DI + PI
                                                        </p>
                                                        <ul
                                                            className="text-sm text-gray-700 space-y-1"
                                                            data-oid="ec:dtug"
                                                        >
                                                            <li data-oid="ay35lu-">
                                                                <strong data-oid="roccdq.">
                                                                    DI：
                                                                </strong>
                                                                设备标识符（必需）
                                                            </li>
                                                            <li data-oid="c4_izml">
                                                                <strong data-oid="g3pvaoh">
                                                                    PI：
                                                                </strong>
                                                                生产标识符（根据产品类型可选）
                                                            </li>
                                                        </ul>
                                                    </div>
                                                </div>

                                                <div data-oid="rp8fa6i">
                                                    <h4
                                                        className="font-semibold text-gray-800 mb-2"
                                                        data-oid="82k_.sm"
                                                    >
                                                        UDI示例
                                                    </h4>
                                                    <div
                                                        className="bg-white p-4 rounded border"
                                                        data-oid="2d6a8i3"
                                                    >
                                                        <div
                                                            className="font-mono text-sm mb-4 p-3 bg-blue-50 rounded"
                                                            data-oid="2uhuy1k"
                                                        >
                                                            (01)06901234567890(11)250115(17)280115(10)LOT001(21)SN123456
                                                        </div>
                                                        <div
                                                            className="text-sm space-y-1"
                                                            data-oid="7.dtd6o"
                                                        >
                                                            <p data-oid="a4tbdue">
                                                                <span
                                                                    className="font-mono bg-blue-100 px-1 rounded"
                                                                    data-oid="ug-3hv7"
                                                                >
                                                                    (01)06901234567890
                                                                </span>{' '}
                                                                ← DI部分
                                                            </p>
                                                            <p data-oid="vp0r.ma">
                                                                <span
                                                                    className="font-mono bg-yellow-100 px-1 rounded"
                                                                    data-oid="pdbgxt_"
                                                                >
                                                                    (11)250115
                                                                </span>{' '}
                                                                ← 生产日期：2025年1月15日
                                                            </p>
                                                            <p data-oid="4pg8t.:">
                                                                <span
                                                                    className="font-mono bg-red-100 px-1 rounded"
                                                                    data-oid="nle7zgs"
                                                                >
                                                                    (17)280115
                                                                </span>{' '}
                                                                ← 失效日期：2028年1月15日
                                                            </p>
                                                            <p data-oid="n3vg3ol">
                                                                <span
                                                                    className="font-mono bg-green-100 px-1 rounded"
                                                                    data-oid="d0zihu2"
                                                                >
                                                                    (10)LOT001
                                                                </span>{' '}
                                                                ← 批号：LOT001
                                                            </p>
                                                            <p data-oid="q:2:k85">
                                                                <span
                                                                    className="font-mono bg-purple-100 px-1 rounded"
                                                                    data-oid="w-hfoos"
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
                                <section id="编码验证方法" className="mb-12" data-oid="mrnwta9">
                                    <h2
                                        className="text-3xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-blue-500"
                                        data-oid="tn1c3iw"
                                    >
                                        编码验证方法
                                    </h2>

                                    <div className="space-y-8" data-oid="ckvydcz">
                                        <div data-oid=".v5n3lb">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-4"
                                                data-oid="k.ajhjf"
                                            >
                                                验证工具
                                            </h3>

                                            <div
                                                className="grid md:grid-cols-2 gap-6"
                                                data-oid="tuwrvsg"
                                            >
                                                <div
                                                    className="bg-blue-50 p-6 rounded-lg"
                                                    data-oid=":5me3gv"
                                                >
                                                    <h4
                                                        className="font-semibold text-blue-800 mb-3"
                                                        data-oid="5cnxv7w"
                                                    >
                                                        1. 在线验证工具
                                                    </h4>
                                                    <div
                                                        className="bg-white p-4 rounded border"
                                                        data-oid="biu8edw"
                                                    >
                                                        <p
                                                            className="font-medium mb-2"
                                                            data-oid="ay5840-"
                                                        >
                                                            GS1中国官方验证：
                                                        </p>
                                                        <p
                                                            className="text-sm text-gray-700 mb-3"
                                                            data-oid="h9.hmd_"
                                                        >
                                                            网址：www.gs1cn.org/service/check_gtin.jsp
                                                        </p>
                                                        <div className="text-sm" data-oid="ueuqb97">
                                                            <p
                                                                className="font-medium mb-1"
                                                                data-oid="j_q9wx9"
                                                            >
                                                                功能：
                                                            </p>
                                                            <ul
                                                                className="text-gray-700 space-y-1"
                                                                data-oid="9wt7:f."
                                                            >
                                                                <li data-oid="7jv1m8o">
                                                                    • GTIN格式检查
                                                                </li>
                                                                <li data-oid="3kvm6by">
                                                                    • 校验码验证
                                                                </li>
                                                                <li data-oid="lzdkiof">
                                                                    • 编码有效性确认
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div
                                                    className="bg-green-50 p-6 rounded-lg"
                                                    data-oid="ef8.5:a"
                                                >
                                                    <h4
                                                        className="font-semibold text-green-800 mb-3"
                                                        data-oid="c_i9ovd"
                                                    >
                                                        2. 软件验证工具
                                                    </h4>
                                                    <ul
                                                        className="text-sm text-green-700 space-y-2"
                                                        data-oid="rp1yeqs"
                                                    >
                                                        <li data-oid="uv4.yrn">
                                                            • GS1条码验证软件
                                                        </li>
                                                        <li data-oid="qh5spop">
                                                            • 第三方编码验证工具
                                                        </li>
                                                        <li data-oid="3agk51u">
                                                            • 企业内部验证系统
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>

                                        <div data-oid="qn49_2s">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-4"
                                                data-oid="0tmd1xx"
                                            >
                                                验证步骤
                                            </h3>

                                            <div className="space-y-4" data-oid="65daa01">
                                                <div
                                                    className="bg-blue-50 p-4 rounded-lg"
                                                    data-oid="ixcoj.f"
                                                >
                                                    <h4
                                                        className="font-semibold text-blue-800 mb-2"
                                                        data-oid="a31z759"
                                                    >
                                                        第一步：格式验证
                                                    </h4>
                                                    <p className="text-blue-700" data-oid="7n0prhq">
                                                        验证GTIN是否为14位数字格式
                                                    </p>
                                                </div>

                                                <div
                                                    className="bg-green-50 p-4 rounded-lg"
                                                    data-oid="ec4f:wx"
                                                >
                                                    <h4
                                                        className="font-semibold text-green-800 mb-2"
                                                        data-oid="ohqi:py"
                                                    >
                                                        第二步：校验码验证
                                                    </h4>
                                                    <p
                                                        className="text-green-700"
                                                        data-oid="l_f77pu"
                                                    >
                                                        使用MOD 10算法验证校验码是否正确
                                                    </p>
                                                </div>

                                                <div
                                                    className="bg-yellow-50 p-4 rounded-lg"
                                                    data-oid="g7.5jcp"
                                                >
                                                    <h4
                                                        className="font-semibold text-yellow-800 mb-2"
                                                        data-oid="slh1-2y"
                                                    >
                                                        第三步：业务规则验证
                                                    </h4>
                                                    <ul
                                                        className="text-yellow-700 space-y-1"
                                                        data-oid="cqxyfot"
                                                    >
                                                        <li data-oid="h-f91cf">• 公司前缀有效性</li>
                                                        <li data-oid="uhzu-fr">• 产品信息一致性</li>
                                                        <li data-oid="00f86_0">
                                                            • 编码使用权限确认
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                {/* 常见问题解答 */}
                                <section id="常见问题解答" className="mb-12" data-oid="be4tmx2">
                                    <h2
                                        className="text-3xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-blue-500"
                                        data-oid=":mii9ti"
                                    >
                                        常见问题解答
                                    </h2>

                                    <div className="space-y-6" data-oid="p_vxw5b">
                                        {[
                                            {
                                                q: '如何确定一个产品是否需要分配新的DI？',
                                                a: (
                                                    <div className="space-y-4" data-oid="5x367ps">
                                                        <div
                                                            className="grid md:grid-cols-2 gap-4"
                                                            data-oid="6nbrxmq"
                                                        >
                                                            <div
                                                                className="bg-green-50 p-4 rounded-lg"
                                                                data-oid="c-bo7k4"
                                                            >
                                                                <h5
                                                                    className="font-semibold text-green-800 mb-2"
                                                                    data-oid="cmiufp3"
                                                                >
                                                                    ✅ 需要新DI的情况：
                                                                </h5>
                                                                <ul
                                                                    className="text-sm text-green-700 space-y-1"
                                                                    data-oid="2q_8.9j"
                                                                >
                                                                    <li data-oid="xbesidd">
                                                                        • 产品规格型号不同
                                                                    </li>
                                                                    <li data-oid="ps-a45z">
                                                                        • 包装规格发生变化
                                                                    </li>
                                                                    <li data-oid="ovf5fyj">
                                                                        • 灭菌方式改变
                                                                    </li>
                                                                    <li data-oid="zqg5l41">
                                                                        •
                                                                        使用期限类型变化（从无期限变为有期限）
                                                                    </li>
                                                                </ul>
                                                            </div>
                                                            <div
                                                                className="bg-red-50 p-4 rounded-lg"
                                                                data-oid="e--_s:9"
                                                            >
                                                                <h5
                                                                    className="font-semibold text-red-800 mb-2"
                                                                    data-oid="vwcz876"
                                                                >
                                                                    ❌ 不需要新DI的情况：
                                                                </h5>
                                                                <ul
                                                                    className="text-sm text-red-700 space-y-1"
                                                                    data-oid="6c6a9g2"
                                                                >
                                                                    <li data-oid="yye1p5l">
                                                                        • 仅生产批号不同
                                                                    </li>
                                                                    <li data-oid="73u7c3.">
                                                                        • 仅生产日期不同
                                                                    </li>
                                                                    <li data-oid=":oi9gb4">
                                                                        • 仅序列号不同
                                                                    </li>
                                                                    <li data-oid="x_ckehc">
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
                                                    <div className="space-y-4" data-oid="a0l85w3">
                                                        <p
                                                            className="text-gray-700"
                                                            data-oid="chr6a2a"
                                                        >
                                                            不同包装层级需要不同的GTIN：
                                                        </p>
                                                        <div
                                                            className="bg-white p-4 rounded border"
                                                            data-oid="tb50xqi"
                                                        >
                                                            <div
                                                                className="space-y-2 font-mono text-sm"
                                                                data-oid="6_l73t1"
                                                            >
                                                                <p data-oid="bej:kg1">
                                                                    单支装输液器：
                                                                </p>
                                                                <p
                                                                    className="ml-4 text-blue-600"
                                                                    data-oid="v7aha12"
                                                                >
                                                                    DI: (01)06901234567890
                                                                </p>
                                                                <p data-oid="_u517il">
                                                                    10支装（中包装）：
                                                                </p>
                                                                <p
                                                                    className="ml-4 text-green-600"
                                                                    data-oid="sta-ee8"
                                                                >
                                                                    DI: (01)16901234567899
                                                                </p>
                                                                <p data-oid="8i4kqv9">
                                                                    100支装（外包装）：
                                                                </p>
                                                                <p
                                                                    className="ml-4 text-purple-600"
                                                                    data-oid="fdcu4pn"
                                                                >
                                                                    DI: (01)26901234567898
                                                                </p>
                                                            </div>
                                                        </div>
                                                        <div
                                                            className="bg-yellow-50 p-3 rounded"
                                                            data-oid="bk.qw99"
                                                        >
                                                            <p
                                                                className="text-sm text-yellow-800"
                                                                data-oid="kzxd6g5"
                                                            >
                                                                <strong data-oid="o65_p.v">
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
                                                data-oid="lni0udw"
                                            >
                                                <h4
                                                    className="text-lg font-semibold text-gray-800 mb-4"
                                                    data-oid="q_oa:nz"
                                                >
                                                    Q{index + 1}: {faq.q}
                                                </h4>
                                                <div className="text-gray-700" data-oid="1q1la6b">
                                                    <strong data-oid="dy-74:o">
                                                        A{index + 1}：
                                                    </strong>
                                                    <div className="mt-2" data-oid="1f7f-a:">
                                                        {faq.a}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </section>

                                {/* 实际案例分析 */}
                                <section id="实际案例分析" className="mb-12" data-oid="n718ba-">
                                    <h2
                                        className="text-3xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-blue-500"
                                        data-oid="zz:dkt5"
                                    >
                                        实际案例分析
                                    </h2>

                                    <div className="space-y-8" data-oid="5i_6m.4">
                                        <div
                                            className="bg-blue-50 p-6 rounded-lg"
                                            data-oid="ay-gzcb"
                                        >
                                            <h3
                                                className="text-xl font-semibold text-blue-800 mb-4"
                                                data-oid="k.yz1ay"
                                            >
                                                案例一：一次性使用注射器
                                            </h3>

                                            <div className="space-y-4" data-oid="o:hso-m">
                                                <div
                                                    className="bg-white p-4 rounded border"
                                                    data-oid=".x-vy5u"
                                                >
                                                    <h4
                                                        className="font-semibold mb-2"
                                                        data-oid="6wbrgs5"
                                                    >
                                                        产品信息：
                                                    </h4>
                                                    <ul
                                                        className="text-sm text-gray-700 space-y-1"
                                                        data-oid="c34sj4z"
                                                    >
                                                        <li data-oid="02ljrp-">
                                                            • 产品名称：一次性使用无菌注射器
                                                        </li>
                                                        <li data-oid="ui8rtk5">
                                                            • 规格：1ml、2ml、5ml、10ml
                                                        </li>
                                                        <li data-oid="_g.lfyn">
                                                            • 包装：单支装、100支装
                                                        </li>
                                                        <li data-oid="e78_m4p">
                                                            • 灭菌方式：环氧乙烷灭菌
                                                        </li>
                                                    </ul>
                                                </div>

                                                <div
                                                    className="bg-white rounded border overflow-x-auto"
                                                    data-oid="e033dha"
                                                >
                                                    <table className="w-full" data-oid="xevv3b_">
                                                        <thead
                                                            className="bg-blue-100"
                                                            data-oid="5zbmcpc"
                                                        >
                                                            <tr data-oid="cv5i_y7">
                                                                <th
                                                                    className="px-4 py-2 text-left"
                                                                    data-oid="owe4g84"
                                                                >
                                                                    规格
                                                                </th>
                                                                <th
                                                                    className="px-4 py-2 text-left"
                                                                    data-oid="s1qrw7l"
                                                                >
                                                                    包装
                                                                </th>
                                                                <th
                                                                    className="px-4 py-2 text-left"
                                                                    data-oid="::d3y3."
                                                                >
                                                                    DI
                                                                </th>
                                                                <th
                                                                    className="px-4 py-2 text-left"
                                                                    data-oid="ssi42n5"
                                                                >
                                                                    说明
                                                                </th>
                                                            </tr>
                                                        </thead>
                                                        <tbody
                                                            className="text-sm"
                                                            data-oid="lqpc:xs"
                                                        >
                                                            <tr
                                                                className="border-t"
                                                                data-oid="wwdt32g"
                                                            >
                                                                <td
                                                                    className="px-4 py-2"
                                                                    data-oid="yti2l51"
                                                                >
                                                                    1ml
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2"
                                                                    data-oid="tphzvmj"
                                                                >
                                                                    单支装
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 font-mono"
                                                                    data-oid="pa0sl45"
                                                                >
                                                                    (01)06901234567890
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 text-gray-600"
                                                                    data-oid="5_:0gys"
                                                                >
                                                                    基础编码
                                                                </td>
                                                            </tr>
                                                            <tr
                                                                className="border-t"
                                                                data-oid="kk15tfz"
                                                            >
                                                                <td
                                                                    className="px-4 py-2"
                                                                    data-oid="ib3cyj6"
                                                                >
                                                                    1ml
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2"
                                                                    data-oid="3qfhf6x"
                                                                >
                                                                    100支装
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 font-mono"
                                                                    data-oid="gp8v8na"
                                                                >
                                                                    (01)16901234567897
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 text-gray-600"
                                                                    data-oid=":2oo1_y"
                                                                >
                                                                    指示符变为1
                                                                </td>
                                                            </tr>
                                                            <tr
                                                                className="border-t"
                                                                data-oid="c1_g1v1"
                                                            >
                                                                <td
                                                                    className="px-4 py-2"
                                                                    data-oid="7:f79sb"
                                                                >
                                                                    2ml
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2"
                                                                    data-oid=":w5eskp"
                                                                >
                                                                    单支装
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 font-mono"
                                                                    data-oid="lr-vizp"
                                                                >
                                                                    (01)06901234567906
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 text-gray-600"
                                                                    data-oid="k_mh95e"
                                                                >
                                                                    项目参考号+1
                                                                </td>
                                                            </tr>
                                                            <tr
                                                                className="border-t"
                                                                data-oid="s7sw7bm"
                                                            >
                                                                <td
                                                                    className="px-4 py-2"
                                                                    data-oid="o73fagx"
                                                                >
                                                                    5ml
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2"
                                                                    data-oid="-1jicra"
                                                                >
                                                                    单支装
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 font-mono"
                                                                    data-oid="ot5:a_4"
                                                                >
                                                                    (01)06901234567913
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 text-gray-600"
                                                                    data-oid="buqpro9"
                                                                >
                                                                    项目参考号+2
                                                                </td>
                                                            </tr>
                                                        </tbody>
                                                    </table>
                                                </div>

                                                <div
                                                    className="bg-white p-4 rounded border"
                                                    data-oid="eyt5gu5"
                                                >
                                                    <h4
                                                        className="font-semibold mb-2"
                                                        data-oid=".8xnzft"
                                                    >
                                                        完整UDI示例：
                                                    </h4>
                                                    <div
                                                        className="text-sm space-y-2"
                                                        data-oid=".zahj3a"
                                                    >
                                                        <p data-oid="s6lsgg9">
                                                            产品：1ml注射器，单支装
                                                        </p>
                                                        <p data-oid="hha.uea">批号：LOT20250115</p>
                                                        <p data-oid="ek-f:nl">
                                                            生产日期：2025年1月15日
                                                        </p>
                                                        <p data-oid="gcx43yj">
                                                            失效日期：2028年1月15日
                                                        </p>
                                                        <div
                                                            className="bg-gray-100 p-3 rounded font-mono"
                                                            data-oid="qmxfo1p"
                                                        >
                                                            (01)06901234567890(11)250115(17)280115(10)LOT20250115
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div
                                            className="bg-green-50 p-6 rounded-lg"
                                            data-oid="-7fdzc0"
                                        >
                                            <h3
                                                className="text-xl font-semibold text-green-800 mb-4"
                                                data-oid="zf48is7"
                                            >
                                                案例二：心脏起搏器（植入性器械）
                                            </h3>

                                            <div className="space-y-4" data-oid="s5fzl18">
                                                <div
                                                    className="bg-white p-4 rounded border"
                                                    data-oid="yxsa4q-"
                                                >
                                                    <h4
                                                        className="font-semibold mb-2"
                                                        data-oid="4xr:ljp"
                                                    >
                                                        产品信息：
                                                    </h4>
                                                    <ul
                                                        className="text-sm text-gray-700 space-y-1"
                                                        data-oid="h-hst8b"
                                                    >
                                                        <li data-oid="1q2xkvm">
                                                            • 产品名称：植入式心脏起搏器
                                                        </li>
                                                        <li data-oid="iriw7d-">
                                                            • 型号：PM-2024-A
                                                        </li>
                                                        <li data-oid="t_m821n">
                                                            • 类别：III类植入性器械
                                                        </li>
                                                        <li data-oid="1j64x7g">
                                                            • 要求：必须有序列号
                                                        </li>
                                                    </ul>
                                                </div>

                                                <div
                                                    className="bg-white p-4 rounded border"
                                                    data-oid="uoolcjl"
                                                >
                                                    <h4
                                                        className="font-semibold mb-2"
                                                        data-oid="ohq2wki"
                                                    >
                                                        编码方案：
                                                    </h4>
                                                    <div
                                                        className="bg-gray-100 p-3 rounded font-mono text-sm"
                                                        data-oid="wenl:tp"
                                                    >
                                                        <p data-oid="5tfy_g-">
                                                            DI：(01)06901234568001
                                                        </p>
                                                        <p data-oid="kp5b:4b">
                                                            PI：(11)250115(17)321231(10)BATCH001(21)SN2025010001
                                                        </p>
                                                    </div>
                                                    <div
                                                        className="mt-3 text-sm space-y-1"
                                                        data-oid="0jvv8h7"
                                                    >
                                                        <p data-oid="tlheujq">
                                                            • 生产日期：2025年1月15日
                                                        </p>
                                                        <p data-oid="a9nensn">
                                                            • 失效日期：2032年12月31日（7年有效期）
                                                        </p>
                                                        <p data-oid="g-nrhiq">• 批号：BATCH001</p>
                                                        <p data-oid="_b_7_fj">
                                                            • 序列号：SN2025010001（必需）
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                {/* 附录 */}
                                <section id="附录" className="mb-12" data-oid="w2f9kod">
                                    <h2
                                        className="text-3xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-blue-500"
                                        data-oid="o5t3prd"
                                    >
                                        附录
                                    </h2>

                                    <div className="space-y-8" data-oid="-40_v.2">
                                        <div data-oid="p7pinm-">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-4"
                                                data-oid="oof_8w_"
                                            >
                                                附录A：GS1应用标识符清单
                                            </h3>
                                            <div
                                                className="bg-white rounded border overflow-x-auto"
                                                data-oid="fe71o53"
                                            >
                                                <table className="w-full" data-oid="0q9icmm">
                                                    <thead
                                                        className="bg-gray-100"
                                                        data-oid="9peli1s"
                                                    >
                                                        <tr data-oid="4cdttrk">
                                                            <th
                                                                className="px-4 py-2 text-left"
                                                                data-oid="z2.d4d8"
                                                            >
                                                                AI
                                                            </th>
                                                            <th
                                                                className="px-4 py-2 text-left"
                                                                data-oid="8kh7c51"
                                                            >
                                                                名称
                                                            </th>
                                                            <th
                                                                className="px-4 py-2 text-left"
                                                                data-oid="1d35vlr"
                                                            >
                                                                数据格式
                                                            </th>
                                                            <th
                                                                className="px-4 py-2 text-left"
                                                                data-oid="3xn79:z"
                                                            >
                                                                长度
                                                            </th>
                                                            <th
                                                                className="px-4 py-2 text-left"
                                                                data-oid="4s151ql"
                                                            >
                                                                说明
                                                            </th>
                                                        </tr>
                                                    </thead>
                                                    <tbody className="text-sm" data-oid="3wrr1ip">
                                                        <tr className="border-t" data-oid="w76u-1k">
                                                            <td
                                                                className="px-4 py-2 font-mono"
                                                                data-oid=".n6laqb"
                                                            >
                                                                00
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="1:m0moq"
                                                            >
                                                                SSCC
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="9uq2tt5"
                                                            >
                                                                n18
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="opjz4su"
                                                            >
                                                                固定18位
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="mjln:zp"
                                                            >
                                                                系列货运包装箱代码
                                                            </td>
                                                        </tr>
                                                        <tr className="border-t" data-oid="u3i-8oa">
                                                            <td
                                                                className="px-4 py-2 font-mono"
                                                                data-oid="9ga7t15"
                                                            >
                                                                01
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="9r-jqof"
                                                            >
                                                                GTIN
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="rolrise"
                                                            >
                                                                n14
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="3_yh8l6"
                                                            >
                                                                固定14位
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="vol5.in"
                                                            >
                                                                全球贸易项目代码
                                                            </td>
                                                        </tr>
                                                        <tr className="border-t" data-oid="zupdmex">
                                                            <td
                                                                className="px-4 py-2 font-mono"
                                                                data-oid="_63s5hj"
                                                            >
                                                                10
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="pic:h3p"
                                                            >
                                                                批号
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="ojyg54o"
                                                            >
                                                                an..20
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="w0:72zr"
                                                            >
                                                                可变，最多20字符
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="7.qo_qw"
                                                            >
                                                                批号/批次号
                                                            </td>
                                                        </tr>
                                                        <tr className="border-t" data-oid="d8d1ssy">
                                                            <td
                                                                className="px-4 py-2 font-mono"
                                                                data-oid="2ui5f3s"
                                                            >
                                                                11
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="2n-esr0"
                                                            >
                                                                生产日期
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="-k8xk2-"
                                                            >
                                                                n6
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="1kogz9e"
                                                            >
                                                                固定6位
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="3rrked."
                                                            >
                                                                生产日期(YYMMDD)
                                                            </td>
                                                        </tr>
                                                        <tr className="border-t" data-oid="540d24o">
                                                            <td
                                                                className="px-4 py-2 font-mono"
                                                                data-oid="vpxl3.h"
                                                            >
                                                                17
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="u9exh23"
                                                            >
                                                                失效日期
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid=":j.g:7h"
                                                            >
                                                                n6
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="x-85brr"
                                                            >
                                                                固定6位
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="wfoavyr"
                                                            >
                                                                失效日期(YYMMDD)
                                                            </td>
                                                        </tr>
                                                        <tr className="border-t" data-oid="unhp:vd">
                                                            <td
                                                                className="px-4 py-2 font-mono"
                                                                data-oid="4i1t3xz"
                                                            >
                                                                21
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="5jio3wg"
                                                            >
                                                                序列号
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="3.f_jqi"
                                                            >
                                                                an..20
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="uczjgun"
                                                            >
                                                                可变，最多20字符
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid=":.kg9cq"
                                                            >
                                                                序列号
                                                            </td>
                                                        </tr>
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>

                                        <div data-oid="6sqkaf-">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-4"
                                                data-oid="1ufq:8d"
                                            >
                                                附录C：联系方式
                                            </h3>
                                            <div
                                                className="grid md:grid-cols-3 gap-6"
                                                data-oid="2prq0r7"
                                            >
                                                <div
                                                    className="bg-blue-50 p-4 rounded-lg"
                                                    data-oid="6bj:ko3"
                                                >
                                                    <h4
                                                        className="font-semibold text-blue-800 mb-2"
                                                        data-oid="g2k-ha0"
                                                    >
                                                        技术支持
                                                    </h4>
                                                    <div
                                                        className="text-sm text-blue-700 space-y-1"
                                                        data-oid="o0l6gp3"
                                                    >
                                                        <p data-oid="3bp.fua">
                                                            南通南联软件有限公司
                                                        </p>
                                                        <p data-oid="qfoumqv">电话：15794395009</p>
                                                        <p data-oid="nlbj2us">
                                                            邮箱：umiudi@163.com
                                                        </p>
                                                        <p data-oid="nstmp_n">微信：umiudi1030</p>
                                                    </div>
                                                </div>

                                                <div
                                                    className="bg-green-50 p-4 rounded-lg"
                                                    data-oid="res586c"
                                                >
                                                    <h4
                                                        className="font-semibold text-green-800 mb-2"
                                                        data-oid=":l:e4xw"
                                                    >
                                                        GS1中国
                                                    </h4>
                                                    <div
                                                        className="text-sm text-green-700 space-y-1"
                                                        data-oid="p7bkz_z"
                                                    >
                                                        <p data-oid="csd44x:">中国物品编码中心</p>
                                                        <p data-oid="dvwx00.">
                                                            网址：www.gs1cn.org
                                                        </p>
                                                        <p data-oid="jisluix">电话：010-84295058</p>
                                                    </div>
                                                </div>

                                                <div
                                                    className="bg-yellow-50 p-4 rounded-lg"
                                                    data-oid="6vs0nvs"
                                                >
                                                    <h4
                                                        className="font-semibold text-yellow-800 mb-2"
                                                        data-oid="1.xeehn"
                                                    >
                                                        国家药监局
                                                    </h4>
                                                    <div
                                                        className="text-sm text-yellow-700 space-y-1"
                                                        data-oid="6-4p4yf"
                                                    >
                                                        <p data-oid="j:otcyr">UDI数据库：</p>
                                                        <p data-oid="9p:bg-y">
                                                            https://udi.nmpa.gov.cn/
                                                        </p>
                                                        <p data-oid="f7um0ge">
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
                                    data-oid="x54vxwn"
                                >
                                    <div className="space-y-2" data-oid="dxsfw7v">
                                        <p data-oid="jtkbc53">
                                            <strong data-oid="p25_tpk">文档信息</strong>
                                        </p>
                                        <p data-oid="8vlahu-">
                                            创建日期：2025年1月 | 最后更新：2025年1月 | 版本：v2.0
                                        </p>
                                        <p data-oid="8zazgto">作者：南通南联软件有限公司</p>
                                        <p data-oid=".y19:94">版权：© 2025 南通南联软件有限公司</p>
                                        <p className="text-sm italic" data-oid="yx3jpp8">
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
