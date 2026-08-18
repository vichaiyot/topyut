'use client'

import React from 'react'

interface QualificationItem {
    id: string
    text: string
}

const leftItems: QualificationItem[] = [
    {
        id: 'qual-1',
        text: 'จดทะเบียนบิติคนคลองของกระทรวงพาณิชย์'
    },
    {
        id: 'qual-2',
        text: 'มีใบรับรองมาตรฐานค่า เช่น อย., GMP, ISO, HACCP, HALAL เป็นต้น'
    },
    {
        id: 'qual-3',
        text: 'มีอกสารรายละเอียดเกี่ยวกับบริษัท (Company Profile) หรือ รายละเอียดเกี่ยวกับสินค้า (Product Profile)'
    }
]

const rightItems: QualificationItem[] = [
    {
        id: 'qual-4',
        text: 'ต้องเป็นสินค้าไทย'
    },
    {
        id: 'qual-5',
        text: 'เป็นสมาชิกกรรมสมเสริมการค้าระหว่างประเทศ หรือสมาชิก Thaitrade.com'
    },
    {
        id: 'qual-6',
        text: 'คุณสมบัติเพิ่มเติมฯ ตามข้อกำหนดของแต่งแพลตฟอร์ม'
    }
]

function Qualification() {
    return (
        <section className="w-full bg-[#333535] py-12 sm:py-16 md:py-20 lg:py-24 2xl:py-28 px-4 sm:px-6 md:px-8">
            <div className="max-w-7xl mx-auto">
                
                {/* Main Card */}
                <div className="
                    relative
                    
                    bg-[#1E2020]
                    border border-[#27272a]
                    rounded-3xl
                    p-8 sm:p-10 md:p-12 lg:p-16
                    overflow-hidden
                    shadow-lg
                ">
                    
                    {/* Decorative gradient corner - Yellow glow */}
                    <div className="absolute top-[-150px] right-[-140px] w-[450px] h-[450px] bg-gradient-to-br from-[#FFCC00]/50 to-transparent rounded-full blur-3xl pointer-events-none" />
                    
                    {/* Additional glow layer for more depth */}
                    <div className="absolute top-12 right-12 w-96 h-96 bg-gradient-to-br from-[#FFCC00]/5 to-transparent rounded-full blur-3xl pointer-events-none" />
                    
                    <div className="relative z-10">
                        
                        {/* Title with accent bar */}
                        <div className="mb-10 sm:mb-12 md:mb-16 flex items-center gap-4">
                            <div className="h-[40px] w-1.5 bg-gradient-to-b from-[#FFCC00] to-yellow-600 " />
                            <h2 className="font-line text-[32px]  font-bold text-white">
                                คุณสมบัติเบื้องต้น
                            </h2>
                        </div>

                        {/* Qualifications Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 md:gap-12 lg:gap-16">
                            
                            {/* Left Column */}
                            <div className="space-y-5 sm:space-y-6 md:space-y-7">
                                {leftItems.map((item) => (
                                    <div
                                        key={item.id}
                                        className="flex items-start gap-4 sm:gap-5"
                                    >
                                        {/* Checkmark Icon */}
                                        <div className="
                                            flex-shrink-0
                                            w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8
                                            rounded-full
                                            bg-[#FFCC00]
                                            flex
                                            items-center
                                            justify-center
                                            mt-1
                                        ">
                                            <svg
                                                className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-black"
                                                fill="currentColor"
                                                viewBox="0 0 20 20"
                                            >
                                                <path
                                                    fillRule="evenodd"
                                                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                                    clipRule="evenodd"
                                                />
                                            </svg>
                                        </div>

                                        {/* Text */}
                                        <p className="text-[20px] text-gray-200 font-normal leading-relaxed pt-0.5">
                                            {item.text}
                                        </p>
                                    </div>
                                ))}
                            </div>

                            {/* Right Column */}
                            <div className="space-y-5 sm:space-y-6 md:space-y-7">
                                {rightItems.map((item) => (
                                    <div
                                        key={item.id}
                                        className="flex items-start gap-4 sm:gap-5"
                                    >
                                        {/* Checkmark Icon */}
                                        <div className="
                                            flex-shrink-0
                                            w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8
                                            rounded-full
                                            bg-[#FFCC00]
                                            flex
                                            items-center
                                            justify-center
                                            mt-1
                                        ">
                                            <svg
                                                className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-black"
                                                fill="currentColor"
                                                viewBox="0 0 20 20"
                                            >
                                                <path
                                                    fillRule="evenodd"
                                                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                                    clipRule="evenodd"
                                                />
                                            </svg>
                                        </div>

                                        {/* Text */}
                                        <p className="text-[20px] text-gray-200 font-normal leading-relaxed pt-0.5">
                                            {item.text}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* CTA Button */}
                        <div className="mt-12 sm:mt-14 md:mt-16 lg:mt-20 flex justify-center">
                            <a
                                href="#submit"
                                className="
                                    font-line
                                    px-10 sm:px-12 md:px-14 lg:px-16 2xl:px-20
                                    py-3.5 sm:py-4 md:py-4.5 lg:py-5 2xl:py-6
                                    rounded-full
                                    text-base sm:text-lg md:text-xl lg:text-2xl 2xl:text-3xl
                                    font-bold
                                    text-white
                                    bg-gradient-to-b
                                    from-blue-600
                                    to-blue-800
                                    hover:from-blue-500
                                    hover:to-blue-700
                                    shadow-xl
                                    hover:shadow-blue-500/50
                                    transition-all
                                    duration-300
                                    transform
                                    hover:-translate-y-1
                                    active:translate-y-0
                                "
                            >
                                ลงทะเบียนเลย!
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Qualification
