// components/AccountPopup.jsx
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import {
  XMarkIcon,
  UserIcon,
  ClockIcon,
  HeartIcon,
  MapPinIcon,
  CreditCardIcon,
  Cog6ToothIcon,
  ArrowRightOnRectangleIcon,
  PencilIcon,
  CheckIcon,
  BuildingOfficeIcon,
  PhoneIcon,
  EnvelopeIcon,
  LockClosedIcon
} from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';

const AccountPopup = ({ isOpen, onClose, onLogout, wishlistItems = [] }) => {
  const leatherPattern = "data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M10 10 L30 10 L30 30 L10 30 Z' fill='none' stroke='%23D4AF37' stroke-width='0.3' opacity='0.1'/%3E%3C/svg%3E";
  
  // States
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState('menu'); // menu, profile, orders, wishlist, addresses, payments, settings
  const [userData, setUserData] = useState({
    name: 'John Doe',
    email: '',
    phone: '+1 234 567 8900',
    memberSince: '2024',
    membershipTier: 'Gold',
    avatar: '👤',
    addresses: [
      {
        id: 1,
        type: 'Home',
        address: '123 Main Street, Apt 4B',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        country: 'USA',
        isDefault: true
      },
      {
        id: 2,
        type: 'Office',
        address: '456 Business Ave, Suite 200',
        city: 'New York',
        state: 'NY',
        zipCode: '10002',
        country: 'USA',
        isDefault: false
      }
    ],
    paymentMethods: [
      {
        id: 1,
        type: 'Visa',
        last4: '4242',
        expiry: '12/25',
        isDefault: true
      },
      {
        id: 2,
        type: 'Mastercard',
        last4: '8888',
        expiry: '08/24',
        isDefault: false
      }
    ],
    orders: [
      {
        id: 'ORD-001',
        date: '2024-01-15',
        items: 2,
        total: 425.00,
        status: 'Delivered',
        products: [
          { name: 'Oxford Classic Brown', size: 9, price: 250 },
          { name: 'Leather Care Kit', size: 'One Size', price: 175 }
        ]
      },
      {
        id: 'ORD-002',
        date: '2024-02-20',
        items: 1,
        total: 325.00,
        status: 'Shipped',
        products: [
          { name: 'Chelsea Boots Black', size: 10, price: 325 }
        ]
      },
      {
        id: 'ORD-003',
        date: '2024-03-10',
        items: 3,
        total: 650.00,
        status: 'Processing',
        products: [
          { name: 'Monk Strap Tan', size: 8.5, price: 275 },
          { name: 'Shoe Trees', size: 'M', price: 45 },
          { name: 'Premium Polish', size: 'One Size', price: 30 }
        ]
      }
    ],
    reviews: [
      {
        id: 1,
        product: 'Oxford Classic Brown',
        rating: 5,
        comment: 'Excellent quality! Very comfortable.',
        date: '2024-01-20'
      },
      {
        id: 2,
        product: 'Chelsea Boots Black',
        rating: 4,
        comment: 'Great boots, need breaking in.',
        date: '2024-02-25'
      }
    ]
  });

  // Edit mode states
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState('');
  const [editedPhone, setEditedPhone] = useState('');
  const [showAddAddress, setShowAddAddress] = useState(false);
  const [showAddPayment, setShowAddPayment] = useState(false);
  const [newAddress, setNewAddress] = useState({
    type: 'Home',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'USA',
    isDefault: false
  });
  const [newPayment, setNewPayment] = useState({
    type: 'Visa',
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: '',
    isDefault: false
  });

  // Check login status on mount
  useEffect(() => {
    const user = localStorage.getItem('user');
    if (user) {
      const userData = JSON.parse(user);
      setIsLoggedIn(true);
      setEmail(userData.email || '');
      setUserData(prev => ({ ...prev, email: userData.email || '', name: userData.name || 'John Doe' }));
    }
  }, []);

  // Reset to menu when popup closes
  useEffect(() => {
    if (!isOpen) {
      setActiveTab('menu');
      setIsEditing(false);
      setShowAddAddress(false);
      setShowAddPayment(false);
    }
  }, [isOpen]);

  const handleLogin = (e) => {
    e.preventDefault();
    localStorage.setItem('user', JSON.stringify({ email, name: 'John Doe' }));
    setIsLoggedIn(true);
    setUserData(prev => ({ ...prev, email, name: 'John Doe' }));
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    setIsLoggedIn(false);
    setEmail('');
    setPassword('');
    setActiveTab('menu');
    if (onLogout) onLogout();
  };

  const handleSignUp = () => {
    // Switch to login but with signup context
    setActiveTab('menu');
    alert('Sign up functionality - Redirect to signup page');
  };

  const handleEditProfile = () => {
    setIsEditing(true);
    setEditedName(userData.name);
    setEditedPhone(userData.phone);
  };

  const handleSaveProfile = () => {
    setUserData(prev => ({
      ...prev,
      name: editedName,
      phone: editedPhone
    }));
    setIsEditing(false);
    
    // Update localStorage
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    localStorage.setItem('user', JSON.stringify({ ...user, name: editedName }));
  };

  const handleSetDefaultAddress = (addressId) => {
    setUserData(prev => ({
      ...prev,
      addresses: prev.addresses.map(addr => ({
        ...addr,
        isDefault: addr.id === addressId
      }))
    }));
  };

  const handleDeleteAddress = (addressId) => {
    if (window.confirm('Are you sure you want to delete this address?')) {
      setUserData(prev => ({
        ...prev,
        addresses: prev.addresses.filter(addr => addr.id !== addressId)
      }));
    }
  };

  const handleAddAddress = (e) => {
    e.preventDefault();
    const newId = userData.addresses.length + 1;
    const addressToAdd = {
      ...newAddress,
      id: newId,
      isDefault: newAddress.isDefault || userData.addresses.length === 0
    };

    setUserData(prev => ({
      ...prev,
      addresses: newAddress.isDefault 
        ? [addressToAdd, ...prev.addresses.map(addr => ({ ...addr, isDefault: false }))]
        : [...prev.addresses, addressToAdd]
    }));

    setShowAddAddress(false);
    setNewAddress({
      type: 'Home',
      address: '',
      city: '',
      state: '',
      zipCode: '',
      country: 'USA',
      isDefault: false
    });
  };

  const handleSetDefaultPayment = (paymentId) => {
    setUserData(prev => ({
      ...prev,
      paymentMethods: prev.paymentMethods.map(pm => ({
        ...pm,
        isDefault: pm.id === paymentId
      }))
    }));
  };

  const handleDeletePayment = (paymentId) => {
    if (window.confirm('Are you sure you want to delete this payment method?')) {
      setUserData(prev => ({
        ...prev,
        paymentMethods: prev.paymentMethods.filter(pm => pm.id !== paymentId)
      }));
    }
  };

  const handleAddPayment = (e) => {
    e.preventDefault();
    const newId = userData.paymentMethods.length + 1;
    const last4 = newPayment.cardNumber.slice(-4);
    const paymentToAdd = {
      id: newId,
      type: newPayment.type,
      last4: last4,
      expiry: newPayment.expiry,
      isDefault: newPayment.isDefault || userData.paymentMethods.length === 0
    };

    setUserData(prev => ({
      ...prev,
      paymentMethods: newPayment.isDefault
        ? [paymentToAdd, ...prev.paymentMethods.map(pm => ({ ...pm, isDefault: false }))]
        : [...prev.paymentMethods, paymentToAdd]
    }));

    setShowAddPayment(false);
    setNewPayment({
      type: 'Visa',
      cardNumber: '',
      cardName: '',
      expiry: '',
      cvv: '',
      isDefault: false
    });
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Delivered': return 'text-green-600 bg-green-100';
      case 'Shipped': return 'text-blue-600 bg-blue-100';
      case 'Processing': return 'text-yellow-600 bg-yellow-100';
      case 'Cancelled': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  // Render Profile Tab
  const renderProfile = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <button
          onClick={() => setActiveTab('menu')}
          className="text-[#D4AF37] hover:underline flex items-center gap-1"
        >
          ← Back to Menu
        </button>
        {!isEditing && (
          <button
            onClick={handleEditProfile}
            className="flex items-center gap-2 text-[#8B4513] hover:text-[#D4AF37] transition-colors"
          >
            <PencilIcon className="w-4 h-4" />
            <span className="text-sm">Edit</span>
          </button>
        )}
      </div>

      <div className="bg-white/50 rounded-xl p-6 border border-[#D4AF37]/20">
        <div className="flex items-center gap-4 mb-6">
          <div className="relative">
            <div className="w-20 h-20 bg-[#2C1810] rounded-full flex items-center justify-center border-2 border-[#D4AF37]">
              <span className="text-3xl text-[#D4AF37]">{userData.avatar}</span>
            </div>
            <button className="absolute bottom-0 right-0 w-6 h-6 bg-[#D4AF37] rounded-full flex items-center justify-center text-[#2C1810] text-xs">
              📷
            </button>
          </div>
          <div>
            <h3 className="text-xl font-serif text-[#2C1810]">{userData.name}</h3>
            <p className="text-sm text-[#8B4513]">Member since {userData.memberSince}</p>
            <span className="inline-block mt-1 px-2 py-1 bg-[#D4AF37]/20 text-[#D4AF37] text-xs rounded-full">
              {userData.membershipTier} Member
            </span>
          </div>
        </div>

        {isEditing ? (
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-[#8B4513] mb-1">Name</label>
              <input
                type="text"
                value={editedName}
                onChange={(e) => setEditedName(e.target.value)}
                className="w-full px-4 py-2 bg-white border border-[#D4AF37]/30 rounded-lg focus:outline-none focus:border-[#D4AF37]"
              />
            </div>
            <div>
              <label className="block text-sm text-[#8B4513] mb-1">Email</label>
              <input
                type="email"
                value={userData.email}
                disabled
                className="w-full px-4 py-2 bg-gray-100 border border-[#D4AF37]/30 rounded-lg text-gray-500"
              />
              <p className="text-xs text-[#8B4513] mt-1">Email cannot be changed</p>
            </div>
            <div>
              <label className="block text-sm text-[#8B4513] mb-1">Phone</label>
              <input
                type="tel"
                value={editedPhone}
                onChange={(e) => setEditedPhone(e.target.value)}
                className="w-full px-4 py-2 bg-white border border-[#D4AF37]/30 rounded-lg focus:outline-none focus:border-[#D4AF37]"
              />
            </div>
            <div className="flex gap-3 pt-2">
              <button
                onClick={handleSaveProfile}
                className="flex-1 bg-[#2C1810] text-[#D4AF37] py-2 rounded-lg hover:bg-[#4A2C1A] transition-colors"
              >
                Save Changes
              </button>
              <button
                onClick={() => setIsEditing(false)}
                className="flex-1 border border-[#D4AF37] text-[#8B4513] py-2 rounded-lg hover:bg-[#D4AF37]/10 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <EnvelopeIcon className="w-5 h-5 text-[#D4AF37]" />
              <span className="text-[#2C1810]">{userData.email}</span>
            </div>
            <div className="flex items-center gap-3">
              <PhoneIcon className="w-5 h-5 text-[#D4AF37]" />
              <span className="text-[#2C1810]">{userData.phone}</span>
            </div>
          </div>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2">
        <div className="bg-white/30 rounded-lg p-3 text-center">
          <div className="text-[#D4AF37] font-bold text-lg">{userData.orders.length}</div>
          <div className="text-xs text-[#8B4513]">Orders</div>
        </div>
        <div className="bg-white/30 rounded-lg p-3 text-center">
          <div className="text-[#D4AF37] font-bold text-lg">{wishlistItems.length}</div>
          <div className="text-xs text-[#8B4513]">Wishlist</div>
        </div>
        <div className="bg-white/30 rounded-lg p-3 text-center">
          <div className="text-[#D4AF37] font-bold text-lg">{userData.reviews.length}</div>
          <div className="text-xs text-[#8B4513]">Reviews</div>
        </div>
      </div>
    </motion.div>
  );

  // Render Orders Tab
  const renderOrders = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-4"
    >
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => setActiveTab('menu')}
          className="text-[#D4AF37] hover:underline flex items-center gap-1"
        >
          ← Back to Menu
        </button>
        <h3 className="text-lg font-serif text-[#2C1810]">Order History</h3>
      </div>

      {userData.orders.map((order) => (
        <motion.div
          key={order.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/50 rounded-xl p-4 border border-[#D4AF37]/20 hover:border-[#D4AF37] transition-colors"
        >
          <div className="flex justify-between items-start mb-3">
            <div>
              <span className="text-[#D4AF37] font-medium">{order.id}</span>
              <p className="text-xs text-[#8B4513]">{new Date(order.date).toLocaleDateString()}</p>
            </div>
            <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(order.status)}`}>
              {order.status}
            </span>
          </div>

          <div className="space-y-2 mb-3">
            {order.products.map((product, idx) => (
              <div key={idx} className="flex justify-between text-sm">
                <span className="text-[#2C1810]">{product.name} (Size {product.size})</span>
                <span className="text-[#8B4513]">${product.price}</span>
              </div>
            ))}
          </div>

          <div className="flex justify-between items-center pt-2 border-t border-[#D4AF37]/20">
            <span className="text-sm text-[#8B4513]">Total Items: {order.items}</span>
            <span className="font-serif text-[#D4AF37]">${order.total.toFixed(2)}</span>
          </div>

          {order.status === 'Delivered' && (
            <button className="mt-3 w-full text-center text-sm text-[#D4AF37] hover:underline">
              Write a Review
            </button>
          )}
        </motion.div>
      ))}
    </motion.div>
  );

  // Render Wishlist Tab
  const renderWishlist = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-4"
    >
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => setActiveTab('menu')}
          className="text-[#D4AF37] hover:underline flex items-center gap-1"
        >
          ← Back to Menu
        </button>
        <h3 className="text-lg font-serif text-[#2C1810]">My Wishlist</h3>
      </div>

      {wishlistItems.length === 0 ? (
        <div className="text-center py-8 bg-white/30 rounded-xl">
          <HeartIcon className="w-16 h-16 text-[#D4AF37]/30 mx-auto mb-3" />
          <p className="text-[#8B4513]">Your wishlist is empty</p>
          <p className="text-sm text-[#A67B5B] mt-1">Save items you love here</p>
          <button
            onClick={() => {
              setActiveTab('menu');
              onClose();
            }}
            className="mt-4 px-4 py-2 bg-[#2C1810] text-[#D4AF37] rounded-lg text-sm"
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        wishlistItems.map((item, index) => (
          <div key={index} className="bg-white/50 rounded-xl p-3 border border-[#D4AF37]/20 flex gap-3">
            <div className="w-16 h-16 bg-[#2C1810] rounded-lg overflow-hidden">
              <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1">
              <h4 className="text-[#2C1810] font-medium">{item.name}</h4>
              <p className="text-xs text-[#8B4513]">{item.color}</p>
              <div className="flex justify-between items-center mt-1">
                <span className="text-[#D4AF37]">${item.price}</span>
                <button className="text-xs text-[#D4AF37] hover:underline">Add to Cart</button>
              </div>
            </div>
          </div>
        ))
      )}
    </motion.div>
  );

  // Render Addresses Tab
  const renderAddresses = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-4"
    >
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => setActiveTab('menu')}
          className="text-[#D4AF37] hover:underline flex items-center gap-1"
        >
          ← Back to Menu
        </button>
        <button
          onClick={() => setShowAddAddress(true)}
          className="text-[#D4AF37] hover:text-[#2C1810] transition-colors text-sm flex items-center gap-1"
        >
          <span>+ Add New</span>
        </button>
      </div>

      {showAddAddress ? (
        <motion.form
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleAddAddress}
          className="bg-white/50 rounded-xl p-4 border border-[#D4AF37] space-y-3"
        >
          <h4 className="font-serif text-[#2C1810] mb-2">Add New Address</h4>
          
          <select
            value={newAddress.type}
            onChange={(e) => setNewAddress({ ...newAddress, type: e.target.value })}
            className="w-full px-3 py-2 bg-white border border-[#D4AF37]/30 rounded-lg text-sm"
          >
            <option value="Home">Home</option>
            <option value="Office">Office</option>
            <option value="Other">Other</option>
          </select>

          <input
            type="text"
            placeholder="Street Address"
            value={newAddress.address}
            onChange={(e) => setNewAddress({ ...newAddress, address: e.target.value })}
            className="w-full px-3 py-2 bg-white border border-[#D4AF37]/30 rounded-lg text-sm"
            required
          />

          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              placeholder="City"
              value={newAddress.city}
              onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
              className="px-3 py-2 bg-white border border-[#D4AF37]/30 rounded-lg text-sm"
              required
            />
            <input
              type="text"
              placeholder="State"
              value={newAddress.state}
              onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })}
              className="px-3 py-2 bg-white border border-[#D4AF37]/30 rounded-lg text-sm"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              placeholder="ZIP Code"
              value={newAddress.zipCode}
              onChange={(e) => setNewAddress({ ...newAddress, zipCode: e.target.value })}
              className="px-3 py-2 bg-white border border-[#D4AF37]/30 rounded-lg text-sm"
              required
            />
            <input
              type="text"
              placeholder="Country"
              value={newAddress.country}
              onChange={(e) => setNewAddress({ ...newAddress, country: e.target.value })}
              className="px-3 py-2 bg-white border border-[#D4AF37]/30 rounded-lg text-sm"
              required
            />
          </div>

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={newAddress.isDefault}
              onChange={(e) => setNewAddress({ ...newAddress, isDefault: e.target.checked })}
              className="rounded border-[#D4AF37]"
            />
            <span className="text-sm text-[#8B4513]">Set as default address</span>
          </label>

          <div className="flex gap-2 pt-2">
            <button
              type="submit"
              className="flex-1 bg-[#2C1810] text-[#D4AF37] py-2 rounded-lg text-sm"
            >
              Save Address
            </button>
            <button
              type="button"
              onClick={() => setShowAddAddress(false)}
              className="flex-1 border border-[#D4AF37] text-[#8B4513] py-2 rounded-lg text-sm"
            >
              Cancel
            </button>
          </div>
        </motion.form>
      ) : (
        userData.addresses.map((address) => (
          <motion.div
            key={address.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`bg-white/50 rounded-xl p-4 border ${
              address.isDefault ? 'border-[#D4AF37]' : 'border-[#D4AF37]/20'
            }`}
          >
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-2">
                <BuildingOfficeIcon className="w-4 h-4 text-[#D4AF37]" />
                <span className="text-[#2C1810] font-medium">{address.type}</span>
                {address.isDefault && (
                  <span className="text-xs bg-[#D4AF37] text-[#2C1810] px-2 py-0.5 rounded-full">
                    Default
                  </span>
                )}
              </div>
              <div className="flex gap-2">
                {!address.isDefault && (
                  <button
                    onClick={() => handleSetDefaultAddress(address.id)}
                    className="text-xs text-[#D4AF37] hover:underline"
                  >
                    Set Default
                  </button>
                )}
                <button
                  onClick={() => handleDeleteAddress(address.id)}
                  className="text-xs text-red-500 hover:underline"
                >
                  Delete
                </button>
              </div>
            </div>
            <p className="text-sm text-[#8B4513] mt-2">
              {address.address}<br />
              {address.city}, {address.state} {address.zipCode}<br />
              {address.country}
            </p>
          </motion.div>
        ))
      )}
    </motion.div>
  );

  // Render Payment Methods Tab
  const renderPayments = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-4"
    >
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => setActiveTab('menu')}
          className="text-[#D4AF37] hover:underline flex items-center gap-1"
        >
          ← Back to Menu
        </button>
        <button
          onClick={() => setShowAddPayment(true)}
          className="text-[#D4AF37] hover:text-[#2C1810] transition-colors text-sm flex items-center gap-1"
        >
          <span>+ Add Card</span>
        </button>
      </div>

      {showAddPayment ? (
        <motion.form
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleAddPayment}
          className="bg-white/50 rounded-xl p-4 border border-[#D4AF37] space-y-3"
        >
          <h4 className="font-serif text-[#2C1810] mb-2">Add Payment Method</h4>
          
          <select
            value={newPayment.type}
            onChange={(e) => setNewPayment({ ...newPayment, type: e.target.value })}
            className="w-full px-3 py-2 bg-white border border-[#D4AF37]/30 rounded-lg text-sm"
          >
            <option value="Visa">Visa</option>
            <option value="Mastercard">Mastercard</option>
            <option value="Amex">American Express</option>
            <option value="Discover">Discover</option>
          </select>

          <input
            type="text"
            placeholder="Card Number"
            value={newPayment.cardNumber}
            onChange={(e) => setNewPayment({ ...newPayment, cardNumber: e.target.value })}
            className="w-full px-3 py-2 bg-white border border-[#D4AF37]/30 rounded-lg text-sm"
            maxLength="16"
            required
          />

          <input
            type="text"
            placeholder="Name on Card"
            value={newPayment.cardName}
            onChange={(e) => setNewPayment({ ...newPayment, cardName: e.target.value })}
            className="w-full px-3 py-2 bg-white border border-[#D4AF37]/30 rounded-lg text-sm"
            required
          />

          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              placeholder="MM/YY"
              value={newPayment.expiry}
              onChange={(e) => setNewPayment({ ...newPayment, expiry: e.target.value })}
              className="px-3 py-2 bg-white border border-[#D4AF37]/30 rounded-lg text-sm"
              maxLength="5"
              required
            />
            <input
              type="text"
              placeholder="CVV"
              value={newPayment.cvv}
              onChange={(e) => setNewPayment({ ...newPayment, cvv: e.target.value })}
              className="px-3 py-2 bg-white border border-[#D4AF37]/30 rounded-lg text-sm"
              maxLength="4"
              required
            />
          </div>

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={newPayment.isDefault}
              onChange={(e) => setNewPayment({ ...newPayment, isDefault: e.target.checked })}
              className="rounded border-[#D4AF37]"
            />
            <span className="text-sm text-[#8B4513]">Set as default payment method</span>
          </label>

          <div className="flex gap-2 pt-2">
            <button
              type="submit"
              className="flex-1 bg-[#2C1810] text-[#D4AF37] py-2 rounded-lg text-sm"
            >
              Save Card
            </button>
            <button
              type="button"
              onClick={() => setShowAddPayment(false)}
              className="flex-1 border border-[#D4AF37] text-[#8B4513] py-2 rounded-lg text-sm"
            >
              Cancel
            </button>
          </div>
        </motion.form>
      ) : (
        userData.paymentMethods.map((payment) => (
          <motion.div
            key={payment.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`bg-white/50 rounded-xl p-4 border ${
              payment.isDefault ? 'border-[#D4AF37]' : 'border-[#D4AF37]/20'
            }`}
          >
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-2">
                <CreditCardIcon className="w-4 h-4 text-[#D4AF37]" />
                <div>
                  <span className="text-[#2C1810] font-medium">{payment.type}</span>
                  <p className="text-xs text-[#8B4513]">**** **** **** {payment.last4}</p>
                  <p className="text-xs text-[#8B4513]">Expires {payment.expiry}</p>
                </div>
                {payment.isDefault && (
                  <span className="text-xs bg-[#D4AF37] text-[#2C1810] px-2 py-0.5 rounded-full ml-2">
                    Default
                  </span>
                )}
              </div>
              <div className="flex gap-2">
                {!payment.isDefault && (
                  <button
                    onClick={() => handleSetDefaultPayment(payment.id)}
                    className="text-xs text-[#D4AF37] hover:underline"
                  >
                    Set Default
                  </button>
                )}
                <button
                  onClick={() => handleDeletePayment(payment.id)}
                  className="text-xs text-red-500 hover:underline"
                >
                  Delete
                </button>
              </div>
            </div>
          </motion.div>
        ))
      )}
    </motion.div>
  );

  // Render Settings Tab
  const renderSettings = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-4"
    >
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => setActiveTab('menu')}
          className="text-[#D4AF37] hover:underline flex items-center gap-1"
        >
          ← Back to Menu
        </button>
        <h3 className="text-lg font-serif text-[#2C1810]">Settings</h3>
      </div>

      {/* Notification Settings */}
      <div className="bg-white/50 rounded-xl p-4 border border-[#D4AF37]/20">
        <h4 className="font-medium text-[#2C1810] mb-3 flex items-center gap-2">
          <span>🔔</span> Notifications
        </h4>
        <div className="space-y-2">
          <label className="flex items-center justify-between">
            <span className="text-sm text-[#8B4513]">Order Updates</span>
            <input type="checkbox" defaultChecked className="rounded border-[#D4AF37]" />
          </label>
          <label className="flex items-center justify-between">
            <span className="text-sm text-[#8B4513]">Promotional Emails</span>
            <input type="checkbox" className="rounded border-[#D4AF37]" />
          </label>
          <label className="flex items-center justify-between">
            <span className="text-sm text-[#8B4513]">Newsletter</span>
            <input type="checkbox" defaultChecked className="rounded border-[#D4AF37]" />
          </label>
        </div>
      </div>

      {/* Privacy Settings */}
      <div className="bg-white/50 rounded-xl p-4 border border-[#D4AF37]/20">
        <h4 className="font-medium text-[#2C1810] mb-3 flex items-center gap-2">
          <LockClosedIcon className="w-4 h-4 text-[#D4AF37]" /> Privacy
        </h4>
        <div className="space-y-2">
          <label className="flex items-center justify-between">
            <span className="text-sm text-[#8B4513]">Profile Visibility</span>
            <select className="text-sm border border-[#D4AF37]/30 rounded-lg px-2 py-1">
              <option>Public</option>
              <option>Private</option>
              <option>Friends Only</option>
            </select>
          </label>
          <label className="flex items-center justify-between">
            <span className="text-sm text-[#8B4513]">Show Order History</span>
            <input type="checkbox" defaultChecked className="rounded border-[#D4AF37]" />
          </label>
        </div>
      </div>

      {/* Change Password */}
      <div className="bg-white/50 rounded-xl p-4 border border-[#D4AF37]/20">
        <h4 className="font-medium text-[#2C1810] mb-3">Change Password</h4>
        <div className="space-y-3">
          <input
            type="password"
            placeholder="Current Password"
            className="w-full px-3 py-2 bg-white border border-[#D4AF37]/30 rounded-lg text-sm"
          />
          <input
            type="password"
            placeholder="New Password"
            className="w-full px-3 py-2 bg-white border border-[#D4AF37]/30 rounded-lg text-sm"
          />
          <input
            type="password"
            placeholder="Confirm New Password"
            className="w-full px-3 py-2 bg-white border border-[#D4AF37]/30 rounded-lg text-sm"
          />
          <button className="w-full bg-[#2C1810] text-[#D4AF37] py-2 rounded-lg text-sm">
            Update Password
          </button>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="bg-red-50 rounded-xl p-4 border border-red-200">
        <h4 className="font-medium text-red-600 mb-3">Danger Zone</h4>
        <button className="w-full border border-red-500 text-red-500 py-2 rounded-lg text-sm hover:bg-red-50 transition-colors">
          Delete Account
        </button>
      </div>
    </motion.div>
  );

  // Render Main Menu (when logged in)
  const renderMainMenu = () => (
    <div className="space-y-6">
      {/* User Info Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/50 rounded-xl p-4 border border-[#D4AF37]/20"
      >
        <div className="flex items-center gap-3">
          <div className="w-16 h-16 bg-[#2C1810] rounded-full flex items-center justify-center border-2 border-[#D4AF37]">
            <span className="text-2xl text-[#D4AF37]">{userData.avatar}</span>
          </div>
          <div>
            <h3 className="text-[#2C1810] font-medium">{userData.name}</h3>
            <p className="text-sm text-[#8B4513]">Member since {userData.memberSince}</p>
            <p className="text-xs text-[#D4AF37] mt-1">{userData.membershipTier} Member</p>
          </div>
        </div>
      </motion.div>

      {/* Menu Items */}
      <div className="space-y-2">
        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.05 }}
          whileHover={{ x: 10 }}
          onClick={() => setActiveTab('profile')}
          className="w-full flex items-center gap-3 p-3 bg-white/30 rounded-lg hover:bg-white/50 transition-colors"
        >
          <UserIcon className="w-5 h-5 text-[#D4AF37]" />
          <span className="text-[#2C1810] flex-1 text-left">My Profile</span>
          <span className="text-[#A67B5B] text-sm">→</span>
        </motion.button>

        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          whileHover={{ x: 10 }}
          onClick={() => setActiveTab('orders')}
          className="w-full flex items-center gap-3 p-3 bg-white/30 rounded-lg hover:bg-white/50 transition-colors"
        >
          <ClockIcon className="w-5 h-5 text-[#D4AF37]" />
          <span className="text-[#2C1810] flex-1 text-left">Order History</span>
          <span className="bg-[#D4AF37] text-[#2C1810] text-xs px-2 py-1 rounded-full">
            {userData.orders.length}
          </span>
          <span className="text-[#A67B5B] text-sm">→</span>
        </motion.button>

        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15 }}
          whileHover={{ x: 10 }}
          onClick={() => setActiveTab('wishlist')}
          className="w-full flex items-center gap-3 p-3 bg-white/30 rounded-lg hover:bg-white/50 transition-colors"
        >
          <HeartIcon className="w-5 h-5 text-[#D4AF37]" />
          <span className="text-[#2C1810] flex-1 text-left">Wishlist</span>
          <span className="bg-[#D4AF37] text-[#2C1810] text-xs px-2 py-1 rounded-full">
            {wishlistItems.length}
          </span>
          <span className="text-[#A67B5B] text-sm">→</span>
        </motion.button>

        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          whileHover={{ x: 10 }}
          onClick={() => setActiveTab('addresses')}
          className="w-full flex items-center gap-3 p-3 bg-white/30 rounded-lg hover:bg-white/50 transition-colors"
        >
          <MapPinIcon className="w-5 h-5 text-[#D4AF37]" />
          <span className="text-[#2C1810] flex-1 text-left">Addresses</span>
          <span className="bg-[#D4AF37] text-[#2C1810] text-xs px-2 py-1 rounded-full">
            {userData.addresses.length}
          </span>
          <span className="text-[#A67B5B] text-sm">→</span>
        </motion.button>

        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.25 }}
          whileHover={{ x: 10 }}
          onClick={() => setActiveTab('payments')}
          className="w-full flex items-center gap-3 p-3 bg-white/30 rounded-lg hover:bg-white/50 transition-colors"
        >
          <CreditCardIcon className="w-5 h-5 text-[#D4AF37]" />
          <span className="text-[#2C1810] flex-1 text-left">Payment Methods</span>
          <span className="bg-[#D4AF37] text-[#2C1810] text-xs px-2 py-1 rounded-full">
            {userData.paymentMethods.length}
          </span>
          <span className="text-[#A67B5B] text-sm">→</span>
        </motion.button>

        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          whileHover={{ x: 10 }}
          onClick={() => setActiveTab('settings')}
          className="w-full flex items-center gap-3 p-3 bg-white/30 rounded-lg hover:bg-white/50 transition-colors"
        >
          <Cog6ToothIcon className="w-5 h-5 text-[#D4AF37]" />
          <span className="text-[#2C1810] flex-1 text-left">Settings</span>
          <span className="text-[#A67B5B] text-sm">→</span>
        </motion.button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2">
        <div className="bg-white/30 rounded-lg p-3 text-center">
          <div className="text-[#D4AF37] font-bold text-lg">{userData.orders.length}</div>
          <div className="text-xs text-[#8B4513]">Orders</div>
        </div>
        <div className="bg-white/30 rounded-lg p-3 text-center">
          <div className="text-[#D4AF37] font-bold text-lg">{wishlistItems.length}</div>
          <div className="text-xs text-[#8B4513]">Wishlist</div>
        </div>
        <div className="bg-white/30 rounded-lg p-3 text-center">
          <div className="text-[#D4AF37] font-bold text-lg">{userData.reviews.length}</div>
          <div className="text-xs text-[#8B4513]">Reviews</div>
        </div>
      </div>

      {/* Logout Button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleLogout}
        className="w-full flex items-center justify-center gap-2 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-500 hover:bg-red-500/20 transition-colors"
      >
        <ArrowRightOnRectangleIcon className="w-5 h-5" />
        <span>Logout</span>
      </motion.button>
    </div>
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />
          
          {/* Account Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-[#F5F0E8] z-50 shadow-2xl overflow-hidden"
            style={{
              backgroundImage: `url(${leatherPattern})`,
              backgroundSize: '40px 40px'
            }}
          >
            {/* Header */}
            <div className="relative bg-[#2C1810] p-6 border-b border-[#D4AF37]/30">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#D4AF37]/20 rounded-full flex items-center justify-center border border-[#D4AF37]">
                    <UserIcon className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                  <div>
                    <h2 className="text-xl font-serif text-[#E8D5B5]">
                      {isLoggedIn 
                        ? (activeTab === 'menu' ? 'My Account' : 
                           activeTab === 'profile' ? 'My Profile' :
                           activeTab === 'orders' ? 'Order History' :
                           activeTab === 'wishlist' ? 'My Wishlist' :
                           activeTab === 'addresses' ? 'My Addresses' :
                           activeTab === 'payments' ? 'Payment Methods' :
                           activeTab === 'settings' ? 'Settings' : 'My Account')
                        : 'Welcome'}
                    </h2>
                    {isLoggedIn && activeTab === 'menu' && (
                      <p className="text-sm text-[#A67B5B]">{userData.email}</p>
                    )}
                  </div>
                </div>
                <motion.button
                  whileHover={{ rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={onClose}
                  className="p-2 hover:bg-[#D4AF37]/10 rounded-full transition-colors"
                >
                  <XMarkIcon className="w-6 h-6 text-[#D4AF37]" />
                </motion.button>
              </div>
              
              {/* Gold Border */}
              <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto max-h-[calc(100vh-120px)]">
              {isLoggedIn ? (
                <AnimatePresence mode="wait">
                  {activeTab === 'menu' && renderMainMenu()}
                  {activeTab === 'profile' && renderProfile()}
                  {activeTab === 'orders' && renderOrders()}
                  {activeTab === 'wishlist' && renderWishlist()}
                  {activeTab === 'addresses' && renderAddresses()}
                  {activeTab === 'payments' && renderPayments()}
                  {activeTab === 'settings' && renderSettings()}
                </AnimatePresence>
              ) : (
                // Login Form (unchanged)
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-6"
                >
                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-serif text-[#2C1810] mb-2">Sign In</h3>
                    <p className="text-sm text-[#8B4513]">Access your artisan collection</p>
                  </div>

                  <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                      <label className="block text-sm text-[#8B4513] mb-1">Email</label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-3 bg-white/50 border border-[#D4AF37]/30 rounded-lg focus:outline-none focus:border-[#D4AF37] text-[#2C1810]"
                        placeholder="your@email.com"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm text-[#8B4513] mb-1">Password</label>
                      <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full px-4 py-3 bg-white/50 border border-[#D4AF37]/30 rounded-lg focus:outline-none focus:border-[#D4AF37] text-[#2C1810]"
                        placeholder="••••••••"
                        required
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded border-[#D4AF37]/30" />
                        <span className="text-sm text-[#8B4513]">Remember me</span>
                      </label>
                      <button type="button" className="text-sm text-[#D4AF37] hover:underline">
                        Forgot password?
                      </button>
                    </div>

                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full bg-[#2C1810] text-[#D4AF37] py-3 rounded-full font-semibold hover:bg-[#4A2C1A] transition-colors"
                    >
                      Sign In
                    </motion.button>
                  </form>

                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-[#D4AF37]/20"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="px-4 bg-[#F5F0E8] text-[#8B4513]">Or continue with</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <button className="flex items-center justify-center gap-2 p-3 bg-white/50 border border-[#D4AF37]/30 rounded-lg hover:bg-white/70 transition-colors">
                      <span className="text-xl">📧</span>
                      <span className="text-sm text-[#2C1810]">Google</span>
                    </button>
                    <button className="flex items-center justify-center gap-2 p-3 bg-white/50 border border-[#D4AF37]/30 rounded-lg hover:bg-white/70 transition-colors">
                      <span className="text-xl">🍎</span>
                      <span className="text-sm text-[#2C1810]">Apple</span>
                    </button>
                  </div>

                  <p className="text-center text-sm text-[#8B4513]">
                    Don't have an account?{' '}
                    <button onClick={handleSignUp} className="text-[#D4AF37] hover:underline">
                      Sign up
                    </button>
                  </p>
                </motion.div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default AccountPopup;