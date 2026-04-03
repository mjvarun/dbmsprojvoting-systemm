import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import DMLForm from './components/DMLForm';

function App() {
    const [activeTab, setActiveTab] = useState('dashboard');

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-50 text-slate-800 font-sans">
            <header className="bg-white shadow-sm border-b border-indigo-100 sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <div className="bg-indigo-600 text-white p-2 rounded-lg shadow-lg">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
                        </div>
                        <div>
                            <h1 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-500 tracking-tight">VoterCore</h1>
                            <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mt-0.5">Registration Management System</p>
                        </div>
                    </div>
                    <div className="text-right hidden md:block">
                        <div className="text-sm font-bold text-slate-700">Divyesh Sadhasivam <span className="text-indigo-500">24BAI1252</span></div>
                        <div className="text-xs text-slate-500 mt-1 font-medium bg-slate-100 px-2 py-0.5 rounded-full inline-block">BCSE302L - Dr. Rajesh M</div>
                    </div>
                </div>
            </header>

            <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row gap-8">
                <nav className="w-full md:w-64 flex flex-col gap-2 shrink-0">
                    <button
                        className={`flex items-center gap-3 px-5 py-3.5 rounded-xl font-semibold transition-all duration-300 ${activeTab === 'dashboard' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200 translate-x-1' : 'bg-white text-slate-500 hover:bg-indigo-50 hover:text-indigo-600 border border-slate-100 shadow-sm'}`}
                        onClick={() => setActiveTab('dashboard')}
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path></svg>
                        System Dashboard
                    </button>
                    <button
                        className={`flex items-center gap-3 px-5 py-3.5 rounded-xl font-semibold transition-all duration-300 ${activeTab === 'dml' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200 translate-x-1' : 'bg-white text-slate-500 hover:bg-indigo-50 hover:text-indigo-600 border border-slate-100 shadow-sm'}`}
                        onClick={() => setActiveTab('dml')}
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                        Manage Records
                    </button>
                    <button
                        className={`flex items-center gap-3 px-5 py-3.5 rounded-xl font-semibold transition-all duration-300 ${activeTab === 'candidates' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200 translate-x-1' : 'bg-white text-slate-500 hover:bg-indigo-50 hover:text-indigo-600 border border-slate-100 shadow-sm'}`}
                        onClick={() => setActiveTab('candidates')}
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
                        Candidate Roster
                    </button>
                </nav>

                {/* Main Content Area */}
                <main className="flex-grow bg-white p-8 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 min-h-[600px]">
                    {activeTab === 'dashboard' && <Dashboard />}
                    {activeTab === 'dml' && <DMLForm />}
                    {activeTab === 'candidates' && <CandidatesView />}
                </main>
            </div>
        </div>
    );
}

const CandidatesView = () => {
    const [candidates, setCandidates] = React.useState([]);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        fetch('http://localhost:5000/api/candidates')
            .then(res => res.json())
            .then(data => { setCandidates(data); setLoading(false); });
    }, []);

    const getPartySymbol = (party) => {
        const p = party.toUpperCase();
        if (p.includes('DMK')) return '☀️';
        if (p.includes('AIADMK')) return '🌿';
        if (p.includes('BJP')) return '🪷';
        if (p.includes('INC') || p.includes('CONGRESS')) return '✋';
        return '👤';
    }

    if (loading) return (
        <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600"></div>
        </div>
    );

    return (
        <div className="animate-fade-in-up">
            <h2 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-indigo-600 mb-8">Registered Candidates</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {candidates.map(c => (
                    <div key={c.CandidateID} className="bg-gradient-to-br from-white to-slate-50 rounded-2xl p-6 border border-slate-200 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-4 opacity-5 text-7xl transform group-hover:scale-110 transition-transform duration-500">
                            {getPartySymbol(c.Party)}
                        </div>
                        <div className="flex items-center gap-4 mb-4">
                            <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center text-3xl shadow-md shadow-slate-200/50 text-indigo-500 border border-slate-100">
                                {getPartySymbol(c.Party)}
                            </div>
                            <div>
                                <h3 className="font-extrabold text-xl text-slate-800 tracking-tight">{c.Name}</h3>
                                <div className="mt-1 inline-block px-3 py-1 bg-white border border-slate-200 rounded-full text-xs font-bold text-indigo-600 shadow-sm uppercase tracking-wide">
                                    {c.Party}
                                </div>
                            </div>
                        </div>
                        <div className="text-sm font-medium text-slate-500 border-t border-slate-200 pt-4 mt-2 flex items-center gap-2">
                            <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
                            {c.ElectionName || 'Unassigned'}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default App;
