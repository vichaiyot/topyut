'use client'

import React, { useState } from 'react'

interface FormData {
    companyName: string
    registrationNumber: string
    brandName: string
    productType: string
    website: string
    fullName: string
    phone: string
    email: string
}

function Submit() {
    const [formData, setFormData] = useState<FormData>({
        companyName: '',
        registrationNumber: '',
        brandName: '',
        productType: '',
        website: '',
        fullName: '',
        phone: '',
        email: ''
    })

    const [showPopup, setShowPopup] = useState(false)
    const [popupType, setPopupType] = useState<'success' | 'error'>('success')

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        // ตรวจสอบช่องที่จำเป็น
        const requiredFields = [
            formData.companyName,
            formData.registrationNumber,
            formData.brandName,
            formData.productType,
            formData.fullName,
            formData.phone,
            formData.email,
        ]

        const isIncomplete = requiredFields.some(
            (value) => value.trim() === ''
        )

        // ถ้าข้อมูลไม่ครบ
        if (isIncomplete) {
            setPopupType('error')
            setShowPopup(true)
            return
        }

        // ถ้าข้อมูลครบ
        console.log('Form submitted:', formData)

        setPopupType('success')
        setShowPopup(true)

        // reset form
        setFormData({
            companyName: '',
            registrationNumber: '',
            brandName: '',
            productType: '',
            website: '',
            fullName: '',
            phone: '',
            email: ''
        })
    }

    const closePopup = () => setShowPopup(false)

    return (
        <section id="submit" className="w-full bg-gradient-to-b from-[#003d7a] via-[#0052a3] to-[#003d7a] py-12 sm:py-16 md:py-20 lg:py-24 2xl:py-28 px-4 sm:px-6 md:px-8">
            <div className="max-w-4xl mx-auto">

                {/* Header */}
                <div className="text-center mb-20">
                    <h2 className="font-line text-4xl font-bold text-white mb-2 sm:mb-3">
                        แจ้งความประสงค์
                    </h2>
                    <p className="font-line text-4xl font-bold text-gray-100">
                        เข้าร่วมโครงการ TOPTHAI
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">

                    {/* Row 1: Company Name & Registration Number */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                        <div>
                            <input
                                type="text"
                                name="companyName"
                                placeholder="ชื่อบริษัท"
                                value={formData.companyName}
                                onChange={handleChange}
                                className="
                                    w-full
                                    px-5 sm:px-6
                                    py-3 sm:py-3.5
                                    rounded-lg
                                    bg-white
                                    text-gray-800
                                    placeholder-gray-400
                                    font-line
                                    text-base sm:text-lg
                                    border-none
                                    focus:outline-none
                                    focus:ring-2
                                    focus:ring-[#FFCC00]
                                    transition-all
                                "
                            />
                        </div>
                        <div>
                            <input
                                type="text"
                                name="registrationNumber"
                                placeholder="เลขทะเบียนนิติบุคคล"
                                value={formData.registrationNumber}
                                onChange={handleChange}
                                className="
                                    w-full
                                    px-5 sm:px-6
                                    py-3 sm:py-3.5
                                    rounded-lg
                                    bg-white
                                    text-gray-800
                                    placeholder-gray-400
                                    font-line
                                    text-base sm:text-lg
                                    border-none
                                    focus:outline-none
                                    focus:ring-2
                                    focus:ring-[#FFCC00]
                                    transition-all
                                "
                            />
                        </div>
                    </div>

                    {/* Row 2: Brand Name & Product Type */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                        <div>
                            <input
                                type="text"
                                name="brandName"
                                placeholder="แบรนด์สินค้า"
                                value={formData.brandName}
                                onChange={handleChange}
                                className="
                                    w-full
                                    px-5 sm:px-6
                                    py-3 sm:py-3.5
                                    rounded-lg
                                    bg-white
                                    text-gray-800
                                    placeholder-gray-400
                                    font-line
                                    text-base sm:text-lg
                                    border-none
                                    focus:outline-none
                                    focus:ring-2
                                    focus:ring-[#FFCC00]
                                    transition-all
                                "
                            />
                        </div>
                        <div>
                            <input
                                type="text"
                                name="productType"
                                placeholder="ประเภทสินค้า"
                                value={formData.productType}
                                onChange={handleChange}
                                className="
                                    w-full
                                    px-5 sm:px-6
                                    py-3 sm:py-3.5
                                    rounded-lg
                                    bg-white
                                    text-gray-800
                                    placeholder-gray-400
                                    font-line
                                    text-base sm:text-lg
                                    border-none
                                    focus:outline-none
                                    focus:ring-2
                                    focus:ring-[#FFCC00]
                                    transition-all
                                "
                            />
                        </div>
                    </div>

                    {/* Row 3: Website/Social Media (Full Width) */}
                    <div>
                        <input
                            type="text"
                            name="website"
                            placeholder="Website/Social Media"
                            value={formData.website}
                            onChange={handleChange}
                            className="
                                w-full
                                px-5 sm:px-6
                                py-3 sm:py-3.5
                                rounded-lg
                                bg-white
                                text-gray-800
                                placeholder-gray-400
                                font-line
                                text-base sm:text-lg
                                border-none
                                focus:outline-none
                                focus:ring-2
                                focus:ring-[#FFCC00]
                                transition-all
                            "
                        />
                    </div>

                    {/* Row 4: Full Name (Full Width) */}
                    <div>
                        <input
                            type="text"
                            name="fullName"
                            placeholder="ชื่อ-นามสกุล"
                            value={formData.fullName}
                            onChange={handleChange}
                            className="
                                w-full
                                px-5 sm:px-6
                                py-3 sm:py-3.5
                                rounded-lg
                                bg-white
                                text-gray-800
                                placeholder-gray-400
                                font-line
                                text-base sm:text-lg
                                border-none
                                focus:outline-none
                                focus:ring-2
                                focus:ring-[#FFCC00]
                                transition-all
                            "
                        />
                    </div>

                    {/* Row 5: Phone & Email */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                        <div>
                            <input
                                type="tel"
                                name="phone"
                                placeholder="เบอร์โทรศัพท์"
                                value={formData.phone}
                                onChange={handleChange}
                                className="
                                    w-full
                                    px-5 sm:px-6
                                    py-3 sm:py-3.5
                                    rounded-lg
                                    bg-white
                                    text-gray-800
                                    placeholder-gray-400
                                    font-line
                                    text-base sm:text-lg
                                    border-none
                                    focus:outline-none
                                    focus:ring-2
                                    focus:ring-[#FFCC00]
                                    transition-all
                                "
                            />
                        </div>
                        <div>
                            <input
                                type="email"
                                name="email"
                                placeholder="อีเมล"
                                value={formData.email}
                                onChange={handleChange}
                                className="
                                    w-full
                                    px-5 sm:px-6
                                    py-3 sm:py-3.5
                                    rounded-lg
                                    bg-white
                                    text-gray-800
                                    placeholder-gray-400
                                    font-line
                                    text-base sm:text-lg
                                    border-none
                                    focus:outline-none
                                    focus:ring-2
                                    focus:ring-[#FFCC00]
                                    transition-all
                                "
                            />
                        </div>
                    </div>

                    {/* Submit Button */}
                    <div className="pt-4 sm:pt-6 md:pt-8 flex justify-center ">
                        <button
                            type="submit"
                            className="
                                font-line
                                w-full
                                h-[50px]
                                rounded-full
                                text-base sm:text-lg md:text-xl lg:text-2xl 2xl:text-3xl
                                font-bold
                                text-gray-900
                                bg-[#FFCC00]
                                hover:bg-[#FFD700]
                                shadow-lg
                                hover:shadow-2xl
                                transition-all
                                duration-300
                                transform
                                hover:-translate-y-1
                                active:translate-y-0
                                active:shadow-md
                            "
                        >
                            ลงทะเบียน
                        </button>
                    </div>
                </form>
            </div>


            {showPopup && (
                <div
                    className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm"
                    onClick={closePopup}
                >
                    <div
                        className="relative w-full max-w-sm rounded-2xl bg-white p-8 text-center shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Close button */}
                        <button
                            type="button"
                            onClick={closePopup}
                            className="absolute right-4 top-3 text-2xl font-bold text-gray-400 transition hover:text-gray-600"
                            aria-label="Close"
                        >
                            &times;
                        </button>

                        {popupType === 'error' ? (
                            <>
                                {/* Error Icon */}
                                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
                                    <svg
                                        className="h-9 w-9 text-red-500"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M6 18L18 6M6 6l12 12"
                                        />
                                    </svg>
                                </div>

                                {/* Error Message */}
                                <h3 className="font-line mb-2 text-2xl font-bold text-gray-800">
                                    ข้อมูลไม่ครบถ้วน
                                </h3>

                                <p className="font-line mb-6 text-gray-500">
                                    กรุณากรอกข้อมูลให้ครบถ้วน
                                    <br />
                                    ก่อนกดลงทะเบียน
                                </p>
                            </>
                        ) : (
                            <>
                                {/* Success Icon */}
                                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                                    <svg
                                        className="h-9 w-9 text-green-600"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M5 13l4 4L19 7"
                                        />
                                    </svg>
                                </div>

                                {/* Success Message */}
                                <h3 className="font-line mb-2 text-2xl font-bold text-gray-800">
                                    ส่งข้อมูลสำเร็จ
                                </h3>

                                <p className="font-line mb-6 text-gray-500">
                                    เราได้รับข้อมูลของคุณแล้ว
                                    <br />
                                    ทีมงานจะติดต่อกลับโดยเร็วที่สุด
                                </p>
                            </>
                        )}

                        {/* Button */}
                        <button
                            type="button"
                            onClick={closePopup}
                            className="
                    font-line
                    w-full
                    rounded-full
                    bg-[#FFCC00]
                    py-3
                    text-base
                    font-bold
                    text-gray-900
                    transition-all
                    hover:bg-[#FFD700]
                    hover:shadow-lg
                "
                        >
                            ปิด
                        </button>
                    </div>
                </div>
            )}
        </section>
    )
}

export default Submit