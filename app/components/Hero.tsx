function Hero() {
    return (
        <section
            className="
                relative w-full
                min-h-[100svh]
                md:min-h-[750px]
                lg:min-h-screen
                bg-black
                bg-[url('/homeimg/imgHero.png')]
                bg-no-repeat
                bg-cover
                bg-[right_center]
                flex items-center
                overflow-hidden
            "
        >

            {/* Gradient overlay */}
            <div
                className="
                    absolute inset-0
                    bg-gradient-to-r
                    from-black/95
                    via-black/75
                    to-transparent
                    pointer-events-none
                "
            />

            {/* Content */}
            <div
                className="
                    relative z-10
                    w-full
                    max-w-[1400px]
                    lg:max-w-[90%]
                    mx-auto
                    px-6
                    sm:px-20
                    md:px-12
                    lg:px-16
                    xl:px-20
                    2xl:px-24

                    flex
                    justify-center
                    sm:justify-start
                "
            >

                {/* จำกัดพื้นที่ฝั่งข้อความ */}
                <div
                    className="
                        w-full
                        max-w-[600px]
                        lg:max-w-[620px]
                        xl:max-w-[640px]
                        2xl:max-w-[680px]

                        flex flex-col
                        
                        items-center
                        sm:items-start

                        gap-4
                        sm:gap-6
                        lg:gap-7
                        2xl:gap-8
                    "
                >

                    {/* Logo */}
                    <div className="flex items-center">
                        <img
                            src="/homeimg/TopThailogo.png"
                            alt="TOPTHAI by DITP"
                            className="
                                h-10
                                sm:h-12
                                md:h-14
                                lg:h-16
                                2xl:h-20
                                w-auto
                                object-contain
                            "
                        />
                    </div>

                    {/* Heading */}
                    <div className="space-y-2 sm:space-y-3 lg:space-y-4">

                        <h1
                            className="
                                text-4xl
                                sm:text-5xl
                                md:text-6xl
                                lg:text-7xl
                                xl:text-7xl
                                2xl:text-8xl

                                font-bold
                                tracking-tight
                                text-center
                                sm:text-left
                                text-[#FFCC00]
                                leading-[1.05]
                                uppercase
                            "
                        >
                            TOPTHAI
                            <br />

                            <span className="block mt-1">
                                TO THE WORLD
                            </span>
                        </h1>

                        <h2
                            className="
                                font-line
                                text-lg
                                sm:text-2xl
                                md:text-3xl
                                lg:text-4xl
                                2xl:text-5xl

                                font-bold
                                text-[#FFCC00]
                                text-center
                                sm:text-left
                                tracking-wide
                                pt-1
                            "
                        >
                            พาไทยก้าวไกล ส่งขายทั่วโลก
                        </h2>

                    </div>

                    {/* Description */}
                    <div
                        className="
                            font-line
                            text-gray-200

                            text-xs
                            sm:text-base
                            md:text-lg
                            lg:text-xl
                            2xl:text-2xl

                            text-center
                            sm:text-left

                            leading-relaxed
                            font-normal

                            space-y-1

                            max-w-[540px]
                            2xl:max-w-[620px]
                        "
                    >
                        <p>ช่องทางการส่งเสริมการค้าออนไลน์</p>
                        <p>จากกรมส่งเสริมการค้าระหว่างประเทศ (DITP)</p>
                        <p>ที่รวบรวมสุดยอดสินค้าไทยส่งตรงถึงลูกค้าทั่วโลก</p>
                        <p>ผ่านแพลตฟอร์ม e-Commerce ระดับโลก</p>
                    </div>

                    {/* Button */}
                    <div className="pt-2 sm:pt-4 lg:pt-5">

                        <a
                            href="#submit"
                            className="
                                font-line
                                text-[#FFCC00]

                                [text-shadow:_0_2px_4px_rgba(0,0,0,0.8)]

                                inline-flex
                                items-center
                                justify-center

                                px-8
                                sm:px-10
                                md:px-12
                                lg:px-14
                                2xl:px-16

                                py-3
                                sm:py-3.5
                                md:py-4
                                lg:py-4.5
                                2xl:py-5

                                rounded-full

                                text-sm
                                sm:text-base
                                md:text-lg
                                lg:text-xl
                                2xl:text-2xl

                                font-bold

                                shadow-xl

                                bg-gradient-to-b
                                from-[#2563EB]
                                to-[#1E3A8A]

                                hover:from-[#3B82F6]
                                hover:to-[#1D4ED8]

                                hover:shadow-blue-500/30

                                transition-all
                                duration-300

                                transform
                                hover:-translate-y-0.5
                                active:translate-y-0

                                text-center
                            "
                        >
                            ลงทะเบียนเข้าร่วม
                        </a>

                    </div>

                </div>
            </div>
        </section>
    )
}

export default Hero