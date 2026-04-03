import React, { useState } from 'react';
import axios from 'axios';

const DMLForm = () => {
    const [entity, setEntity] = useState('voter'); // 'voter' or 'candidate'
    const [action, setAction] = useState('insert'); // 'insert', 'update', 'delete'

    // Form states
    const [formData, setFormData] = useState({
        id: '', // For update/delete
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
        setMessage('Processing...');

        const endpoint = entity === 'voter' ? 'http://localhost:5000/api/voters' : 'http://localhost:5000/api/candidates';

        try {
            if (action === 'insert') {
                const res = await axios.post(endpoint, formData);
                setMessage(res.data.message);
                // Clear form on insert
                setFormData({ id: '', AadhaarNumber: '', Name: '', Email: '', DateOfBirth: '', StationID: '', Party: '', ElectionID: '' });
            } else if (action === 'update') {
                if (!formData.id) throw new Error('ID is required for updating');
                const res = await axios.put(`${endpoint}/${formData.id}`, formData);
                setMessage(res.data.message);
            } else if (action === 'delete') {
                if (!formData.id) throw new Error('ID is required for deletion');
                const res = await axios.delete(`${endpoint}/${formData.id}`);
                setMessage(res.data.message);
                setFormData({ ...formData, id: '' });
            }
        } catch (err) {
            setMessage(err.response?.data?.error || err.message || 'Error executing DML operation');
        }
    };

    return (
        <div>
            <h2 className="text-xl font-semibold mb-4 border-b pb-2">Data Manipulation (DML) Interface</h2>

            {/* Controls */}
            <div className="flex gap-4 mb-6">
                <div>
                    <label className="block text-sm text-gray-600 mb-1">Entity</label>
                    <select
                        value={entity}
                        onChange={(e) => setEntity(e.target.value)}
                        className="border border-gray-300 rounded p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    >
                        <option value="voter">Voter</option>
                        <option value="candidate">Candidate</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm text-gray-600 mb-1">Operation</label>
                    <select
                        value={action}
                        onChange={(e) => setAction(e.target.value)}
                        className="border border-gray-300 rounded p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    >
                        <option value="insert">Insert (Create)</option>
                        <option value="update">Update (Modify)</option>
                        <option value="delete">Delete (Remove)</option>
                    </select>
                </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="bg-gray-50 border rounded p-6 max-w-lg">

                {/* ID Field for Update/Delete */}
                {(action === 'update' || action === 'delete') && (
                    <div className="mb-4">
                        <label className="block text-sm font-medium mb-1">{entity === 'voter' ? 'Voter ID' : 'Candidate ID'} *</label>
                        <input type="number" name="id" value={formData.id} onChange={handleInputChange} className="w-full border border-gray-300 rounded p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none" required />
                    </div>
                )}

                {/* Fields for Insert/Update */}
                {action !== 'delete' && entity === 'voter' && (
                    <>
                        <div className="mb-4">
                            <label className="block text-sm font-medium mb-1">Aadhaar Number {action === 'insert' && '*'}</label>
                            <input type="text" name="AadhaarNumber" value={formData.AadhaarNumber} onChange={handleInputChange} className="w-full border border-gray-300 rounded p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none" maxLength="12" required={action === 'insert'} />
                        </div>
                        <div className="mb-4">
                            <label className="block text-sm font-medium mb-1">Name {action === 'insert' && '*'}</label>
                            <input type="text" name="Name" value={formData.Name} onChange={handleInputChange} className="w-full border border-gray-300 rounded p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none" required={action === 'insert'} />
                        </div>
                        <div className="mb-4">
                            <label className="block text-sm font-medium mb-1">Email</label>
                            <input type="email" name="Email" value={formData.Email} onChange={handleInputChange} className="w-full border border-gray-300 rounded p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none" />
                        </div>
                        <div className="mb-4">
                            <label className="block text-sm font-medium mb-1">Date of Birth {action === 'insert' && '*'}</label>
                            <input type="date" name="DateOfBirth" value={formData.DateOfBirth} onChange={handleInputChange} className="w-full border border-gray-300 rounded p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none" required={action === 'insert'} />
                        </div>
                        <div className="mb-4">
                            <label className="block text-sm font-medium mb-1">Station ID</label>
                            <input type="number" name="StationID" value={formData.StationID} onChange={handleInputChange} className="w-full border border-gray-300 rounded p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none" />
                        </div>
                    </>
                )}

                {action !== 'delete' && entity === 'candidate' && (
                    <>
                        <div className="mb-4">
                            <label className="block text-sm font-medium mb-1">Candidate Name {action === 'insert' && '*'}</label>
                            <input type="text" name="Name" value={formData.Name} onChange={handleInputChange} className="w-full border border-gray-300 rounded p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none" required={action === 'insert'} />
                        </div>
                        <div className="mb-4">
                            <label className="block text-sm font-medium mb-1">Party {action === 'insert' && '*'}</label>
                            <input type="text" name="Party" value={formData.Party} onChange={handleInputChange} className="w-full border border-gray-300 rounded p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none" required={action === 'insert'} />
                        </div>
                        <div className="mb-4">
                            <label className="block text-sm font-medium mb-1">Election ID</label>
                            <input type="number" name="ElectionID" value={formData.ElectionID} onChange={handleInputChange} className="w-full border border-gray-300 rounded p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none" />
                        </div>
                    </>
                )}

                <button type="submit" className="w-full bg-green-600 text-white py-2 rounded font-medium hover:bg-green-700 mt-2 transition-colors">
                    Execute {action.toUpperCase()}
                </button>

                {message && (
                    <div className={`mt-4 p-3 rounded text-sm ${message.includes('Error') || message.includes('Failed') ? 'bg-red-100 border border-red-200 text-red-700' : 'bg-green-100 border border-green-200 text-green-700'}`}>
                        {message}
                    </div>
                )}
            </form>
        </div>
    );
};

export default DMLForm;
