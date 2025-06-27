'use client';

import Image from 'next/image';

interface ContactModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
}

export default function ContactModal({ isOpen, onClose, title }: ContactModalProps) {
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

                {/* 微信二维码 */}
                <div className="p-8 bg-green-50" data-oid="dso6c-8">
                    <div className="text-center" data-oid="s3f0s_f">
                        <h3 className="text-lg font-semibold text-gray-900 mb-6" data-oid="5ufut9f">
                            扫码添加微信客服
                        </h3>
                        <div className="flex justify-center mb-6" data-oid="sw8y_tr">
                            <div className="bg-white p-4 rounded-xl shadow-md" data-oid="9kl54yp">
                                <Image
                                    src="/二维码.png"
                                    alt="微信客服二维码"
                                    width={160}
                                    height={160}
                                    className="w-40 h-40"
                                    data-oid="9zroe1o"
                                />
                            </div>
                        </div>
                        <p className="text-sm text-gray-600 mb-2" data-oid="7yvb5gu">
                            扫描二维码添加微信客服
                        </p>
                        <p className="text-sm font-medium text-green-600 mb-6" data-oid="ygl5etq">
                            专业UDI咨询顾问为您服务
                        </p>
                        <div className="pt-4 border-t border-gray-200 mb-6" data-oid="eh-f_m9">
                            <div
                                className="flex items-center justify-center space-x-4 text-sm text-gray-500"
                                data-oid="vz98.gq"
                            >
                                <span data-oid="oyhgzap">📞 400-888-9999</span>
                                <span data-oid="2:p.g-j">📧 support@udi.com</span>
                            </div>
                        </div>
                        <button
                            onClick={onClose}
                            className="w-full px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
                            data-oid="1.qvwk8"
                        >
                            我知道了
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
