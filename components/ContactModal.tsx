'use client';

import { useState } from 'react';

interface ContactModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
}

export default function ContactModal({ isOpen, onClose, title }: ContactModalProps) {
    const [formData, setFormData] = useState({
        name: '',
        company: '',
        phone: '',
        email: '',
        message: '',
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // 这里可以添加提交逻辑
        console.log('提交表单:', formData);
        // 显示成功消息
        alert('感谢您的咨询！我们的专家将在24小时内与您联系。');
        onClose();
        // 重置表单
        setFormData({
            name: '',
            company: '',
            phone: '',
            email: '',
            message: '',
        });
    };

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
            data-oid="l.-6ufp"
        >
            <div
                className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto"
                data-oid="sbz0dyv"
            >
                {/* 头部 */}
                <div
                    className="flex items-center justify-between p-6 border-b border-gray-200"
                    data-oid="eseckvm"
                >
                    <h2 className="text-2xl font-bold text-gray-900" data-oid="1qajnlj">
                        {title}
                    </h2>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                        data-oid=".n4z_n1"
                    >
                        <svg
                            className="w-5 h-5 text-gray-500"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            data-oid="z3u73co"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M6 18L18 6M6 6l12 12"
                                data-oid="7q_kjf_"
                            />
                        </svg>
                    </button>
                </div>

                {/* 联系方式信息 */}
                <div className="p-6 bg-blue-50 border-b border-gray-200" data-oid="dso6c-8">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4" data-oid="5ufut9f">
                        多种联系方式
                    </h3>
                    <div className="space-y-3" data-oid="d::v14b">
                        <div className="flex items-center space-x-3" data-oid=":bypy7d">
                            <div
                                className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center"
                                data-oid="hl-h5im"
                            >
                                <span className="text-white text-sm" data-oid="l6f:_5j">
                                    📞
                                </span>
                            </div>
                            <div data-oid="d5.xu01">
                                <p className="font-medium text-gray-900" data-oid="o44jvqm">
                                    技术支持热线
                                </p>
                                <p className="text-blue-600 font-semibold" data-oid="48nbyk:">
                                    400-888-9999
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-3" data-oid="::x-.1u">
                            <div
                                className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center"
                                data-oid="02adlcb"
                            >
                                <span className="text-white text-sm" data-oid="b_gt8ii">
                                    💬
                                </span>
                            </div>
                            <div data-oid="qfcblzp">
                                <p className="font-medium text-gray-900" data-oid="5s4_zh2">
                                    微信客服
                                </p>
                                <p className="text-green-600 font-semibold" data-oid=":poxbn3">
                                    UDI专家
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-3" data-oid="yr5270w">
                            <div
                                className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center"
                                data-oid="7_o-etn"
                            >
                                <span className="text-white text-sm" data-oid="ehrlbyy">
                                    📧
                                </span>
                            </div>
                            <div data-oid="uy:l9:y">
                                <p className="font-medium text-gray-900" data-oid="j244uwt">
                                    邮箱咨询
                                </p>
                                <p className="text-purple-600 font-semibold" data-oid="23y88-n">
                                    support@udi.com
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 表单 */}
                <form onSubmit={handleSubmit} className="p-6" data-oid="ojquexh">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4" data-oid="24g-uhe">
                        留下您的信息
                    </h3>
                    <div className="space-y-4" data-oid="0paz1y.">
                        <div data-oid="7liu.yi">
                            <label
                                htmlFor="name"
                                className="block text-sm font-medium text-gray-700 mb-1"
                                data-oid="o.zrujf"
                            >
                                姓名 *
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                required
                                value={formData.name}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="请输入您的姓名"
                                data-oid="4a5t_qo"
                            />
                        </div>
                        <div data-oid="92xxxgp">
                            <label
                                htmlFor="company"
                                className="block text-sm font-medium text-gray-700 mb-1"
                                data-oid=".dzart0"
                            >
                                公司名称
                            </label>
                            <input
                                type="text"
                                id="company"
                                name="company"
                                value={formData.company}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="请输入公司名称"
                                data-oid="mndu4rz"
                            />
                        </div>
                        <div data-oid="pgros:3">
                            <label
                                htmlFor="phone"
                                className="block text-sm font-medium text-gray-700 mb-1"
                                data-oid="w7u-qw8"
                            >
                                联系电话 *
                            </label>
                            <input
                                type="tel"
                                id="phone"
                                name="phone"
                                required
                                value={formData.phone}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="请输入联系电话"
                                data-oid="lwdz48_"
                            />
                        </div>
                        <div data-oid="c5d.9wm">
                            <label
                                htmlFor="email"
                                className="block text-sm font-medium text-gray-700 mb-1"
                                data-oid="uk7hu4c"
                            >
                                邮箱地址
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="请输入邮箱地址"
                                data-oid="jsswqbg"
                            />
                        </div>
                        <div data-oid=".xccsyf">
                            <label
                                htmlFor="message"
                                className="block text-sm font-medium text-gray-700 mb-1"
                                data-oid="_nlb.8."
                            >
                                咨询内容
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                rows={3}
                                value={formData.message}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                                placeholder="请描述您的需求或问题"
                                data-oid="-:94vt-"
                            />
                        </div>
                    </div>

                    <div className="flex space-x-3 mt-6" data-oid="58w:udk">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                            data-oid="1es0pup"
                        >
                            取消
                        </button>
                        <button
                            type="submit"
                            className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                            data-oid="tm07mia"
                        >
                            提交咨询
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
