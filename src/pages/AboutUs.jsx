
import React from 'react';
import {
    FaHeart,
    FaUsers,
    FaCalendarCheck,
    FaGem,
    FaStar
} from 'react-icons/fa';

function AboutUs() {
    return (
        <div className="bg-[#fcfaf7] text-[#302925]">

            {/* Hero Section */}
            <section className="relative bg-[#f3e9e2] px-6 py-24 text-center">
                <p className="mb-4 text-sm font-semibold uppercase tracking-[4px] text-[#a77b69]">
                    Welcome to WedMate
                </p>

                <h1 className="mb-6 text-4xl font-bold md:text-6xl">
                    Making Your Dream Wedding
                    <span className="block italic text-[#a77b69]">
                        A Beautiful Reality
                    </span>
                </h1>

                <p className="mx-auto max-w-2xl text-gray-600 leading-8">
                    Every love story deserves a beautiful celebration.
                    We help you discover trusted wedding professionals
                    and plan your special day with confidence and ease.
                </p>
            </section>

            {/* About Section */}
            <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2">

                <div>
                    <img
                        src="https://images.unsplash.com/photo-1519741497674-611481863552?w=900"
                        alt="Beautiful wedding celebration"
                        className="h-[450px] w-full rounded-2xl object-cover shadow-lg"
                    />
                </div>

                <div>
                    <p className="mb-3 font-semibold uppercase tracking-widest text-[#a77b69]">
                        About WedMate
                    </p>

                    <h2 className="mb-6 text-4xl font-bold">
                        Your Wedding Journey Starts Here
                    </h2>

                    <p className="mb-5 leading-8 text-gray-600">
                        WedMate is an all-in-one wedding planning platform
                        designed to make wedding preparation simple,
                        organized and stress-free.
                    </p>

                    <p className="mb-5 leading-8 text-gray-600">
                        From beautiful decorations and talented makeup
                        artists to professional photographers and
                        wedding outfits, you can explore different
                        wedding services in one place.
                    </p>

                    <p className="leading-8 text-gray-600">
                        Our goal is to connect customers with trusted
                        wedding service providers and make every
                        celebration special.
                    </p>
                </div>
            </section>

            {/* Mission and Vision */}
            <section className="bg-[#f3e9e2] px-6 py-20">
                <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">

                    <div className="rounded-2xl bg-white p-10 shadow-sm">
                        <FaHeart className="mb-5 text-4xl text-[#a77b69]" />

                        <h3 className="mb-4 text-2xl font-bold">
                            Our Mission
                        </h3>

                        <p className="leading-8 text-gray-600">
                            To simplify wedding planning by bringing
                            customers and reliable wedding professionals
                            together through one convenient platform.
                        </p>
                    </div>

                    <div className="rounded-2xl bg-white p-10 shadow-sm">
                        <FaGem className="mb-5 text-4xl text-[#a77b69]" />

                        <h3 className="mb-4 text-2xl font-bold">
                            Our Vision
                        </h3>

                        <p className="leading-8 text-gray-600">
                            To become a trusted destination for wedding
                            planning where every couple can create
                            unforgettable memories.
                        </p>
                    </div>

                </div>
            </section>

            {/* Why Choose Us */}
            <section className="px-6 py-20">
                <div className="mx-auto max-w-6xl text-center">

                    <p className="mb-3 font-semibold uppercase tracking-widest text-[#a77b69]">
                        Why Choose Us
                    </p>

                    <h2 className="mb-12 text-4xl font-bold">
                        What Makes WedMate Special?
                    </h2>

                    <div className="grid gap-8 md:grid-cols-3">

                        <div className="rounded-2xl bg-white p-8 shadow-sm">
                            <FaUsers className="mx-auto mb-5 text-4xl text-[#a77b69]" />
                            <h3 className="mb-3 text-xl font-bold">
                                Trusted Providers
                            </h3>
                            <p className="leading-7 text-gray-600">
                                Discover wedding professionals
                                approved by our platform.
                            </p>
                        </div>

                        <div className="rounded-2xl bg-white p-8 shadow-sm">
                            <FaCalendarCheck className="mx-auto mb-5 text-4xl text-[#a77b69]" />
                            <h3 className="mb-3 text-xl font-bold">
                                Easy Booking
                            </h3>
                            <p className="leading-7 text-gray-600">
                                Explore services and book your
                                preferred wedding providers easily.
                            </p>
                        </div>

                        <div className="rounded-2xl bg-white p-8 shadow-sm">
                            <FaStar className="mx-auto mb-5 text-4xl text-[#a77b69]" />
                            <h3 className="mb-3 text-xl font-bold">
                                Everything in One Place
                            </h3>
                            <p className="leading-7 text-gray-600">
                                Find photography, makeup, decoration
                                and more in one platform.
                            </p>
                        </div>

                    </div>
                </div>
            </section>

            {/* Bottom Section */}
            <section className="bg-[#302925] px-6 py-16 text-center text-white">
                <h2 className="mb-5 text-3xl font-bold">
                    Let's Make Your Special Day Unforgettable
                </h2>

                <p className="mx-auto max-w-2xl leading-7 text-gray-300">
                    Your dream wedding is just the beginning of a
                    beautiful journey. Let WedMate help you plan it.
                </p>
            </section>

        </div>
    );
}

export default AboutUs;
