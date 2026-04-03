import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Dashboard = () => {
    const [voters, setVoters] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [searchQuery, setSearchQuery] = useState('');
    const [loading, setLoading] = useState(false);
    const [generating, setGenerating] = useState(false);

    useEffect(() => {
        fetchVoters();
    }, []);

    const fetchVoters = async () => {
        setLoading(true);
        try {
            const res = await axios.get('http://localhost:5000/api/voters');
            setVoters(res.data);
            setCurrentIndex(0);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            if (searchQuery.trim() === '') {
                await fetchVoters();
            } else {
                const res = await axios.get(`http://localhost:5000/api/voters/search?q=${searchQuery}`);
                setVoters(res.data);
                setCurrentIndex(0);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const checkEligibility = async (voterId) => {
        try {
            const res = await axios.get(`http://localhost:5000/api/voters/${voterId}/eligibility`);
            alert(`Eligibility Engine Output:\n\n${res.data.message}`);
        } catch (err) {
            alert('Error checking eligibility. Backend might be unreachable.');
        }
    };

    const generateAIMockData = async () => {
        setGenerating(true);
        try {
            const res = await axios.post('http://localhost:5000/api/generate-data', { count: 3 });
            alert(res.data.message);
            fetchVoters();
        } catch (err) {
            alert('Data generation failed.');
        } finally {
            setGenerating(false);
        }
    }

    const handleFirst = () => setCurrentIndex(0);
    const handleLast = () => setCurrentIndex(voters.length > 0 ? voters.length - 1 : 0);
    const handlePrev = () => setCurrentIndex(prev => Math.max(0, prev - 1));
    const handleNext = () => setCurrentIndex(prev => Math.min(voters.length - 1, prev + 1));

    const currentRecord = voters[currentIndex];

    return (
        <div className="animate-fade-in-up">
            <div className="flex justify-between items-end mb-8">
                <div>
                    <h2 className="text-3xl font-bold text-slate-800 tracking-tight mb-2">Citizen Directory</h2>
                    <p className="text-slate-500 text-sm">Review, verify, and monitor voter registrations across polling zones.</p>
                </div>
                <button
                    onClick={generateAIMockData} disabled={generating}
                    className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white px-4 py-2.5 rounded-xl font-semibold shadow-lg shadow-indigo-200 transition-all transform hover:scale-105"
                >
                    {generating ? 'Processing...' : '✨ Gen-AI Data Stream'}
                </button>
            </div>

            <form onSubmit={handleSearch} className="mb-8 flex gap-3">
                <div className="relative flex-grow">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <svg className="h-5 w-5 text-slate-400" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                        </svg>
                    </div>
                    <input
                        type="text"
                        placeholder="Search by 12-digit Aadhaar or Name..."
                        className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all shadow-sm font-medium"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                <button type="submit" className="bg-slate-800 text-white px-6 py-3 rounded-xl font-bold hover:bg-slate-900 transition-colors shadow-md">
                    Search
                </button>
            </form>

            {loading ? (
                <div className="py-20 flex justify-center items-center">
                    <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600"></div>
                </div>
            ) : voters.length === 0 ? (
                <div className="py-20 text-center border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50">
                    <div className="text-4xl mb-3">📭</div>
                    <h3 className="text-lg font-bold text-slate-700">No Citizen Records Found</h3>
                    <p className="text-slate-500 mt-1">Try generating mock data using the top right button.</p>
                </div>
            ) : (
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden animate-fade-in-up">
                    <div className="p-8">
                        <div className="flex justify-between items-start mb-6 pb-6 border-b border-slate-100">
                            <div>
                                <div className="text-xs font-bold text-indigo-600 uppercase tracking-widest mb-1">Citizen File: #{currentRecord.VoterID}</div>
                                <h3 className="text-3xl font-extrabold text-slate-800">{currentRecord.Name}</h3>
                            </div>
                            <span className={`px-4 py-1.5 rounded-full text-sm font-bold shadow-sm flex items-center gap-2 ${currentRecord.AppStatus === 'Approved' ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' :
                                    currentRecord.AppStatus === 'Rejected' ? 'bg-rose-100 text-rose-700 border border-rose-200' : 'bg-amber-100 text-amber-700 border border-amber-200'
                                }`}>
                                <div className={`w-2 h-2 rounded-full ${currentRecord.AppStatus === 'Approved' ? 'bg-emerald-500' : currentRecord.AppStatus === 'Rejected' ? 'bg-rose-500' : 'bg-amber-500'}`}></div>
                                {currentRecord.AppStatus || 'Pending Application'}
                            </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                            <div className="space-y-5">
                                <div>
                                    <div className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Aadhaar Identity</div>
                                    <div className="text-lg font-mono font-medium text-slate-700 bg-slate-50 py-1 px-3 rounded inline-block mt-1 border border-slate-100">{currentRecord.AadhaarNumber}</div>
                                </div>
                                <div>
                                    <div className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Secure Email</div>
                                    <div className="text-base font-medium text-slate-800 mt-1">{currentRecord.Email || 'Unregistered'}</div>
                                </div>
                            </div>
                            <div className="space-y-5">
                                <div>
                                    <div className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Date of Birth</div>
                                    <div className="text-base font-medium text-slate-800 mt-1">{new Date(currentRecord.DateOfBirth).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</div>
                                </div>
                                <div>
                                    <div className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Designated Polling Station</div>
                                    <div className="text-base font-medium text-slate-800 mt-1 flex items-center gap-2">
                                        <svg className="w-5 h-5 text-indigo-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" /></svg>
                                        {currentRecord.Station || 'Unassigned / Needs Verification'}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <button
                                onClick={() => checkEligibility(currentRecord.VoterID)}
                                className="flex items-center gap-2 bg-indigo-50 text-indigo-700 border border-indigo-200 px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-indigo-600 hover:text-white transition-all"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>
                                Run AI Eligibility Rules Engine
                            </button>
                        </div>
                    </div>

                    <div className="bg-slate-50 border-t border-slate-200 p-4 flex justify-between items-center px-8">
                        <div className="flex gap-2">
                            <button onClick={handleFirst} disabled={currentIndex === 0} className="px-4 py-2 bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 rounded-lg text-sm font-bold disabled:opacity-40 transition-colors">First</button>
                            <button onClick={handlePrev} disabled={currentIndex === 0} className="px-4 py-2 bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 rounded-lg text-sm font-bold disabled:opacity-40 transition-colors">Prev</button>
                        </div>
                        <div className="text-sm font-bold text-slate-400 bg-white px-4 py-1.5 rounded-full border border-slate-200 shadow-sm">
                            {currentIndex + 1} <span className="text-slate-300 font-normal">/</span> {voters.length}
                        </div>
                        <div className="flex gap-2">
                            <button onClick={handleNext} disabled={currentIndex === voters.length - 1} className="px-4 py-2 bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 rounded-lg text-sm font-bold disabled:opacity-40 transition-colors">Next</button>
                            <button onClick={handleLast} disabled={currentIndex === voters.length - 1} className="px-4 py-2 bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 rounded-lg text-sm font-bold disabled:opacity-40 transition-colors">Last</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
