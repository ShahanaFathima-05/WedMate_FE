
import { useEffect, useState } from 'react';
import {
    FaPlus, FaEdit, FaTrash, FaSyncAlt,
    FaListAlt, FaTimes
} from 'react-icons/fa';

import API from '../services/api';

function AdminCategories() {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState({
        categoryName: '',
        description: '',
        categoryImage: ''
    });

    // Fetch all categories
    const fetchCategories = async () => {
        try {
            setLoading(true);
            setError('');

            const response = await API.get('/categories/all');
            setCategories(response.data.categories || []);

        } catch (error) {
            console.error(error);
            setError(
                error.response?.data?.message ||
                'Unable to fetch categories.'
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    // Handle input changes
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Open add form
    const handleAdd = () => {
        setEditingId(null);

        setFormData({
            categoryName: '',
            description: '',
            categoryImage: ''
        });

        setShowForm(true);
    };

    // Open edit form
    const handleEdit = (category) => {
        setEditingId(category._id);

        setFormData({
            categoryName: category.categoryName,
            description: category.description,
            categoryImage: category.categoryImage || ''
        });

        setShowForm(true);
    };

    // Add or update category
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const data = {
                categoryName: formData.categoryName.trim(),
                description: formData.description.trim(),
                categoryImage: formData.categoryImage.trim()
            };

            if (editingId) {
                await API.put(
                    `/categories/update/${editingId}`,
                    data
                );

                alert('Category updated successfully!');
            } else {
                await API.post('/categories/add', data);

                alert('Category added successfully!');
            }

            setShowForm(false);
            setEditingId(null);

            setFormData({
                categoryName: '',
                description: '',
                categoryImage: ''
            });

            fetchCategories();

        } catch (error) {
            console.error(error);

            alert(
                error.response?.data?.message ||
                'Unable to save category.'
            );
        }
    };

    // Activate or deactivate category
    const handleToggle = async (category) => {
        const action = category.isActive ? 'deactivate' : 'activate';

        if (!window.confirm(`Do you want to ${action} this category?`)) {
            return;
        }

        try {
            await API.put(`/categories/update/${category._id}`, {
                isActive: !category.isActive
            });

            fetchCategories();

        } catch (error) {
            console.error(error);
            alert(error.response?.data?.message || 'Status update failed.');
        }
    };

    // Delete category
    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this category?')) {
            return;
        }

        try {
            await API.delete(`/categories/delete/${id}`);

            alert('Category deleted successfully!');
            fetchCategories();

        } catch (error) {
            console.error(error);
            alert(error.response?.data?.message || 'Unable to delete category.');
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
                        Category Management
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Organize and manage wedding service categories.
                    </p>
                </div>

                <div className="flex gap-3">
                    <button
                        onClick={fetchCategories}
                        className="flex items-center gap-2 px-4 py-3 border border-[#a77b69] text-[#a77b69] rounded-lg"
                    >
                        <FaSyncAlt />
                        Refresh
                    </button>

                    <button
                        onClick={handleAdd}
                        className="flex items-center gap-2 px-5 py-3 bg-[#a77b69] text-white rounded-lg hover:bg-[#8f6555]"
                    >
                        <FaPlus />
                        Add Category
                    </button>
                </div>

            </div>

            {/* Summary */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">

                <div className="bg-white p-6 rounded-xl shadow-sm border border-[#f0e7e1]">
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-xl bg-[#f4e9e2] text-[#a77b69] flex items-center justify-center text-2xl">
                            <FaListAlt />
                        </div>

                        <div>
                            <p className="text-gray-500 text-sm">Total Categories</p>
                            <h2 className="text-3xl font-bold text-[#302925]">
                                {categories.length}
                            </h2>
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-[#f0e7e1]">
                    <p className="text-gray-500 text-sm">Active Categories</p>
                    <h2 className="text-3xl font-bold text-green-600 mt-2">
                        {categories.filter((category) => category.isActive).length}
                    </h2>
                </div>

            </div>

            {/* Add / Edit Form */}
            {showForm && (
                <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-[#f0e7e1] mb-8">

                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-2xl font-semibold text-[#302925]">
                            {editingId ? 'Edit Category' : 'Add New Category'}
                        </h2>

                        <button
                            onClick={() => setShowForm(false)}
                            className="text-gray-500 hover:text-red-500"
                        >
                            <FaTimes size={20} />
                        </button>
                    </div>

                    <form onSubmit={handleSubmit}>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                            <div>
                                <label className="block text-sm font-semibold mb-2">
                                    Category Name
                                </label>

                                <input
                                    type="text"
                                    name="categoryName"
                                    value={formData.categoryName}
                                    onChange={handleChange}
                                    placeholder="Example: Photography"
                                    required
                                    className="w-full p-3 border border-[#eaded5] rounded-lg outline-none focus:border-[#a77b69]"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold mb-2">
                                    Category Image URL (Optional)
                                </label>

                                <input
                                    type="url"
                                    name="categoryImage"
                                    value={formData.categoryImage}
                                    onChange={handleChange}
                                    placeholder="Enter image URL"
                                    className="w-full p-3 border border-[#eaded5] rounded-lg outline-none focus:border-[#a77b69]"
                                />
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-sm font-semibold mb-2">
                                    Description
                                </label>

                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    rows="3"
                                    placeholder="Describe this wedding category..."
                                    required
                                    className="w-full p-3 border border-[#eaded5] rounded-lg outline-none focus:border-[#a77b69]"
                                />
                            </div>

                        </div>

                        <div className="flex gap-3 mt-6">

                            <button
                                type="submit"
                                className="px-7 py-3 bg-[#a77b69] text-white rounded-lg hover:bg-[#8f6555]"
                            >
                                {editingId ? 'Update Category' : 'Save Category'}
                            </button>

                            <button
                                type="button"
                                onClick={() => setShowForm(false)}
                                className="px-7 py-3 bg-gray-100 text-gray-700 rounded-lg"
                            >
                                Cancel
                            </button>

                        </div>

                    </form>
                </div>
            )}

            {/* Loading */}
            {loading && (
                <p className="text-center py-10 text-[#a77b69]">
                    Loading categories...
                </p>
            )}

            {/* Error */}
            {!loading && error && (
                <div className="bg-red-50 text-red-600 p-5 rounded-xl">
                    {error}
                </div>
            )}

            {/* Category Table */}
            {!loading && !error && (
                categories.length > 0 ? (

                    <div className="bg-white rounded-2xl shadow-sm border border-[#f0e7e1] overflow-x-auto">

                        <table className="w-full min-w-[750px] text-left">

                            <thead className="bg-[#f4e9e2] text-[#60483d]">
                                <tr>
                                    <th className="p-4">Category</th>
                                    <th className="p-4">Description</th>
                                    <th className="p-4">Status</th>
                                    <th className="p-4">Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {categories.map((category) => (
                                    <tr
                                        key={category._id}
                                        className="border-t border-[#eee5df]"
                                    >

                                        <td className="p-4">
                                            <div className="flex items-center gap-3">

                                                {category.categoryImage ? (
                                                    <img
                                                        src={category.categoryImage}
                                                        alt={category.categoryName}
                                                        className="w-12 h-12 rounded-lg object-cover"
                                                    />
                                                ) : (
                                                    <div className="w-12 h-12 rounded-lg bg-[#f4e9e2] text-[#a77b69] flex items-center justify-center">
                                                        <FaListAlt />
                                                    </div>
                                                )}

                                                <span className="font-semibold text-[#302925]">
                                                    {category.categoryName}
                                                </span>

                                            </div>
                                        </td>

                                        <td className="p-4 text-sm text-gray-600 max-w-xs">
                                            {category.description}
                                        </td>

                                        <td className="p-4">
                                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                                category.isActive
                                                    ? 'bg-green-100 text-green-700'
                                                    : 'bg-red-100 text-red-600'
                                            }`}>
                                                {category.isActive ? 'Active' : 'Inactive'}
                                            </span>
                                        </td>

                                        <td className="p-4">
                                            <div className="flex gap-2">

                                                <button
                                                    onClick={() => handleEdit(category)}
                                                    title="Edit"
                                                    className="p-3 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100"
                                                >
                                                    <FaEdit />
                                                </button>

                                                <button
                                                    onClick={() => handleToggle(category)}
                                                    title={category.isActive ? 'Deactivate' : 'Activate'}
                                                    className="px-3 py-2 bg-amber-50 text-amber-700 rounded-lg text-sm"
                                                >
                                                    {category.isActive ? 'Deactivate' : 'Activate'}
                                                </button>

                                                <button
                                                    onClick={() => handleDelete(category._id)}
                                                    title="Delete"
                                                    className="p-3 bg-red-50 text-red-600 rounded-lg hover:bg-red-100"
                                                >
                                                    <FaTrash />
                                                </button>

                                            </div>
                                        </td>

                                    </tr>
                                ))}
                            </tbody>

                        </table>

                    </div>

                ) : (
                    <div className="bg-white p-12 rounded-2xl text-center">
                        <FaListAlt className="text-4xl text-[#a77b69] mx-auto mb-4" />
                        <h3 className="text-xl font-semibold text-[#302925]">
                            No Categories Found
                        </h3>
                        <p className="text-gray-500 mt-2">
                            Click Add Category to create your first category.
                        </p>
                    </div>
                )
            )}

        </div>
    );
}

export default AdminCategories;
