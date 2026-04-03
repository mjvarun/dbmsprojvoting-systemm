const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { calculateVoterEligibility, generateSmartRemarks } = require('../services/voterService');
const { generateRandomData } = require('../services/mockDataService');

// Continuous dataset generator via AI/Mock logic
router.post('/generate-data', async (req, res) => {
    const { count } = req.body;
    const result = await generateRandomData(count || 5);
    if (result.success) {
        res.json({ message: result.message });
    } else {
        res.status(500).json({ error: result.error });
    }
});

// --- VOTER ROUTES ---

// Get all voters with their applications and polling station details
router.get('/voters', async (req, res) => {
    try {
        const rows = await db.all(`
            SELECT v.VoterID, v.AadhaarNumber, v.Name, v.Email, v.DateOfBirth, 
                   ps.LocationName as Station, r.Status as AppStatus
            FROM VOTER v
            LEFT JOIN POLLING_STATION ps ON v.StationID = ps.StationID
            LEFT JOIN REGISTRATION_APPLICATION r ON v.VoterID = r.VoterID
        `);
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error retrieving voters' });
    }
});

// Search voter by Aadhaar or Name
router.get('/voters/search', async (req, res) => {
    let { q } = req.query;
    if (!q) return res.json([]);
    try {
        const rows = await db.all(`
            SELECT v.VoterID, v.AadhaarNumber, v.Name, v.Email, v.DateOfBirth, 
                   ps.LocationName as Station, r.Status as AppStatus
            FROM VOTER v
            LEFT JOIN POLLING_STATION ps ON v.StationID = ps.StationID
            LEFT JOIN REGISTRATION_APPLICATION r ON v.VoterID = r.VoterID
            WHERE v.AadhaarNumber LIKE ? OR v.Name LIKE ?
        `, [`%${q}%`, `%${q}%`]);
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error searching voters' });
    }
});

// Calculate Eligibility for a single voter using AI touch logic
router.get('/voters/:id/eligibility', async (req, res) => {
    try {
        const { id } = req.params;
        const voters = await db.all(`
            SELECT v.DateOfBirth, r.Status
            FROM VOTER v
            LEFT JOIN REGISTRATION_APPLICATION r ON v.VoterID = r.VoterID
            WHERE v.VoterID = ?
        `, [id]);

        if (voters.length === 0) {
            return res.status(404).json({ error: 'Voter not found' });
        }

        const voter = voters[0];
        const status = voter.Status || 'Pending'; // Default to pending if no application exists

        const eligibility = calculateVoterEligibility(voter.DateOfBirth, status);
        res.json(eligibility);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error checking eligibility' });
    }
});

// Insert new voter
router.post('/voters', async (req, res) => {
    const { AadhaarNumber, Name, Email, DateOfBirth, StationID } = req.body;

    // Server-side validation
    if (!AadhaarNumber || !Name || !DateOfBirth) {
        return res.status(400).json({ error: 'Aadhaar, Name, and DateOfBirth are required' });
    }

    try {
        const result = await db.run(`
            INSERT INTO VOTER (AadhaarNumber, Name, Email, DateOfBirth, StationID)
            VALUES (?, ?, ?, ?, ?)
        `, [AadhaarNumber, Name, Email || null, DateOfBirth, StationID || null]);

        const voterId = result.lastID;

        // --- AI Smart Remarks Integration for continuous Application Dataset ---
        // Calculate age
        const birthDate = new Date(DateOfBirth);
        const ageDifMs = Date.now() - birthDate.getTime();
        const ageDate = new Date(ageDifMs);
        const age = Math.abs(ageDate.getUTCFullYear() - 1970);
        // Fetch City
        let city = '';
        if (StationID) {
            const stations = await db.all('SELECT City FROM POLLING_STATION WHERE StationID = ?', [StationID]);
            if (stations.length > 0) city = stations[0].City;
        }

        const smartRemarks = generateSmartRemarks(age, city);

        // Insert auto-application
        await db.run(`
            INSERT INTO REGISTRATION_APPLICATION (VoterID, Status, Reason, Remarks)
            VALUES (?, 'Pending', 'Auto-generated via system entry', ?)
        `, [voterId, smartRemarks]);

        res.status(201).json({ message: 'Voter inserted and Application generated successfully', VoterID: voterId });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to insert voter. Exceeded limits or duplicate constraints.' });
    }
});

// Update voter
router.put('/voters/:id', async (req, res) => {
    const { id } = req.params;
    const { AadhaarNumber, Name, Email, DateOfBirth, StationID } = req.body;

    try {
        await db.run(`
            UPDATE VOTER 
            SET AadhaarNumber = COALESCE(?, AadhaarNumber),
                Name = COALESCE(?, Name),
                Email = COALESCE(?, Email),
                DateOfBirth = COALESCE(?, DateOfBirth),
                StationID = COALESCE(?, StationID)
            WHERE VoterID = ?
        `, [AadhaarNumber, Name, Email, DateOfBirth, StationID, id]);

        res.json({ message: 'Voter updated successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to update voter' });
    }
});

// Delete voter
router.delete('/voters/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await db.run(`DELETE FROM VOTER WHERE VoterID = ?`, [id]);
        res.json({ message: 'Voter deleted successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to delete voter' });
    }
});

// --- CANDIDATE ROUTES ---

// Get all candidates
router.get('/candidates', async (req, res) => {
    try {
        const rows = await db.all(`
            SELECT c.CandidateID, c.Name, c.Party, e.ElectionName, c.ElectionID 
            FROM CANDIDATE c
            LEFT JOIN ELECTION e ON c.ElectionID = e.ElectionID
        `);
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});

// Insert new candidate
router.post('/candidates', async (req, res) => {
    const { Name, Party, ElectionID } = req.body;
    if (!Name || !Party) {
        return res.status(400).json({ error: 'Name and Party are required' });
    }

    try {
        const result = await db.run(`
            INSERT INTO CANDIDATE (Name, Party, ElectionID)
            VALUES (?, ?, ?)
        `, [Name, Party, ElectionID || null]);
        res.status(201).json({ message: 'Candidate added', CandidateID: result.lastID });
    } catch (err) {
        res.status(500).json({ error: 'Failed to insert candidate' });
    }
});

// Update candidate
router.put('/candidates/:id', async (req, res) => {
    const { id } = req.params;
    const { Name, Party, ElectionID } = req.body;
    try {
        await db.run(`
            UPDATE CANDIDATE 
            SET Name = COALESCE(?, Name), 
                Party = COALESCE(?, Party), 
                ElectionID = COALESCE(?, ElectionID)
            WHERE CandidateID = ?
        `, [Name, Party, ElectionID, id]);
        res.json({ message: 'Candidate updated' });
    } catch (err) {
        res.status(500).json({ error: 'Failed to update candidate' });
    }
});

// Delete candidate
router.delete('/candidates/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await db.run(`DELETE FROM CANDIDATE WHERE CandidateID = ?`, [id]);
        res.json({ message: 'Candidate deleted' });
    } catch (err) {
        res.status(500).json({ error: 'Failed to delete candidate' });
    }
});

module.exports = router;
