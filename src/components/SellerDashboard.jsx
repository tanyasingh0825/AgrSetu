import React from 'react';
import { motion } from 'framer-motion';
import {
    TrendingUp,
    Wallet,
    Leaf,
    MapPin,
    Calendar,
    Package,
    CheckCircle2,
    AlertCircle,
    ArrowUpRight
} from 'lucide-react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
    Legend
} from 'recharts';

const data = [
    { name: 'Oct', supply: 5, earnings: 12500 },
    { name: 'Nov', supply: 12, earnings: 32000 },
    { name: 'Dec', supply: 8, earnings: 21000 },
    { name: 'Jan', supply: 15, earnings: 42500 },
    { name: 'Feb', supply: 10, earnings: 28000 },
    { name: 'Mar', supply: 18, earnings: 51000 },
];

const SellerDashboard = ({ sellerData }) => {
    // Mock data if sellerData is empty
    const profile = {
        name: sellerData?.fullName || "Rajesh Kumar",
        location: sellerData?.location || "Ambala, Haryana",
        memberSince: "Oct 2025",
        verified: true
    };

    return (
        <div style={{ background: '#f0f4f0', minHeight: '100vh', paddingTop: '100px', paddingBottom: '60px' }}>
            <div className="container">
                {/* Header / Profile Intro */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1.5rem' }}>
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                            <h1 style={{ fontSize: '2.5rem', margin: 0 }}>Hello, {profile.name}!</h1>
                            {profile.verified && (
                                <div style={{ background: 'var(--primary)', color: 'white', padding: '4px 12px', borderRadius: '20px', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                    <CheckCircle2 size={14} /> Verified Seller
                                </div>
                            )}
                        </div>
                        <div style={{ display: 'flex', gap: '20px', color: 'var(--text-muted)' }}>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><MapPin size={16} /> {profile.location}</span>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><Calendar size={16} /> Member since {profile.memberSince}</span>
                        </div>
                    </div>
                    <button className="btn-primary">
                        <Package size={18} /> New Listing
                    </button>
                </div>

                {/* Stats Grid */}
                <div className="grid-3" style={{ marginBottom: '2.5rem' }}>
                    <motion.div whileHover={{ y: -5 }} className="glass-panel" style={{ padding: '1.5rem', background: 'white' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                            <div style={{ background: 'rgba(45, 90, 39, 0.1)', padding: '10px', borderRadius: '12px', color: 'var(--primary)' }}>
                                <Package size={24} />
                            </div>
                            <span style={{ color: '#4CAF50', fontWeight: '700', fontSize: '0.9rem', display: 'flex', alignItems: 'center' }}>
                                <ArrowUpRight size={16} /> +12%
                            </span>
                        </div>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '4px' }}>Total Supplied</p>
                        <h3 style={{ fontSize: '1.8rem', margin: 0 }}>68 Tons</h3>
                    </motion.div>

                    <motion.div whileHover={{ y: -5 }} className="glass-panel" style={{ padding: '1.5rem', background: 'white' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                            <div style={{ background: 'rgba(245, 166, 35, 0.1)', padding: '10px', borderRadius: '12px', color: 'var(--accent)' }}>
                                <Wallet size={24} />
                            </div>
                            <span style={{ color: '#4CAF50', fontWeight: '700', fontSize: '0.9rem', display: 'flex', alignItems: 'center' }}>
                                <ArrowUpRight size={16} /> +18%
                            </span>
                        </div>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '4px' }}>Total Earnings</p>
                        <h3 style={{ fontSize: '1.8rem', margin: 0 }}>₹1,87,000</h3>
                    </motion.div>

                    <motion.div whileHover={{ y: -5 }} className="glass-panel" style={{ padding: '1.5rem', background: 'white' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                            <div style={{ background: 'rgba(66, 165, 245, 0.1)', padding: '10px', borderRadius: '12px', color: '#42a5f5' }}>
                                <Leaf size={24} />
                            </div>
                        </div>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '4px' }}>Carbon Offset</p>
                        <h3 style={{ fontSize: '1.8rem', margin: 0 }}>12.4 MT</h3>
                    </motion.div>
                </div>

                {/* Charts Section */}
                <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '2rem', marginBottom: '2.5rem' }}>
                    <div className="glass-panel" style={{ padding: '2rem', background: 'white' }}>
                        <h3 style={{ marginBottom: '1.5rem' }}>Earnings & Supply Analytics</h3>
                        <div style={{ width: '100%', height: '350px' }}>
                            <ResponsiveContainer>
                                <AreaChart data={data}>
                                    <defs>
                                        <linearGradient id="colorEarnings" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.1} />
                                            <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#888', fontSize: 12 }} dy={10} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#888', fontSize: 12 }} />
                                    <Tooltip
                                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: 'var(--shadow)' }}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="earnings"
                                        stroke="var(--primary)"
                                        strokeWidth={3}
                                        fillOpacity={1}
                                        fill="url(#colorEarnings)"
                                        name="Earnings (₹)"
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    <div className="glass-panel" style={{ padding: '2rem', background: 'white' }}>
                        <h3 style={{ marginBottom: '1.5rem' }}>Monthly Supply (Tons)</h3>
                        <div style={{ width: '100%', height: '350px' }}>
                            <ResponsiveContainer>
                                <BarChart data={data}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#888', fontSize: 12 }} dy={10} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#888', fontSize: 12 }} />
                                    <Tooltip
                                        cursor={{ fill: 'rgba(45, 90, 39, 0.05)' }}
                                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: 'var(--shadow)' }}
                                    />
                                    <Bar dataKey="supply" fill="var(--accent)" radius={[6, 6, 0, 0]} name="Supply (Tons)" />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>

                {/* Recent Activity Table */}
                <div className="glass-panel" style={{ padding: '2rem', background: 'white' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <h3>Recent Transactions</h3>
                        <button style={{ color: 'var(--primary)', background: 'none', fontWeight: '600' }}>View All</button>
                    </div>
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                                <tr style={{ textAlign: 'left', borderBottom: '1px solid #eee' }}>
                                    <th style={{ padding: '12px', color: 'var(--text-muted)' }}>Date</th>
                                    <th style={{ padding: '12px', color: 'var(--text-muted)' }}>Batch ID</th>
                                    <th style={{ padding: '12px', color: 'var(--text-muted)' }}>Quantity</th>
                                    <th style={{ padding: '12px', color: 'var(--text-muted)' }}>Quality</th>
                                    <th style={{ padding: '12px', color: 'var(--text-muted)' }}>Amount</th>
                                    <th style={{ padding: '12px', color: 'var(--text-muted)' }}>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {[
                                    { date: '12 Mar 2026', id: '#BAT-902', qty: '18 Tons', quality: 'A+', amount: '₹51,000', status: 'Completed' },
                                    { date: '05 Mar 2026', id: '#BAT-885', qty: '10 Tons', quality: 'A', amount: '₹28,000', status: 'In Transit' },
                                    { date: '22 Feb 2026', id: '#BAT-854', qty: '15 Tons', quality: 'B+', amount: '₹37,500', status: 'Completed' },
                                ].map((row, i) => (
                                    <tr key={i} style={{ borderBottom: '1px solid #f9f9f9' }}>
                                        <td style={{ padding: '15px 12px' }}>{row.date}</td>
                                        <td style={{ padding: '15px 12px', fontWeight: '600' }}>{row.id}</td>
                                        <td style={{ padding: '15px 12px' }}>{row.qty}</td>
                                        <td style={{ padding: '15px 12px' }}>
                                            <span style={{ background: '#e8f5e9', color: 'var(--primary)', padding: '4px 8px', borderRadius: '6px', fontSize: '0.8rem', fontWeight: '600' }}>
                                                {row.quality}
                                            </span>
                                        </td>
                                        <td style={{ padding: '15px 12px', fontWeight: '700' }}>{row.amount}</td>
                                        <td style={{ padding: '15px 12px' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                                                {row.status === 'Completed' ? <CheckCircle2 size={14} color="#4CAF50" /> : <TrendingUp size={14} color="var(--accent)" />}
                                                {row.status}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SellerDashboard;
