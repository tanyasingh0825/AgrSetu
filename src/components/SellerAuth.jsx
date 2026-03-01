import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, User, Lock, ArrowRight, Sprout } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SellerAuth = ({ setIsLoggedIn, setSellerData }) => {
    const [isLogin, setIsLogin] = useState(true);
    const [loadingLocation, setLoadingLocation] = useState(false);
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        fullName: '',
        phone: '',
        location: '',
        password: '',
        farmSize: '',
        cropType: 'Paddy'
    });

    const detectLocation = () => {
        setLoadingLocation(true);
        if ("geolocation" in navigator) {
            navigator.geolocation.getCurrentPosition((position) => {
                setFormData({ ...formData, location: `${position.coords.latitude.toFixed(4)}, ${position.coords.longitude.toFixed(4)}` });
                setLoadingLocation(false);
            }, () => {
                setLoadingLocation(false);
                alert("Location access denied.");
            });
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate auth
        setIsLoggedIn(true);
        setSellerData(formData);
        navigate('/seller-dashboard');
    };

    return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '100px 20px', background: 'var(--bg-main)' }}>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-panel"
                style={{ maxWidth: '500px', width: '100%', padding: '3rem', background: 'white' }}
            >
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <div style={{ display: 'inline-flex', background: 'rgba(45, 90, 39, 0.1)', padding: '12px', borderRadius: '15px', marginBottom: '1rem' }}>
                        <Sprout size={32} color="var(--primary)" />
                    </div>
                    <h2>{isLogin ? 'Welcome Back Seller' : 'Join as a Seller'}</h2>
                    <p style={{ color: 'var(--text-muted)' }}>{isLogin ? 'Login to manage your parali listings' : 'Create your profile to start earning from parali'}</p>
                </div>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {!isLogin && (
                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>Full Name</label>
                            <div style={{ position: 'relative' }}>
                                <User size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                                <input
                                    type="text"
                                    placeholder="e.g. Rajesh Kumar"
                                    style={{ paddingLeft: '40px' }}
                                    required
                                    value={formData.fullName}
                                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                                />
                            </div>
                        </div>
                    )}

                    <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>Phone Number</label>
                        <div style={{ position: 'relative' }}>
                            <Phone size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                            <input
                                type="tel"
                                placeholder="+91 XXXX-XXXXXX"
                                style={{ paddingLeft: '40px' }}
                                required
                                value={formData.phone}
                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            />
                        </div>
                    </div>

                    {!isLogin && (
                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>Farm Location</label>
                            <div style={{ display: 'flex', gap: '10px' }}>
                                <div style={{ position: 'relative', flex: 1 }}>
                                    <MapPin size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                                    <input
                                        type="text"
                                        placeholder="City, State"
                                        style={{ paddingLeft: '40px' }}
                                        required
                                        value={formData.location}
                                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                    />
                                </div>
                                <button
                                    type="button"
                                    onClick={detectLocation}
                                    className="btn-primary"
                                    style={{ padding: '0 15px' }}
                                >
                                    {loadingLocation ? "..." : <MapPin size={20} />}
                                </button>
                            </div>
                        </div>
                    )}

                    <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>Password</label>
                        <div style={{ position: 'relative' }}>
                            <Lock size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                            <input
                                type="password"
                                placeholder="••••••••"
                                style={{ paddingLeft: '40px' }}
                                required
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            />
                        </div>
                    </div>

                    <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '10px' }}>
                        {isLogin ? 'Login' : 'Create Profile'} <ArrowRight size={20} />
                    </button>
                </form>

                <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                    <p style={{ color: 'var(--text-muted)' }}>
                        {isLogin ? "Don't have an account?" : "Already have an account?"} {' '}
                        <button
                            onClick={() => setIsLogin(!isLogin)}
                            style={{ color: 'var(--primary)', fontWeight: '700', background: 'none', padding: 0 }}
                        >
                            {isLogin ? 'Register Now' : 'Login'}
                        </button>
                    </p>
                </div>
            </motion.div>
        </div>
    );
};

export default SellerAuth;
