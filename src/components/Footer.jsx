
import { Link } from 'react-router-dom';
import {
    FaHeart,
    FaInstagram,
    FaFacebookF,
    FaPinterestP,
    FaArrowRight
} from 'react-icons/fa';

function Footer() {
    return (
        <footer className="bg-[#302925] text-[#f8f3ed]">

            <div className="max-w-7xl mx-auto px-6 py-16">

                <div className="grid grid-cols-1 md:grid-cols-4 gap-12">

                    {/* Brand */}
                    <div className="md:col-span-2">

                        <Link to="/" className="inline-flex items-center gap-3">
                            <FaHeart className="text-[#c39a83] text-xl" />

                            <span className="font-serif text-3xl">
                                Wed<span className="italic text-[#c39a83]">Mate</span>
                            </span>
                        </Link>

                        <p className="text-[#c5bbb2] leading-8 mt-6 max-w-sm">
                            Every love story deserves a beautiful beginning.
                            Discover trusted wedding professionals and create
                            unforgettable memories with WedMate.
                        </p>

                        <div className="flex gap-5 mt-7 text-[#c39a83]">
                            <a href="#" aria-label="Instagram" className="hover:text-white transition">
                                <FaInstagram size={19} />
                            </a>

                            <a href="#" aria-label="Facebook" className="hover:text-white transition">
                                <FaFacebookF size={18} />
                            </a>

                            <a href="#" aria-label="Pinterest" className="hover:text-white transition">
                                <FaPinterestP size={19} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-serif text-xl mb-6">
                            Explore
                        </h3>

                        <div className="flex flex-col gap-4 text-sm text-[#c5bbb2]">
                            <Link to="/" className="hover:text-[#c39a83] transition">Home</Link>
                            <Link to="/services" className="hover:text-[#c39a83] transition">Our Services</Link>
                            <Link to="/login" className="hover:text-[#c39a83] transition">Login</Link>
                            <Link to="/register" className="hover:text-[#c39a83] transition">Create Account</Link>
                        </div>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="font-serif text-xl mb-6">
                            Get in Touch
                        </h3>

                        <p className="text-sm text-[#c5bbb2] leading-7">
                            Have questions about planning your special day?
                            We'd love to hear from you.
                        </p>

                        <a
                            href="mailto:support@wedmate.com"
                            className="inline-flex items-center gap-2 text-[#c39a83] text-sm mt-5 hover:text-white transition"
                        >
                            support@wedmate.com
                            <FaArrowRight />
                        </a>
                    </div>

                </div>

                {/* Bottom */}
                <div className="border-t border-[#51463f] mt-14 pt-7 flex flex-col md:flex-row justify-between items-center gap-4">

                    <p className="text-xs text-[#b4a69c]">
                        © {new Date().getFullYear()} WedMate. All rights reserved.
                    </p>

                    <p className="text-xs text-[#b4a69c] flex items-center gap-2">
                        Made with <FaHeart className="text-[#c39a83]" /> for your special moments
                    </p>

                </div>

            </div>
        </footer>
    );
}

export default Footer;
