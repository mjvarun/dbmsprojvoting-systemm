import React, { useState } from 'react';
import axios from 'axios';

const DMLForm = () => {
    const [entity, setEntity] = useState('voter'); 
    const [action, setAction] = useState('insert'); 

    // Form states
    const [formData, setFormData] = useState({
        id: '',
        AadhaarNumber: '',
        Name: '',
        Email: '',
        DateOfBirth: '',
        StationID: '',
        Party: '',
        ElectionID: ''
    });

    const [message, setMessage] = useState('');

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('EXECUTING TRANSACTIONS...');

        const endpoint = entity === 'voter' ? 'http://localhost:5000/api/voters' : 'http://localhost:5000/api/candidates';

        try {
            if (action === 'insert') {
                const res = await axios.post(endpoint, formData);
                setMessage('[SYS_ACK]: ' + res.data.message);
                setFormData({ id: '', AadhaarNumber: '', Name: '', Email: '', DateOfBirth: '', StationID: '', Party: '', ElectionID: '' });
            } else if (action === 'update') {
                if (!formData.id) throw new Error('ID parameter missing for mutator method');
                const res = await axios.put(`${endpoint}/${formData.id}`, formData);
                setMessage('[SYS_ACK]: ' + res.data.message);
            } else if (action === 'delete') {
                if (!formData.id) throw new Error('Void parameter ID for delete block');
                const res = await axios.delete(`${endpoint}/${formData.id}`);
                setMessage('[SYS_ACK]: ' + res.data.message);
                setFormData({ ...formData, id: '' });
            }
        } catch (err) {
            setMessage('[ERR_ABORT]: ' + (err.response?.data?.error || err.message || 'Operation critically failed'));
        }
    };

    return (
        <div className="max-w-2xl animate-fade-in-up font-mono">
            <h2 className="text-2xl font-black mb-8 border-b border-gray-800 pb-4 text-gray-100 uppercase tracking-widest">
                <span className="text-emerald-500 mr-2">_</span>Direct_Query_Inject
            </h2>

            {/* Controls */}
            <div className="flex gap-4 mb-8 bg-gray-950 border border-gray-800 p-4">
                <div className="flex-1">
                    <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-widest pl-1">Target_Repo</label>
                    <div className="relative">
                        <select
                            value={entity}
                            onChange={(e) => setEntity(e.target.value)}
                            className="w-full appearance-none bg-gray-900 border border-gray-700 text-gray-200 rounded-none p-3 focus:outline-none focus:border-emerald-500 uppercase text-sm tracking-widest font-bold cursor-pointer"
                        >
                            <option value="voter">TABLE :: VOTER_R</option>
                            <option value="candidate">TABLE :: CANDIDATE_INDEX</option>
                        </select>
                        <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-emerald-500">▼</div>
                    </div>
                </div>
                <div className="flex-1">
                    <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-widest pl-1">Op_Code</label>
                    <div className="relative">
                        <select
                            value={action}
                            onChange={(e) => setAction(e.target.value)}
                            className="w-full appearance-none bg-gray-900 border border-gray-700 text-emerald-400 rounded-none p-3 focus:outline-none focus:border-emerald-500 uppercase text-sm tracking-widest font-bold cursor-pointer"
                        >
                            <option value="insert">OP: INSERT (0x1C)</option>
                            <option value="update">OP: UPDATE (0x2E)</option>
                            <option value="delete">OP: DELETE (0x3A)</option>
                        </select>
                        <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-emerald-500">▼</div>
                    </div>
                </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="bg-[#030712] border border-gray-800 p-8 text-gray-200 relative shadow-xl">
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent"></div>

                {/* ID Field for Update/Delete */}
                {(action === 'update' || action === 'delete') && (
                    <div className="mb-6">
                        <label className="block text-xs font-black tracking-widest uppercase mb-2 text-cyan-500">{entity === 'voter' ? '> VOTER_UID' : '> CANDIDATE_UID'} [*]</label>
                        <input type="number" name="id" value={formData.id} onChange={handleInputChange} className="w-full border-b-2 border-gray-700 bg-gray-950/50 p-3 focus:border-emerald-500 focus:outline-none text-gray-100 font-bold tracking-widest placeholder-gray-800" placeholder="ENTER 32-BIT INT" required />
                    </div>
                )}

                {/* Fields for Insert/Update */}
                {action !== 'delete' && entity === 'voter' && (
                    <div className="space-y-5 border-l-2 border-gray-800 pl-4 py-2">
                        <div>
                            <label className="block text-[10px] font-bold tracking-widest uppercase mb-1 text-gray-500">AADHAAR_HASH {action === 'insert' && '(*REQ)'}</label>
                            <input type="text" name="AadhaarNumber" value={formData.AadhaarNumber} onChange={handleInputChange} className="w-full border border-gray-800 bg-gray-900 p-2.5 focus:border-emerald-500 focus:outline-none text-gray-200 uppercase text-sm tracking-widest" maxLength="12" required={action === 'insert'} />
                        </div>
                        <div>
                            <label className="block text-[10px] font-bold tracking-widest uppercase mb-1 text-gray-500">SUBJECT_NAME {action === 'insert' && '(*REQ)'}</label>
                            <input type="text" name="Name" value={formData.Name} onChange={handleInputChange} className="w-full border border-gray-800 bg-gray-900 p-2.5 focus:border-emerald-500 focus:outline-none text-gray-200 uppercase text-sm tracking-widest" required={action === 'insert'} />
                        </div>
                        <div>
                            <label className="block text-[10px] font-bold tracking-widest uppercase mb-1 text-gray-500">COM_NET_ADDR</label>
                            <input type="email" name="Email" value={formData.Email} onChange={handleInputChange} className="w-full border border-gray-800 bg-gray-900 p-2.5 focus:border-emerald-500 focus:outline-none text-gray-200 lowercase text-sm tracking-wide placeholder-gray-800" placeholder="ADDR@SECURE.NET" />
                        </div>
                        <div className="flex gap-4">
                            <div className="flex-1">
                                <label className="block text-[10px] font-bold tracking-widest uppercase mb-1 text-gray-500">DOB_STAMP {action === 'insert' && '(*REQ)'}</label>
                                <input type="date" name="DateOfBirth" value={formData.DateOfBirth} onChange={handleInputChange} className="w-full border border-gray-800 bg-gray-900 p-2.5 focus:border-emerald-500 focus:outline-none text-gray-400 uppercase text-sm tracking-widest custom-calendar-icon" required={action === 'insert'} />
                            </div>
                            <div className="flex-1">
                                <label className="block text-[10px] font-bold tracking-widest uppercase mb-1 text-gray-500">STATION_UID</label>
                                <input type="number" name="StationID" value={formData.StationID} onChange={handleInputChange} className="w-full border border-gray-800 bg-gray-900 p-2.5 focus:border-emerald-500 focus:outline-none text-gray-200 uppercase text-sm tracking-widest" />
                            </div>
                        </div>
                    </div>
                )}

                {action !== 'delete' && entity === 'candidate' && (
                    <div className="space-y-5 border-l-2 border-emerald-900/40 pl-4 py-2">
                        <div>
                            <label className="block text-[10px] font-bold tracking-widest uppercase mb-1 text-gray-500">CANDIDATE_ALIAS {action === 'insert' && '(*REQ)'}</label>
                            <input type="text" name="Name" value={formData.Name} onChange={handleInputChange} className="w-full border border-gray-800 bg-gray-900 p-2.5 focus:border-emerald-500 focus:outline-none text-gray-200 uppercase text-sm tracking-widest" required={action === 'insert'} />
                        </div>
                        <div>
                            <label className="block text-[10px] font-bold tracking-widest uppercase mb-1 text-gray-500">FACTION {action === 'insert' && '(*REQ)'}</label>
                            <input type="text" name="Party" value={formData.Party} onChange={handleInputChange} className="w-full border border-gray-800 bg-gray-900 p-2.5 focus:border-emerald-500 focus:outline-none text-gray-200 uppercase text-sm tracking-widest" required={action === 'insert'} />
                        </div>
                        <div>
                            <label className="block text-[10px] font-bold tracking-widest uppercase mb-1 text-gray-500">ELECTION_DOMAIN_ID</label>
                            <input type="number" name="ElectionID" value={formData.ElectionID} onChange={handleInputChange} className="w-full border border-gray-800 bg-gray-900 p-2.5 focus:border-emerald-500 focus:outline-none text-gray-200 uppercase text-sm tracking-widest" />
                        </div>
                    </div>
                )}

                <div className="mt-8">
                    <button type="submit" className={`w-full py-4 text-xs font-black uppercase tracking-[0.2em] transition-all flex justify-center items-center gap-2 border ${
                        action === 'delete' ? 'bg-red-950/40 border-red-900 text-red-500 hover:bg-red-600 hover:text-white' : 'bg-emerald-950/30 border-emerald-900/50 text-emerald-400 hover:bg-emerald-500 hover:text-black hover:shadow-[0_0_15px_rgba(52,211,153,0.6)]'
                    }`}>
                        <span className="animate-pulse">></span> COMMIT_{action.toUpperCase()}
                    </button>
                </div>

                {message && (
                    <div className={`mt-6 p-4 text-[10px] uppercase tracking-widest font-bold border-l-4 font-mono ${message.includes('ERR') ? 'bg-red-950/20 border-red-500 text-red-400' : 'bg-emerald-950/20 border-emerald-500 text-emerald-400'}`}>
                        {message}
                    </div>
                )}
            </form>
        </div>
    );
};

export default DMLForm;
