'use client'

import React from 'react'

function Footer() {
    return (
        <footer className="w-full bg-[url('/imgFooter/img.png')] bg-cover bg-center bg-no-repeat relative overflow-hidden">
            
            {/* Decorative vertical stripes overlay */}
            <div className="absolute inset-0 opacity-30 pointer-events-none">
                <div className="flex h-full w-full">
                    {[...Array(20)].map((_, i) => (
                        <div
                            key={i}
                            className={`h-full flex-1 ${
                                i % 2 === 0 ? 'bg-gray-300' : 'bg-transparent'
                            }`}
                        />
                    ))}
                </div>
            </div>
            
            {/* Content */}
            <div className="relative z-10 py-12 sm:py-14 md:py-16 lg:py-20 px-4 sm:px-6 md:px-8 lg:px-16">
                <div className="max-w-7xl mx-auto">
                    <h3 className="font-ibm text-base sm:text-lg md:text-xl lg:text-4xl font-bold text-[#FFCC00] text-center mb-15">
                                สอบถามข้อมูลเพิ่มเติม
                            </h3>
                    
                    {/* Main Content Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 md:gap-12 mb-8 sm:mb-10 md:mb-12">
                        
                        
                        {/* Left Section - Contact Phone */}
                        <div className="flex items-center justify-center md:justify-start gap-4 sm:gap-5">
                            <div className="flex-shrink-0">
                                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 rounded-full flex items-center justify-center">
                                    <svg
                                        className="w-5 h-5 sm:w-6 sm:h-6 text-white"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                                        />
                                    </svg>
                                </div>
                            </div>
                            <div>
                                <p className="font-line text-xs sm:text-sm text-gray-300">
                                    Call Center:
                                </p>
                                <p className="font-line text-sm sm:text-base text-white font-semibold">
                                    1169 (Thailand Only)
                                </p>
                            </div>
                        </div>

                        {/* Center Section - Contact Email & Heading */}
                        <div className="flex flex-col items-center justify-center gap-3 sm:gap-4">
                            
                            <div className="flex items-center gap-3 sm:gap-4">
                                <div className="flex-shrink-0">
                                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 rounded-full flex items-center justify-center">
                                        <svg
                                            className="w-5 h-5 sm:w-6 sm:h-6 text-white"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                                            />
                                        </svg>
                                    </div>
                                </div>
                                <div>
                                    <div className="font-line text-xs sm:text-sm text-gray-300">
                                        Email:
                                        <a
                                        href="mailto:digitalnet@ditp.co.th"
                                        className="font-line text-xs sm:text-sm text-white font-semibold hover:text-[#FFCC00] transition-colors ml-2"
                                    >
                                        digitalnet@ditp.co.th
                                    </a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Section - Social Media */}
                        <div className="flex flex-col items-center md:items-end gap-4 sm:gap-5">
                            <div className="flex items-center gap-4 sm:gap-5">
                                {/* Facebook */}
                                <a
                                    href="https://facebook.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="
                                        w-10 h-10 sm:w-12 sm:h-12
                                        rounded-full
                                        bg-white/20
                                        hover:bg-[#FFCC00]
                                        flex items-center justify-center
                                        transition-colors
                                        text-white
                                        hover:text-[#003d7a]
                                    "
                                    title="Facebook"
                                >
                                    <svg
                                        className="w-5 h-5 sm:w-6 sm:h-6"
                                        fill="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5c-.563-.074-2.313-.27-4.291-.27-4.281 0-7 2.604-7 7.199v2.771z" />
                                    </svg>
                                </a>

                                {/* Twitter */}
                                <a
                                    href="https://twitter.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="
                                        w-10 h-10 sm:w-12 sm:h-12
                                        rounded-full
                                        bg-white/20
                                        hover:bg-[#FFCC00]
                                        flex items-center justify-center
                                        transition-colors
                                        text-white
                                        hover:text-[#003d7a]
                                    "
                                    title="Twitter"
                                >
                                    <svg
                                        className="w-5 h-5 sm:w-6 sm:h-6"
                                        fill="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2s9 5 20 5a9.5 9.5 0 00-9-5.5c4.75 2.25 9-2 9-2z" />
                                    </svg>
                                </a>

                                {/* Instagram */}
                                <a
                                    href="https://instagram.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="
                                        w-10 h-10 sm:w-12 sm:h-12
                                        rounded-full
                                        bg-white/20
                                        hover:bg-[#FFCC00]
                                        flex items-center justify-center
                                        transition-colors
                                        text-white
                                        hover:text-[#003d7a]
                                    "
                                    title="Instagram"
                                >
                                    <svg
                                        className="w-5 h-5 sm:w-6 sm:h-6"
                                        fill="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" fill="none" stroke="currentColor" strokeWidth="2" />
                                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" fill="none" stroke="currentColor" strokeWidth="2" />
                                        <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" />
                                    </svg>
                                </a>

                                {/* YouTube */}
                                <a
                                    href="https://youtube.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="
                                        w-10 h-10 sm:w-12 sm:h-12
                                        rounded-full
                                        bg-white/20
                                        hover:bg-[#FFCC00]
                                        flex items-center justify-center
                                        transition-colors
                                        text-white
                                        hover:text-[#003d7a]
                                    "
                                    title="YouTube"
                                >
                                    <svg
                                        className="w-5 h-5 sm:w-6 sm:h-6"
                                        fill="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                                    </svg>
                                </a>
                                 <p className="font-line text-xs sm:text-sm text-gray-300 text-center md:text-right">
                                TOPTHAI BY DITP
                            </p>
                            </div>

                           
                        </div>
                    </div>

                    {/* Divider */}
                    <div className="h-px bg-white/20 mb-4 sm:mb-6" />

                    {/* Copyright Section */}
                    <div className="text-center">
                        <p className="font-line text-xs sm:text-sm md:text-base text-gray-400">
                            © 2024 TOPTHAI by DITP & Thaitrade.com. All Rights Reserved.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
