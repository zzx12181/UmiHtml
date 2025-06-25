'use client';

import React, { useState } from 'react';

const UDIFlowChart = () => {
    const [hoveredStep, setHoveredStep] = useState<string | null>(null);

    const standardSteps = [
        {
            id: 'di-report',
            icon: '📋',
            title: 'DI申报',
            desc: '向药监局提交器械标识申报',
            color: 'bg-blue-500',
            position: 'top-left',
        },
        {
            id: 'pi-coding',
            icon: '🔢',
            title: 'PI编码',
            desc: '生成产品标识编码',
            color: 'bg-teal-500',
            position: 'top-right',
        },
        {
            id: 'manufacturer-code',
            icon: '🏭',
            title: '厂商识别代码',
            desc: '获取GS1厂商识别代码',
            color: 'bg-indigo-500',
            position: 'mid-left',
        },
        {
            id: 'di-coding',
            icon: '🆔',
            title: 'DI编码',
            desc: '生成器械标识编码',
            color: 'bg-blue-400',
            position: 'mid-center',
        },
        {
            id: 'udi-template',
            icon: '🏷️',
            title: 'UDI标签模板',
            desc: '设计标准化标签模板',
            color: 'bg-blue-600',
            position: 'mid-right',
        },
        {
            id: 'compliance-check',
            icon: '✅',
            title: '标签合规检测',
            desc: '自动检测标签合规性',
            color: 'bg-emerald-600',
            position: 'bottom-left',
        },
        {
            id: 'label-print',
            icon: '🖨️',
            title: 'UDI标签打印',
            desc: '批量打印UDI标签',
            color: 'bg-amber-500',
            position: 'bottom-right',
        },
    ];

    const customSteps = [
        {
            id: 'production-line',
            icon: '⚙️',
            title: '赋码生产线改造',
            desc: '生产线自动赋码集成',
            color: 'bg-purple-500',
        },
        {
            id: 'system-integration',
            icon: '🔗',
            title: 'ERP/MES/WMS集成',
            desc: '企业系统数据对接',
            color: 'bg-cyan-600',
        },
        {
            id: 'package-hierarchy',
            icon: '📦',
            title: '包装层级关联',
            desc: '多级包装关系管理',
            color: 'bg-blue-400',
        },
        {
            id: 'inventory-mgmt',
            icon: '📊',
            title: '出入库管理',
            desc: '智能库存追踪管理',
            color: 'bg-yellow-600',
        },
        {
            id: 'delivery-mgmt',
            icon: '🚚',
            title: '配送管理',
            desc: '全程物流追踪',
            color: 'bg-teal-500',
        },
        {
            id: 'anti-counterfeit',
            icon: '🛡️',
            title: '防伪/防窜',
            desc: '产品防伪防窜货',
            color: 'bg-red-500',
        },
        {
            id: 'trace-platform',
            icon: '📱',
            title: '追溯平台',
            desc: '消费者追溯查询',
            color: 'bg-purple-600',
        },
        {
            id: 'hospital-app',
            icon: '🏥',
            title: '医疗机构应用',
            desc: '医院端管理应用',
            color: 'bg-rose-500',
        },
    ];

    const FlowStep = ({ step, isCustom = false }: { step: any; isCustom?: boolean }) => (
        <div
            className="group relative flex flex-col items-center"
            onMouseEnter={() => setHoveredStep(step.id)}
            onMouseLeave={() => setHoveredStep(null)}
            data-oid="ifafs4z"
        >
            <div
                className={`
                w-20 h-20 ${step.color} rounded-xl flex items-center justify-center text-white text-2xl
                shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300
                cursor-pointer relative overflow-hidden
            `}
                data-oid="t4v40u5"
            >
                <div
                    className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"
                    data-oid="l0ccx0v"
                ></div>
                <span className="relative z-10 flex items-center justify-center" data-oid="hrhx7n4">
                    {step.icon}
                </span>
            </div>
            <div className="mt-3 text-center" data-oid="lvw.b1a">
                <h4
                    className="text-sm font-semibold text-gray-800 mb-1 leading-tight"
                    data-oid="k5_mh-."
                >
                    {step.title}
                </h4>
                {hoveredStep === step.id && (
                    <div
                        className="absolute z-20 bg-gray-900 text-white text-xs rounded-lg px-3 py-2 shadow-lg -top-16 left-1/2 transform -translate-x-1/2 whitespace-nowrap"
                        data-oid="smg_w5s"
                    >
                        {step.desc}
                        <div
                            className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"
                            data-oid="6fbt.uc"
                        ></div>
                    </div>
                )}
            </div>
        </div>
    );

    const Arrow = ({
        direction = 'right',
        className = '',
    }: {
        direction?: string;
        className?: string;
    }) => (
        <div className={`text-2xl text-blue-400 animate-pulse ${className}`} data-oid="kjia:9a">
            {direction === 'right' && '→'}
            {direction === 'left' && '←'}
            {direction === 'down' && '↓'}
            {direction === 'up' && '↑'}
        </div>
    );

    return (
        <div className="w-full max-w-7xl mx-auto" data-oid="k3:maly">
            {/* 主标题 */}
            <div className="text-center mb-12" data-oid="nckfxe4">
                <div
                    className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-full text-lg font-bold shadow-lg mb-4"
                    data-oid="g95iu45"
                >
                    <span className="mr-2" data-oid="rjga3pd">
                        🏭
                    </span>
                    GS1 UDI服务平台生产企业一站式UDI实施流程
                </div>
                <p className="text-gray-600 text-lg" data-oid="-ku21xp">
                    从标准合规到定制拓展，全方位UDI解决方案
                </p>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-12" data-oid="._eq.4m">
                {/* 标准合规方案 */}
                <div className="relative" data-oid="lmre4.9">
                    <div
                        className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 border-2 border-blue-200 shadow-lg"
                        data-oid="7ceg1fu"
                    >
                        <div className="flex items-center justify-center mb-8" data-oid="_rccgd_">
                            <div
                                className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-full font-bold text-lg shadow-lg"
                                data-oid="jxl0fpo"
                            >
                                <span className="mr-2" data-oid="cjp8mq9">
                                    📋
                                </span>
                                标准合规方案
                            </div>
                        </div>

                        {/* 流程步骤网格 */}
                        <div className="space-y-8" data-oid="kqh4-qi">
                            {/* 第一行 */}
                            <div
                                className="flex justify-center items-center gap-8"
                                data-oid="e71v4l:"
                            >
                                <FlowStep step={standardSteps[0]} data-oid="vmnx4qd" />
                                <Arrow data-oid="no7qbz1" />
                                <FlowStep step={standardSteps[1]} data-oid="_cpvs-c" />
                            </div>

                            <Arrow
                                direction="down"
                                className="flex justify-center"
                                data-oid="6qhu7d7"
                            />

                            {/* 第二行 */}
                            <div
                                className="flex justify-center items-center gap-6"
                                data-oid="3lbef1p"
                            >
                                <FlowStep step={standardSteps[2]} data-oid="n0ta:55" />
                                <Arrow data-oid="2i5re91" />
                                <FlowStep step={standardSteps[3]} data-oid=".u7ucx2" />
                                <Arrow data-oid="lpcp5pq" />
                                <FlowStep step={standardSteps[4]} data-oid="f-iikls" />
                            </div>

                            <Arrow
                                direction="down"
                                className="flex justify-center"
                                data-oid=".lt0m31"
                            />

                            {/* 第三行 */}
                            <div
                                className="flex justify-center items-center gap-8"
                                data-oid="gnzsfz6"
                            >
                                <FlowStep step={standardSteps[5]} data-oid="4_jz9_n" />
                                <Arrow direction="left" data-oid="u6gkm-y" />
                                <FlowStep step={standardSteps[6]} data-oid="s1_ji5c" />
                            </div>
                        </div>

                        {/* 特性标签 */}
                        <div
                            className="mt-8 flex flex-wrap gap-2 justify-center"
                            data-oid=".nmd1g:"
                        >
                            <span
                                className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
                                data-oid="hbrk6m:"
                            >
                                药监局认证
                            </span>
                            <span
                                className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium"
                                data-oid=".l-_5et"
                            >
                                GS1标准
                            </span>
                            <span
                                className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-medium"
                                data-oid="d6.75cf"
                            >
                                自动合规检测
                            </span>
                        </div>
                    </div>
                </div>

                {/* 定制拓展应用 */}
                <div className="relative" data-oid="9q1v1zv">
                    <div
                        className="bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl p-8 border-2 border-orange-200 shadow-lg"
                        data-oid="9f.1f3m"
                    >
                        <div className="flex items-center justify-center mb-8" data-oid="bgurn--">
                            <div
                                className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-3 rounded-full font-bold text-lg shadow-lg"
                                data-oid="0t3nw2h"
                            >
                                <span className="mr-2" data-oid="_mh5a5n">
                                    🚀
                                </span>
                                定制拓展应用
                            </div>
                        </div>

                        {/* 应用模块网格 */}
                        <div className="grid grid-cols-2 gap-6" data-oid="lr1jgff">
                            {customSteps.map((step, index) => (
                                <div
                                    key={step.id}
                                    className="flex justify-center items-center"
                                    data-oid="dt_juqk"
                                >
                                    <FlowStep step={step} isCustom={true} data-oid="9c99ido" />
                                </div>
                            ))}
                        </div>

                        {/* 特性标签 */}
                        <div
                            className="mt-8 flex flex-wrap gap-2 justify-center"
                            data-oid="7958mt3"
                        >
                            <span
                                className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm font-medium"
                                data-oid="z5b.bby"
                            >
                                个性化定制
                            </span>
                            <span
                                className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-medium"
                                data-oid="tyu.577"
                            >
                                系统集成
                            </span>
                            <span
                                className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium"
                                data-oid="srkkqt0"
                            >
                                全链路追溯
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* 中央数据库 */}
            <div className="flex justify-center mt-16 relative" data-oid="g25.8xs">
                <div className="relative group" data-oid="-k__aw:">
                    {/* 连接线 */}
                    <div
                        className="absolute -top-8 left-1/2 transform -translate-x-1/2 w-px h-8 bg-gradient-to-b from-transparent to-blue-400"
                        data-oid="l562v3l"
                    ></div>
                    <div
                        className="absolute -left-32 top-1/2 transform -translate-y-1/2 w-32 h-px bg-gradient-to-r from-blue-400 to-transparent"
                        data-oid="vpxc5bw"
                    ></div>
                    <div
                        className="absolute -right-32 top-1/2 transform -translate-y-1/2 w-32 h-px bg-gradient-to-l from-blue-400 to-transparent"
                        data-oid="ld0g0n5"
                    ></div>

                    {/* 数据库核心 */}
                    <div
                        className="w-40 h-40 bg-gradient-to-br from-blue-500 via-teal-500 to-cyan-500 rounded-3xl flex items-center justify-center text-white shadow-2xl transform hover:scale-105 transition-all duration-300 relative overflow-hidden"
                        data-oid="g2p62q5"
                    >
                        <div
                            className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                            data-oid="9kp9jx2"
                        ></div>
                        <div className="text-center relative z-10" data-oid="lp25x79">
                            <div className="text-4xl mb-3 animate-bounce" data-oid="vfil2ou">
                                ☁️
                            </div>
                            <div className="text-lg font-bold" data-oid="66xfxx3">
                                企业UDI
                            </div>
                            <div className="text-lg font-bold" data-oid="sxfqqnr">
                                数据库
                            </div>
                            <div className="text-sm opacity-90 mt-1" data-oid="roz:ji.">
                                统一数据中心
                            </div>
                        </div>

                        {/* 数据流动效果 */}
                        <div className="absolute inset-0 opacity-30" data-oid=":gk19vv">
                            <div
                                className="absolute top-4 left-4 w-2 h-2 bg-white rounded-full animate-ping"
                                data-oid="4fuv3q:"
                            ></div>
                            <div
                                className="absolute top-8 right-6 w-1 h-1 bg-white rounded-full animate-ping animation-delay-200"
                                data-oid="yqkyzyl"
                            ></div>
                            <div
                                className="absolute bottom-6 left-8 w-1.5 h-1.5 bg-white rounded-full animate-ping animation-delay-400"
                                data-oid="z9s1l6k"
                            ></div>
                        </div>
                    </div>

                    {/* 数据库功能说明 */}
                    <div
                        className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 text-center"
                        data-oid="y4zm1dx"
                    >
                        <div
                            className="bg-white px-4 py-2 rounded-lg shadow-lg border border-gray-200"
                            data-oid="bufv:o:"
                        >
                            <p className="text-sm text-gray-600 font-medium" data-oid="cgqu35w">
                                统一数据存储 • 实时同步 • 安全可靠
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* 底部统计信息 */}
            <div
                className="mt-20 bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl p-8"
                data-oid="4_m_-0-"
            >
                <div
                    className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center"
                    data-oid="m2vszgp"
                >
                    <div className="group" data-oid="2gur6di">
                        <div
                            className="text-3xl font-bold text-blue-600 mb-2 group-hover:scale-110 transition-transform"
                            data-oid="j02vqbc"
                        >
                            99.9%
                        </div>
                        <div className="text-gray-600 font-medium" data-oid="suat8fj">
                            系统可用性
                        </div>
                    </div>
                    <div className="group" data-oid="m-j_pzf">
                        <div
                            className="text-3xl font-bold text-green-600 mb-2 group-hover:scale-110 transition-transform"
                            data-oid="9azu1ic"
                        >
                            50+
                        </div>
                        <div className="text-gray-600 font-medium" data-oid="i65nxc7">
                            成功案例
                        </div>
                    </div>
                    <div className="group" data-oid="825fys8">
                        <div
                            className="text-3xl font-bold text-purple-600 mb-2 group-hover:scale-110 transition-transform"
                            data-oid="_x9vjao"
                        >
                            24/7
                        </div>
                        <div className="text-gray-600 font-medium" data-oid="_1tdf2y">
                            技术支持
                        </div>
                    </div>
                    <div className="group" data-oid="simx-e:">
                        <div
                            className="text-3xl font-bold text-orange-600 mb-2 group-hover:scale-110 transition-transform"
                            data-oid="r55pymh"
                        >
                            100%
                        </div>
                        <div className="text-gray-600 font-medium" data-oid="xughte:">
                            合规保障
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UDIFlowChart;
