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
            alert(`[SYS_RESPONSE]: ${res.data.message}`);
        } catch (err) {
            alert('[ERR] Verification server isolated.');
        }
    };

    const generateAIMockData = async () => {
        setGenerating(true);
        try {
            const res = await axios.post('http://localhost:5000/api/generate-data', { count: 3 });
            alert(`[GEN_ROUTINE] ${res.data.message}`);
            fetchVoters();
        } catch (err) {
            alert('[ERR] Synthesizer routine failed.');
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
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4 border-b border-gray-800 pb-4">
                <div>
                    <h2 className="text-2xl font-black text-gray-100 uppercase tracking-widest"><span className="text-emerald-500 mr-2">_</span>Master_Records</h2>
                    <p className="text-gray-500 text-xs tracking-widest uppercase mt-1">Live Feed // Citizen DB Scan</p>
                </div>
                <button
                    onClick={generateAIMockData} disabled={generating}
                    className="border border-emerald-500 text-emerald-400 bg-emerald-950/20 px-5 py-2 hover:bg-emerald-500 hover:text-black uppercase text-xs tracking-widest font-bold transition-all disabled:opacity-50 flex items-center gap-2"
                >
                    {generating ? 'SYNTHESIZING_DATA...' : '> FORGE_MOCK_DATA'}
                </button>
            </div>

            <form onSubmit={handleSearch} className="mb-8 flex gap-2">
                <div className="relative flex-grow">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <span className="text-emerald-500 font-bold">></span>
                    </div>
                    <input
                        type="text"
                        placeholder="ENTER_QUERY (UID OR ALIAS)..."
                        className="w-full pl-10 pr-4 py-3 bg-gray-950 border border-gray-800 text-gray-100 placeholder-gray-700 outline-none focus:border-emerald-500 focus:bg-[#030712] transition-colors uppercase text-sm tracking-wider font-bold shadow-[inset_0_0_10px_rgba(0,0,0,0.5)]"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                <button type="submit" className="bg-gray-800 text-gray-300 border border-gray-700 px-6 py-3 uppercase text-sm font-bold hover:bg-gray-700 hover:text-white transition-colors tracking-widest">
                    EXECUTE
                </button>
            </form>

            {loading ? (
                <div className="py-32 flex flex-col justify-center items-center gap-4">
                    <div className="w-10 h-10 border-2 border-t-emerald-500 border-gray-800 rounded-full animate-spin"></div>
                    <div className="text-emerald-500 text-xs tracking-[0.3em] uppercase">Connecting DB_</div>
                </div>
            ) : voters.length === 0 ? (
                <div className="py-24 text-center border border-dashed border-gray-800 bg-gray-950/50">
                    <div className="text-4xl mb-4 text-gray-700">[]</div>
                    <h3 className="text-sm tracking-widest font-bold text-gray-500 uppercase">NULL_POINTER_EXCEPTION</h3>
                    <p className="text-gray-600 text-xs mt-2 uppercase tracking-wide">No viable records matched parameters</p>
                </div>
            ) : (
                <div className="bg-[#030712] border border-gray-800 shadow-[inset_0_0_20px_rgba(0,0,0,0.5)] animate-fade-in-up">
                    <div className="p-6 md:p-8">
                        <div className="flex justify-between items-start mb-8 border-b border-gray-800 pb-6">
                            <div>
                                <div className="text-[10px] font-black text-cyan-500 uppercase tracking-[0.3em] mb-2 flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 bg-cyan-500 animate-pulse"></div>
                                    FILE_INDEX: {currentRecord.VoterID.toString().padStart(5, '0')}
                                </div>
                                <h3 className="text-3xl font-black text-gray-100 uppercase tracking-wide">{currentRecord.Name}</h3>
                            </div>
                            <div className={`px-3 py-1 text-xs font-black uppercase tracking-widest border border-l-4 ${
                                currentRecord.AppStatus === 'Approved' ? 'bg-emerald-950/30 text-emerald-400 border-emerald-500' :
                                currentRecord.AppStatus === 'Rejected' ? 'bg-rose-950/30 text-rose-400 border-rose-500' : 'bg-amber-950/30 text-amber-400 border-amber-500'
                            }`}>
                                [ {currentRecord.AppStatus || 'PENDING'} ]
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 mb-8">
                            {/* Terminal like stat fields */}
                            <div className="space-y-6 shrink-0">
                                <div>
                                    <div className="text-[10px] text-gray-600 uppercase tracking-widest flex items-center">
                                        <div className="w-full h-[1px] bg-gray-800 mr-2 flex-grow"></div>
                                        AADHAAR_HASH
                                    </div>
                                    <div className="text-lg font-bold text-gray-300 mt-2 bg-gray-900 border border-gray-800 px-3 py-1.5 inline-block opacity-90 shadow-inner">
                                        {currentRecord.AadhaarNumber.match(/.{1,4}/g)?.join('-') || currentRecord.AadhaarNumber}
                                    </div>
                                </div>
                                <div>
                                    <div className="text-[10px] text-gray-600 uppercase tracking-widest flex items-center">
                                        <div className="w-full h-[1px] bg-gray-800 mr-2 flex-grow"></div>
                                        COM_LINK
                                    </div>
                                    <div className="text-sm font-bold text-gray-400 mt-2 lowercase">{currentRecord.Email || '<NULL_ADDR>'}</div>
                                </div>
                            </div>
                            
                            <div className="space-y-6">
                                <div>
                                    <div className="text-[10px] text-gray-600 uppercase tracking-widest flex items-center">
                                        <div className="w-full h-[1px] bg-gray-800 mr-2 flex-grow"></div>
                                        DOB_STAMP
                                    </div>
                                    <div className="text-sm font-bold text-gray-400 mt-2">{new Date(currentRecord.DateOfBirth).toISOString().split('T')[0]}</div>
                                </div>
                                <div>
                                    <div className="text-[10px] text-gray-600 uppercase tracking-widest flex items-center">
                                        <div className="w-full h-[1px] bg-gray-800 mr-2 flex-grow"></div>
                                        BASE_STATION
                                    </div>
                                    <div className="text-sm font-bold text-emerald-400 mt-2 uppercase tracking-wide flex items-center gap-2">
                                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                                        {currentRecord.Station || 'UNASSIGNED_LOC'}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 pt-6 border-t border-gray-800">
                            <button
                                onClick={() => checkEligibility(currentRecord.VoterID)}
                                className="border border-cyan-500/50 bg-cyan-950/20 text-cyan-400 px-6 py-2.5 hover:bg-cyan-500 hover:text-black uppercase text-xs font-black tracking-widest transition-colors flex items-center gap-3 w-full justify-center md:justify-start md:w-auto"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="square" strokeLinejoin="miter" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                > INITIATE_CORE_CHECKS
                            </button>
                        </div>
                    </div>

                    <div className="bg-gray-950 border-t border-gray-800 p-4 flex justify-between items-center px-4 md:px-8 shadow-inner font-mono">
                        <div className="flex gap-1 md:gap-2">
                            <button onClick={handleFirst} disabled={currentIndex === 0} className="px-3 py-1 bg-gray-900 border border-gray-700 text-gray-400 hover:bg-gray-800 hover:text-white text-xs font-bold disabled:opacity-30 disabled:hover:bg-gray-900 transition-colors uppercase">&lt;&lt;</button>
                            <button onClick={handlePrev} disabled={currentIndex === 0} className="px-3 py-1 bg-gray-900 border border-gray-700 text-gray-400 hover:bg-gray-800 hover:text-white text-xs font-bold disabled:opacity-30 disabled:hover:bg-gray-900 transition-colors uppercase">&lt; PREV</button>
                        </div>
                        <div className="text-[10px] md:text-xs font-black tracking-[0.2em] text-emerald-500 bg-gray-900 px-3 py-1 border border-emerald-900/50">
                            {String(currentIndex + 1).padStart(3, '0')} <span className="text-gray-600 px-1">/</span> {String(voters.length).padStart(3, '0')}
                        </div>
                        <div className="flex gap-1 md:gap-2">
                            <button onClick={handleNext} disabled={currentIndex === voters.length - 1} className="px-3 py-1 bg-gray-900 border border-gray-700 text-gray-400 hover:bg-gray-800 hover:text-white text-xs font-bold disabled:opacity-30 disabled:hover:bg-gray-900 transition-colors uppercase">NEXT &gt;</button>
                            <button onClick={handleLast} disabled={currentIndex === voters.length - 1} className="px-3 py-1 bg-gray-900 border border-gray-700 text-gray-400 hover:bg-gray-800 hover:text-white text-xs font-bold disabled:opacity-30 disabled:hover:bg-gray-900 transition-colors uppercase">&gt;&gt;</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
