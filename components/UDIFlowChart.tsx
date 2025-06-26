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
    ];

    const FlowStep = ({ step, isCustom = false }: { step: any; isCustom?: boolean }) => (
        <div
            className="group relative flex flex-col items-center"
            onMouseEnter={() => setHoveredStep(step.id)}
            onMouseLeave={() => setHoveredStep(null)}
            data-oid="xzi3q4b"
        >
            <div
                className={`
                w-20 h-20 ${step.color} rounded-xl flex items-center justify-center text-white text-2xl
                shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300
                cursor-pointer relative overflow-hidden
            `}
                data-oid="waiowi_"
            >
                <div
                    className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"
                    data-oid="sak3le9"
                ></div>
                <span className="relative z-10 flex items-center justify-center" data-oid="s93cux7">
                    {step.icon}
                </span>
            </div>
            <div className="mt-3 text-center" data-oid=".k_8nl.">
                <h4
                    className="text-sm font-semibold text-gray-800 mb-1 leading-tight"
                    data-oid="4uejk1-"
                >
                    {step.title}
                </h4>
                {hoveredStep === step.id && (
                    <div
                        className="absolute z-20 bg-gray-900 text-white text-xs rounded-lg px-3 py-2 shadow-lg -top-16 left-1/2 transform -translate-x-1/2 whitespace-nowrap"
                        data-oid="5wopncj"
                    >
                        {step.desc}
                        <div
                            className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"
                            data-oid="9_6okpt"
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
        <div className={`text-2xl text-blue-400 animate-pulse ${className}`} data-oid="rxasuw4">
            {direction === 'right' && '→'}
            {direction === 'left' && '←'}
            {direction === 'down' && '↓'}
            {direction === 'up' && '↑'}
        </div>
    );

    return (
        <div className="w-full max-w-7xl mx-auto" data-oid="__g1x2v">
            {/* 主标题 */}
            <div className="text-center mb-12" data-oid="9rs-le8">
                <div
                    className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-full text-lg font-bold shadow-lg mb-4"
                    data-oid="033vrt0"
                    key="olk-gRYr"
                >
                    <span className="mr-2" data-oid="awt4oy4">
                        🏭
                    </span>
                    UDI服务平台生产企业一站式UDI实施流程
                </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-12" data-oid="484giyn">
                {/* 标准合规方案 */}
                <div className="relative" data-oid="tklifrm">
                    <div
                        className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 border-2 border-blue-200 shadow-lg"
                        data-oid="936gdz:"
                    >
                        <div className="flex items-center justify-center mb-8" data-oid="v51chv2">
                            <div
                                className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-full font-bold text-lg shadow-lg"
                                data-oid="7d4b5s8"
                            >
                                <span className="mr-2" data-oid="v_:nq.7">
                                    📋
                                </span>
                                标准合规方案
                            </div>
                        </div>

                        {/* 流程步骤网格 */}
                        <div className="space-y-8" data-oid="t6k4qck">
                            {/* 第一行 */}
                            <div
                                className="flex justify-center items-center gap-8"
                                data-oid="gabmh2e"
                            >
                                <FlowStep step={standardSteps[0]} data-oid="eexrg-t" />
                                <Arrow data-oid="_.jykw5" />
                                <FlowStep step={standardSteps[1]} data-oid="p_uwcrk" />
                            </div>

                            <Arrow
                                direction="down"
                                className="flex justify-center"
                                data-oid="4g2ljtn"
                            />

                            {/* 第二行 */}
                            <div
                                className="flex justify-center items-center gap-6"
                                data-oid="c7_u8x2"
                            >
                                <FlowStep step={standardSteps[2]} data-oid="va95wiy" />
                                <Arrow data-oid="j2gygth" />
                                <FlowStep step={standardSteps[3]} data-oid="06kia6m" />
                                <Arrow data-oid="8j2o21y" />
                                <FlowStep step={standardSteps[4]} data-oid="72fn7fe" />
                            </div>

                            <Arrow
                                direction="down"
                                className="flex justify-center"
                                data-oid="d3r2jpe"
                            />

                            {/* 第三行 */}
                            <div
                                className="flex justify-center items-center gap-8"
                                data-oid=".m61p06"
                            >
                                <FlowStep step={standardSteps[5]} data-oid="g4yk8_4" />
                                <Arrow direction="left" data-oid="l26b2af" />
                                <FlowStep step={standardSteps[6]} data-oid="1gep::o" />
                            </div>
                        </div>

                        {/* 特性标签 */}
                        <div
                            className="mt-8 flex flex-wrap gap-2 justify-center"
                            data-oid="f6t-wl_"
                        >
                            <span
                                className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
                                data-oid="_7t.jt7"
                            >
                                药监局认证
                            </span>
                            <span
                                className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium"
                                data-oid="mn8mm2_"
                            >
                                GS1标准
                            </span>
                            <span
                                className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-medium"
                                data-oid="r8mdfg1"
                            >
                                自动合规检测
                            </span>
                        </div>
                    </div>
                </div>

                {/* 定制拓展应用 */}
                <div className="relative" data-oid="-urqf-a">
                    <div
                        className="bg-gradient-to-br from-orange-50 to-red-50 p-8 border-2 border-orange-200 shadow-lg rounded-[20px] h-[743px]"
                        data-oid="0wgkl6."
                    >
                        <div className="flex items-center justify-center mb-8" data-oid="kkmf465">
                            <div
                                className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-3 rounded-full font-bold text-lg shadow-lg"
                                data-oid=":8wdjbm"
                            >
                                <span className="mr-2" data-oid="kvv17hn">
                                    🚀
                                </span>
                                定制拓展应用
                            </div>
                        </div>

                        {/* 应用模块网格 */}
                        <div className="space-y-8" data-oid="fmi455e">
                            {/* 第一行 */}
                            <div
                                className="flex justify-center items-center gap-12"
                                data-oid="custom-row-1"
                            >
                                <FlowStep
                                    step={customSteps[0]}
                                    isCustom={true}
                                    data-oid="custom-step-1"
                                />

                                <FlowStep
                                    step={customSteps[1]}
                                    isCustom={true}
                                    data-oid="custom-step-2"
                                />
                            </div>

                            <div className="flex justify-center" data-oid="custom-spacer-1">
                                <div className="h-6" data-oid="j:l-c2f"></div>
                            </div>

                            {/* 第二行 */}
                            <div
                                className="flex justify-center items-center gap-12"
                                data-oid="custom-row-2"
                            >
                                <FlowStep
                                    step={customSteps[2]}
                                    isCustom={true}
                                    data-oid="custom-step-3"
                                />

                                <FlowStep
                                    step={customSteps[3]}
                                    isCustom={true}
                                    data-oid="custom-step-4"
                                />
                            </div>

                            <div className="flex justify-center" data-oid="custom-spacer-2">
                                <div className="h-6" data-oid=":e89woc"></div>
                            </div>

                            {/* 第三行 */}
                            <div
                                className="flex justify-center items-center gap-12"
                                data-oid="custom-row-3"
                            >
                                <FlowStep
                                    step={customSteps[4]}
                                    isCustom={true}
                                    data-oid="custom-step-5"
                                />

                                <FlowStep
                                    step={customSteps[5]}
                                    isCustom={true}
                                    data-oid="custom-step-6"
                                />
                            </div>
                        </div>

                        {/* 特性标签 */}
                        <div
                            className="mt-8 flex flex-wrap gap-2 justify-center"
                            data-oid="yn1dw1r"
                        >
                            <span
                                className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm font-medium"
                                data-oid="619dkan"
                            >
                                个性化定制
                            </span>
                            <span
                                className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-medium"
                                data-oid="i5d9y7b"
                            >
                                系统集成
                            </span>
                            <span
                                className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium"
                                data-oid="2on8g0."
                            >
                                全链路追溯
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* 中央数据库 */}
            <div className="flex justify-center mt-16 relative" data-oid="-tct.kx">
                <div className="relative group" data-oid="7ii7zya">
                    {/* 连接线 */}
                    <div
                        className="absolute -top-8 left-1/2 transform -translate-x-1/2 w-px h-8 bg-gradient-to-b from-transparent to-blue-400"
                        data-oid=":p8muqe"
                    ></div>
                    <div
                        className="absolute -left-32 top-1/2 transform -translate-y-1/2 w-32 h-px bg-gradient-to-r from-blue-400 to-transparent"
                        data-oid="ruz5l6y"
                    ></div>
                    <div
                        className="absolute -right-32 top-1/2 transform -translate-y-1/2 w-32 h-px bg-gradient-to-l from-blue-400 to-transparent"
                        data-oid="wwd53ph"
                    ></div>

                    {/* 数据库核心 */}
                    <div
                        className="w-40 h-40 bg-gradient-to-br from-blue-500 via-teal-500 to-cyan-500 rounded-3xl flex items-center justify-center text-white shadow-2xl transform hover:scale-105 transition-all duration-300 relative overflow-hidden"
                        data-oid="mkc0xsb"
                    >
                        <div
                            className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                            data-oid="5fmpd31"
                        ></div>
                        <div className="text-center relative z-10" data-oid="kpx0vw1">
                            <div className="text-4xl mb-3 animate-bounce" data-oid="jfuwspd">
                                ☁️
                            </div>
                            <div className="text-lg font-bold" data-oid="2z66alz">
                                企业UDI
                            </div>
                            <div className="text-lg font-bold" data-oid="z042y1v">
                                数据库
                            </div>
                            <div className="text-sm opacity-90 mt-1" data-oid="4mfahj:">
                                统一数据中心
                            </div>
                        </div>

                        {/* 数据流动效果 */}
                        <div className="absolute inset-0 opacity-30" data-oid="y_nrt8g">
                            <div
                                className="absolute top-4 left-4 w-2 h-2 bg-white rounded-full animate-ping"
                                data-oid="t78oi6:"
                            ></div>
                            <div
                                className="absolute top-8 right-6 w-1 h-1 bg-white rounded-full animate-ping animation-delay-200"
                                data-oid="g3ai9kx"
                            ></div>
                            <div
                                className="absolute bottom-6 left-8 w-1.5 h-1.5 bg-white rounded-full animate-ping animation-delay-400"
                                data-oid="w8098qm"
                            ></div>
                        </div>
                    </div>

                    {/* 数据库功能说明 */}
                    <div
                        className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 text-center"
                        data-oid="1yrs271"
                    >
                        <div
                            className="bg-white px-4 py-2 rounded-lg shadow-lg border border-gray-200"
                            data-oid="cwvyu16"
                        >
                            <p className="text-sm text-gray-600 font-medium" data-oid=":omojcx">
                                统一数据存储 • 实时同步 • 安全可靠
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* 底部统计信息 */}
            <div
                className="mt-20 bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl p-8"
                data-oid="5wmv33t"
            >
                <div
                    className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center"
                    data-oid="m25b8-d"
                >
                    <div className="group" data-oid=".mxi0tg">
                        <div
                            className="text-3xl font-bold text-blue-600 mb-2 group-hover:scale-110 transition-transform"
                            data-oid="nezn73:"
                        >
                            99.9%
                        </div>
                        <div className="text-gray-600 font-medium" data-oid="eo8u-jd">
                            系统可用性
                        </div>
                    </div>
                    <div className="group" data-oid="2qi.pw8">
                        <div
                            className="text-3xl font-bold text-green-600 mb-2 group-hover:scale-110 transition-transform"
                            data-oid="1jusk1_"
                        >
                            50+
                        </div>
                        <div className="text-gray-600 font-medium" data-oid=":9-pjy2">
                            成功案例
                        </div>
                    </div>
                    <div className="group" data-oid="3hv36bh">
                        <div
                            className="text-3xl font-bold text-purple-600 mb-2 group-hover:scale-110 transition-transform"
                            data-oid="aln9mrx"
                        >
                            24/7
                        </div>
                        <div className="text-gray-600 font-medium" data-oid="j0w1lca">
                            技术支持
                        </div>
                    </div>
                    <div className="group" data-oid="z4t.muj">
                        <div
                            className="text-3xl font-bold text-orange-600 mb-2 group-hover:scale-110 transition-transform"
                            data-oid="_ikv0cf"
                        >
                            100%
                        </div>
                        <div className="text-gray-600 font-medium" data-oid="olog4-s">
                            合规保障
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UDIFlowChart;
