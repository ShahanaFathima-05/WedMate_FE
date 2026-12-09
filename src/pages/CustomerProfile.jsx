
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaUser, FaEnvelope, FaPhone, FaSave } from 'react-icons/fa';
import API from '../services/api';

function CustomerProfile() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        username: '',
        email: '',
        phone: '',
        profileImage: ''
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    // Fetch customer profile
    const fetchProfile = async () => {
        try {
            const response = await API.get('/users/profile');

            const user = response.data.user;

            setFormData({
                username: user.username || '',
                email: user.email || '',
                phone: user.phone || '',
                profileImage: user.profileImage || ''
            });

        } catch (err) {
            setError(
                err.response?.data?.message || 'Unable to load profile'
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProfile();
    }, []);

    // Handle input changes
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Update profile
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setSaving(true);
            setError('');
            setMessage('');

            const response = await API.put('/users/update-profile', {
                username: formData.username,
                phone: formData.phone,
                profileImage: formData.profileImage
            });

            const updatedUser = response.data.user;

            // Update saved user information
            const savedUser = JSON.parse(
                localStorage.getItem('user') || '{}'
            );

            localStorage.setItem(
                'user',
                JSON.stringify({
                    ...savedUser,
                    ...updatedUser
                })
            );

            setMessage('Profile updated successfully!');

        } catch (err) {
            setError(
                err.response?.data?.message || 'Profile update failed'
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#fcfaf7] text-gray-500">
                Loading profile...
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#fcfaf7] px-4 py-10 md:px-10">

            <div className="mx-auto max-w-3xl">

                <button
                    onClick={() => navigate('/customer-dashboard')}
                    className="mb-7 flex items-center gap-2 text-[#a77b69] hover:text-[#805c4e]"
                >
                    <FaArrowLeft />
                    Back to Dashboard
                </button>

                <div className="rounded-3xl border border-[#eee5dc] bg-white p-6 shadow-sm md:p-10">

                    <div className="mb-8 text-center">

                        <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center overflow-hidden rounded-full bg-[#f3e9e2] text-3xl text-[#a77b69]">

                            {formData.profileImage ? (
                                <img
                                    src={formData.profileImage}
                                    alt="Profile"
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                <FaUser />
                            )}

                        </div>

                        <h1 className="text-3xl font-bold text-[#302925]">
                            My Profile
                        </h1>

                        <p className="mt-2 text-gray-500">
                            Manage your personal information.
                        </p>

                    </div>

                    {error && (
                        <div className="mb-5 rounded-lg bg-red-100 p-3 text-sm text-red-700">
                            {error}
                        </div>
                    )}

                    {message && (
                        <div className="mb-5 rounded-lg bg-green-100 p-3 text-sm text-green-700">
                            {message}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">

                        {/* Username */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-[#302925]">
                                Username
                            </label>

                            <div className="flex items-center rounded-xl border border-[#e8ded6] px-4">
                                <FaUser className="text-[#a77b69]" />

                                <input
                                    type="text"
                                    name="username"
                                    value={formData.username}
                                    onChange={handleChange}
                                    required
                                    className="w-full bg-transparent px-4 py-3 outline-none"
                                    placeholder="Enter your name"
                                />
                            </div>
                        </div>

                        {/* Email */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-[#302925]">
                                Email Address
                            </label>

                            <div className="flex items-center rounded-xl border border-[#e8ded6] bg-gray-50 px-4">
                                <FaEnvelope className="text-[#a77b69]" />

                                <input
                                    type="email"
                                    value={formData.email}
                                    readOnly
                                    className="w-full bg-transparent px-4 py-3 text-gray-500 outline-none"
                                />
                            </div>

                            <p className="mt-1 text-xs text-gray-400">
                                Email address cannot be changed here.
                            </p>
                        </div>

                        {/* Phone */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-[#302925]">
                                Phone Number
                            </label>

                            <div className="flex items-center rounded-xl border border-[#e8ded6] px-4">
                                <FaPhone className="text-[#a77b69]" />

                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    required
                                    className="w-full bg-transparent px-4 py-3 outline-none"
                                    placeholder="Enter phone number"
                                />
                            </div>
                        </div>

                        {/* Profile Image */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-[#302925]">
                                Profile Image URL
                            </label>

                            <input
                                type="url"
                                name="profileImage"
                                value={formData.profileImage}
                                onChange={handleChange}
                                className="w-full rounded-xl border border-[#e8ded6] px-4 py-3 outline-none focus:border-[#a77b69]"
                                placeholder="Enter image URL"
                            />
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={saving}
                            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#a77b69] py-3 font-semibold text-white transition hover:bg-[#8f6859] disabled:opacity-60"
                        >
                            <FaSave />
                            {saving ? 'Saving...' : 'Save Changes'}
                        </button>

                    </form>

                </div>

            </div>

        </div>
    );
}

export default CustomerProfile;
