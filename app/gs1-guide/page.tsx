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
        <div className="min-h-screen bg-gray-50" data-oid="7u2ksuh">
            {/* Header */}
            <header
                className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50"
                data-oid="j2bq:i4"
            >
                <div className="max-w-7xl mx-auto px-6 py-4" data-oid="m4rdfv1">
                    <nav className="flex justify-between items-center" data-oid="zyszspz">
                        <Link href="/" className="flex items-center space-x-3" data-oid="iiwpsi0">
                            <Image
                                src="/logo.png"
                                alt="南通灵西智码科技有限公司"
                                width={40}
                                height={40}
                                className="w-10 h-10"
                                data-oid="y4drv.8"
                            />

                            <span
                                className="text-xl font-semibold text-gray-800"
                                data-oid=":z::een"
                            >
                                南通灵西智码科技有限公司
                            </span>
                        </Link>
                        <Link
                            href="/download"
                            className="px-4 py-2 text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
                            data-oid="hvq_4ji"
                        >
                            返回下载页
                        </Link>
                    </nav>
                </div>
            </header>

            <div className="max-w-7xl mx-auto px-6 py-8" data-oid="av_qzhy">
                <div className="flex gap-8" data-oid="62.r7k_">
                    {/* Sidebar Navigation */}
                    <div className="w-64 flex-shrink-0" data-oid="j6u2kea">
                        <div
                            className="bg-white rounded-lg shadow-sm border border-gray-200 sticky top-24"
                            data-oid="i7fc0n."
                        >
                            <div className="p-4 border-b border-gray-200" data-oid="nl:s_j9">
                                <h3 className="font-semibold text-gray-900" data-oid="yqhe_:f">
                                    目录导航
                                </h3>
                            </div>
                            <nav className="p-2" data-oid="aicri.y">
                                {sections.map((section) => (
                                    <button
                                        key={section.id}
                                        onClick={() => scrollToSection(section.id)}
                                        className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                                            activeSection === section.id
                                                ? 'bg-blue-100 text-blue-700 font-medium'
                                                : 'text-gray-600 hover:bg-gray-100'
                                        }`}
                                        data-oid=".7a_q.w"
                                    >
                                        {section.title}
                                    </button>
                                ))}
                            </nav>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1" data-oid="h9yuri-">
                        <div
                            className="bg-white rounded-lg shadow-sm border border-gray-200"
                            data-oid="71d01x_"
                        >
                            <div className="p-8" data-oid="_xw0xt7">
                                {/* Document Header */}
                                <div
                                    className="text-center mb-8 pb-8 border-b border-gray-200"
                                    data-oid="twccjdv"
                                >
                                    <h1
                                        className="text-4xl font-bold text-gray-900 mb-4"
                                        data-oid="d_cbudv"
                                    >
                                        GS1赋码操作指南
                                    </h1>
                                    <div className="text-gray-600 space-y-1" data-oid="ouc-51j">
                                        <p className="text-lg font-medium" data-oid="p8rgffj">
                                            南通灵西智码科技有限公司
                                        </p>
                                        <p data-oid="wmtiiuh">版本：v2.0</p>
                                        <p data-oid="ops-elw">更新日期：2025年1月</p>
                                    </div>
                                </div>

                                {/* 概述 */}
                                <section id="概述" className="mb-12" data-oid="a_ic.71">
                                    <h2
                                        className="text-3xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-blue-500"
                                        data-oid="n3k5z42"
                                    >
                                        概述
                                    </h2>

                                    <div className="space-y-6" data-oid="000j11x">
                                        <div data-oid="_bylqmr">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-3"
                                                data-oid="mumii5:"
                                            >
                                                什么是GS1
                                            </h3>
                                            <p
                                                className="text-gray-700 leading-relaxed"
                                                data-oid="zaf4trs"
                                            >
                                                GS1是一个全球性的标准化组织，为各行各业提供标准化的标识系统。GS1标准被全球150多个国家和地区采用，在中国，93%的医疗器械企业采用GS1标准进行产品编码。
                                            </p>
                                        </div>

                                        <div data-oid="gqid-w-">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-3"
                                                data-oid="2w1_d03"
                                            >
                                                UDI系统中的GS1标准
                                            </h3>
                                            <p
                                                className="text-gray-700 leading-relaxed"
                                                data-oid="j:mamry"
                                            >
                                                医疗器械唯一标识(UDI)系统中，GS1标准作为主要的编码发码机构之一，为医疗器械提供全球唯一的产品标识码(DI)和生产标识码(PI)。
                                            </p>
                                        </div>

                                        <div data-oid="1-iyv22">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-3"
                                                data-oid="mnm.41h"
                                            >
                                                本指南的目标
                                            </h3>
                                            <p className="text-gray-700 mb-3" data-oid="34y1:w-">
                                                本指南旨在帮助医疗器械企业：
                                            </p>
                                            <ul
                                                className="list-disc list-inside text-gray-700 space-y-1 ml-4"
                                                data-oid="v9_bb7w"
                                            >
                                                <li data-oid="f_-u5l9">理解GS1编码规则和要求</li>
                                                <li data-oid="z-ft6mb">掌握正确的赋码操作流程</li>
                                                <li data-oid="2_xhhtw">解决常见的编码问题</li>
                                                <li data-oid="g6f0gll">确保UDI合规性</li>
                                            </ul>
                                        </div>
                                    </div>
                                </section>

                                {/* GS1编码体系介绍 */}
                                <section id="gs1编码体系介绍" className="mb-12" data-oid="ifr7.sv">
                                    <h2
                                        className="text-3xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-blue-500"
                                        data-oid="5fziml."
                                    >
                                        GS1编码体系介绍
                                    </h2>

                                    <div className="space-y-8" data-oid="391yvbr">
                                        <div data-oid="x37e4yp">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-4"
                                                data-oid="0lfy1o-"
                                            >
                                                主要编码标准
                                            </h3>

                                            <div
                                                className="grid md:grid-cols-2 gap-6"
                                                data-oid="et-4rwb"
                                            >
                                                <div
                                                    className="bg-blue-50 p-4 rounded-lg"
                                                    data-oid="hdrorjq"
                                                >
                                                    <h4
                                                        className="font-semibold text-blue-800 mb-2"
                                                        data-oid="zvykcpo"
                                                    >
                                                        1. GTIN (Global Trade Item Number)
                                                    </h4>
                                                    <ul
                                                        className="text-sm text-blue-700 space-y-1"
                                                        data-oid="elw5or-"
                                                    >
                                                        <li data-oid="jknu1om">
                                                            <strong data-oid="1oywvyo">
                                                                用途：
                                                            </strong>
                                                            用于医疗器械的DI编码
                                                        </li>
                                                        <li data-oid="sy8ca9w">
                                                            <strong data-oid="z30hrm5">
                                                                结构：
                                                            </strong>
                                                            14位数字
                                                        </li>
                                                        <li data-oid="zi177m-">
                                                            <strong data-oid="u5bb4iz">
                                                                格式：
                                                            </strong>
                                                            <code
                                                                className="bg-white px-1 rounded"
                                                                data-oid="gzfq11e"
                                                            >
                                                                (01)12345678901234
                                                            </code>
                                                        </li>
                                                    </ul>
                                                </div>

                                                <div
                                                    className="bg-green-50 p-4 rounded-lg"
                                                    data-oid="z7_-tru"
                                                >
                                                    <h4
                                                        className="font-semibold text-green-800 mb-2"
                                                        data-oid="e-_bwd2"
                                                    >
                                                        2. SSCC (Serial Shipping Container Code)
                                                    </h4>
                                                    <ul
                                                        className="text-sm text-green-700 space-y-1"
                                                        data-oid="rta9-zk"
                                                    >
                                                        <li data-oid="2o5r:2t">
                                                            <strong data-oid="j-w1xus">
                                                                用途：
                                                            </strong>
                                                            用于物流单元标识
                                                        </li>
                                                        <li data-oid="6aum590">
                                                            <strong data-oid="3x.xz57">
                                                                结构：
                                                            </strong>
                                                            18位数字
                                                        </li>
                                                        <li data-oid="dihxfii">
                                                            <strong data-oid="mjq7d7c">
                                                                格式：
                                                            </strong>
                                                            <code
                                                                className="bg-white px-1 rounded"
                                                                data-oid="u-dkbo5"
                                                            >
                                                                (00)123456789012345678
                                                            </code>
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>

                                            <div className="mt-6" data-oid="cjfv1rc">
                                                <h4
                                                    className="font-semibold text-gray-800 mb-3"
                                                    data-oid="te3r.o1"
                                                >
                                                    3. 应用标识符(AI)
                                                </h4>
                                                <div
                                                    className="bg-gray-50 p-4 rounded-lg"
                                                    data-oid="7e:4g17"
                                                >
                                                    <p
                                                        className="text-gray-700 mb-3"
                                                        data-oid="zxwtu37"
                                                    >
                                                        <strong data-oid="s5sn2vb">定义：</strong>
                                                        用于标识数据元素的2-4位数字
                                                    </p>
                                                    <div
                                                        className="grid grid-cols-2 md:grid-cols-5 gap-2 text-sm"
                                                        data-oid="3_57p11"
                                                    >
                                                        <div data-oid=":eavo::">
                                                            <code
                                                                className="bg-white px-2 py-1 rounded"
                                                                data-oid="4b7be2x"
                                                            >
                                                                (01)
                                                            </code>{' '}
                                                            GTIN
                                                        </div>
                                                        <div data-oid="nzfj14-">
                                                            <code
                                                                className="bg-white px-2 py-1 rounded"
                                                                data-oid="_v8q1nn"
                                                            >
                                                                (11)
                                                            </code>{' '}
                                                            生产日期
                                                        </div>
                                                        <div data-oid="kf6ve-f">
                                                            <code
                                                                className="bg-white px-2 py-1 rounded"
                                                                data-oid="8oc:4kg"
                                                            >
                                                                (17)
                                                            </code>{' '}
                                                            失效日期
                                                        </div>
                                                        <div data-oid="5obz6pi">
                                                            <code
                                                                className="bg-white px-2 py-1 rounded"
                                                                data-oid="cjh0dw7"
                                                            >
                                                                (10)
                                                            </code>{' '}
                                                            批号
                                                        </div>
                                                        <div data-oid="w6sg_d1">
                                                            <code
                                                                className="bg-white px-2 py-1 rounded"
                                                                data-oid="25qpc2."
                                                            >
                                                                (21)
                                                            </code>{' '}
                                                            序列号
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div data-oid="r6l9-wj">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-4"
                                                data-oid="iwljng:"
                                            >
                                                编码结构详解
                                            </h3>
                                            <div
                                                className="bg-gray-50 p-6 rounded-lg"
                                                data-oid="xxr9e8n"
                                            >
                                                <h4
                                                    className="font-semibold mb-4 text-lg"
                                                    data-oid="bx_orm5"
                                                >
                                                    GTIN-14编码结构详解
                                                </h4>

                                                {/* 结构概述 */}
                                                <div className="mb-6" data-oid="f0:rgg3">
                                                    <p
                                                        className="text-gray-700 mb-4"
                                                        data-oid="g65b5.y"
                                                    >
                                                        GTIN-14是全球贸易项目代码的14位数字格式，由四个部分组成，每个部分都有特定的含义和作用：
                                                    </p>
                                                </div>

                                                {/* 可视化结构图 */}
                                                <div
                                                    className="bg-white p-6 rounded border mb-6"
                                                    data-oid="pnp8n:."
                                                >
                                                    <h5
                                                        className="font-semibold mb-4 text-center"
                                                        data-oid="t4holx3"
                                                    >
                                                        GTIN-14结构示意图
                                                    </h5>

                                                    {/* 示例数字 */}
                                                    <div
                                                        className="mb-4 flex justify-center"
                                                        data-oid="5c08rxd"
                                                    >
                                                        <div
                                                            className="inline-flex gap-1"
                                                            data-oid="g:hqk3l"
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
                                                                    data-oid="6lz1:6p"
                                                                >
                                                                    {digit}
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>

                                                    {/* 结构标识 */}
                                                    <div
                                                        className="grid grid-cols-4 gap-4 text-center"
                                                        data-oid="ne3.k-."
                                                    >
                                                        <div
                                                            className="bg-red-50 p-3 rounded-lg border border-red-200"
                                                            data-oid="w_y2yb-"
                                                        >
                                                            <div
                                                                className="font-semibold text-red-800 mb-1"
                                                                data-oid="w3ujj9:"
                                                            >
                                                                指示符
                                                            </div>
                                                            <div
                                                                className="text-sm text-red-600"
                                                                data-oid="14o.kt7"
                                                            >
                                                                1位
                                                            </div>
                                                            <div
                                                                className="text-xs text-red-500 mt-1"
                                                                data-oid=":34t5ua"
                                                            >
                                                                包装层级
                                                            </div>
                                                        </div>
                                                        <div
                                                            className="bg-green-50 p-3 rounded-lg border border-green-200"
                                                            data-oid="d9nteq2"
                                                        >
                                                            <div
                                                                className="font-semibold text-green-800 mb-1"
                                                                data-oid="ijjifuc"
                                                            >
                                                                公司前缀
                                                            </div>
                                                            <div
                                                                className="text-sm text-green-600"
                                                                data-oid="2hpf60c"
                                                            >
                                                                7位
                                                            </div>
                                                            <div
                                                                className="text-xs text-green-500 mt-1"
                                                                data-oid="bbao--y"
                                                            >
                                                                GS1分配
                                                            </div>
                                                        </div>
                                                        <div
                                                            className="bg-yellow-50 p-3 rounded-lg border border-yellow-200"
                                                            data-oid="537eak8"
                                                        >
                                                            <div
                                                                className="font-semibold text-yellow-800 mb-1"
                                                                data-oid="7ym2x3e"
                                                            >
                                                                项目参考
                                                            </div>
                                                            <div
                                                                className="text-sm text-yellow-600"
                                                                data-oid=":t51r-e"
                                                            >
                                                                5位
                                                            </div>
                                                            <div
                                                                className="text-xs text-yellow-500 mt-1"
                                                                data-oid="3l0j:66"
                                                            >
                                                                企业分配
                                                            </div>
                                                        </div>
                                                        <div
                                                            className="bg-purple-50 p-3 rounded-lg border border-purple-200"
                                                            data-oid="o.1_g-9"
                                                        >
                                                            <div
                                                                className="font-semibold text-purple-800 mb-1"
                                                                data-oid=".nfyojy"
                                                            >
                                                                校验码
                                                            </div>
                                                            <div
                                                                className="text-sm text-purple-600"
                                                                data-oid="w-8-bgc"
                                                            >
                                                                1位
                                                            </div>
                                                            <div
                                                                className="text-xs text-purple-500 mt-1"
                                                                data-oid="3.apb14"
                                                            >
                                                                MOD 10
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* 详细说明 */}
                                                <div className="space-y-6" data-oid="gsfyp2v">
                                                    <div
                                                        className="bg-red-50 p-4 rounded-lg border border-red-200"
                                                        data-oid=":.pamc5"
                                                    >
                                                        <h6
                                                            className="font-semibold text-red-800 mb-2 flex items-center"
                                                            data-oid="y_agay4"
                                                        >
                                                            <span
                                                                className="bg-red-200 text-red-800 px-2 py-1 rounded mr-2 text-sm"
                                                                data-oid="puu1-g4"
                                                            >
                                                                1
                                                            </span>
                                                            指示符（Indicator）
                                                        </h6>
                                                        <div
                                                            className="text-red-700 space-y-2"
                                                            data-oid="5:38lbg"
                                                        >
                                                            <p data-oid="_qv2adc">
                                                                <strong data-oid=".dnez.8">
                                                                    作用：
                                                                </strong>
                                                                标识不同的包装层级
                                                            </p>
                                                            <p data-oid="5v.:lqd">
                                                                <strong data-oid="8gz:z5.">
                                                                    取值范围：
                                                                </strong>
                                                                0-9
                                                            </p>
                                                            <div data-oid="awcgn_c">
                                                                <strong data-oid=".tjcdcn">
                                                                    常用值：
                                                                </strong>
                                                                <ul
                                                                    className="ml-4 mt-1 space-y-1"
                                                                    data-oid="vyb7.zl"
                                                                >
                                                                    <li data-oid="md0xggh">
                                                                        •
                                                                        0：基础包装（最小销售单元）
                                                                    </li>
                                                                    <li data-oid="n39vfll">
                                                                        • 1：中包装（如10支装）
                                                                    </li>
                                                                    <li data-oid="mdwubif">
                                                                        • 2：外包装（如100支装）
                                                                    </li>
                                                                    <li data-oid="_5ku6wv">
                                                                        • 3-9：更大包装层级
                                                                    </li>
                                                                </ul>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div
                                                        className="bg-green-50 p-4 rounded-lg border border-green-200"
                                                        data-oid="r37bi2_"
                                                    >
                                                        <h6
                                                            className="font-semibold text-green-800 mb-2 flex items-center"
                                                            data-oid="n9.0ng2"
                                                        >
                                                            <span
                                                                className="bg-green-200 text-green-800 px-2 py-1 rounded mr-2 text-sm"
                                                                data-oid="8f4qvsj"
                                                            >
                                                                2-8
                                                            </span>
                                                            公司前缀（Company Prefix）
                                                        </h6>
                                                        <div
                                                            className="text-green-700 space-y-2"
                                                            data-oid="qv2ftrr"
                                                        >
                                                            <p data-oid="1kqn8ov">
                                                                <strong data-oid="z-4xbwy">
                                                                    作用：
                                                                </strong>
                                                                唯一标识企业身份
                                                            </p>
                                                            <p data-oid="04xdkac">
                                                                <strong data-oid="1pulrdy">
                                                                    长度：
                                                                </strong>
                                                                7-10位（本例为7位：6901234）
                                                            </p>
                                                            <p data-oid="l_yd4le">
                                                                <strong data-oid="-swv7qf">
                                                                    分配机构：
                                                                </strong>
                                                                中国物品编码中心（GS1 China）
                                                            </p>
                                                            <p data-oid="v6mrvy.">
                                                                <strong data-oid="uosa14.">
                                                                    特点：
                                                                </strong>
                                                                全球唯一，一个企业对应一个公司前缀
                                                            </p>
                                                            <div
                                                                className="bg-white p-2 rounded border"
                                                                data-oid="9s3--5_"
                                                            >
                                                                <strong data-oid="nk44aof">
                                                                    申请流程：
                                                                </strong>
                                                                <ol
                                                                    className="ml-4 mt-1 space-y-1"
                                                                    data-oid="otv2zxw"
                                                                >
                                                                    <li data-oid="g-cgm8h">
                                                                        1. 向GS1中国提交申请
                                                                    </li>
                                                                    <li data-oid="ijvxwb1">
                                                                        2. 提供企业资质材料
                                                                    </li>
                                                                    <li data-oid="fub4o9g">
                                                                        3. 缴纳年费
                                                                    </li>
                                                                    <li data-oid="va019rs">
                                                                        4. 获得公司前缀
                                                                    </li>
                                                                </ol>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div
                                                        className="bg-yellow-50 p-4 rounded-lg border border-yellow-200"
                                                        data-oid="fmu26kv"
                                                    >
                                                        <h6
                                                            className="font-semibold text-yellow-800 mb-2 flex items-center"
                                                            data-oid="c2cocv:"
                                                        >
                                                            <span
                                                                className="bg-yellow-200 text-yellow-800 px-2 py-1 rounded mr-2 text-sm"
                                                                data-oid="onw:5d2"
                                                            >
                                                                9-13
                                                            </span>
                                                            项目参考（Item Reference）
                                                        </h6>
                                                        <div
                                                            className="text-yellow-700 space-y-2"
                                                            data-oid="f2-:g8v"
                                                        >
                                                            <p data-oid="7z-b_m8">
                                                                <strong data-oid="0k8lu4f">
                                                                    作用：
                                                                </strong>
                                                                标识企业内部的具体产品
                                                            </p>
                                                            <p data-oid="llho1dc">
                                                                <strong data-oid="uiu5vt8">
                                                                    长度：
                                                                </strong>
                                                                3-6位（本例为5位：56789）
                                                            </p>
                                                            <p data-oid="fg:vnu3">
                                                                <strong data-oid="bo:lv9u">
                                                                    分配权：
                                                                </strong>
                                                                企业自主分配和管理
                                                            </p>
                                                            <div
                                                                className="bg-white p-2 rounded border"
                                                                data-oid="14h.p4a"
                                                            >
                                                                <strong data-oid="zpnnjp2">
                                                                    分配建议：
                                                                </strong>
                                                                <ul
                                                                    className="ml-4 mt-1 space-y-1"
                                                                    data-oid="vpfrjqn"
                                                                >
                                                                    <li data-oid="h.tdsl4">
                                                                        • 按产品类别分段管理
                                                                    </li>
                                                                    <li data-oid="46mii09">
                                                                        • 预留扩展空间
                                                                    </li>
                                                                    <li data-oid="7521t6f">
                                                                        • 建立内部编码规则
                                                                    </li>
                                                                    <li data-oid="kj2a37q">
                                                                        • 避免重复使用
                                                                    </li>
                                                                </ul>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div
                                                        className="bg-purple-50 p-4 rounded-lg border border-purple-200"
                                                        data-oid="az4bgx3"
                                                    >
                                                        <h6
                                                            className="font-semibold text-purple-800 mb-2 flex items-center"
                                                            data-oid="dopre9l"
                                                        >
                                                            <span
                                                                className="bg-purple-200 text-purple-800 px-2 py-1 rounded mr-2 text-sm"
                                                                data-oid="r_vb3mo"
                                                            >
                                                                14
                                                            </span>
                                                            校验码（Check Digit）
                                                        </h6>
                                                        <div
                                                            className="text-purple-700 space-y-2"
                                                            data-oid="d1pn1z7"
                                                        >
                                                            <p data-oid="fq1_5o2">
                                                                <strong data-oid="7tbbbgk">
                                                                    作用：
                                                                </strong>
                                                                验证GTIN的正确性，防止输入错误
                                                            </p>
                                                            <p data-oid="w3g10w7">
                                                                <strong data-oid="ma.y.:r">
                                                                    算法：
                                                                </strong>
                                                                MOD 10算法
                                                            </p>
                                                            <div
                                                                className="bg-white p-3 rounded border"
                                                                data-oid="l-.oiw6"
                                                            >
                                                                <p data-oid="._f.u.e">
                                                                    <strong data-oid="lpemvfu">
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
                                                    data-oid="vnjxtgv"
                                                >
                                                    <h6
                                                        className="font-semibold text-blue-800 mb-3"
                                                        data-oid="_1.7ixw"
                                                    >
                                                        实际应用示例
                                                    </h6>
                                                    <div className="space-y-3" data-oid="l-zfcrd">
                                                        <div
                                                            className="bg-white p-3 rounded border"
                                                            data-oid="dztzobj"
                                                        >
                                                            <div
                                                                className="font-mono text-lg mb-2"
                                                                data-oid="qc2t26r"
                                                            >
                                                                06901234567890
                                                            </div>
                                                            <div
                                                                className="grid grid-cols-4 gap-2 text-sm"
                                                                data-oid="u0cqe-r"
                                                            >
                                                                <div data-oid="qgc_guj">
                                                                    <span
                                                                        className="font-semibold"
                                                                        data-oid="rpkmmss"
                                                                    >
                                                                        0
                                                                    </span>{' '}
                                                                    - 基础包装
                                                                </div>
                                                                <div data-oid="hq3ojrb">
                                                                    <span
                                                                        className="font-semibold"
                                                                        data-oid="i46dae1"
                                                                    >
                                                                        6901234
                                                                    </span>{' '}
                                                                    - 某医疗器械公司
                                                                </div>
                                                                <div data-oid="cr6g24o">
                                                                    <span
                                                                        className="font-semibold"
                                                                        data-oid="uhh.ljs"
                                                                    >
                                                                        56789
                                                                    </span>{' '}
                                                                    - 输液器产品
                                                                </div>
                                                                <div data-oid="b0t_2cc">
                                                                    <span
                                                                        className="font-semibold"
                                                                        data-oid="vj67obn"
                                                                    >
                                                                        0
                                                                    </span>{' '}
                                                                    - 校验码
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div
                                                            className="text-sm text-blue-700"
                                                            data-oid="nphc19s"
                                                        >
                                                            <strong data-oid="a9p470-">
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
                                    data-oid="dlrp3.q"
                                >
                                    <h2
                                        className="text-3xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-blue-500"
                                        data-oid="5s7i1ox"
                                    >
                                        医疗器械UDI-DI编码规则
                                    </h2>

                                    <div className="space-y-8" data-oid="bow_tp3">
                                        <div data-oid="o.594sv">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-4"
                                                data-oid="dkp3p-v"
                                            >
                                                基本要求
                                            </h3>
                                            <div
                                                className="grid md:grid-cols-3 gap-4"
                                                data-oid="uy1ig03"
                                            >
                                                <div
                                                    className="bg-blue-50 p-4 rounded-lg text-center"
                                                    data-oid="x-a.j0c"
                                                >
                                                    <div
                                                        className="text-2xl mb-2"
                                                        data-oid="lyawv63"
                                                    >
                                                        🔑
                                                    </div>
                                                    <h4
                                                        className="font-semibold text-blue-800"
                                                        data-oid="z_.l47g"
                                                    >
                                                        唯一性
                                                    </h4>
                                                    <p
                                                        className="text-sm text-blue-700"
                                                        data-oid="3-tgfx7"
                                                    >
                                                        每个医疗器械规格型号对应唯一的DI
                                                    </p>
                                                </div>
                                                <div
                                                    className="bg-green-50 p-4 rounded-lg text-center"
                                                    data-oid="242l9qh"
                                                >
                                                    <div
                                                        className="text-2xl mb-2"
                                                        data-oid="xv2-m-c"
                                                    >
                                                        🔒
                                                    </div>
                                                    <h4
                                                        className="font-semibold text-green-800"
                                                        data-oid="5i:vx5w"
                                                    >
                                                        稳定性
                                                    </h4>
                                                    <p
                                                        className="text-sm text-green-700"
                                                        data-oid="m408o2p"
                                                    >
                                                        DI在产品生命周期内保持不变
                                                    </p>
                                                </div>
                                                <div
                                                    className="bg-purple-50 p-4 rounded-lg text-center"
                                                    data-oid="vrku4j5"
                                                >
                                                    <div
                                                        className="text-2xl mb-2"
                                                        data-oid="uhd7.bt"
                                                    >
                                                        🌍
                                                    </div>
                                                    <h4
                                                        className="font-semibold text-purple-800"
                                                        data-oid="3xzxi9h"
                                                    >
                                                        全球性
                                                    </h4>
                                                    <p
                                                        className="text-sm text-purple-700"
                                                        data-oid="cq7wyi5"
                                                    >
                                                        遵循国际标准，确保全球唯一
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        <div data-oid="4cba.d0">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-4"
                                                data-oid="cg73rg6"
                                            >
                                                DI编码原则
                                            </h3>

                                            <div className="space-y-6" data-oid="ii7z7_d">
                                                <div
                                                    className="bg-gray-50 p-6 rounded-lg"
                                                    data-oid="w7r3y9g"
                                                >
                                                    <h4
                                                        className="font-semibold text-gray-800 mb-3"
                                                        data-oid="ymtqt4_"
                                                    >
                                                        1. 一个规格型号一个DI
                                                    </h4>
                                                    <ul
                                                        className="text-gray-700 space-y-1"
                                                        data-oid="-vpbzh9"
                                                    >
                                                        <li data-oid="gzwne1j">
                                                            •
                                                            不同规格、型号、尺寸的产品必须使用不同的DI
                                                        </li>
                                                        <li data-oid="fsvj6z5">
                                                            • 相同规格型号的产品使用相同的DI
                                                        </li>
                                                    </ul>
                                                </div>

                                                <div
                                                    className="grid md:grid-cols-2 gap-6"
                                                    data-oid="da80cta"
                                                >
                                                    <div
                                                        className="bg-green-50 p-4 rounded-lg"
                                                        data-oid="arxfzdg"
                                                    >
                                                        <h4
                                                            className="font-semibold text-green-800 mb-3"
                                                            data-oid="15z749f"
                                                        >
                                                            ✅ 影响DI分配的因素
                                                        </h4>
                                                        <ul
                                                            className="text-sm text-green-700 space-y-1"
                                                            data-oid="e14gx_v"
                                                        >
                                                            <li data-oid="h03yzo9">• 产品名称</li>
                                                            <li data-oid="ozrevi8">• 规格型号</li>
                                                            <li data-oid="pz2lgw-">• 包装规格</li>
                                                            <li data-oid="-c80m_g">• 灭菌方式</li>
                                                            <li data-oid="_u6iz22">
                                                                • 使用期限（对于有失效期的产品）
                                                            </li>
                                                        </ul>
                                                    </div>

                                                    <div
                                                        className="bg-red-50 p-4 rounded-lg"
                                                        data-oid="i9q6hnb"
                                                    >
                                                        <h4
                                                            className="font-semibold text-red-800 mb-3"
                                                            data-oid="0o4iun8"
                                                        >
                                                            ❌ 不影响DI分配的因素
                                                        </h4>
                                                        <ul
                                                            className="text-sm text-red-700 space-y-1"
                                                            data-oid="eb.fsxn"
                                                        >
                                                            <li data-oid="kkdvela">• 生产批号</li>
                                                            <li data-oid="7vmsd:e">• 生产日期</li>
                                                            <li data-oid="6pzykk2">• 序列号</li>
                                                            <li data-oid="x7-ptc5">
                                                                • 生产厂址（同一注册证下）
                                                            </li>
                                                        </ul>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div data-oid="s-9c:ak">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-4"
                                                data-oid="5mauq73"
                                            >
                                                编码实例
                                            </h3>
                                            <div
                                                className="bg-blue-50 p-6 rounded-lg"
                                                data-oid="k21j:h-"
                                            >
                                                <h4
                                                    className="font-semibold text-blue-800 mb-4"
                                                    data-oid="voz1:z7"
                                                >
                                                    示例产品：一次性使用输液器
                                                </h4>
                                                <div className="overflow-x-auto" data-oid="atwowkq">
                                                    <table
                                                        className="w-full bg-white rounded border"
                                                        data-oid="bucezsp"
                                                    >
                                                        <thead
                                                            className="bg-blue-100"
                                                            data-oid="a3gol_c"
                                                        >
                                                            <tr data-oid="z:qjqrz">
                                                                <th
                                                                    className="px-4 py-2 text-left"
                                                                    data-oid="c:k3ei5"
                                                                >
                                                                    项目
                                                                </th>
                                                                <th
                                                                    className="px-4 py-2 text-left"
                                                                    data-oid="85gxoza"
                                                                >
                                                                    值
                                                                </th>
                                                                <th
                                                                    className="px-4 py-2 text-left"
                                                                    data-oid="nec4gk0"
                                                                >
                                                                    说明
                                                                </th>
                                                            </tr>
                                                        </thead>
                                                        <tbody data-oid="441dy.f">
                                                            <tr
                                                                className="border-t"
                                                                data-oid="rq2i4wo"
                                                            >
                                                                <td
                                                                    className="px-4 py-2 font-medium"
                                                                    data-oid=":8ahdxo"
                                                                >
                                                                    产品名称
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2"
                                                                    data-oid="ttmexcd"
                                                                >
                                                                    一次性使用输液器
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 text-gray-600"
                                                                    data-oid="4t:.n8k"
                                                                >
                                                                    基本产品名称
                                                                </td>
                                                            </tr>
                                                            <tr
                                                                className="border-t"
                                                                data-oid="_0o2rg-"
                                                            >
                                                                <td
                                                                    className="px-4 py-2 font-medium"
                                                                    data-oid="uanirez"
                                                                >
                                                                    规格
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2"
                                                                    data-oid="lg--kn6"
                                                                >
                                                                    成人型
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 text-gray-600"
                                                                    data-oid="hfk5e9h"
                                                                >
                                                                    规格信息
                                                                </td>
                                                            </tr>
                                                            <tr
                                                                className="border-t"
                                                                data-oid="kcwdmi2"
                                                            >
                                                                <td
                                                                    className="px-4 py-2 font-medium"
                                                                    data-oid="bpt8tpk"
                                                                >
                                                                    型号
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2"
                                                                    data-oid="ruy.ocp"
                                                                >
                                                                    SL-001
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 text-gray-600"
                                                                    data-oid="w-frdgo"
                                                                >
                                                                    型号信息
                                                                </td>
                                                            </tr>
                                                            <tr
                                                                className="border-t"
                                                                data-oid=".pn3lx3"
                                                            >
                                                                <td
                                                                    className="px-4 py-2 font-medium"
                                                                    data-oid="c_z59nl"
                                                                >
                                                                    包装
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2"
                                                                    data-oid=":45nfkk"
                                                                >
                                                                    单支装
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 text-gray-600"
                                                                    data-oid=":9j2.hg"
                                                                >
                                                                    包装规格
                                                                </td>
                                                            </tr>
                                                            <tr
                                                                className="border-t bg-yellow-50"
                                                                data-oid="yae2ca5"
                                                            >
                                                                <td
                                                                    className="px-4 py-2 font-medium"
                                                                    data-oid="m33apk3"
                                                                >
                                                                    DI
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 font-mono"
                                                                    data-oid="jo:k283"
                                                                >
                                                                    06901234567890
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 text-gray-600"
                                                                    data-oid="_-n_xmn"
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
                                <section id="赋码操作步骤" className="mb-12" data-oid="syz2n18">
                                    <h2
                                        className="text-3xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-blue-500"
                                        data-oid="2nf33r3"
                                    >
                                        赋码操作步骤
                                    </h2>

                                    <div className="space-y-8" data-oid="4hti_ia">
                                        <div data-oid="3:7fjfl">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-4"
                                                data-oid="263ua-5"
                                            >
                                                步骤一：准备工作
                                            </h3>

                                            <div
                                                className="grid md:grid-cols-2 gap-6"
                                                data-oid="x3.w7mz"
                                            >
                                                <div
                                                    className="bg-blue-50 p-6 rounded-lg"
                                                    data-oid="qe6oiy9"
                                                >
                                                    <h4
                                                        className="font-semibold text-blue-800 mb-3"
                                                        data-oid="wx9rhwb"
                                                    >
                                                        1.1 获取GS1公司前缀
                                                    </h4>
                                                    <div
                                                        className="bg-white p-4 rounded border text-sm"
                                                        data-oid="volq1pc"
                                                    >
                                                        <p
                                                            className="font-medium mb-2"
                                                            data-oid="t69ytv2"
                                                        >
                                                            联系方式：
                                                        </p>
                                                        <ul
                                                            className="space-y-1 text-gray-700"
                                                            data-oid="ctfn6-x"
                                                        >
                                                            <li data-oid="b65z2ob">
                                                                • 中国物品编码中心
                                                            </li>
                                                            <li data-oid="9lys-hh">
                                                                • 网址：www.gs1cn.org
                                                            </li>
                                                            <li data-oid="aj3hd-s">
                                                                • 电话：010-84295058
                                                            </li>
                                                        </ul>
                                                    </div>
                                                </div>

                                                <div
                                                    className="bg-green-50 p-6 rounded-lg"
                                                    data-oid="q0nv1n0"
                                                >
                                                    <h4
                                                        className="font-semibold text-green-800 mb-3"
                                                        data-oid="4j-7nil"
                                                    >
                                                        1.2 产品信息整理
                                                    </h4>
                                                    <div
                                                        className="bg-white p-4 rounded border text-sm"
                                                        data-oid="ag0k01g"
                                                    >
                                                        <p
                                                            className="font-medium mb-2"
                                                            data-oid="ac3m15_"
                                                        >
                                                            产品基本信息：
                                                        </p>
                                                        <ul
                                                            className="space-y-1 text-gray-700"
                                                            data-oid="kwxkx1q"
                                                        >
                                                            <li data-oid="zaj01vo">☐ 产品名称</li>
                                                            <li data-oid=".f00oem">☐ 注册证号</li>
                                                            <li data-oid="r6abo1l">
                                                                ☐ 技术要求编号
                                                            </li>
                                                            <li data-oid="7:vmwnm">
                                                                ☐ 规格型号列表
                                                            </li>
                                                            <li data-oid=".n-z7y5">☐ 包装信息</li>
                                                            <li data-oid="9meoq5n">☐ 灭菌方式</li>
                                                            <li data-oid="k-tip0g">☐ 使用期限</li>
                                                        </ul>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div data-oid="bg17aw:">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-4"
                                                data-oid="9.:v67d"
                                            >
                                                步骤二：DI编码分配
                                            </h3>

                                            <div className="space-y-6" data-oid="i.r79ga">
                                                <div data-oid="vd7i.k1">
                                                    <h4
                                                        className="font-semibold text-gray-800 mb-3"
                                                        data-oid="icmegf3"
                                                    >
                                                        2.1 确定编码策略
                                                    </h4>
                                                    <div
                                                        className="grid md:grid-cols-2 gap-4"
                                                        data-oid="gul_p3r"
                                                    >
                                                        <div
                                                            className="bg-blue-50 p-4 rounded-lg"
                                                            data-oid="qr8fyh-"
                                                        >
                                                            <h5
                                                                className="font-semibold text-blue-800 mb-2"
                                                                data-oid="hv-3v1h"
                                                            >
                                                                方案A：按产品系列编码
                                                            </h5>
                                                            <ul
                                                                className="text-sm text-blue-700 space-y-1"
                                                                data-oid="_lyc.mx"
                                                            >
                                                                <li data-oid="nsb3vy7">
                                                                    • 适用于产品种类较少的企业
                                                                </li>
                                                                <li data-oid="ulbt5_a">
                                                                    • 编码简单，易于管理
                                                                </li>
                                                            </ul>
                                                        </div>
                                                        <div
                                                            className="bg-green-50 p-4 rounded-lg"
                                                            data-oid="r8l79v4"
                                                        >
                                                            <h5
                                                                className="font-semibold text-green-800 mb-2"
                                                                data-oid="gu9n41a"
                                                            >
                                                                方案B：按产品类别编码
                                                            </h5>
                                                            <ul
                                                                className="text-sm text-green-700 space-y-1"
                                                                data-oid="ga084jb"
                                                            >
                                                                <li data-oid="oh2o76m">
                                                                    • 适用于产品种类较多的企业
                                                                </li>
                                                                <li data-oid="6kek7_3">
                                                                    • 便于分类管理
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div data-oid="owbqlk4">
                                                    <h4
                                                        className="font-semibold text-gray-800 mb-3"
                                                        data-oid="ae65vr3"
                                                    >
                                                        2.2 编码分配流程
                                                    </h4>
                                                    <div
                                                        className="bg-gray-50 p-6 rounded-lg"
                                                        data-oid="vs-ckvt"
                                                    >
                                                        <div
                                                            className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-7 gap-4"
                                                            data-oid="-eoyqi_"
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
                                                                    data-oid="2d_4div"
                                                                >
                                                                    <div
                                                                        className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center mx-auto mb-2 text-sm font-bold"
                                                                        data-oid="d7vrh4a"
                                                                    >
                                                                        {index + 1}
                                                                    </div>
                                                                    <p
                                                                        className="text-xs text-gray-700"
                                                                        data-oid="kh9-5sn"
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

                                        <div data-oid="39fxxzk">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-4"
                                                data-oid="zq.qfhf"
                                            >
                                                步骤三：PI编码规则
                                            </h3>

                                            <div
                                                className="grid md:grid-cols-2 gap-6"
                                                data-oid=":y1bk8p"
                                            >
                                                <div className="space-y-4" data-oid="kok8lr3">
                                                    <div
                                                        className="bg-blue-50 p-4 rounded-lg"
                                                        data-oid="0eg6vbf"
                                                    >
                                                        <h4
                                                            className="font-semibold text-blue-800 mb-2"
                                                            data-oid=".5618on"
                                                        >
                                                            批号编码(AI: 10)
                                                        </h4>
                                                        <div
                                                            className="bg-white p-3 rounded border font-mono text-sm"
                                                            data-oid="81q815v"
                                                        >
                                                            <p data-oid="ylpjyqo">格式：(10)批号</p>
                                                            <p data-oid="osjuvsp">
                                                                示例：(10)20250115A
                                                            </p>
                                                        </div>
                                                        <ul
                                                            className="text-sm text-blue-700 mt-2 space-y-1"
                                                            data-oid="xblnwyy"
                                                        >
                                                            <li data-oid="80araqy">
                                                                • 最多20个字符
                                                            </li>
                                                            <li data-oid="yrt5ggt">
                                                                • 可含字母、数字
                                                            </li>
                                                            <li data-oid="w6-w9x:">
                                                                • 企业内部唯一
                                                            </li>
                                                        </ul>
                                                    </div>

                                                    <div
                                                        className="bg-green-50 p-4 rounded-lg"
                                                        data-oid="awj:0f3"
                                                    >
                                                        <h4
                                                            className="font-semibold text-green-800 mb-2"
                                                            data-oid="xh.4zva"
                                                        >
                                                            序列号编码(AI: 21)
                                                        </h4>
                                                        <div
                                                            className="bg-white p-3 rounded border font-mono text-sm"
                                                            data-oid="jxi02ot"
                                                        >
                                                            <p data-oid="_hp4354">
                                                                格式：(21)序列号
                                                            </p>
                                                            <p data-oid="g0niyw4">
                                                                示例：(21)ABC123456789
                                                            </p>
                                                        </div>
                                                        <ul
                                                            className="text-sm text-green-700 mt-2 space-y-1"
                                                            data-oid="ziglkc7"
                                                        >
                                                            <li data-oid="4nmirr6">
                                                                • 最多20个字符
                                                            </li>
                                                            <li data-oid="q2nn900">
                                                                • 同一DI下唯一
                                                            </li>
                                                            <li data-oid="ly0l4im">
                                                                • 可含字母、数字、特殊字符
                                                            </li>
                                                        </ul>
                                                    </div>
                                                </div>

                                                <div className="space-y-4" data-oid="fchaal1">
                                                    <div
                                                        className="bg-yellow-50 p-4 rounded-lg"
                                                        data-oid="xaxal69"
                                                    >
                                                        <h4
                                                            className="font-semibold text-yellow-800 mb-2"
                                                            data-oid="_b091.u"
                                                        >
                                                            生产日期编码(AI: 11)
                                                        </h4>
                                                        <div
                                                            className="bg-white p-3 rounded border font-mono text-sm"
                                                            data-oid="y745-_i"
                                                        >
                                                            <p data-oid="c9a:cxt">
                                                                格式：(11)YYMMDD
                                                            </p>
                                                            <p data-oid="ngf_8i:">
                                                                示例：(11)250115
                                                            </p>
                                                        </div>
                                                        <p
                                                            className="text-sm text-yellow-700 mt-2"
                                                            data-oid="-c4_gd9"
                                                        >
                                                            说明：表示2025年1月15日
                                                        </p>
                                                    </div>

                                                    <div
                                                        className="bg-red-50 p-4 rounded-lg"
                                                        data-oid="vv0jtrg"
                                                    >
                                                        <h4
                                                            className="font-semibold text-red-800 mb-2"
                                                            data-oid="y2xy96:"
                                                        >
                                                            失效日期编码(AI: 17)
                                                        </h4>
                                                        <div
                                                            className="bg-white p-3 rounded border font-mono text-sm"
                                                            data-oid="ps0y9td"
                                                        >
                                                            <p data-oid="fcphb30">
                                                                格式：(17)YYMMDD
                                                            </p>
                                                            <p data-oid="r6o1e65">
                                                                示例：(17)280115
                                                            </p>
                                                        </div>
                                                        <p
                                                            className="text-sm text-red-700 mt-2"
                                                            data-oid="3-.a8le"
                                                        >
                                                            说明：表示2028年1月15日
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div data-oid="3804a5k">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-4"
                                                data-oid=".7n3s.5"
                                            >
                                                步骤四：完整UDI构建
                                            </h3>

                                            <div
                                                className="bg-gray-50 p-6 rounded-lg"
                                                data-oid="nx9fly1"
                                            >
                                                <div className="mb-4" data-oid="j64_auj">
                                                    <h4
                                                        className="font-semibold text-gray-800 mb-2"
                                                        data-oid="tjxsh4b"
                                                    >
                                                        UDI组成
                                                    </h4>
                                                    <div
                                                        className="bg-white p-4 rounded border"
                                                        data-oid=".0505zu"
                                                    >
                                                        <p
                                                            className="font-mono text-lg mb-2"
                                                            data-oid="cwkoq7z"
                                                        >
                                                            UDI = DI + PI
                                                        </p>
                                                        <ul
                                                            className="text-sm text-gray-700 space-y-1"
                                                            data-oid="sxer4o0"
                                                        >
                                                            <li data-oid="kicdo0b">
                                                                <strong data-oid="b3_eapd">
                                                                    DI：
                                                                </strong>
                                                                设备标识符（必需）
                                                            </li>
                                                            <li data-oid=".lbnpg0">
                                                                <strong data-oid="r1q.opl">
                                                                    PI：
                                                                </strong>
                                                                生产标识符（根据产品类型可选）
                                                            </li>
                                                        </ul>
                                                    </div>
                                                </div>

                                                <div data-oid="v628p33">
                                                    <h4
                                                        className="font-semibold text-gray-800 mb-2"
                                                        data-oid="or2m3jx"
                                                    >
                                                        UDI示例
                                                    </h4>
                                                    <div
                                                        className="bg-white p-4 rounded border"
                                                        data-oid="e97g1pm"
                                                    >
                                                        <div
                                                            className="font-mono text-sm mb-4 p-3 bg-blue-50 rounded"
                                                            data-oid="31w_ble"
                                                        >
                                                            (01)06901234567890(11)250115(17)280115(10)LOT001(21)SN123456
                                                        </div>
                                                        <div
                                                            className="text-sm space-y-1"
                                                            data-oid="ea.o_6p"
                                                        >
                                                            <p data-oid="mcg263x">
                                                                <span
                                                                    className="font-mono bg-blue-100 px-1 rounded"
                                                                    data-oid="qyb8yk3"
                                                                >
                                                                    (01)06901234567890
                                                                </span>{' '}
                                                                ← DI部分
                                                            </p>
                                                            <p data-oid="uaxbp9y">
                                                                <span
                                                                    className="font-mono bg-yellow-100 px-1 rounded"
                                                                    data-oid="ttnelm9"
                                                                >
                                                                    (11)250115
                                                                </span>{' '}
                                                                ← 生产日期：2025年1月15日
                                                            </p>
                                                            <p data-oid="2ka8lg2">
                                                                <span
                                                                    className="font-mono bg-red-100 px-1 rounded"
                                                                    data-oid="p-ly-c."
                                                                >
                                                                    (17)280115
                                                                </span>{' '}
                                                                ← 失效日期：2028年1月15日
                                                            </p>
                                                            <p data-oid="uzz.qj0">
                                                                <span
                                                                    className="font-mono bg-green-100 px-1 rounded"
                                                                    data-oid="b2yxzqk"
                                                                >
                                                                    (10)LOT001
                                                                </span>{' '}
                                                                ← 批号：LOT001
                                                            </p>
                                                            <p data-oid=":-:7z6j">
                                                                <span
                                                                    className="font-mono bg-purple-100 px-1 rounded"
                                                                    data-oid="nep2c-."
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
                                <section id="编码验证方法" className="mb-12" data-oid="txl5iee">
                                    <h2
                                        className="text-3xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-blue-500"
                                        data-oid=".pl4_o9"
                                    >
                                        编码验证方法
                                    </h2>

                                    <div className="space-y-8" data-oid="o6mmmc:">
                                        <div data-oid="zgb7j-e">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-4"
                                                data-oid="th7bw.g"
                                            >
                                                验证工具
                                            </h3>

                                            <div
                                                className="grid md:grid-cols-2 gap-6"
                                                data-oid="-o77cm0"
                                            >
                                                <div
                                                    className="bg-blue-50 p-6 rounded-lg"
                                                    data-oid="x5_oc5c"
                                                >
                                                    <h4
                                                        className="font-semibold text-blue-800 mb-3"
                                                        data-oid="rrx:v5p"
                                                    >
                                                        1. 在线验证工具
                                                    </h4>
                                                    <div
                                                        className="bg-white p-4 rounded border"
                                                        data-oid="lr26940"
                                                    >
                                                        <p
                                                            className="font-medium mb-2"
                                                            data-oid="4fve2wu"
                                                        >
                                                            GS1中国官方验证：
                                                        </p>
                                                        <p
                                                            className="text-sm text-gray-700 mb-3"
                                                            data-oid="ohb-5od"
                                                        >
                                                            网址：www.gs1cn.org/service/check_gtin.jsp
                                                        </p>
                                                        <div className="text-sm" data-oid="h76_4ri">
                                                            <p
                                                                className="font-medium mb-1"
                                                                data-oid=":-.zv10"
                                                            >
                                                                功能：
                                                            </p>
                                                            <ul
                                                                className="text-gray-700 space-y-1"
                                                                data-oid="im84226"
                                                            >
                                                                <li data-oid="ui.is0:">
                                                                    • GTIN格式检查
                                                                </li>
                                                                <li data-oid="jd_bo10">
                                                                    • 校验码验证
                                                                </li>
                                                                <li data-oid=".upa9w_">
                                                                    • 编码有效性确认
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div
                                                    className="bg-green-50 p-6 rounded-lg"
                                                    data-oid="90y:px4"
                                                >
                                                    <h4
                                                        className="font-semibold text-green-800 mb-3"
                                                        data-oid="74ry4j6"
                                                    >
                                                        2. 软件验证工具
                                                    </h4>
                                                    <ul
                                                        className="text-sm text-green-700 space-y-2"
                                                        data-oid="7mbsfj:"
                                                    >
                                                        <li data-oid="54pbr-n">
                                                            • GS1条码验证软件
                                                        </li>
                                                        <li data-oid="kw8ezsn">
                                                            • 第三方编码验证工具
                                                        </li>
                                                        <li data-oid="lb5i2_v">
                                                            • 企业内部验证系统
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>

                                        <div data-oid="d:8ijky">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-4"
                                                data-oid="nr0ru:s"
                                            >
                                                验证步骤
                                            </h3>

                                            <div className="space-y-4" data-oid="mi2i844">
                                                <div
                                                    className="bg-blue-50 p-4 rounded-lg"
                                                    data-oid="_qua41s"
                                                >
                                                    <h4
                                                        className="font-semibold text-blue-800 mb-2"
                                                        data-oid="xnu6v.2"
                                                    >
                                                        第一步：格式验证
                                                    </h4>
                                                    <p className="text-blue-700" data-oid="z-p9yfw">
                                                        验证GTIN是否为14位数字格式
                                                    </p>
                                                </div>

                                                <div
                                                    className="bg-green-50 p-4 rounded-lg"
                                                    data-oid="2ts2sza"
                                                >
                                                    <h4
                                                        className="font-semibold text-green-800 mb-2"
                                                        data-oid="-v3wpdw"
                                                    >
                                                        第二步：校验码验证
                                                    </h4>
                                                    <p
                                                        className="text-green-700"
                                                        data-oid="q0v1_ed"
                                                    >
                                                        使用MOD 10算法验证校验码是否正确
                                                    </p>
                                                </div>

                                                <div
                                                    className="bg-yellow-50 p-4 rounded-lg"
                                                    data-oid="5-9zwa3"
                                                >
                                                    <h4
                                                        className="font-semibold text-yellow-800 mb-2"
                                                        data-oid="7-s2nrk"
                                                    >
                                                        第三步：业务规则验证
                                                    </h4>
                                                    <ul
                                                        className="text-yellow-700 space-y-1"
                                                        data-oid="gihiz69"
                                                    >
                                                        <li data-oid="v4aa0lf">• 公司前缀有效性</li>
                                                        <li data-oid="2u.jdkr">• 产品信息一致性</li>
                                                        <li data-oid="zrl2_ud">
                                                            • 编码使用权限确认
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                {/* 常见问题解答 */}
                                <section id="常见问题解答" className="mb-12" data-oid="96lla1y">
                                    <h2
                                        className="text-3xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-blue-500"
                                        data-oid="sem7s-9"
                                    >
                                        常见问题解答
                                    </h2>

                                    <div className="space-y-6" data-oid="_.._0fr">
                                        {[
                                            {
                                                q: '如何确定一个产品是否需要分配新的DI？',
                                                a: (
                                                    <div className="space-y-4" data-oid="glbwk13">
                                                        <div
                                                            className="grid md:grid-cols-2 gap-4"
                                                            data-oid="lhb4-5j"
                                                        >
                                                            <div
                                                                className="bg-green-50 p-4 rounded-lg"
                                                                data-oid="8r7g6o2"
                                                            >
                                                                <h5
                                                                    className="font-semibold text-green-800 mb-2"
                                                                    data-oid=".ujqu82"
                                                                >
                                                                    ✅ 需要新DI的情况：
                                                                </h5>
                                                                <ul
                                                                    className="text-sm text-green-700 space-y-1"
                                                                    data-oid="l0auc85"
                                                                >
                                                                    <li data-oid="xx-wmnx">
                                                                        • 产品规格型号不同
                                                                    </li>
                                                                    <li data-oid="wsn3r1q">
                                                                        • 包装规格发生变化
                                                                    </li>
                                                                    <li data-oid="7ib6bt1">
                                                                        • 灭菌方式改变
                                                                    </li>
                                                                    <li data-oid="ktcr0ok">
                                                                        •
                                                                        使用期限类型变化（从无期限变为有期限）
                                                                    </li>
                                                                </ul>
                                                            </div>
                                                            <div
                                                                className="bg-red-50 p-4 rounded-lg"
                                                                data-oid="ur4e7wh"
                                                            >
                                                                <h5
                                                                    className="font-semibold text-red-800 mb-2"
                                                                    data-oid=".c8qjh7"
                                                                >
                                                                    ❌ 不需要新DI的情况：
                                                                </h5>
                                                                <ul
                                                                    className="text-sm text-red-700 space-y-1"
                                                                    data-oid="pggfcep"
                                                                >
                                                                    <li data-oid="5fdyr14">
                                                                        • 仅生产批号不同
                                                                    </li>
                                                                    <li data-oid="u0.9m3m">
                                                                        • 仅生产日期不同
                                                                    </li>
                                                                    <li data-oid="02za-co">
                                                                        • 仅序列号不同
                                                                    </li>
                                                                    <li data-oid="s3s.onv">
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
                                                    <div className="space-y-4" data-oid="w:.eq.q">
                                                        <p
                                                            className="text-gray-700"
                                                            data-oid="3d.e56y"
                                                        >
                                                            不同包装层级需要不同的GTIN：
                                                        </p>
                                                        <div
                                                            className="bg-white p-4 rounded border"
                                                            data-oid="1nxq5nr"
                                                        >
                                                            <div
                                                                className="space-y-2 font-mono text-sm"
                                                                data-oid="p..g_h2"
                                                            >
                                                                <p data-oid="njmvixf">
                                                                    单支装输液器：
                                                                </p>
                                                                <p
                                                                    className="ml-4 text-blue-600"
                                                                    data-oid="2dy76wy"
                                                                >
                                                                    DI: (01)06901234567890
                                                                </p>
                                                                <p data-oid="sffafh2">
                                                                    10支装（中包装）：
                                                                </p>
                                                                <p
                                                                    className="ml-4 text-green-600"
                                                                    data-oid="hpot9kk"
                                                                >
                                                                    DI: (01)16901234567899
                                                                </p>
                                                                <p data-oid="_ur5-bm">
                                                                    100支装（外包装）：
                                                                </p>
                                                                <p
                                                                    className="ml-4 text-purple-600"
                                                                    data-oid="._7fcr6"
                                                                >
                                                                    DI: (01)26901234567898
                                                                </p>
                                                            </div>
                                                        </div>
                                                        <div
                                                            className="bg-yellow-50 p-3 rounded"
                                                            data-oid=".l_4vqm"
                                                        >
                                                            <p
                                                                className="text-sm text-yellow-800"
                                                                data-oid="flbujbs"
                                                            >
                                                                <strong data-oid="v6bcafk">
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
                                                data-oid="49oam9r"
                                            >
                                                <h4
                                                    className="text-lg font-semibold text-gray-800 mb-4"
                                                    data-oid="kk6wrl."
                                                >
                                                    Q{index + 1}: {faq.q}
                                                </h4>
                                                <div className="text-gray-700" data-oid="iyh_7zt">
                                                    <strong data-oid="56:k3rt">
                                                        A{index + 1}：
                                                    </strong>
                                                    <div className="mt-2" data-oid="z1e.uid">
                                                        {faq.a}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </section>

                                {/* 实际案例分析 */}
                                <section id="实际案例分析" className="mb-12" data-oid="bg9dhqb">
                                    <h2
                                        className="text-3xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-blue-500"
                                        data-oid="5d9:yjb"
                                    >
                                        实际案例分析
                                    </h2>

                                    <div className="space-y-8" data-oid="kziw8hy">
                                        <div
                                            className="bg-blue-50 p-6 rounded-lg"
                                            data-oid="gry7n8."
                                        >
                                            <h3
                                                className="text-xl font-semibold text-blue-800 mb-4"
                                                data-oid="mnnmcri"
                                            >
                                                案例一：一次性使用注射器
                                            </h3>

                                            <div className="space-y-4" data-oid="l-de-b4">
                                                <div
                                                    className="bg-white p-4 rounded border"
                                                    data-oid="u20f0.t"
                                                >
                                                    <h4
                                                        className="font-semibold mb-2"
                                                        data-oid="9-mhtqs"
                                                    >
                                                        产品信息：
                                                    </h4>
                                                    <ul
                                                        className="text-sm text-gray-700 space-y-1"
                                                        data-oid="z155qx5"
                                                    >
                                                        <li data-oid="l6gvxyi">
                                                            • 产品名称：一次性使用无菌注射器
                                                        </li>
                                                        <li data-oid="wkbbtf3">
                                                            • 规格：1ml、2ml、5ml、10ml
                                                        </li>
                                                        <li data-oid="re.u5r3">
                                                            • 包装：单支装、100支装
                                                        </li>
                                                        <li data-oid="a183_4.">
                                                            • 灭菌方式：环氧乙烷灭菌
                                                        </li>
                                                    </ul>
                                                </div>

                                                <div
                                                    className="bg-white rounded border overflow-x-auto"
                                                    data-oid="k4qcgtj"
                                                >
                                                    <table className="w-full" data-oid="ea1qd94">
                                                        <thead
                                                            className="bg-blue-100"
                                                            data-oid=":-9odwh"
                                                        >
                                                            <tr data-oid="fliy5ok">
                                                                <th
                                                                    className="px-4 py-2 text-left"
                                                                    data-oid="1-.wbv2"
                                                                >
                                                                    规格
                                                                </th>
                                                                <th
                                                                    className="px-4 py-2 text-left"
                                                                    data-oid="vome6bf"
                                                                >
                                                                    包装
                                                                </th>
                                                                <th
                                                                    className="px-4 py-2 text-left"
                                                                    data-oid="v_u.48r"
                                                                >
                                                                    DI
                                                                </th>
                                                                <th
                                                                    className="px-4 py-2 text-left"
                                                                    data-oid="5:4cf48"
                                                                >
                                                                    说明
                                                                </th>
                                                            </tr>
                                                        </thead>
                                                        <tbody
                                                            className="text-sm"
                                                            data-oid="pghron0"
                                                        >
                                                            <tr
                                                                className="border-t"
                                                                data-oid="l:csrv6"
                                                            >
                                                                <td
                                                                    className="px-4 py-2"
                                                                    data-oid=":ehn2u9"
                                                                >
                                                                    1ml
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2"
                                                                    data-oid="naae7sm"
                                                                >
                                                                    单支装
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 font-mono"
                                                                    data-oid="a248z9h"
                                                                >
                                                                    (01)06901234567890
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 text-gray-600"
                                                                    data-oid="-cj0bqi"
                                                                >
                                                                    基础编码
                                                                </td>
                                                            </tr>
                                                            <tr
                                                                className="border-t"
                                                                data-oid="b:y37q5"
                                                            >
                                                                <td
                                                                    className="px-4 py-2"
                                                                    data-oid="jbg6-3g"
                                                                >
                                                                    1ml
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2"
                                                                    data-oid="qo60dx8"
                                                                >
                                                                    100支装
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 font-mono"
                                                                    data-oid="kh4sylr"
                                                                >
                                                                    (01)16901234567897
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 text-gray-600"
                                                                    data-oid="zmn.1ui"
                                                                >
                                                                    指示符变为1
                                                                </td>
                                                            </tr>
                                                            <tr
                                                                className="border-t"
                                                                data-oid="25fg-lj"
                                                            >
                                                                <td
                                                                    className="px-4 py-2"
                                                                    data-oid="8122gk6"
                                                                >
                                                                    2ml
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2"
                                                                    data-oid="_7tj-xg"
                                                                >
                                                                    单支装
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 font-mono"
                                                                    data-oid="1eylr.0"
                                                                >
                                                                    (01)06901234567906
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 text-gray-600"
                                                                    data-oid="-qkwm:h"
                                                                >
                                                                    项目参考号+1
                                                                </td>
                                                            </tr>
                                                            <tr
                                                                className="border-t"
                                                                data-oid="4yqzy:x"
                                                            >
                                                                <td
                                                                    className="px-4 py-2"
                                                                    data-oid="e.mf7h8"
                                                                >
                                                                    5ml
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2"
                                                                    data-oid="y:7vbod"
                                                                >
                                                                    单支装
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 font-mono"
                                                                    data-oid="efj.q58"
                                                                >
                                                                    (01)06901234567913
                                                                </td>
                                                                <td
                                                                    className="px-4 py-2 text-gray-600"
                                                                    data-oid=":_xz_jk"
                                                                >
                                                                    项目参考号+2
                                                                </td>
                                                            </tr>
                                                        </tbody>
                                                    </table>
                                                </div>

                                                <div
                                                    className="bg-white p-4 rounded border"
                                                    data-oid="s.xx:q3"
                                                >
                                                    <h4
                                                        className="font-semibold mb-2"
                                                        data-oid="4d42u-l"
                                                    >
                                                        完整UDI示例：
                                                    </h4>
                                                    <div
                                                        className="text-sm space-y-2"
                                                        data-oid="lgdvxb3"
                                                    >
                                                        <p data-oid="cks_p8m">
                                                            产品：1ml注射器，单支装
                                                        </p>
                                                        <p data-oid="eq0n::o">批号：LOT20250115</p>
                                                        <p data-oid="592ysr6">
                                                            生产日期：2025年1月15日
                                                        </p>
                                                        <p data-oid="w0-xbd9">
                                                            失效日期：2028年1月15日
                                                        </p>
                                                        <div
                                                            className="bg-gray-100 p-3 rounded font-mono"
                                                            data-oid="6a_0gud"
                                                        >
                                                            (01)06901234567890(11)250115(17)280115(10)LOT20250115
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div
                                            className="bg-green-50 p-6 rounded-lg"
                                            data-oid="b:q2yul"
                                        >
                                            <h3
                                                className="text-xl font-semibold text-green-800 mb-4"
                                                data-oid="jw86168"
                                            >
                                                案例二：心脏起搏器（植入性器械）
                                            </h3>

                                            <div className="space-y-4" data-oid="05yxndr">
                                                <div
                                                    className="bg-white p-4 rounded border"
                                                    data-oid="mq20fcy"
                                                >
                                                    <h4
                                                        className="font-semibold mb-2"
                                                        data-oid="tu1ro2x"
                                                    >
                                                        产品信息：
                                                    </h4>
                                                    <ul
                                                        className="text-sm text-gray-700 space-y-1"
                                                        data-oid="v1m1d7w"
                                                    >
                                                        <li data-oid="8sfataw">
                                                            • 产品名称：植入式心脏起搏器
                                                        </li>
                                                        <li data-oid="u:k5ux0">
                                                            • 型号：PM-2024-A
                                                        </li>
                                                        <li data-oid="v7:dlu3">
                                                            • 类别：III类植入性器械
                                                        </li>
                                                        <li data-oid="z5jhj4v">
                                                            • 要求：必须有序列号
                                                        </li>
                                                    </ul>
                                                </div>

                                                <div
                                                    className="bg-white p-4 rounded border"
                                                    data-oid="iz.9ye3"
                                                >
                                                    <h4
                                                        className="font-semibold mb-2"
                                                        data-oid="8am47u7"
                                                    >
                                                        编码方案：
                                                    </h4>
                                                    <div
                                                        className="bg-gray-100 p-3 rounded font-mono text-sm"
                                                        data-oid="k6nx:rc"
                                                    >
                                                        <p data-oid="ufj7.5r">
                                                            DI：(01)06901234568001
                                                        </p>
                                                        <p data-oid="180mpoh">
                                                            PI：(11)250115(17)321231(10)BATCH001(21)SN2025010001
                                                        </p>
                                                    </div>
                                                    <div
                                                        className="mt-3 text-sm space-y-1"
                                                        data-oid="w:b0-dw"
                                                    >
                                                        <p data-oid="2nbq26:">
                                                            • 生产日期：2025年1月15日
                                                        </p>
                                                        <p data-oid="affyxy.">
                                                            • 失效日期：2032年12月31日（7年有效期）
                                                        </p>
                                                        <p data-oid="_icdl25">• 批号：BATCH001</p>
                                                        <p data-oid="mfv9ij:">
                                                            • 序列号：SN2025010001（必需）
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                {/* 附录 */}
                                <section id="附录" className="mb-12" data-oid="qav8e4n">
                                    <h2
                                        className="text-3xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-blue-500"
                                        data-oid="lo191qt"
                                    >
                                        附录
                                    </h2>

                                    <div className="space-y-8" data-oid="_eftfew">
                                        <div data-oid="a1pldd.">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-4"
                                                data-oid="3o_ht0:"
                                            >
                                                附录A：GS1应用标识符清单
                                            </h3>
                                            <div
                                                className="bg-white rounded border overflow-x-auto"
                                                data-oid="v_3u-c3"
                                            >
                                                <table className="w-full" data-oid="mz3cf1c">
                                                    <thead
                                                        className="bg-gray-100"
                                                        data-oid="aa5pf:2"
                                                    >
                                                        <tr data-oid="vxxeyrh">
                                                            <th
                                                                className="px-4 py-2 text-left"
                                                                data-oid="c7amzyi"
                                                            >
                                                                AI
                                                            </th>
                                                            <th
                                                                className="px-4 py-2 text-left"
                                                                data-oid="ux.-:ld"
                                                            >
                                                                名称
                                                            </th>
                                                            <th
                                                                className="px-4 py-2 text-left"
                                                                data-oid="p3a4m2:"
                                                            >
                                                                数据格式
                                                            </th>
                                                            <th
                                                                className="px-4 py-2 text-left"
                                                                data-oid=":i:7ixv"
                                                            >
                                                                长度
                                                            </th>
                                                            <th
                                                                className="px-4 py-2 text-left"
                                                                data-oid="htl:pty"
                                                            >
                                                                说明
                                                            </th>
                                                        </tr>
                                                    </thead>
                                                    <tbody className="text-sm" data-oid="2vd4qpx">
                                                        <tr className="border-t" data-oid="dlay51p">
                                                            <td
                                                                className="px-4 py-2 font-mono"
                                                                data-oid="ce_pq15"
                                                            >
                                                                00
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="l5fhy_0"
                                                            >
                                                                SSCC
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="g-w3exm"
                                                            >
                                                                n18
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="nra9_74"
                                                            >
                                                                固定18位
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="mdcteoh"
                                                            >
                                                                系列货运包装箱代码
                                                            </td>
                                                        </tr>
                                                        <tr className="border-t" data-oid="vxpmo52">
                                                            <td
                                                                className="px-4 py-2 font-mono"
                                                                data-oid="1ljprkp"
                                                            >
                                                                01
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="c5iithb"
                                                            >
                                                                GTIN
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="crhc88s"
                                                            >
                                                                n14
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="-s-7uz9"
                                                            >
                                                                固定14位
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="1_6itpl"
                                                            >
                                                                全球贸易项目代码
                                                            </td>
                                                        </tr>
                                                        <tr className="border-t" data-oid="ijvq:5f">
                                                            <td
                                                                className="px-4 py-2 font-mono"
                                                                data-oid="iat3b6t"
                                                            >
                                                                10
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="im_6_id"
                                                            >
                                                                批号
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="hpk2uzh"
                                                            >
                                                                an..20
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="zcwq:wy"
                                                            >
                                                                可变，最多20字符
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="ki_2v-5"
                                                            >
                                                                批号/批次号
                                                            </td>
                                                        </tr>
                                                        <tr className="border-t" data-oid="d2ld.f5">
                                                            <td
                                                                className="px-4 py-2 font-mono"
                                                                data-oid="2yy9_o6"
                                                            >
                                                                11
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="8v00zft"
                                                            >
                                                                生产日期
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="sszas95"
                                                            >
                                                                n6
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="djhdrgi"
                                                            >
                                                                固定6位
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="n1xa28n"
                                                            >
                                                                生产日期(YYMMDD)
                                                            </td>
                                                        </tr>
                                                        <tr className="border-t" data-oid="3.yp_s:">
                                                            <td
                                                                className="px-4 py-2 font-mono"
                                                                data-oid="u3l_i:m"
                                                            >
                                                                17
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="hjt6xvu"
                                                            >
                                                                失效日期
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="2mtl0kw"
                                                            >
                                                                n6
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="w89v_bb"
                                                            >
                                                                固定6位
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="is9vsr5"
                                                            >
                                                                失效日期(YYMMDD)
                                                            </td>
                                                        </tr>
                                                        <tr className="border-t" data-oid="-1-d.-5">
                                                            <td
                                                                className="px-4 py-2 font-mono"
                                                                data-oid="-beiy12"
                                                            >
                                                                21
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="6a0ry.h"
                                                            >
                                                                序列号
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="r.b9tum"
                                                            >
                                                                an..20
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="qapymp:"
                                                            >
                                                                可变，最多20字符
                                                            </td>
                                                            <td
                                                                className="px-4 py-2"
                                                                data-oid="zjfehwi"
                                                            >
                                                                序列号
                                                            </td>
                                                        </tr>
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>

                                        <div data-oid="9xyxra5">
                                            <h3
                                                className="text-xl font-semibold text-gray-800 mb-4"
                                                data-oid="k4_jz9k"
                                            >
                                                附录C：联系方式
                                            </h3>
                                            <div
                                                className="grid md:grid-cols-3 gap-6"
                                                data-oid="m0bzpn5"
                                            >
                                                <div
                                                    className="bg-blue-50 p-4 rounded-lg"
                                                    data-oid="r0fp8ii"
                                                >
                                                    <h4
                                                        className="font-semibold text-blue-800 mb-2"
                                                        data-oid="660rr:d"
                                                    >
                                                        技术支持
                                                    </h4>
                                                    <div
                                                        className="text-sm text-blue-700 space-y-1"
                                                        data-oid="a9lha5y"
                                                    >
                                                        <p data-oid="5h-shqo">
                                                            南通灵西智码科技有限公司
                                                        </p>
                                                        <p data-oid="joi0pmr">电话：400-123-4567</p>
                                                        <p data-oid="ku8e1w4">
                                                            邮箱：support@udi.com
                                                        </p>
                                                        <p data-oid="w-_i9i3">微信：UDI专家</p>
                                                    </div>
                                                </div>

                                                <div
                                                    className="bg-green-50 p-4 rounded-lg"
                                                    data-oid="5b7-:pa"
                                                >
                                                    <h4
                                                        className="font-semibold text-green-800 mb-2"
                                                        data-oid="iu9owhn"
                                                    >
                                                        GS1中国
                                                    </h4>
                                                    <div
                                                        className="text-sm text-green-700 space-y-1"
                                                        data-oid="zhm_3jj"
                                                    >
                                                        <p data-oid=".778-b5">中国物品编码中心</p>
                                                        <p data-oid="_xdbzik">
                                                            网址：www.gs1cn.org
                                                        </p>
                                                        <p data-oid="absv8lz">电话：010-84295058</p>
                                                    </div>
                                                </div>

                                                <div
                                                    className="bg-yellow-50 p-4 rounded-lg"
                                                    data-oid="wfjhm1a"
                                                >
                                                    <h4
                                                        className="font-semibold text-yellow-800 mb-2"
                                                        data-oid=":rxntob"
                                                    >
                                                        国家药监局
                                                    </h4>
                                                    <div
                                                        className="text-sm text-yellow-700 space-y-1"
                                                        data-oid="ftpa-jm"
                                                    >
                                                        <p data-oid="yc05pfw">UDI数据库：</p>
                                                        <p data-oid="omsp62s">
                                                            https://udi.nmpa.gov.cn/
                                                        </p>
                                                        <p data-oid="w0zso.a">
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
                                    data-oid="9v5e_vn"
                                >
                                    <div className="space-y-2" data-oid="s.526yg">
                                        <p data-oid="cgqi30s">
                                            <strong data-oid="ydpg7eq">文档信息</strong>
                                        </p>
                                        <p data-oid="4.kktb1">
                                            创建日期：2025年1月 | 最后更新：2025年1月 | 版本：v2.0
                                        </p>
                                        <p data-oid="fw00k8b">作者：南通灵西智码科技有限公司</p>
                                        <p data-oid="p8z4q0g">
                                            版权：© 2025 南通灵西智码科技有限公司
                                        </p>
                                        <p className="text-sm italic" data-oid="3a51_eu">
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
