
import { useEffect, useState } from 'react';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';
import { FaUser, FaEnvelope, FaPhone, FaBuilding, FaMapMarkerAlt, FaEdit } from 'react-icons/fa';

function ProviderProfile() {
    const { user, login, token } = useAuth();

    const [profile, setProfile] = useState(null);
    const [editing, setEditing] = useState(false);
    const [loading, setLoading] = useState(true);
    const [formData, setFormData] = useState({
        username: '',
        phone: '',
        profileImage: ''
    });

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const response = await API.get('/users/profile');

            const data = response.data.user;

            setProfile(data);
            setFormData({
                username: data.username || '',
                phone: data.phone || '',
                profileImage: data.profileImage || ''
            });
        } catch (error) {
            alert(error.response?.data?.message || 'Unable to load profile');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleUpdate = async (e) => {
        e.preventDefault();

        try {
            const response = await API.put(
                '/users/update-profile',
                formData
            );

            const updatedUser = response.data.user;

            setProfile({
                ...profile,
                ...updatedUser
            });

            login({
                ...user,
                ...updatedUser,
                businessName: profile.businessName,
                businessAddress: profile.businessAddress,
                serviceCategory: profile.serviceCategory
            }, token);

            setEditing(false);
            alert('Profile updated successfully!');
        } catch (error) {
            alert(error.response?.data?.message || 'Profile update failed');
        }
    };

    if (loading) {
        return <div className="text-center py-20">Loading profile...</div>;
    }

    if (!profile) {
        return <div className="text-center py-20">Unable to load profile.</div>;
    }

    return (
        <div className="min-h-screen bg-[#fcfaf7] px-5 py-12">
            <div className="max-w-4xl mx-auto">

                <div className="mb-8">
                    <p className="text-[#a77b69] uppercase tracking-widest text-sm">
                        Provider Account
                    </p>
                    <h1 className="text-4xl font-semibold text-[#302925] mt-2">
                        My Profile
                    </h1>
                    <p className="text-gray-500 mt-2">
                        Manage your personal and business information.
                    </p>
                </div>

                <div className="bg-white rounded-3xl shadow-sm border border-[#eee5df] overflow-hidden">

                    <div className="bg-[#f3e9e2] p-8 text-center">
                        {profile.profileImage ? (
                            <img
                                src={profile.profileImage}
                                alt="Profile"
                                className="w-28 h-28 rounded-full object-cover mx-auto border-4 border-white"
                            />
                        ) : (
                            <div className="w-28 h-28 rounded-full bg-[#a77b69] text-white flex items-center justify-center mx-auto text-4xl">
                                <FaUser />
                            </div>
                        )}

                        <h2 className="text-2xl font-semibold text-[#302925] mt-4">
                            {profile.username}
                        </h2>

                        <p className="text-[#a77b69] mt-1">
                            Wedding Service Provider
                        </p>

                        <span className={`inline-block mt-3 px-4 py-1 rounded-full text-sm ${
                            profile.providerStatus === 'approved'
                                ? 'bg-green-100 text-green-700'
                                : profile.providerStatus === 'rejected'
                                ? 'bg-red-100 text-red-700'
                                : 'bg-yellow-100 text-yellow-700'
                        }`}>
                            {profile.providerStatus || 'Pending'}
                        </span>
                    </div>

                    <div className="p-8">

                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-semibold text-[#302925]">
                                Profile Information
                            </h3>

                            {!editing && (
                                <button
                                    onClick={() => setEditing(true)}
                                    className="flex items-center gap-2 bg-[#a77b69] text-white px-5 py-2 rounded-full hover:bg-[#8f6555]"
                                >
                                    <FaEdit /> Edit Profile
                                </button>
                            )}
                        </div>

                        {editing ? (
                            <form onSubmit={handleUpdate} className="space-y-5">

                                <div>
                                    <label className="block mb-2 text-sm font-medium">
                                        Username
                                    </label>
                                    <input
                                        type="text"
                                        name="username"
                                        value={formData.username}
                                        onChange={handleChange}
                                        required
                                        className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:border-[#a77b69]"
                                    />
                                </div>

                                <div>
                                    <label className="block mb-2 text-sm font-medium">
                                        Phone
                                    </label>
                                    <input
                                        type="text"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        required
                                        className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:border-[#a77b69]"
                                    />
                                </div>

                                <div>
                                    <label className="block mb-2 text-sm font-medium">
                                        Profile Image URL
                                    </label>
                                    <input
                                        type="text"
                                        name="profileImage"
                                        value={formData.profileImage}
                                        onChange={handleChange}
                                        className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:border-[#a77b69]"
                                    />
                                </div>

                                <div className="flex gap-3">
                                    <button
                                        type="submit"
                                        className="bg-[#a77b69] text-white px-6 py-3 rounded-xl"
                                    >
                                        Save Changes
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => {
                                            setEditing(false);
                                            setFormData({
                                                username: profile.username || '',
                                                phone: profile.phone || '',
                                                profileImage: profile.profileImage || ''
                                            });
                                        }}
                                        className="bg-gray-200 px-6 py-3 rounded-xl"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </form>
                        ) : (
                            <div className="grid md:grid-cols-2 gap-6">

                                <Info icon={<FaUser />} label="Username" value={profile.username} />
                                <Info icon={<FaEnvelope />} label="Email" value={profile.email} />
                                <Info icon={<FaPhone />} label="Phone" value={profile.phone} />
                                <Info icon={<FaBuilding />} label="Business Name" value={profile.businessName} />
                                <Info icon={<FaMapMarkerAlt />} label="Business Address" value={profile.businessAddress} />
                                <Info
                                    icon={<FaBuilding />}
                                    label="Service Category"
                                    value={profile.serviceCategory?.categoryName || 'Not available'}
                                />

                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

function Info({ icon, label, value }) {
    return (
        <div className="flex gap-4 items-start border border-[#eee5df] rounded-xl p-4">
            <div className="text-[#a77b69] text-xl mt-1">{icon}</div>
            <div>
                <p className="text-sm text-gray-500">{label}</p>
                <p className="font-medium text-[#302925] break-words">
                    {value || 'Not available'}
                </p>
            </div>
        </div>
    );
}

export default ProviderProfile;
