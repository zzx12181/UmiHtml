'use client';

import React, { useState } from 'react';

const UDIFlowChart = () => {
    const [hoveredStep, setHoveredStep] = useState<string | null>(null);

    const standardSteps = [
        {
            id: 'di-report',
            icon: (
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" data-oid="b-dy8ba">
                    <path
                        d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"
                        data-oid="mv4n3j9"
                    />

                    <path d="M8,12V14H16V12H8M8,16V18H13V16H8Z" data-oid="0jwrg7_" />
                </svg>
            ),

            title: 'DI申报',
            desc: '向药监局提交器械标识申报',
            color: 'bg-blue-500',
            position: 'top-left',
        },
        {
            id: 'pi-coding',
            icon: (
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" data-oid="hcryh:m">
                    <path
                        d="M8,3A2,2 0 0,0 6,5V9A2,2 0 0,1 4,11H3V13H4A2,2 0 0,1 6,15V19A2,2 0 0,0 8,21H10V19H8V14A2,2 0 0,0 6,12A2,2 0 0,0 8,10V5H10V3M16,3A2,2 0 0,1 18,5V9A2,2 0 0,0 20,11H21V13H20A2,2 0 0,0 18,15V19A2,2 0 0,1 16,21H14V19H16V14A2,2 0 0,1 18,12A2,2 0 0,1 16,10V5H14V3H16Z"
                        data-oid="crczfro"
                    />
                </svg>
            ),

            title: 'PI编码',
            desc: '生成产品标识编码',
            color: 'bg-teal-500',
            position: 'top-right',
        },
        {
            id: 'manufacturer-code',
            icon: (
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" data-oid="16irdke">
                    <path
                        d="M12,3L2,12H5V20H19V12H22L12,3M12,8.75A2.25,2.25 0 0,1 14.25,11A2.25,2.25 0 0,1 12,13.25A2.25,2.25 0 0,1 9.75,11A2.25,2.25 0 0,1 12,8.75M12,15C13.5,15 16.5,15.75 16.5,17.25V18H7.5V17.25C7.5,15.75 10.5,15 12,15Z"
                        data-oid="k37:8j6"
                    />
                </svg>
            ),

            title: '厂商识别代码',
            desc: '获取GS1厂商识别代码',
            color: 'bg-indigo-500',
            position: 'mid-left',
        },
        {
            id: 'di-coding',
            icon: (
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" data-oid="05w_0p5">
                    <path
                        d="M2,6H22V18H2V6M4,8V16H20V8H4M6,10H8V14H6V10M10,10H14V12H10V10M16,10H18V14H16V10M10,14H14V16H10V14Z"
                        data-oid="km68fi7"
                    />
                </svg>
            ),

            title: 'DI编码',
            desc: '生成器械标识编码',
            color: 'bg-blue-400',
            position: 'mid-center',
        },
        {
            id: 'udi-template',
            icon: (
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" data-oid="w-f83mq">
                    <path
                        d="M5,3C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V12H19V19H5V5H12V3H5M17.78,4C17.61,4 17.43,4.07 17.3,4.2L16.08,5.41L18.58,7.91L19.8,6.7C20.06,6.44 20.06,6 19.8,5.75L18.25,4.2C18.12,4.07 17.95,4 17.78,4M15.37,6.12L8,13.5V16H10.5L17.87,8.62L15.37,6.12Z"
                        data-oid="9z2prfd"
                    />
                </svg>
            ),

            title: 'UDI标签模板',
            desc: '设计标准化标签模板',
            color: 'bg-blue-600',
            position: 'mid-right',
        },
        {
            id: 'compliance-check',
            icon: (
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" data-oid="tfm6obq">
                    <path
                        d="M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M10,17L6,13L7.41,11.59L10,14.17L16.59,7.58L18,9L10,17Z"
                        data-oid="2-5o6-_"
                    />
                </svg>
            ),

            title: '标签合规检测',
            desc: '自动检测标签合规性',
            color: 'bg-emerald-600',
            position: 'bottom-left',
        },
        {
            id: 'label-print',
            icon: (
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" data-oid="qu0vl1.">
                    <path
                        d="M18,3H6V7H18M19,12A1,1 0 0,1 18,11A1,1 0 0,1 19,10A1,1 0 0,1 20,11A1,1 0 0,1 19,12M16,19H8V14H16M19,8H5A3,3 0 0,0 2,11V17H6V21H18V17H22V11A3,3 0 0,0 19,8Z"
                        data-oid="0cx.nf4"
                    />
                </svg>
            ),

            title: 'UDI标签打印',
            desc: '批量打印UDI标签',
            color: 'bg-amber-500',
            position: 'bottom-right',
        },
    ];

    const customSteps = [
        {
            id: 'production-line',
            icon: (
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" data-oid="aia5iji">
                    <path
                        d="M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.22,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.22,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z"
                        data-oid="ankd0ft"
                    />
                </svg>
            ),

            title: '赋码生产线改造',
            desc: '生产线自动赋码集成',
            color: 'bg-purple-500',
        },
        {
            id: 'system-integration',
            icon: (
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" data-oid="zhjtbpi">
                    <path
                        d="M13,2V8H21V2M13,9V15H21V9M13,16V22H21V16M3,2V8H11V2M3,9V15H11V9M3,16V22H11V16M12,2H13V8H12M12,9H13V15H12M12,16H13V22H12M2,2H3V8H2M2,9H3V15H2M2,16H3V22H2"
                        data-oid="xi9znwi"
                    />
                </svg>
            ),

            title: 'ERP/MES/WMS集成',
            desc: '企业系统数据对接',
            color: 'bg-cyan-600',
        },
        {
            id: 'package-hierarchy',
            icon: (
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" data-oid="dzvfmtj">
                    <path
                        d="M12,2L2,7L12,12L22,7L12,2M2,17L12,22L22,17L12,12L2,17M2,12L12,17L22,12L12,7L2,12Z"
                        data-oid="h9.80a3"
                    />
                </svg>
            ),

            title: '包装层级关联',
            desc: '多级包装关系管理',
            color: 'bg-blue-400',
        },
        {
            id: 'inventory-mgmt',
            icon: (
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" data-oid="4ht_zux">
                    <path
                        d="M5,3H19A2,2 0 0,1 21,5V19A2,2 0 0,1 19,21H5A2,2 0 0,1 3,19V5A2,2 0 0,1 5,3M5,5V19H19V5H5M7,7H9V9H7V7M11,7H17V9H11V7M7,11H9V13H7V11M11,11H17V13H11V11M7,15H9V17H7V15M11,15H17V17H11V15Z"
                        data-oid="us1ldjd"
                    />
                </svg>
            ),

            title: '出入库管理',
            desc: '智能库存追踪管理',
            color: 'bg-yellow-600',
        },
        {
            id: 'anti-counterfeit',
            icon: (
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" data-oid="9n.yq.-">
                    <path
                        d="M21,11C21,16.55 17.16,21.74 12,23C6.84,21.74 3,16.55 3,11V5L12,1L21,5V11M12,7C10.89,7 10,7.89 10,9A2,2 0 0,0 12,11A2,2 0 0,0 14,9C14,7.89 13.1,7 12,7M12,14C10.67,14 8,14.67 8,16V18H16V16C16,14.67 13.33,14 12,14Z"
                        data-oid="j5yxq.f"
                    />
                </svg>
            ),

            title: '防伪/防窜',
            desc: '产品防伪防窜货',
            color: 'bg-red-500',
        },
        {
            id: 'trace-platform',
            icon: (
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" data-oid="q3qt2gj">
                    <path
                        d="M17,19H7V5H17M17,1H7C5.89,1 5,1.89 5,3V21C5,22.1 5.89,23 7,23H17C18.1,23 19,22.1 19,21V3C19,1.89 18.1,1 17,1M9,7H15V9H9V7M9,11H13V13H9V11M9,15H15V17H9V15Z"
                        data-oid="4gyrcsa"
                    />
                </svg>
            ),

            title: '追溯平台',
            desc: '消费者追溯查询',
            color: 'bg-purple-600',
        },
    ];

    const FlowStep = ({ step, isCustom = false }: { step: any; isCustom?: boolean }) => (
        <div
            className="group relative flex flex-col items-center"
            onMouseEnter={() => setHoveredStep(step.id)}
            onMouseLeave={() => setHoveredStep(null)}
            data-oid=".2a7v7."
        >
            <div
                className={`
                w-20 h-20 ${step.color} rounded-xl flex items-center justify-center text-white text-2xl
                shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300
                cursor-pointer relative overflow-hidden
            `}
                data-oid="1ygenjf"
            >
                <div
                    className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"
                    data-oid="j95k1bm"
                ></div>
                <span className="relative z-10 flex items-center justify-center" data-oid="28hkvv7">
                    {typeof step.icon === 'string' ? step.icon : step.icon}
                </span>
            </div>
            <div className="mt-3 text-center" data-oid="m2wt9.-">
                <h4
                    className="text-sm font-semibold text-gray-800 mb-1 leading-tight"
                    data-oid="81ffp2n"
                >
                    {step.title}
                </h4>
                {hoveredStep === step.id && (
                    <div
                        className="absolute z-20 bg-gray-900 text-white text-xs rounded-lg px-3 py-2 shadow-lg -top-16 left-1/2 transform -translate-x-1/2 whitespace-nowrap"
                        data-oid="p74_nr6"
                    >
                        {step.desc}
                        <div
                            className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"
                            data-oid="iz49my_"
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
        <div className={`text-2xl text-blue-400 animate-pulse ${className}`} data-oid="-.ckzap">
            {direction === 'right' && '→'}
            {direction === 'left' && '←'}
            {direction === 'down' && '↓'}
            {direction === 'up' && '↑'}
        </div>
    );

    return (
        <div className="w-full max-w-7xl mx-auto" data-oid="x41z76l">
            {/* 主标题 */}
            <div className="text-center mb-12" data-oid="mwzrq:g">
                <div
                    className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-full text-lg font-bold shadow-lg mb-4"
                    data-oid="tt4aopl"
                >
                    <span className="mr-2" data-oid="medzsdy">
                        🏭
                    </span>
                    UDI服务平台生产企业一站式UDI实施流程
                </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-12" data-oid="0d2a5en">
                {/* 标准合规方案 */}
                <div className="relative" data-oid="8vx-w98">
                    <div
                        className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 border-2 border-blue-200 shadow-lg"
                        data-oid="4k5tlkb"
                    >
                        <div className="flex items-center justify-center mb-8" data-oid="8oocx7:">
                            <div
                                className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-full font-bold text-lg shadow-lg"
                                data-oid="sfeo6q-"
                            >
                                <span className="mr-2" data-oid=":l.akh6">
                                    📋
                                </span>
                                标准合规方案
                            </div>
                        </div>

                        {/* 流程步骤网格 */}
                        <div className="space-y-8" data-oid="9m2q4:4">
                            {/* 第一行 */}
                            <div
                                className="flex justify-center items-center gap-8"
                                data-oid="6x4pliq"
                            >
                                <FlowStep step={standardSteps[0]} data-oid="kpnpfxi" />
                                <Arrow data-oid="bzq79el" />
                                <FlowStep step={standardSteps[1]} data-oid="3:fiy.." />
                            </div>

                            <Arrow
                                direction="down"
                                className="flex justify-center"
                                data-oid="rbkuhjk"
                            />

                            {/* 第二行 */}
                            <div
                                className="flex justify-center items-center gap-6"
                                data-oid="zlshdh8"
                            >
                                <FlowStep step={standardSteps[2]} data-oid="s3i2uuq" />
                                <Arrow data-oid="-q0cc.b" />
                                <FlowStep step={standardSteps[3]} data-oid="qlmhjp:" />
                                <Arrow data-oid="k34l-v3" />
                                <FlowStep step={standardSteps[4]} data-oid="l2uldqr" />
                            </div>

                            <Arrow
                                direction="down"
                                className="flex justify-center"
                                data-oid="24wmej9"
                            />

                            {/* 第三行 */}
                            <div
                                className="flex justify-center items-center gap-8"
                                data-oid="5pdhx.6"
                            >
                                <FlowStep step={standardSteps[5]} data-oid="vic_.vi" />
                                <Arrow direction="left" data-oid="_d1pq0n" />
                                <FlowStep step={standardSteps[6]} data-oid="hhjv:0l" />
                            </div>
                        </div>

                        {/* 特性标签 */}
                        <div
                            className="mt-8 flex flex-wrap gap-2 justify-center"
                            data-oid="y:82q_r"
                        >
                            <span
                                className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
                                data-oid="874z9dx"
                            >
                                药监局认证
                            </span>
                            <span
                                className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium"
                                data-oid="snkypzn"
                            >
                                GS1标准
                            </span>
                            <span
                                className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-medium"
                                data-oid="h13ryln"
                            >
                                自动合规检测
                            </span>
                        </div>
                    </div>
                </div>

                {/* 定制拓展应用 */}
                <div className="relative" data-oid="89btp5d">
                    <div
                        className="bg-gradient-to-br from-orange-50 to-red-50 p-8 border-2 border-orange-200 shadow-lg rounded-[20px] relative h-[744px]"
                        data-oid="6mj6k-z"
                    >
                        <div className="flex items-center justify-center mb-8" data-oid="ymaya3-">
                            <div
                                className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-3 rounded-full font-bold text-lg shadow-lg"
                                data-oid="gn15j1h"
                            >
                                <span className="mr-2" data-oid="wb-xp-_">
                                    🚀
                                </span>
                                定制拓展应用
                            </div>
                        </div>

                        {/* 应用模块网格 */}
                        <div
                            className="grid grid-cols-2 gap-x-12 gap-y-24 max-w-md mx-auto"
                            data-oid="nba95hf"
                        >
                            <FlowStep step={customSteps[0]} isCustom={true} data-oid="8w4g2gs" />

                            <FlowStep step={customSteps[1]} isCustom={true} data-oid="z4jklps" />

                            <FlowStep step={customSteps[2]} isCustom={true} data-oid="vhvnd.o" />

                            <FlowStep step={customSteps[3]} isCustom={true} data-oid="kx1caxi" />

                            <FlowStep step={customSteps[4]} isCustom={true} data-oid="kcyhr:a" />

                            <FlowStep step={customSteps[5]} isCustom={true} data-oid="w:m4_mr" />
                        </div>

                        {/* 特性标签 */}
                        <div
                            className="absolute bottom-8 left-8 right-8 flex flex-wrap gap-2 justify-center"
                            data-oid="o:bqh0m"
                        >
                            <span
                                className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm font-medium"
                                data-oid="sg4ytgp"
                            >
                                个性化定制
                            </span>
                            <span
                                className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-medium"
                                data-oid=":y2beim"
                            >
                                系统集成
                            </span>
                            <span
                                className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium"
                                data-oid="g08oo42"
                            >
                                全链路追溯
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* 中央数据库 */}
            <div className="flex justify-center mt-16 relative" data-oid="lso0l_b">
                <div className="relative group" data-oid="4::nzod">
                    {/* 连接线 */}
                    <div
                        className="absolute -top-8 left-1/2 transform -translate-x-1/2 w-px h-8 bg-gradient-to-b from-transparent to-blue-400"
                        data-oid="vhhwurc"
                    ></div>
                    <div
                        className="absolute -left-32 top-1/2 transform -translate-y-1/2 w-32 h-px bg-gradient-to-r from-blue-400 to-transparent"
                        data-oid="uvki1jn"
                    ></div>
                    <div
                        className="absolute -right-32 top-1/2 transform -translate-y-1/2 w-32 h-px bg-gradient-to-l from-blue-400 to-transparent"
                        data-oid="m30h_ar"
                    ></div>

                    {/* 数据库核心 */}
                    <div
                        className="w-40 h-40 bg-gradient-to-br from-blue-500 via-teal-500 to-cyan-500 rounded-3xl flex items-center justify-center text-white shadow-2xl transform hover:scale-105 transition-all duration-300 relative overflow-hidden"
                        data-oid="2si:ui-"
                    >
                        <div
                            className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                            data-oid="rw7pdf7"
                        ></div>
                        <div className="text-center relative z-10" data-oid="m9dqd.9">
                            <div className="text-4xl mb-3 animate-bounce" data-oid="f3aq_8n">
                                ☁️
                            </div>
                            <div className="text-lg font-bold" data-oid="qk946xs">
                                企业UDI
                            </div>
                            <div className="text-lg font-bold" data-oid="yrg94jb">
                                数据库
                            </div>
                            <div className="text-sm opacity-90 mt-1" data-oid="l.5dkp6">
                                统一数据中心
                            </div>
                        </div>

                        {/* 数据流动效果 */}
                        <div className="absolute inset-0 opacity-30" data-oid="kmb89g1">
                            <div
                                className="absolute top-4 left-4 w-2 h-2 bg-white rounded-full animate-ping"
                                data-oid="u:d-46j"
                            ></div>
                            <div
                                className="absolute top-8 right-6 w-1 h-1 bg-white rounded-full animate-ping animation-delay-200"
                                data-oid="0xo-4vc"
                            ></div>
                            <div
                                className="absolute bottom-6 left-8 w-1.5 h-1.5 bg-white rounded-full animate-ping animation-delay-400"
                                data-oid=".:fk:8q"
                            ></div>
                        </div>
                    </div>

                    {/* 数据库功能说明 */}
                    <div
                        className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 text-center"
                        data-oid="xkka08p"
                    >
                        <div
                            className="bg-white px-4 py-2 rounded-lg shadow-lg border border-gray-200 w-[430px]"
                            data-oid="f1m:egx"
                        >
                            <p
                                className="text-sm text-gray-600 font-medium w-[414px]"
                                data-oid="c-q:0cl"
                            >
                                统一数据存储 • 实时同步 • 安全可靠
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* 底部统计信息 */}
            <div
                className="mt-20 bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl p-8"
                data-oid="7vigxq1"
            >
                <div
                    className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center"
                    data-oid=".n17dhs"
                >
                    <div className="group" data-oid="i-j9bkr">
                        <div
                            className="text-3xl font-bold text-blue-600 mb-2 group-hover:scale-110 transition-transform"
                            data-oid="rg8fv4w"
                        >
                            99.9%
                        </div>
                        <div className="text-gray-600 font-medium" data-oid="7ojgpvo">
                            系统可用性
                        </div>
                    </div>
                    <div className="group" data-oid="1ime45l">
                        <div
                            className="text-3xl font-bold text-green-600 mb-2 group-hover:scale-110 transition-transform"
                            data-oid="0f89fv0"
                        >
                            50+
                        </div>
                        <div className="text-gray-600 font-medium" data-oid="sn0ji6-">
                            成功案例
                        </div>
                    </div>
                    <div className="group" data-oid="rvl:k-:">
                        <div
                            className="text-3xl font-bold text-purple-600 mb-2 group-hover:scale-110 transition-transform"
                            data-oid="gmjk-ex"
                        >
                            12/6
                        </div>
                        <div className="text-gray-600 font-medium" data-oid="xqckvuy">
                            技术支持
                        </div>
                    </div>
                    <div className="group" data-oid="10f.3k:">
                        <div
                            className="text-3xl font-bold text-orange-600 mb-2 group-hover:scale-110 transition-transform"
                            data-oid="53zd_c4"
                        >
                            100%
                        </div>
                        <div className="text-gray-600 font-medium" data-oid="yrkgdtk">
                            合规保障
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UDIFlowChart;
