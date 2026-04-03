-- schema.sql
-- Student: Divyesh Sadhasivam (Reg No: 24BAI1252)
-- Faculty: Dr. Rajesh M.
-- Course: BCSE302L - Database Systems
-- Description: Core Database Architecture for Voters Registration Management System

-- Create Database
CREATE DATABASE IF NOT EXISTS VotersRegistrationDB;
USE VotersRegistrationDB;

-- 1. POLLING_STATION
CREATE TABLE IF NOT EXISTS POLLING_STATION (
    StationID INT PRIMARY KEY AUTO_INCREMENT,
    LocationName VARCHAR(255) NOT NULL,
    City VARCHAR(100) NOT NULL,
    Pincode VARCHAR(10) NOT NULL
);

-- 2. ELECTION
CREATE TABLE IF NOT EXISTS ELECTION (
    ElectionID INT PRIMARY KEY AUTO_INCREMENT,
    ElectionName VARCHAR(255) NOT NULL,
    ElectionDate DATE NOT NULL
);

-- 3. CANDIDATE
CREATE TABLE IF NOT EXISTS CANDIDATE (
    CandidateID INT PRIMARY KEY AUTO_INCREMENT,
    Name VARCHAR(100) NOT NULL,
    Party VARCHAR(100) NOT NULL,
    ElectionID INT,
    FOREIGN KEY (ElectionID) REFERENCES ELECTION(ElectionID) ON DELETE CASCADE
);

-- 4. VOTER
CREATE TABLE IF NOT EXISTS VOTER (
    VoterID INT PRIMARY KEY AUTO_INCREMENT,
    AadhaarNumber VARCHAR(12) UNIQUE NOT NULL,
    Name VARCHAR(100) NOT NULL,
    Email VARCHAR(150) UNIQUE,
    DateOfBirth DATE NOT NULL,
    StationID INT,
    -- CHECK constraint to ensure voters are >= 18 years old (assuming current date around March 2026)
    CONSTRAINT chk_age CHECK (DateOfBirth <= '2008-03-24'),
    FOREIGN KEY (StationID) REFERENCES POLLING_STATION(StationID) ON DELETE CASCADE
);

-- 5. REGISTRATION_APPLICATION
CREATE TABLE IF NOT EXISTS REGISTRATION_APPLICATION (
    ApplicationID INT PRIMARY KEY AUTO_INCREMENT,
    VoterID INT,
    Status ENUM('Pending', 'Approved', 'Rejected') DEFAULT 'Pending',
    Reason VARCHAR(255),
    Remarks VARCHAR(255),
    FOREIGN KEY (VoterID) REFERENCES VOTER(VoterID) ON DELETE CASCADE
);

-- 6. VOTE
CREATE TABLE IF NOT EXISTS VOTE (
    VoteID INT PRIMARY KEY AUTO_INCREMENT,
    VoterID INT,
    CandidateID INT,
    ElectionID INT,
    VoteTimestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (VoterID) REFERENCES VOTER(VoterID) ON DELETE CASCADE,
    FOREIGN KEY (CandidateID) REFERENCES CANDIDATE(CandidateID) ON DELETE CASCADE,
    FOREIGN KEY (ElectionID) REFERENCES ELECTION(ElectionID) ON DELETE CASCADE,
    -- A voter can only vote once per election
    UNIQUE (VoterID, ElectionID) 
);

-- 7. Optimization: Add Indexes on AadhaarNumber and Name
CREATE INDEX idx_voter_aadhaar ON VOTER(AadhaarNumber);
CREATE INDEX idx_voter_name ON VOTER(Name);
