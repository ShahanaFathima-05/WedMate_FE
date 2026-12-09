
import { Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Services from './pages/Services';
import ServiceDetails from './pages/ServiceDetails';
import ProviderRegister from './pages/ProviderRegister';
import AdminLogin from './pages/AdminLogin';

import CustomerDashboard from './pages/CustomerDashboard';
import ProviderDashboard from './pages/ProviderDashboard';
import AdminDashboard from './pages/AdminDashboard';

import AddService from './pages/AddService';
import MyServices from './pages/MyServices';
import EditService from './pages/EditService';

import ProviderAvailability from './pages/ProviderAvailability';
import ProviderBookings from './pages/ProviderBookings';
import ProviderProfile from './pages/ProviderProfile';

import AdminUsers from './pages/AdminUsers';
import AdminCategories from './pages/AdminCategories';
import AdminServices from './pages/AdminServices';
import AdminBookings from './pages/AdminBookings';

import CustomerProfile from './pages/CustomerProfile';
import CustomerBookings from './pages/CustomerBookings'

import AdminProviders from './pages/AdminProviders';

import ProtectedRoute from './pages/ProtectedRoute';

import ForgotPassword from './pages/ForgotPassword';

import AboutUs from './pages/AboutUs';
import Contact from './pages/Contact';
import AdminContactMessages from "./pages/admin/AdminContactMessages";

function App() {
  return (

    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/home" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path='/provider-register' element={<ProviderRegister />} />
      <Route path='/admin-login' element={<AdminLogin />} />
      <Route path="/services" element={<Services />} />
      <Route path="/services/:id" element={<ServiceDetails />} />
      <Route path="/about" element={<AboutUs />} />
      <Route path="/contact" element={<Contact />} />

      {/* Customer Dashboard */}
      <Route
        path="/customer-dashboard"
        element={
          <ProtectedRoute allowedRole="customer">
            <CustomerDashboard />
          </ProtectedRoute>
        }
      />

      {/* Provider Dashboard */}
      <Route
        path="/provider-dashboard"
        element={
          <ProtectedRoute allowedRole="provider">
            <ProviderDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/provider/bookings"
        element={
          <ProtectedRoute allowedRole="provider">
            <ProviderBookings />
          </ProtectedRoute>
        }
      />

      <Route
        path="/provider/profile"
        element={
          <ProtectedRoute allowedRole="provider">
            <ProviderProfile />
          </ProtectedRoute>
        }
      />

      {/* Admin Dashboard */}
      <Route
        path="/admin-dashboard"
        element={
          <ProtectedRoute allowedRole="admin">
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/contact-messages"
        element={
          <ProtectedRoute allowedRole="admin">
            <AdminContactMessages />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/providers"
        element={
          <ProtectedRoute allowedRole="admin">
            <AdminProviders />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/users"
        element={
          <ProtectedRoute allowedRole="admin">
            <AdminUsers />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/categories"
        element={
          <ProtectedRoute allowedRole="admin">
            <AdminCategories />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/services"
        element={
          <ProtectedRoute allowedRole="admin">
            <AdminServices />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/bookings"
        element={
          <ProtectedRoute allowedRole="admin">
            <AdminBookings />
          </ProtectedRoute>
        }
      />

      <Route
        path="/provider/add-service"
        element={
          <ProtectedRoute allowedRole="provider">
            <AddService />
          </ProtectedRoute>
        }
      />

      <Route
        path="/provider/services"
        element={
          <ProtectedRoute allowedRole="provider">
            <MyServices />
          </ProtectedRoute>
        }
      />

      <Route
        path="/provider/edit-service/:id"
        element={
          <ProtectedRoute allowedRole="provider">
            <EditService />
          </ProtectedRoute>
        }
      />

      <Route
        path="/provider/availability"
        element={
          <ProtectedRoute allowedRole="provider">
            <ProviderAvailability />
          </ProtectedRoute>
        }
      />

      <Route
        path="/customer/bookings"
        element={
          <ProtectedRoute allowedRole="customer">
            <CustomerBookings />
          </ProtectedRoute>
        }
      />

      <Route
        path="/customer/profile"
        element={
          <ProtectedRoute allowedRole="customer">
            <CustomerProfile />
          </ProtectedRoute>
        }
      />

      <Route path="/forgot-password" element={<ForgotPassword />} />
    </Routes>
  );
}

export default App;
