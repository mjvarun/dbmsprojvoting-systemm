import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import DMLForm from './components/DMLForm';

function App() {
    const [activeView, setActiveView] = useState('sys_dash');

    return (
        <div className="min-h-screen bg-gray-950 text-gray-300 font-mono flex flex-col">
            {/* Top HUD */}
            <header className="bg-gray-900 border-b-2 border-emerald-500/50 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-cyan-500"></div>
                <div className="max-w-screen-2xl mx-auto px-8 py-5 flex flex-wrap justify-between items-center gap-4">
                    <div className="flex flex-col">
                        <div className="flex items-center gap-3">
                            <svg className="w-8 h-8 text-emerald-400 animate-pulse" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="square" strokeLinejoin="miter" d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path></svg>
                            <h1 className="text-3xl font-black text-gray-100 tracking-widest uppercase">E-Ballot<span className="text-emerald-500">Matrix</span></h1>
                        </div>
                        <p className="text-xs text-gray-500 tracking-[0.2em] uppercase mt-1 pl-11">Encrypted Registration Protocol</p>
                    </div>
                    
                    <div className="text-right border-r-4 border-emerald-500 pr-4">
                        <div className="text-sm font-bold text-gray-300 uppercase tracking-widest">Operator: <span className="text-emerald-400">varun MJ</span></div>
                        <div className="text-xs text-cyan-500 mt-1 uppercase tracking-widest bg-gray-950/50 px-2 py-1 inline-block border border-cyan-900/50">ID: 24BAI1354 // REGION: KA</div>
                    </div>
                </div>
                
                {/* Horizontal Nav */}
                <nav className="bg-gray-950/80 border-t border-gray-800">
                    <div className="max-w-screen-2xl mx-auto px-8 flex gap-1">
                        <button 
                            onClick={() => setActiveView('sys_dash')}
                            className={`px-8 py-3 text-sm font-bold tracking-widest uppercase transition-all duration-200 border-b-2 ${activeView === 'sys_dash' ? 'border-emerald-400 bg-gray-900/80 text-emerald-400 shadow-[inset_0_-2px_10px_rgba(52,211,153,0.1)]' : 'border-transparent text-gray-500 hover:text-gray-300 hover:bg-gray-900/50'}`}
                        >
                            > Data_Grid
                        </button>
                        <button 
                            onClick={() => setActiveView('dml_exec')}
                            className={`px-8 py-3 text-sm font-bold tracking-widest uppercase transition-all duration-200 border-b-2 ${activeView === 'dml_exec' ? 'border-emerald-400 bg-gray-900/80 text-emerald-400 shadow-[inset_0_-2px_10px_rgba(52,211,153,0.1)]' : 'border-transparent text-gray-500 hover:text-gray-300 hover:bg-gray-900/50'}`}
                        >
                            > Execute_DML
                        </button>
                        <button 
                            onClick={() => setActiveView('c_roster')}
                            className={`px-8 py-3 text-sm font-bold tracking-widest uppercase transition-all duration-200 border-b-2 ${activeView === 'c_roster' ? 'border-emerald-400 bg-gray-900/80 text-emerald-400 shadow-[inset_0_-2px_10px_rgba(52,211,153,0.1)]' : 'border-transparent text-gray-500 hover:text-gray-300 hover:bg-gray-900/50'}`}
                        >
                            > Candidate_Index
                        </button>
                    </div>
                </nav>
            </header>

            {/* Terminal Main Area */}
            <main className="flex-grow max-w-screen-2xl w-full mx-auto p-4 md:p-8 relative">
                <div className="absolute top-0 left-4 w-[1px] h-full bg-gray-800/50"></div>
                <div className="absolute top-0 right-4 w-[1px] h-full bg-gray-800/50"></div>
                
                <div className="bg-[#050b14] border border-gray-800 p-6 md:p-10 min-h-[600px] shadow-[0_0_30px_rgba(0,0,0,0.8)] relative">
                    {/* Corner accents */}
                    <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-emerald-500/80"></div>
                    <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-emerald-500/80"></div>
                    <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-emerald-500/80"></div>
                    <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-emerald-500/80"></div>

                    {activeView === 'sys_dash' && <Dashboard />}
                    {activeView === 'dml_exec' && <DMLForm />}
                    {activeView === 'c_roster' && <CandidatesView />}
                </div>
            </main>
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

    if (loading) return (
        <div className="flex flex-col items-center justify-center py-32 space-y-4">
            <div className="w-24 h-[2px] bg-gray-800 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-emerald-500 animate-[pulse_1s_ease-in-out_infinite]"></div>
            </div>
            <div className="text-emerald-500 text-xs tracking-[0.3em] uppercase">Fetching Sub-Routines_</div>
        </div>
    );

    return (
        <div className="animate-fade-in-up">
            <div className="border-b border-gray-800 pb-4 mb-8 flex justify-between items-end">
                <h2 className="text-2xl font-black text-gray-100 uppercase tracking-widest"><span className="text-emerald-500 mr-2">_</span>Index: Candidates</h2>
                <div className="text-xs text-gray-500 tracking-widest uppercase">Load_Size: {candidates.length}</div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {candidates.map(c => (
                    <div key={c.CandidateID} className="bg-gray-950/80 border border-gray-800 p-5 group hover:border-emerald-500/50 transition-all duration-300 relative flex justify-between items-center hover:bg-gray-900">
                        <div className="absolute left-0 top-0 w-1 h-full bg-gray-800 group-hover:bg-emerald-500 transition-colors"></div>
                        <div className="pl-4">
                            <h3 className="font-bold text-xl text-gray-200 tracking-wider">[{c.Name}]</h3>
                            <div className="text-xs text-cyan-400 mt-2 font-black tracking-widest uppercase bg-cyan-950/30 inline-block px-2 py-1 border border-cyan-900/50">
                                ORG :: {c.Party}
                            </div>
                        </div>
                        <div className="text-right">
                            <div className="text-[10px] text-gray-600 tracking-[0.2em] uppercase mb-1">E_Zone Auth</div>
                            <div className="text-xs font-bold text-gray-400 capitalize">{c.ElectionName || 'Null_PTR'}</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default App;
