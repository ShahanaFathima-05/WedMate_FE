
import { useEffect, useState } from 'react';
import { FaCheck, FaTimes, FaUserTie, FaSyncAlt } from 'react-icons/fa';
import API from '../services/api';

function AdminProviders() {
    const [providers, setProviders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [actionLoading, setActionLoading] = useState('');

    // Fetch pending providers
    const fetchProviders = async () => {
        try {
            setLoading(true);
            setError('');

            const response = await API.get('/users/admin/pending-providers');

            setProviders(
                response.data.providers ||
                response.data.users ||
                []
            );

        } catch (error) {
            console.error(error);
            setError(
                error.response?.data?.message ||
                'Unable to load providers.'
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProviders();
    }, []);

    // Approve provider
    const handleApprove = async (id) => {
        if (!window.confirm('Are you sure you want to approve this provider?')) {
            return;
        }

        try {
            setActionLoading(id);

            await API.put(`/users/admin/approve-provider/${id}`);

            alert('Provider approved successfully!');
            await fetchProviders();

        } catch (error) {
            console.error(error);
            alert(error.response?.data?.message || 'Approval failed.');
        } finally {
            setActionLoading('');
        }
    };

    // Reject provider
    const handleReject = async (id) => {
        if (!window.confirm('Are you sure you want to reject this provider?')) {
            return;
        }

        try {
            setActionLoading(id);

            await API.put(`/users/admin/reject-provider/${id}`);

            alert('Provider rejected successfully!');
            await fetchProviders();

        } catch (error) {
            console.error(error);
            alert(error.response?.data?.message || 'Rejection failed.');
        } finally {
            setActionLoading('');
        }
    };

    return (
        <div className="min-h-screen bg-[#fcfaf7] p-5 md:p-10">

            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between gap-4 mb-8">

                <div>
                    <p className="text-sm text-[#a77b69] font-semibold tracking-widest">
                        ADMIN PANEL
                    </p>

                    <h1 className="text-3xl font-semibold text-[#302925] mt-2">
                        Provider Management
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Review and manage wedding service provider registrations.
                    </p>
                </div>

                <button
                    onClick={fetchProviders}
                    className="flex items-center justify-center gap-2 px-5 py-3 bg-[#a77b69] text-white rounded-lg hover:bg-[#8f6555]"
                >
                    <FaSyncAlt />
                    Refresh
                </button>

            </div>

            {/* Summary */}
            <div className="bg-white rounded-xl p-6 shadow-sm mb-8 border border-[#f0e7e1]">
                <div className="flex items-center gap-4">

                    <div className="w-14 h-14 rounded-xl bg-[#f4e9e2] text-[#a77b69] flex items-center justify-center text-2xl">
                        <FaUserTie />
                    </div>

                    <div>
                        <p className="text-gray-500 text-sm">
                            Pending Provider Requests
                        </p>

                        <h2 className="text-3xl font-bold text-[#302925]">
                            {providers.length}
                        </h2>
                    </div>

                </div>
            </div>

            {/* Loading */}
            {loading && (
                <p className="text-center py-10 text-[#a77b69]">
                    Loading providers...
                </p>
            )}

            {/* Error */}
            {!loading && error && (
                <div className="bg-red-50 text-red-600 p-5 rounded-xl">
                    {error}
                    <button
                        onClick={fetchProviders}
                        className="underline ml-2"
                    >
                        Try again
                    </button>
                </div>
            )}

            {/* Provider List */}
            {!loading && !error && (

                providers.length > 0 ? (

                    <div className="bg-white rounded-2xl shadow-sm border border-[#f0e7e1] overflow-x-auto">

                        <table className="w-full text-left min-w-[850px]">

                            <thead className="bg-[#f4e9e2] text-[#60483d]">
                                <tr>
                                    <th className="p-4">Provider</th>
                                    <th className="p-4">Contact</th>
                                    <th className="p-4">Business</th>
                                    <th className="p-4">Category</th>
                                    <th className="p-4">Actions</th>
                                </tr>
                            </thead>

                            <tbody>

                                {providers.map((provider) => (

                                    <tr
                                        key={provider._id}
                                        className="border-t border-[#eee5df]"
                                    >

                                        <td className="p-4">
                                            <p className="font-semibold text-[#302925]">
                                                {provider.username}
                                            </p>
                                        </td>

                                        <td className="p-4 text-sm text-gray-600">
                                            <p>{provider.email}</p>
                                            <p className="mt-1">{provider.phone}</p>
                                        </td>

                                        <td className="p-4 text-sm text-gray-600">
                                            <p className="font-medium">
                                                {provider.businessName || 'Not provided'}
                                            </p>
                                            <p className="mt-1">
                                                {provider.businessAddress || ''}
                                            </p>
                                        </td>

                                        <td className="p-4 text-sm text-gray-600">
                                            {provider.serviceCategory?.categoryName ||
                                                provider.serviceCategory ||
                                                'Not provided'}
                                        </td>

                                        <td className="p-4">
                                            <div className="flex gap-2">

                                                <button
                                                    onClick={() => handleApprove(provider._id)}
                                                    disabled={actionLoading === provider._id}
                                                    className="flex items-center gap-1 px-3 py-2 bg-green-600 text-white rounded-lg text-sm hover:bg-green-700 disabled:opacity-50"
                                                >
                                                    <FaCheck />
                                                    Approve
                                                </button>

                                                <button
                                                    onClick={() => handleReject(provider._id)}
                                                    disabled={actionLoading === provider._id}
                                                    className="flex items-center gap-1 px-3 py-2 bg-red-500 text-white rounded-lg text-sm hover:bg-red-600 disabled:opacity-50"
                                                >
                                                    <FaTimes />
                                                    Reject
                                                </button>

                                            </div>
                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                ) : (

                    <div className="bg-white rounded-2xl p-12 text-center shadow-sm">
                        <FaUserTie className="text-4xl text-[#a77b69] mx-auto mb-4" />

                        <h3 className="text-xl font-semibold text-[#302925]">
                            No Pending Providers
                        </h3>

                        <p className="text-gray-500 mt-2">
                            There are no provider registrations waiting for approval.
                        </p>
                    </div>

                )

            )}

        </div>
    );
}

export default AdminProviders;
