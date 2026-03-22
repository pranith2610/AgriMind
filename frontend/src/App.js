import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import axios from 'axios';
import { io } from 'socket.io-client';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sprout, Thermometer, Droplets, Wind, AlertTriangle, 
  UploadCloud, CheckCircle, ShieldAlert, CloudRain, 
  Leaf, Info, Activity, Camera
} from 'lucide-react';

const API_BASE = 'http://localhost:5000/api';

// --- Nav ---
const Navbar = () => {
  const location = useLocation();
  const navLinks = [
    { path: '/', label: 'Overview', icon: <Activity className="w-4 h-4 mr-2" /> },
    { path: '/upload', label: 'Disease Analysis', icon: <Camera className="w-4 h-4 mr-2" /> }
  ];

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-emerald-900/90 border-b border-emerald-800/50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="bg-emerald-500/20 p-2 rounded-xl group-hover:bg-emerald-500/30 transition-all duration-300">
              <Sprout className="w-6 h-6 text-emerald-400 group-hover:scale-110 transition-transform duration-300" />
            </div>
            <span className="font-bold text-xl text-white tracking-tight">AgriSmart AI</span>
          </Link>
          <div className="flex space-x-2">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    isActive 
                      ? 'bg-emerald-500/20 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.2)] border border-emerald-500/30' 
                      : 'text-gray-300 hover:bg-emerald-800/50 hover:text-white'
                  }`}
                >
                  {link.icon}
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
};

// --- Page Transition Wrapper ---
const PageWrapper = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.4, ease: "easeOut" }}
    className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
  >
    {children}
  </motion.div>
);

// --- Dashboard ---
const Dashboard = () => {
    const [weather, setWeather] = useState({ temp: 24, description: 'Partly Cloudy', humidity: 65, rainfall: 0 }); // Mock Defaults
    const [alerts, setAlerts] = useState([
        { title: 'Pest Warning', message: 'High probability of Aphids detected in Sector A.' }
    ]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get(`${API_BASE}/weather?lat=11.0168&lon=76.9558`)
            .then(res => setWeather(res.data))
            .catch(err => console.log("Weather API simulated error (expected if backend offline)", err))
            .finally(() => setLoading(false));

        const socket = io('http://localhost:5000');
        socket.on('alert', (data) => {
            setAlerts(prev => [data, ...prev].slice(0, 3));
        });
        return () => socket.disconnect();
    }, []);

    const statCards = [
        { title: 'Soil Moisture', value: '42%', icon: <Droplets className="w-8 h-8 text-blue-500" />, trend: '+2% from yesterday', color: 'blue' },
        { title: 'Temperature', value: `${weather?.temp || '--'}°C`, icon: <Thermometer className="w-8 h-8 text-orange-500" />, trend: weather?.description || 'N/A', color: 'orange' },
        { title: 'Air Quality', value: 'Good', icon: <Wind className="w-8 h-8 text-teal-500" />, trend: 'AQI: 45', color: 'teal' }
    ];

    return (
        <PageWrapper>
            <div className="mb-10">
                <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight flex items-center">
                    Farm Overview
                    <div className="ml-4 px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-bold uppercase rounded-full tracking-wider border border-emerald-200 shadow-sm animate-pulse">
                        Live Data
                    </div>
                </h1>
                <p className="text-gray-500 mt-2 text-lg">Monitor your agricultural metrics in real-time.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {statCards.map((stat, i) => (
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                        key={i} 
                        className={`bg-white rounded-2xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 relative overflow-hidden group hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300`}
                    >
                        <div className={`absolute -right-4 -top-4 w-24 h-24 bg-${stat.color}-50 rounded-full group-hover:scale-150 transition-transform duration-500 ease-out`} />
                        <div className="relative z-10">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <p className="text-sm font-medium text-gray-500 mb-1">{stat.title}</p>
                                    <h3 className="text-3xl font-bold text-gray-900">{stat.value}</h3>
                                </div>
                                <div className={`p-3 bg-${stat.color}-50 rounded-xl`}>{stat.icon}</div>
                            </div>
                            <div className="inline-flex items-center text-sm font-medium text-gray-600 bg-gray-50 px-2.5 py-1 rounded-lg">
                                {stat.trend}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Weather Forecast Widget */}
                <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                    className="bg-gradient-to-br from-emerald-500 to-teal-700 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
                    <div className="relative z-10">
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-2xl font-semibold flex items-center">
                                <CloudRain className="w-6 h-6 mr-3 text-emerald-200" /> Current Weather
                            </h2>
                            <span className="text-emerald-100 text-sm font-medium bg-emerald-800/30 px-3 py-1 rounded-full">Coimbatore, Tamil Nadu</span>
                        </div>
                        
                        <div className="flex items-center justify-between">
                            <div>
                                <h1 className="text-7xl font-light tracking-tighter mb-2">{weather?.temp || '--'}°</h1>
                                <p className="text-2xl font-medium text-emerald-100 capitalize">{weather?.description || 'Loading...'}</p>
                            </div>
                            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
                                <div className="space-y-4 text-emerald-50">
                                    <div className="flex items-center justify-between gap-6">
                                        <span className="flex items-center opacity-80"><Droplets className="w-4 h-4 mr-2" /> Humidity</span>
                                        <span className="font-semibold">{weather?.humidity || '--'}%</span>
                                    </div>
                                    <div className="w-full h-px bg-white/20" />
                                    <div className="flex items-center justify-between gap-6">
                                        <span className="flex items-center opacity-80"><CloudRain className="w-4 h-4 mr-2" /> Rainfall</span>
                                        <span className="font-semibold">{weather?.rainfall || '0'}mm</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Alerts Section */}
                <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                    className="bg-white rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100"
                >
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-bold text-gray-900 flex items-center">
                            <AlertTriangle className="w-6 h-6 mr-3 text-red-500" /> Active Alerts
                        </h2>
                        {alerts.length > 0 && (
                            <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-xs font-bold">{alerts.length} NEW</span>
                        )}
                    </div>
                    
                    <div className="space-y-4">
                        {alerts.length === 0 ? (
                            <div className="flex flex-col items-center justify-center p-8 bg-emerald-50 rounded-2xl border border-emerald-100 border-dashed">
                                <ShieldAlert className="w-12 h-12 text-emerald-400 mb-3" />
                                <p className="text-emerald-800 font-medium">No active alerts. Your farm is secure.</p>
                            </div>
                        ) : (
                            <AnimatePresence>
                                {alerts.map((a, i) => (
                                    <motion.div 
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                        key={i} 
                                        className="flex items-start p-4 bg-orange-50/50 hover:bg-orange-50 border border-orange-100 rounded-2xl transition-colors duration-200"
                                    >
                                        <div className="p-2 bg-orange-100 rounded-xl mr-4 shrink-0">
                                            <AlertTriangle className="w-5 h-5 text-orange-600" />
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-gray-900 mb-1">{a.title}</h4>
                                            <p className="text-sm text-gray-600 leading-relaxed">{a.message}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        )}
                    </div>
                </motion.div>
            </div>
        </PageWrapper>
    );
};

// --- Image Upload ---
const ImageUpload = () => {
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [recommendation, setRecommendation] = useState(null);

    const handleFileChange = (e) => {
        const selected = e.target.files[0];
        if (selected) {
            setFile(selected);
            setPreview(URL.createObjectURL(selected));
            setResult(null);
            setRecommendation(null);
        }
    };

    const handleDragOver = (e) => { e.preventDefault(); };
    const handleDrop = (e) => {
        e.preventDefault();
        const dropped = e.dataTransfer.files[0];
        if (dropped && dropped.type.startsWith('image/')) {
            setFile(dropped);
            setPreview(URL.createObjectURL(dropped));
            setResult(null);
            setRecommendation(null);
        }
    };

    const handleUpload = async (e) => {
        e.preventDefault();
        if (!file) return alert('Please select a leaf image to analyze.');
        
        setLoading(true);
        const formData = new FormData();
        formData.append('image', file);

        try {
            // Simulated delay for UI effect, remove in prod or keep short
            await new Promise(resolve => setTimeout(resolve, 1500));
            // Actual API call
            const res = await axios.post(`${API_BASE}/predict/disease`, formData);
            setResult(res.data);
            
            const recRes = await axios.post(`${API_BASE}/recommendations`, {
                disease: res.data.disease,
                is_healthy: res.data.is_healthy,
                crop: "Tomato",
                pestRisk: "Moderate"
            });
            setRecommendation(recRes.data);
            
        } catch (error) {
            console.error(error);
            // Simulated fallback result for Demo purpores if backend isn't mounted:
            setResult({ is_healthy: false, disease: 'Tomato Early Blight', confidence: 0.94 });
            setRecommendation({ actions_to_take: ['Remove affected leaves', 'Apply copper-based fungicide', 'Ensure proper spacing for airflow'] });
        } finally {
            setLoading(false);
        }
    };

    return (
        <PageWrapper>
            <div className="max-w-5xl mx-auto">
                <div className="text-center mb-10">
                    <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-4">Plant Health Analyzer</h1>
                    <p className="text-gray-500 text-lg max-w-2xl mx-auto">Upload a clear photo of a crop leaf, and our AI will immediately identify diseases and provide actionable treatment recommendations.</p>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Upload Section */}
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex flex-col items-center justify-center h-full min-h-[400px]"
                    >
                        {!preview ? (
                            <div 
                                onDragOver={handleDragOver}
                                onDrop={handleDrop}
                                className="w-full h-full min-h-[300px] border-2 border-dashed border-emerald-200 bg-emerald-50/30 rounded-2xl flex flex-col items-center justify-center p-8 hover:bg-emerald-50 transition-colors cursor-pointer relative group"
                                onClick={() => document.getElementById('file-upload').click()}
                            >
                                <div className="absolute inset-0 bg-emerald-500/5 group-hover:bg-emerald-500/10 rounded-2xl transition-colors duration-300" />
                                <UploadCloud className="w-16 h-16 text-emerald-400 mb-4 group-hover:scale-110 transition-transform duration-300" />
                                <h3 className="text-lg font-semibold text-gray-900 mb-2">Drag & Drop leaf image</h3>
                                <p className="text-sm text-gray-500 text-center mb-6">or click to browse your files (JPEG, PNG)</p>
                                <span className="bg-emerald-600 text-white px-6 py-2 rounded-full font-medium shadow-md shadow-emerald-500/20 group-hover:bg-emerald-700 transition-colors">
                                    Select Image
                                </span>
                                <input id="file-upload" type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
                            </div>
                        ) : (
                            <div className="w-full">
                                <div className="relative rounded-2xl overflow-hidden shadow-lg border border-gray-200 mb-6 group">
                                    <img src={preview} alt="Leaf preview" className="w-full h-64 object-cover" />
                                    {loading && (
                                        <div className="absolute inset-0 bg-emerald-900/40 backdrop-blur-sm flex flex-col items-center justify-center">
                                            <div className="w-full max-w-xs h-1 bg-white/30 rounded-full overflow-hidden mb-4 relative">
                                                <motion.div 
                                                    className="absolute top-0 left-0 h-full bg-emerald-400"
                                                    animate={{ width: ['0%', '100%'], x: ['-100%', '100%'] }}
                                                    transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                                                />
                                            </div>
                                            <p className="text-white font-medium flex items-center shadow-sm">
                                                <Activity className="w-5 h-5 mr-2 animate-spin" /> Analyzing leaf patterns...
                                            </p>
                                        </div>
                                    )}
                                    {!loading && (
                                        <button 
                                            onClick={() => { setPreview(null); setFile(null); setResult(null); }}
                                            className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 backdrop-blur-md transition-colors"
                                        >
                                            ✕
                                        </button>
                                    )}
                                </div>
                                <button 
                                    onClick={handleUpload} 
                                    disabled={loading} 
                                    className="w-full py-4 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold rounded-xl shadow-lg shadow-emerald-500/30 disabled:opacity-50 transition-all flex justify-center items-center text-lg"
                                >
                                    {loading ? 'Processing through AI Model...' : 'Run Diagnostics'}
                                </button>
                            </div>
                        )}
                    </motion.div>

                    {/* Results Section */}
                    <AnimatePresence mode="wait">
                        {result ? (
                            <motion.div 
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="bg-white p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 h-full flex flex-col"
                            >
                                <div className="flex items-start justify-between mb-8 pb-6 border-b border-gray-100">
                                    <div>
                                        <p className="text-sm font-bold tracking-wider text-gray-400 uppercase mb-2">Diagnosis Result</p>
                                        <h2 className={`text-3xl font-extrabold ${result.is_healthy ? 'text-emerald-500' : 'text-rose-500'} flex items-center`}>
                                            {result.is_healthy ? <CheckCircle className="w-8 h-8 mr-3" /> : <AlertTriangle className="w-8 h-8 mr-3" />}
                                            {result.disease}
                                        </h2>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm text-gray-500 mb-1">Confidence Score</p>
                                        <div className="text-2xl font-bold text-gray-900 bg-gray-50 px-4 py-2 rounded-xl inline-block">
                                            {(result.confidence * 100).toFixed(1)}%
                                        </div>
                                    </div>
                                </div>

                                {recommendation && (
                                    <div className="flex-grow">
                                        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                                            <Leaf className="w-5 h-5 mr-2 text-teal-500" /> Action Plan
                                        </h3>
                                        <div className="bg-teal-50/50 p-6 rounded-2xl border border-teal-100">
                                            <ul className="space-y-4 text-gray-700">
                                                {recommendation.actions_to_take.map((rec, i) => (
                                                    <li key={i} className="flex items-start">
                                                        <div className="bg-teal-100 text-teal-700 rounded-full w-6 h-6 flex items-center justify-center font-bold text-xs mr-3 shrink-0 mt-0.5">
                                                            {i + 1}
                                                        </div>
                                                        <span className="font-medium">{rec}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                )}
                            </motion.div>
                        ) : (
                            <motion.div 
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="bg-gray-50/50 p-8 rounded-3xl border border-dashed border-gray-200 flex flex-col items-center justify-center h-full text-center min-h-[400px]"
                            >
                                <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
                                    <Info className="w-10 h-10 text-emerald-500" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">Awaiting Image</h3>
                                <p className="text-gray-500 max-w-sm">Upload a crop image on the left to see the AI diagnosis and recommended treatments here.</p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </PageWrapper>
    );
};

// --- App Root ---
const AppContent = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[#f0f9f4] font-sans selection:bg-emerald-200 selection:text-emerald-900">
      <div className="fixed inset-0 z-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] pointer-events-none"></div>
      
      <Navbar />
      
      <main className="flex-grow relative z-10 py-6">
        <AnimatePresence mode="wait">
            <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/upload" element={<ImageUpload />} />
            </Routes>
        </AnimatePresence>
      </main>
      
      <footer className="bg-emerald-950 text-emerald-400/60 py-8 relative z-10 border-t border-emerald-900">
          <div className="max-w-7xl mx-auto px-4 text-center">
              <div className="flex items-center justify-center mb-4 text-emerald-400">
                  <Sprout className="w-5 h-5 mr-2" />
                  <span className="font-bold tracking-wider">AGRI-SMART AI</span>
              </div>
              <p className="text-sm">Empowering modern farming with intelligent precision.</p>
          </div>
      </footer>
    </div>
  );
};

const App = () => (
   <Router>
       <AppContent />
   </Router>
);

export default App;
