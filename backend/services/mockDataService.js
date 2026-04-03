const db = require('../config/db');
const { generateSmartRemarks } = require('./voterService');

const firstNames = ['Arun', 'Siva', 'Divya', 'Lakshmi', 'Vishnu', 'Kumar', 'Priya', 'Karthik', 'Meena', 'Ramesh', 'Asha', 'Balaji'];
const lastNames = ['S', 'M', 'R', 'K', 'V', 'N', 'P', 'T'];

const generateRandomData = async (count = 5) => {
    try {
        let inserted = 0;
        for (let i = 0; i < count; i++) {
            const name = `${firstNames[Math.floor(Math.random() * firstNames.length)]} ${lastNames[Math.floor(Math.random() * lastNames.length)]}`;
            const aadhaar = Math.floor(100000000000 + Math.random() * 900000000000).toString();
            const email = `${name.replace(' ', '.').toLowerCase()}${Math.floor(Math.random() * 100)}@example.com`;
            const year = 1970 + Math.floor(Math.random() * 30); // 1970-2000
            const month = String(1 + Math.floor(Math.random() * 12)).padStart(2, '0');
            const day = String(1 + Math.floor(Math.random() * 28)).padStart(2, '0');
            const dob = `${year}-${month}-${day}`;
            const stationId = 1 + Math.floor(Math.random() * 3); // 1 to 3

            // Insert Voter
            const voterRes = await db.run(
                `INSERT INTO VOTER (AadhaarNumber, Name, Email, DateOfBirth, StationID) VALUES (?, ?, ?, ?, ?)`,
                [aadhaar, name, email, dob, stationId]
            );

            const voterId = voterRes.lastID;

            // Randomly insert application
            const statuses = ['Pending', 'Approved', 'Rejected'];
            const reasons = ['Verified', 'Awaiting documents', 'Signature mismatch'];
            const status = statuses[Math.floor(Math.random() * statuses.length)];
            const reason = reasons[statuses.indexOf(status)];

            // Fetch City for remarks
            let city = '';
            const stations = await db.all('SELECT City FROM POLLING_STATION WHERE StationID = ?', [stationId]);
            if (stations.length > 0) city = stations[0].City;

            const currentAge = 2026 - year; // Approximate age logic
            const smartRemarks = generateSmartRemarks(currentAge, city);

            await db.run(`
                INSERT INTO REGISTRATION_APPLICATION (VoterID, Status, Reason, Remarks) VALUES (?, ?, ?, ?)
            `, [voterId, status, reason, smartRemarks]);
            inserted++;
        }
        return { success: true, message: `Generative Algorithm successfully streamed ${inserted} new realistic voter records and applications.` };
    } catch (err) {
        console.error(err);
        return { success: false, error: 'Failed to generate continuous data.' };
    }
};

module.exports = { generateRandomData };
