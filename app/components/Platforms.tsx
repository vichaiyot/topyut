'use client'

import React from 'react'
import { useEffect, useState } from 'react'
import PlatformCard from './PlatformCard'
import { platformsData, type PlatformItem } from '../data/platforms'

function Platforms() {
    const [selectedPlatformId, setSelectedPlatformId] = useState<string | null>(null)
    const selectedPlatform = platformsData.find(
        (item) => item.id === selectedPlatformId,
    )

    useEffect(() => {
        if (!selectedPlatform) {
            return
        }

        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setSelectedPlatformId(null)
            }
        }

        document.addEventListener('keydown', handleEscape)
        return () => document.removeEventListener('keydown', handleEscape)
    }, [selectedPlatform])

    const openPlatformCard = (platformId: PlatformItem['id']) => {
        setSelectedPlatformId(platformId)
    }

    return (
        <section className="w-full bg-[#0a0a0a] py-8 sm:py-12 md:py-16 px-4 sm:px-6">
            <div className="max-w-[1150px] mx-auto">

                {/* Heading */}
                <div className="text-center mb-5 sm:mb-6 md:mb-8">
                    <h2 className="font-ibm text-3xl sm:text-4xl md:text-5xl text-[#FFCC00] tracking-wide">
                        โอกาสบนแพลตฟอร์มระดับโลก
                    </h2>
                </div>

                {/* Platforms */}
                <div className="font-line flex flex-col gap-5">
                    {platformsData.map((item) => (
                        <div
                            key={item.id}
                            className="
                                w-full
                                h-auto sm:h-[220px] md:h-[430px]
                                bg-[#18181b]
                                border border-[#27272a]
                                rounded-xl sm:rounded-2xl
                                p-4 sm:p-5 md:p-[30px]
                                flex flex-col sm:flex-row
                                gap-3 md:gap-3
                                items-stretch sm:items-center
                                shadow-lg
                            "
                        >

                            {/* LEFT IMAGE
                                Figma: ~185 x 188 px
                            */}
                            <div
                                className="
                                    w-full sm:w-[185px] md:w-[358px]
                                    h-40 sm:h-[188px] md:h-full
                                    shrink-0
                                    rounded-lg sm:rounded-2xl
                                    overflow-hidden
                                    bg-zinc-800
                                "
                            >
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="
                                        w-full
                                        h-full
                                        object-cover
                                        hover:scale-105
                                        transition-transform
                                        duration-500
                                    "
                                />
                            </div>

                            {/* RIGHT CONTENT
                                Figma: ~365 x 188 px
                            */}
                            <div
                                className="
                                    flex
                                    gap-2 sm:gap-3
                                    min-w-0
                                    h-auto sm:h-full
                                    flex
                                    flex-col
                                    w-full
                                "
                            >

                                {/* Country + Title */}
                                <div className="mx-2 sm:mx-4">
                                    <div className="text-xs sm:text-[15px] text-gray-400 mb-0.5 flex items-center gap-1 mb-2 sm:mb-4">
                                        <div className="h-6 sm:h-[30px] mr-1 sm:mr-2 flex items-center justify-center border border-gray-700 rounded-[3px] " >
                                            <img
                                                src={item.logoCountry}
                                                alt={`${item.title} country logo`}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                        <span className="line-clamp-2">{item.country}</span>
                                    </div>

                                    <h3 className="text-sm sm:text-base md:text-[32px] font-bold text-white">
                                        แพลตฟอร์ม:{' '}
                                        <span className="text-white">
                                            {item.title}
                                        </span>
                                    </h3>
                                </div>

                                {/* Product Info
                                    Figma: ~365 x 80 px
                                */}
                                <div
                                    className="
                                        w-full sm:w-[96%]
                                        h-auto sm:h-[150px]
                                        flex
                                        flex-col sm:flex-row
                                        items-stretch sm:items-center
                                        gap-3 sm:gap-5
                                        mx-0 sm:m-4
                                        overflow-hidden
                                    "
                                >

                                    {/* Logo */}
                                    <div
                                        className="
                                            w-28 sm:w-[160px]
                                            h-28 sm:h-[150px]
                                            shrink-0
                                            flex
                                            rounded-lg sm:rounded-xl
                                            items-center
                                            justify-center
                                            overflow-hidden
                                            
                                        "
                                    >
                                        <img
                                            src={item.logo}
                                            alt={`${item.title} logo`}
                                            className="
                                                w-full h-full object-contain
                                            "
                                            onError={(e) => {
                                                const target =
                                                    e.target as HTMLElement
                                                target.style.display = 'none'
                                            }}
                                        />
                                    </div>

                                    {/* Target Products */}
                                    <div className="flex-1 bg-[#09428922] h-auto sm:h-full rounded-lg sm:rounded-2xl border border-[#09428933] p-3 sm:p-6">
                                        <span className="text-xs sm:text-[14px] text-blue-400 font-semibold block mb-0.5">
                                            ประเภทสินค้า:
                                        </span>

                                        <p className="text-xs sm:text-sm md:text-[10px] lg:text-[20px] leading-snug sm:leading-normal text-gray-300 line-clamp-4">
                                            {item.targetProducts}
                                        </p>
                                    </div>
                                </div>

                                {/* Buttons */}
                                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-2 md:ml-5 lg:ml-50 pt-2 sm:pt-0">

                                    <button
                                        type="button"
                                        onClick={() => openPlatformCard(item.id)}
                                        className="
                                           flex-1 basis-0
                                            px-6 sm:px-11 md:px-7
                                            py-2.5 sm:py-4 md:py-2.5
                                            rounded-full
                                            text-xl sm:text-[16px] md:text-xs lg:text-xl
                                            font-line
                                            text-white
                                            bg-[#14478E]
                                            hover:bg-[#1d5aae]
                                            shadow-md
                                            transition-all
                                            duration-500
                                            active:scale-95
                                            text-center
                                            whitespace-nowrap
                                        "
                                    >
                                        ข้อมูลเพิ่มเติม
                                    </button>

                                    <a
                                        href={item.detailLink || '#detail'}
                                        className="
                                           flex-1 basis-0
                                            px-6 sm:px-11 md:px-7
                                            py-2.5 sm:py-4 md:py-2.5
                                            rounded-full
                                            text-xl sm:text-[16px] md:text-xs lg:text-xl
                                            font-line
                                            text-[#FFCC00]
                                            border
                                            border-[#FFCC00]
                                            hover:bg-[#FFCC00]/10
                                            transition-all
                                            duration-500
                                            active:scale-95
                                            text-center
                                            whitespace-nowrap
                                        "
                                    >
                                        คู่มือร้านค้า
                                    </a>

                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {selectedPlatform && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/75 p-4 sm:p-8"
                    role="presentation"
                    onClick={() => setSelectedPlatformId(null)}
                >
                    <div
                        className="w-full max-w-[588px]"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby={`platform-card-${selectedPlatform.id}`}
                        onClick={(event) => event.stopPropagation()}
                    >
                        <div className="relative">
                            
                            <div id={`platform-card-${selectedPlatform.id}`}>
                                <PlatformCard item={selectedPlatform} />
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </section>
    )
}

export default Platforms