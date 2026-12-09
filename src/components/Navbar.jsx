
import { Link } from 'react-router-dom';
import { FaHeart, FaBars } from 'react-icons/fa';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

function Navbar() {
    const { user, logout, isAuthenticated } = useAuth();
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav className="bg-[#fcfaf7] border-b border-[#eee8e2] sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">

                {/* Logo */}
                <Link to="/" className="flex items-center gap-2">
                    <FaHeart className="text-[#a77b69] text-xl" />

                    <span className="font-serif text-3xl text-[#39312e]">
                        Wed<span className="italic text-[#a77b69]">Mate</span>
                    </span>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-9">

                    <Link to="/" className="text-sm text-[#625b56] hover:text-[#a77b69] transition">
                        Home
                    </Link>

                    <Link to="/about" className="text-sm text-[#625b56] hover:text-[#a77b69] transition">
                        About Us
                    </Link>

                    <Link to="/contact" className="text-sm text-[#625b56] hover:text-[#a77b69] transition">
                        Contact
                    </Link>


                    {!isAuthenticated ? (
                        <>
                            <Link to="/login" className="text-sm text-[#625b56] hover:text-[#a77b69] transition">
                                Login
                            </Link>

                            <Link
                                to="/register"
                                className="bg-[#a77b69] text-white px-6 py-3 text-xs tracking-widest hover:bg-[#896252] transition"
                            >
                                REGISTER
                            </Link>
                        </>
                    ) : (
                        <>
                            <span className="text-sm text-[#625b56]">
                                Hello, {user?.username}
                            </span>

                            <button
                                onClick={logout}
                                className="bg-[#a77b69] text-white px-6 py-3 text-xs tracking-widest hover:bg-[#896252] transition"
                            >
                                LOGOUT
                            </button>
                        </>
                    )}
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-[#a77b69] text-xl"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle navigation menu"
                >
                    <FaBars />
                </button>
            </div>

            {/* Mobile Navigation */}
            {menuOpen && (
                <div className="md:hidden flex flex-col gap-5 px-6 pb-6 bg-[#fcfaf7]">
                    <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
                    <Link to="/services" onClick={() => setMenuOpen(false)}>Services</Link>

                    {!isAuthenticated ? (
                        <>
                            <Link to="/login" onClick={() => setMenuOpen(false)}>Login</Link>
                            <Link to="/register" onClick={() => setMenuOpen(false)}>Register</Link>
                        </>
                    ) : (
                        <>
                            <span>Hello, {user?.username}</span>
                            <button onClick={() => {
                                logout();
                                setMenuOpen(false);
                            }} className="text-left">
                                Logout
                            </button>
                        </>
                    )}
                </div>
            )}
        </nav>
    );
}

export default Navbar;
