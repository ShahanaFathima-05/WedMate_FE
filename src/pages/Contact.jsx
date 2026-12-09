
import React, { useState } from 'react';
import {
    FaEnvelope,
    FaPhone,
    FaMapMarkerAlt,
    FaPaperPlane
} from 'react-icons/fa';

function Contact() {

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [loading, setLoading] = useState(false);

    const [success, setSuccess] = useState('');

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);

        try {
            const response = await API.post('/contact/submit', formData);

            setSuccess(response.data.message);

            setFormData({
                name: '',
                email: '',
                subject: '',
                message: ''
            });

        } catch (error) {
            console.error('Contact Form Error:', error);
            alert(error.response?.data?.message || 'Failed to submit message');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-[#fcfaf7] text-[#302925]">

            {/* Hero Section */}
            <section className="bg-[#f3e9e2] px-6 py-20 text-center">
                <p className="mb-4 text-sm font-semibold uppercase tracking-[4px] text-[#a77b69]">
                    Get in Touch
                </p>

                <h1 className="mb-5 text-4xl font-bold md:text-5xl">
                    Contact <span className="italic text-[#a77b69]">Us</span>
                </h1>

                <p className="mx-auto max-w-2xl leading-8 text-gray-600">
                    Have questions or need assistance with your wedding
                    planning? We are here to help you.
                </p>
            </section>

            {/* Contact Section */}
            <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-2">

                {/* Contact Information */}
                <div>
                    <p className="mb-3 font-semibold uppercase tracking-widest text-[#a77b69]">
                        Contact Information
                    </p>

                    <h2 className="mb-6 text-3xl font-bold">
                        We'd Love to Hear From You
                    </h2>

                    <p className="mb-10 leading-8 text-gray-600">
                        Whether you are planning your dream wedding
                        or looking for the right wedding professional,
                        feel free to contact us.
                    </p>

                    <div className="space-y-8">

                        <div className="flex items-center gap-5">
                            <div className="rounded-full bg-[#f3e9e2] p-4">
                                <FaEnvelope className="text-xl text-[#a77b69]" />
                            </div>

                            <div>
                                <h3 className="font-bold">Email Address</h3>
                                <p className="text-gray-600">
                                    support@wedmate.com
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-5">
                            <div className="rounded-full bg-[#f3e9e2] p-4">
                                <FaPhone className="text-xl text-[#a77b69]" />
                            </div>

                            <div>
                                <h3 className="font-bold">Phone Number</h3>
                                <p className="text-gray-600">
                                    +91 98765 43210
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-5">
                            <div className="rounded-full bg-[#f3e9e2] p-4">
                                <FaMapMarkerAlt className="text-xl text-[#a77b69]" />
                            </div>

                            <div>
                                <h3 className="font-bold">Our Location</h3>
                                <p className="text-gray-600">
                                    Kerala, India
                                </p>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Contact Form */}
                <div className="rounded-2xl bg-white p-8 shadow-lg md:p-10">

                    <h2 className="mb-2 text-2xl font-bold">
                        Send Us a Message
                    </h2>

                    <p className="mb-8 text-gray-500">
                        Fill out the form below and we'll get back to you.
                    </p>

                    {success && (
                        <div className="mb-6 rounded-lg bg-green-100 p-4 text-green-700">
                            {success}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">

                        <div>
                            <label className="mb-2 block font-semibold">
                                Your Name
                            </label>

                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter your name"
                                required
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#a77b69]"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block font-semibold">
                                Email Address
                            </label>

                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter your email"
                                required
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#a77b69]"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block font-semibold">
                                Subject
                            </label>

                            <input
                                type="text"
                                name="subject"
                                value={formData.subject}
                                onChange={handleChange}
                                placeholder="Enter subject"
                                required
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#a77b69]"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block font-semibold">
                                Message
                            </label>

                            <textarea
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                placeholder="Write your message..."
                                rows="5"
                                required
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#a77b69]"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="flex w-full items-center justify-center gap-3 rounded-lg bg-[#a77b69] py-3 font-semibold text-white transition hover:bg-[#8e6555] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading ? 'Sending...' : 'Send Message'}
                            {!loading && <FaPaperPlane />}
                        </button>

                    </form>
                </div>

            </section>

        </div>
    );
}

export default Contact;
