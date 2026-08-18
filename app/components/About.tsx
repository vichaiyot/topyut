import React from 'react'

function About() {
    return (
        <section className="w-full bg-[#0a0a0a] py-8 sm:py-12 md:py-16 lg:py-20 2xl:py-24 px-4 sm:px-6 md:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-center items-center">
                    <img
                        src="/homeimg/topthaimap.png"
                        alt="TOPTHAI Map"
                        className="
                            w-full
                            h-auto
                            max-w-full
                            md:max-w-6xl
                            lg:max-w-7xl
                            2xl:max-w-full
                            object-contain
                            mx-auto
                        "
                    />
                </div>
            </div>
        </section>
    )
}

export default About
