-- insert_data.sql
-- "Golden" Dataset
-- Realistic Tamil Nadu Region Records (Chennai, Coimbatore, Salem)

USE VotersRegistrationDB;

-- Insert POLLING STATIONS
INSERT INTO POLLING_STATION (LocationName, City, Pincode) VALUES 
('Anna University Main Campus Block', 'Chennai', '600025'),
('PSG Tech Block A', 'Coimbatore', '641004'),
('Sona College Main Hall', 'Salem', '636005'),
('Govt Higher Sec School, Dharmapuri', 'Dharmapuri', '636701');

-- Insert ELECTIONS
INSERT INTO ELECTION (ElectionName, ElectionDate) VALUES 
('Tamil Nadu State Assembly Election 2026', '2026-04-15'),
('Local Body Elections Phase 1', '2026-10-20');

-- Insert CANDIDATES (Referencing ElectionID)
INSERT INTO CANDIDATE (Name, Party, ElectionID) VALUES 
('Karthik S', 'DMK', 1),
('Priya M', 'AIADMK', 1),
('Ramesh K', 'BJP', 1),
('Anand V', 'Independent', 2),
('Muthuselvam R', 'DMK', 2);

-- Insert VOTERS (Referencing StationID)
-- All DoB are calculated to be before 2008-03-24 to satisfy the CHECK constraints
INSERT INTO VOTER (AadhaarNumber, Name, Email, DateOfBirth, StationID) VALUES 
('123456789012', 'Arjun Kumar', 'arjun.k@example.com', '1995-08-15', 4),
('987654321098', 'Meena R', 'meena.r@example.com', '1988-12-05', 3),
('456123789456', 'Vijay Sethupathi', 'vijay.s@example.com', '2000-02-21', 2),
('789456123789', 'Kavitha N', 'kavitha.n@example.com', '1975-11-10', 1),
('321654987321', 'Dinesh M', 'dinesh.m@example.com', '2005-05-30', 2),
('112233445566', 'Senthil Velan', 'senthil.v@example.com', '1992-04-12', 1);

-- Insert REGISTRATION_APPLICATIONS (Referencing VoterID)
INSERT INTO REGISTRATION_APPLICATION (VoterID, Status, Reason) VALUES 
(1, 'Approved', 'All documents verified properly'),
(2, 'Approved', 'Verified through block office'),
(3, 'Pending', 'Awaiting Aadhaar biometric linkage confirmation'),
(4, 'Rejected', 'Duplicate application found in the system'),
(5, 'Approved', 'Verified'),
(6, 'Rejected', 'Address proof mismatch');

-- Insert VOTES (Referencing VoterID, CandidateID, ElectionID)
-- Ensuring Voter voted for a Candidate standing in that Election
INSERT INTO VOTE (VoterID, CandidateID, ElectionID) VALUES 
(1, 1, 1),
(2, 2, 1),
(5, 3, 1),
(5, 4, 2); -- Dinesh M voting in the Local Body Election too
