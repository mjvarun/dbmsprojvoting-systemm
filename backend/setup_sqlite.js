const sqlite3 = require('sqlite3');
const { open } = require('sqlite');
const fs = require('fs');
const path = require('path');

async function setup() {
    console.log("Initializing SQLite Database...");
    const db = await open({
        filename: path.join(__dirname, 'database.sqlite'),
        driver: sqlite3.Database
    });

    // We emulate the schema creation but omitting MySQL specific features
    await db.exec(`
        CREATE TABLE IF NOT EXISTS POLLING_STATION (
            StationID INTEGER PRIMARY KEY AUTOINCREMENT,
            LocationName TEXT NOT NULL,
            City TEXT NOT NULL,
            Pincode TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS ELECTION (
            ElectionID INTEGER PRIMARY KEY AUTOINCREMENT,
            ElectionName TEXT NOT NULL,
            ElectionDate TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS CANDIDATE (
            CandidateID INTEGER PRIMARY KEY AUTOINCREMENT,
            Name TEXT NOT NULL,
            Party TEXT NOT NULL,
            ElectionID INTEGER,
            FOREIGN KEY (ElectionID) REFERENCES ELECTION(ElectionID) ON DELETE CASCADE
        );

        CREATE TABLE IF NOT EXISTS VOTER (
            VoterID INTEGER PRIMARY KEY AUTOINCREMENT,
            AadhaarNumber TEXT UNIQUE NOT NULL,
            Name TEXT NOT NULL,
            Email TEXT UNIQUE,
            DateOfBirth TEXT NOT NULL,
            StationID INTEGER,
            FOREIGN KEY (StationID) REFERENCES POLLING_STATION(StationID) ON DELETE CASCADE
        );

        CREATE TABLE IF NOT EXISTS REGISTRATION_APPLICATION (
            ApplicationID INTEGER PRIMARY KEY AUTOINCREMENT,
            VoterID INTEGER,
            Status TEXT DEFAULT 'Pending' CHECK(Status IN ('Pending', 'Approved', 'Rejected')),
            Reason TEXT,
            Remarks TEXT,
            FOREIGN KEY (VoterID) REFERENCES VOTER(VoterID) ON DELETE CASCADE
        );

        CREATE TABLE IF NOT EXISTS VOTE (
            VoteID INTEGER PRIMARY KEY AUTOINCREMENT,
            VoterID INTEGER,
            CandidateID INTEGER,
            ElectionID INTEGER,
            VoteTimestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (VoterID) REFERENCES VOTER(VoterID) ON DELETE CASCADE,
            FOREIGN KEY (CandidateID) REFERENCES CANDIDATE(CandidateID) ON DELETE CASCADE,
            FOREIGN KEY (ElectionID) REFERENCES ELECTION(ElectionID) ON DELETE CASCADE,
            UNIQUE (VoterID, ElectionID)
        );
    `);

    console.log("Schema generated.");

    // See if we have data already
    const existing = await db.get("SELECT COUNT(*) as count FROM POLLING_STATION");
    if (existing.count === 0) {
        console.log("Inserting baseline data...");
        await db.run(`INSERT INTO POLLING_STATION (LocationName, City, Pincode) VALUES 
            ('Anna University Main Campus Block', 'Chennai', '600025'),
            ('PSG Tech Block A', 'Coimbatore', '641004'),
            ('Sona College Main Hall', 'Salem', '636005'),
            ('Govt Higher Sec School, Dharmapuri', 'Dharmapuri', '636701')`);
        
        await db.run(`INSERT INTO ELECTION (ElectionName, ElectionDate) VALUES 
            ('Tamil Nadu State Assembly Election 2026', '2026-04-15'),
            ('Local Body Elections Phase 1', '2026-10-20')`);
            
        console.log("Data inserted.");
    }

    console.log("SQLite Setup Complete. Use 'npm run dev' to start the server.");
}

setup().catch(console.error);
