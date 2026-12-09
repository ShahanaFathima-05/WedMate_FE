
import { useEffect, useState } from 'react';
import API from '../../services/api';
import {
    FaEnvelope,
    FaEnvelopeOpen,
    FaCalendarAlt,
    FaTrash
} from 'react-icons/fa';

function AdminContactMessages() {
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchMessages = async () => {
        try {
            const response = await API.get('/contact/admin/all');
            setMessages(response.data.messages || []);
        } catch (error) {
            console.error('Error fetching contact messages:', error);
            alert(error.response?.data?.message || 'Failed to load messages');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMessages();
    }, []);

    const handleMarkRead = async (id) => {
        try {
            await API.put(`/contact/admin/read/${id}`);

            setMessages((previous) =>
                previous.map((item) =>
                    item._id === id ? { ...item, isRead: true } : item
                )
            );
        } catch (error) {
            console.error(error);
            alert(error.response?.data?.message || 'Failed to update message');
        }
    };

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            'Are you sure you want to delete this message?'
        );

        if (!confirmDelete) return;

        try {
            await API.delete(`/contact/admin/delete/${id}`);

            setMessages((previous) =>
                previous.filter((item) => item._id !== id)
            );
        } catch (error) {
            console.error(error);
            alert(error.response?.data?.message || 'Failed to delete message');
        }
    };

    if (loading) {
        return <div className="text-center py-5">Loading messages...</div>;
    }

    const unreadCount = messages.filter((item) => !item.isRead).length;

    return (
        <div className="min-h-screen bg-[#fcfaf7] p-6 md:p-10">
            <div className="max-w-6xl mx-auto">

                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-[#302925]">
                        Contact Messages
                    </h1>
                    <p className="text-gray-500 mt-2">
                        Manage messages submitted through the contact form.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
                    <div className="bg-white rounded-2xl shadow-sm p-5">
                        <p className="text-gray-500 text-sm">Total Messages</p>
                        <h2 className="text-3xl font-bold text-[#a77b69]">
                            {messages.length}
                        </h2>
                    </div>

                    <div className="bg-white rounded-2xl shadow-sm p-5">
                        <p className="text-gray-500 text-sm">Unread Messages</p>
                        <h2 className="text-3xl font-bold text-[#a77b69]">
                            {unreadCount}
                        </h2>
                    </div>
                </div>

                {messages.length === 0 ? (
                    <div className="bg-white rounded-2xl p-10 text-center">
                        <FaEnvelope className="text-4xl text-[#a77b69] mx-auto mb-3" />
                        <h3 className="text-xl font-semibold text-[#302925]">
                            No Messages Yet
                        </h3>
                        <p className="text-gray-500 mt-2">
                            Contact form submissions will appear here.
                        </p>
                    </div>
                ) : (
                    <div className="grid gap-5">
                        {messages.map((item) => (
                            <div
                                key={item._id}
                                className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
                            >
                                <div className="flex flex-col md:flex-row md:justify-between gap-4">
                                    <div>
                                        <div className="flex items-center gap-2 mb-2">
                                            {item.isRead ? (
                                                <FaEnvelopeOpen className="text-gray-400" />
                                            ) : (
                                                <FaEnvelope className="text-[#a77b69]" />
                                            )}

                                            <h3 className="font-bold text-lg text-[#302925]">
                                                {item.subject}
                                            </h3>
                                        </div>

                                        <p className="text-sm text-gray-600">
                                            <strong>From:</strong> {item.name}
                                        </p>

                                        <p className="text-sm text-gray-600">
                                            <strong>Email:</strong> {item.email}
                                        </p>
                                    </div>

                                    <div className="text-sm text-gray-400 flex items-center gap-2">
                                        <FaCalendarAlt />
                                        {new Date(item.createdAt).toLocaleDateString()}
                                    </div>
                                </div>

                                <div className="mt-5 bg-[#fcfaf7] rounded-xl p-4">
                                    <p className="text-gray-700 whitespace-pre-wrap">
                                        {item.message}
                                    </p>
                                </div>

                                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                                    <span className={`text-xs px-3 py-1 rounded-full ${
                                        item.isRead
                                            ? 'bg-gray-100 text-gray-600'
                                            : 'bg-[#f3e9e2] text-[#a77b69]'
                                    }`}>
                                        {item.isRead ? 'Read' : 'Unread'}
                                    </span>

                                    <div className="flex gap-3">
                                        {!item.isRead && (
                                            <button
                                                onClick={() => handleMarkRead(item._id)}
                                                className="px-4 py-2 rounded-lg bg-[#f3e9e2] text-[#8b6253] text-sm font-medium hover:bg-[#ead9ce]"
                                            >
                                                Mark as Read
                                            </button>
                                        )}

                                        <button
                                            onClick={() => handleDelete(item._id)}
                                            className="px-4 py-2 rounded-lg bg-red-50 text-red-600 text-sm font-medium hover:bg-red-100 flex items-center gap-2"
                                        >
                                            <FaTrash />
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

            </div>
        </div>
    );
}

export default AdminContactMessages;
