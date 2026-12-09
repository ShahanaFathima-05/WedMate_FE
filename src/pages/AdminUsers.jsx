
import { useEffect, useState } from 'react';
import { FaUsers, FaSearch, FaSyncAlt, FaUser } from 'react-icons/fa';
import API from '../services/api';

function AdminUsers() {
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchUsers = async () => {
        try {
            setLoading(true);
            setError('');

            const response = await API.get('/users/admin/customers');
            setUsers(response.data.customers || []);

        } catch (error) {
            console.error(error);
            setError(
                error.response?.data?.message || 'Unable to load customers.'
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const filteredUsers = users.filter((user) =>
        user.username?.toLowerCase().includes(search.toLowerCase()) ||
        user.email?.toLowerCase().includes(search.toLowerCase()) ||
        user.phone?.includes(search)
    );

    return (
        <div className="min-h-screen bg-[#fcfaf7] p-5 md:p-10">

            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between gap-4 mb-8">
                <div>
                    <p className="text-sm text-[#a77b69] font-semibold tracking-widest">
                        ADMIN PANEL
                    </p>

                    <h1 className="text-3xl font-semibold text-[#302925] mt-2">
                        User Management
                    </h1>

                    <p className="text-gray-500 mt-2">
                        View and manage registered customers.
                    </p>
                </div>

                <button
                    onClick={fetchUsers}
                    className="flex items-center justify-center gap-2 px-5 py-3 bg-[#a77b69] text-white rounded-lg hover:bg-[#8f6555]"
                >
                    <FaSyncAlt />
                    Refresh
                </button>
            </div>

            {/* Total Customers */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-[#f0e7e1] mb-8 flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-[#f4e9e2] text-[#a77b69] flex items-center justify-center text-2xl">
                    <FaUsers />
                </div>

                <div>
                    <p className="text-sm text-gray-500">Total Customers</p>
                    <h2 className="text-3xl font-bold text-[#302925]">
                        {users.length}
                    </h2>
                </div>
            </div>

            {/* Search */}
            <div className="relative mb-6 max-w-lg">
                <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                <input
                    type="text"
                    placeholder="Search by name, email or phone..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 rounded-xl border border-[#eaded5] bg-white outline-none focus:border-[#a77b69]"
                />
            </div>

            {/* Loading */}
            {loading && (
                <p className="text-center py-10 text-[#a77b69]">
                    Loading customers...
                </p>
            )}

            {/* Error */}
            {!loading && error && (
                <div className="bg-red-50 text-red-600 p-5 rounded-xl">
                    {error}
                    <button onClick={fetchUsers} className="underline ml-2">
                        Try again
                    </button>
                </div>
            )}

            {/* Customer Table */}
            {!loading && !error && (
                filteredUsers.length > 0 ? (
                    <div className="bg-white rounded-2xl shadow-sm border border-[#f0e7e1] overflow-x-auto">
                        <table className="w-full min-w-[750px] text-left">

                            <thead className="bg-[#f4e9e2] text-[#60483d]">
                                <tr>
                                    <th className="p-4">Customer</th>
                                    <th className="p-4">Email</th>
                                    <th className="p-4">Phone</th>
                                    <th className="p-4">Joined Date</th>
                                    <th className="p-4">Status</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredUsers.map((user) => (
                                    <tr
                                        key={user._id}
                                        className="border-t border-[#eee5df]"
                                    >
                                        <td className="p-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-[#f4e9e2] text-[#a77b69] flex items-center justify-center">
                                                    <FaUser />
                                                </div>

                                                <span className="font-semibold text-[#302925]">
                                                    {user.username}
                                                </span>
                                            </div>
                                        </td>

                                        <td className="p-4 text-gray-600">
                                            {user.email}
                                        </td>

                                        <td className="p-4 text-gray-600">
                                            {user.phone || 'Not provided'}
                                        </td>

                                        <td className="p-4 text-gray-600">
                                            {user.createdAt
                                                ? new Date(user.createdAt).toLocaleDateString('en-IN')
                                                : 'Not available'}
                                        </td>

                                        <td className="p-4">
                                            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
                                                Active
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>

                        </table>
                    </div>
                ) : (
                    <div className="bg-white rounded-2xl p-12 text-center shadow-sm">
                        <FaUsers className="text-4xl text-[#a77b69] mx-auto mb-4" />

                        <h3 className="text-xl font-semibold text-[#302925]">
                            No Customers Found
                        </h3>

                        <p className="text-gray-500 mt-2">
                            No customers match your search.
                        </p>
                    </div>
                )
            )}

        </div>
    );
}

export default AdminUsers;
