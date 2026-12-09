
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import {
    FaCamera,
    FaPaintBrush,
    FaRing,
    FaBuilding,
    FaArrowRight,
    FaCheck,
    FaUser,
    FaBriefcase
} from 'react-icons/fa';

function Home() {

    const categories = [
        {
            name: 'Photography',
            description: 'Capture every beautiful moment.',
            icon: <FaCamera />,
            color: 'bg-[#f5e8e5]'
        },
        {
            name: 'Makeup Artists',
            description: 'Look your most beautiful self.',
            icon: <FaPaintBrush />,
            color: 'bg-[#eee8ed]'
        },
        {
            name: 'Wedding Dresses',
            description: 'Find the perfect wedding outfit.',
            icon: <FaRing />,
            color: 'bg-[#f4eddf]'
        },
        {
            name: 'Decoration',
            description: 'Create your dream wedding setting.',
            icon: <FaBuilding />,
            color: 'bg-[#e9eee7]'
        }
    ];

    const features = [
        'Wedding professionals in one place',
        'Transparent service prices',
        'Convenient date and time selection',
        'Easy online booking requests'
    ];

    return (
        <div className="bg-[#fcfaf7] text-[#34302e] overflow-hidden">

            <Navbar />

            {/* Hero Section */}
            <section className="max-w-7xl mx-auto px-6 py-16 md:py-24">
                <div className="grid md:grid-cols-2 gap-12 items-center">

                    <div>
                        <p className="text-[#a77b69] uppercase tracking-[4px] text-sm font-semibold mb-6">
                            Your wedding, your story
                        </p>

                        <h1 className="font-serif text-5xl md:text-7xl leading-tight text-[#39312e]">
                            Make your
                            <span className="block italic text-[#a77b69]">
                                special day
                            </span>
                            unforgettable.
                        </h1>

                        <p className="text-[#77706b] text-lg leading-8 mt-7 max-w-lg">
                            Discover exceptional wedding professionals,
                            explore beautiful services and bring your
                            dream celebration to life with WedMate.
                        </p>

                        <div className="flex flex-wrap gap-4 mt-9">
                            <Link
                                to="/services"
                                className="bg-[#a77b69] text-white px-8 py-4 text-sm tracking-wide hover:bg-[#896252] transition"
                            >
                                EXPLORE SERVICES
                                <FaArrowRight className="inline ml-3" />
                            </Link>

                            <Link
                                to="/register"
                                className="border border-[#cbb9ac] text-[#51433c] px-8 py-4 text-sm tracking-wide hover:bg-[#f3ece6] transition"
                            >
                                GET STARTED
                            </Link>
                        </div>

                        <p className="text-sm text-[#94877e] mt-8 italic">
                            Thoughtfully planned. Beautifully remembered.
                        </p>
                    </div>

                    <div className="relative">
                        <img
                            src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1100&q=85"
                            alt="Elegant wedding ceremony"
                            className="w-full h-[430px] md:h-[570px] object-cover rounded-t-[180px] shadow-xl"
                        />

                        <div className="absolute bottom-6 left-[-15px] md:left-[-35px] bg-white p-5 md:p-7 shadow-lg max-w-[230px]">
                            <p className="font-serif text-2xl italic text-[#a77b69]">
                                Your dream day
                            </p>
                            <p className="text-xs tracking-widest text-gray-500 mt-2">
                                STARTS WITH WEDMATE
                            </p>
                        </div>
                    </div>

                </div>
            </section>


            {/* Choose Your Role Section */}
            <section className="bg-white px-6 py-20">

                <div className="mx-auto max-w-6xl">

                    <div className="mb-12 text-center">
                        <p className="font-semibold tracking-[4px] text-sm text-[#a77b69]">
                            JOIN WEDMATE
                        </p>

                        <h2 className="mt-4 font-serif text-4xl md:text-5xl">
                            How Would You Like to Continue?
                        </h2>

                        <p className="mt-4 text-[#89817a]">
                            Choose your account type to get started.
                        </p>
                    </div>

                    <div className="grid gap-8 md:grid-cols-2">

                        {/* Customer Login */}
                        <div className="rounded-2xl border border-[#eee4dc] bg-[#fcfaf7] p-10 text-center transition hover:-translate-y-2 hover:shadow-xl">

                            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#f3e8e1] text-3xl text-[#a77b69]">
                                <FaUser />
                            </div>

                            <h3 className="mt-7 font-serif text-3xl">
                                Customer
                            </h3>

                            <p className="mx-auto mt-4 max-w-sm leading-7 text-[#89817a]">
                                Looking for wedding services?
                                Explore talented professionals and book
                                everything for your special day.
                            </p>

                            <Link
                                to="/login"
                                className="mt-8 inline-flex items-center gap-3 bg-[#a77b69] px-8 py-4 text-sm font-semibold tracking-wider text-white transition hover:bg-[#896252]"
                            >
                                LOGIN AS CUSTOMER
                                <FaArrowRight />
                            </Link>

                            <p className="mt-5 text-sm text-gray-500">
                                New customer?{' '}
                                <Link to="/register" className="font-semibold text-[#a77b69] hover:underline">
                                    Create Account
                                </Link>
                            </p>

                        </div>

                        {/* Service Provider Login */}
                        <div className="rounded-2xl border border-[#eee4dc] bg-[#fcfaf7] p-10 text-center transition hover:-translate-y-2 hover:shadow-xl">

                            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#f3e8e1] text-3xl text-[#a77b69]">
                                <FaBriefcase />
                            </div>

                            <h3 className="mt-7 font-serif text-3xl">
                                Service Provider
                            </h3>

                            <p className="mx-auto mt-4 max-w-sm leading-7 text-[#89817a]">
                                Are you a wedding professional?
                                Showcase your services, manage bookings
                                and connect with customers.
                            </p>

                            <Link
                                to="/provider-register"
                                className="mt-8 inline-flex items-center gap-3 border border-[#a77b69] px-8 py-4 text-sm font-semibold tracking-wider text-[#a77b69] transition hover:bg-[#a77b69] hover:text-white"
                            >
                                REGISTER AS PROVIDER
                                <FaArrowRight />
                            </Link>

                            <p className="mt-5 text-sm text-gray-500">
                                New provider?{' '}
                                <Link to="/provider-register" className="font-semibold text-[#a77b69] hover:underline">
                                    Register Here
                                </Link>
                            </p>

                        </div>

                    </div>
                </div>

            </section>


            {/* Why WedMate */}
            <section className="py-20 md:py-28 bg-[#f3ede7]">
                <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">

                    <div>
                        <p className="text-[#a77b69] tracking-[4px] text-sm font-semibold">
                            WHY WEDMATE
                        </p>

                        <h2 className="font-serif text-4xl md:text-5xl leading-tight mt-5">
                            Planning your wedding should feel as beautiful as the day itself.
                        </h2>

                        <p className="text-[#77706b] leading-8 mt-6">
                            From choosing your photographer to finding
                            the perfect decoration, WedMate makes it
                            easier to discover services and manage your
                            wedding bookings.
                        </p>

                        <Link
                            to="/services"
                            className="inline-flex items-center text-[#98715f] font-semibold mt-8 hover:text-[#6e5144]"
                        >
                            Discover our services
                            <FaArrowRight className="ml-3" />
                        </Link>
                    </div>

                    <div className="bg-white p-8 md:p-12 shadow-sm">
                        <p className="font-serif text-2xl mb-8">
                            A simpler way to plan
                        </p>

                        <div className="space-y-7">
                            {features.map((feature, index) => (
                                <div key={index} className="flex items-center gap-4 border-b border-[#eee8e2] pb-5">
                                    <span className="w-8 h-8 rounded-full bg-[#f3e8e1] text-[#a77b69] flex items-center justify-center shrink-0">
                                        <FaCheck size={12} />
                                    </span>

                                    <p className="text-[#625b56]">
                                        {feature}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </section>

            {/* Final CTA */}
            <section className="py-24 px-6 text-center bg-[#fcfaf7]">

                <p className="text-[#a77b69] tracking-[4px] text-sm font-semibold">
                    LET THE JOURNEY BEGIN
                </p>

                <h2 className="font-serif text-4xl md:text-6xl mt-5">
                    Your forever starts here.
                </h2>

                <p className="text-[#89817a] mt-5">
                    Find the people who will make your day unforgettable.
                </p>

                <Link
                    to="/register"
                    className="inline-block mt-9 bg-[#a77b69] text-white px-9 py-4 text-sm tracking-widest hover:bg-[#896252] transition"
                >
                    START PLANNING
                </Link>

            </section>

            <Footer />

        </div>
    );
}

export default Home;
