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
            data-oid="6qepy_l"
        >
            <div
                className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto"
                data-oid="t:.lwjj"
            >
                {/* 头部 */}
                <div
                    className="flex items-center justify-between p-6 border-b border-gray-200"
                    data-oid="ogl2t01"
                >
                    <h2 className="text-2xl font-bold text-gray-900" data-oid="9dsulc:">
                        {title}
                    </h2>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                        data-oid="20cpjf7"
                    >
                        <svg
                            className="w-5 h-5 text-gray-500"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            data-oid="3ddt4ag"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M6 18L18 6M6 6l12 12"
                                data-oid="3bqdr6j"
                            />
                        </svg>
                    </button>
                </div>

                {/* 微信二维码 */}
                <div className="p-8 bg-green-50" data-oid="_1c2pgt">
                    <div className="text-center" data-oid="5:0xg3k">
                        <div className="flex justify-center mb-6" data-oid="2db_1:e">
                            <div className="bg-white p-6 rounded-xl shadow-md" data-oid="nyz.zt3">
                                <Image
                                    src="/二维码.png"
                                    alt="微信客服二维码"
                                    width={200}
                                    height={200}
                                    className="w-[200px] h-[200px]"
                                    data-oid="52fh:u8"
                                />
                            </div>
                        </div>
                        <p className="text-sm font-medium text-green-600" data-oid="bjc5:po">
                            专业UDI咨询顾问为您服务
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
