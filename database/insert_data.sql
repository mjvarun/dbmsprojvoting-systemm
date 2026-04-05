-- insert_data.sql
-- "Golden" Dataset
-- Realistic Karnataka Region Records (Bengaluru, Mysuru, Mangaluru)

USE VotersRegistrationDB;

-- Insert POLLING STATIONS
INSERT INTO POLLING_STATION (LocationName, City, Pincode) VALUES 
('Vidhana Soudha North Block', 'Bengaluru', '560001'),
('NITK Main Campus Hall', 'Mangaluru', '575025'),
('Mysore University Block C', 'Mysuru', '570005'),
('Govt Pre-University College, Hubballi', 'Hubballi', '580020');

-- Insert ELECTIONS
INSERT INTO ELECTION (ElectionName, ElectionDate) VALUES 
('Karnataka State Assembly Election 2026', '2026-05-10'),
('BBMP Local Body Elections', '2026-11-15');

-- Insert CANDIDATES (Referencing ElectionID)
INSERT INTO CANDIDATE (Name, Party, ElectionID) VALUES 
('Siddaramaiah K', 'CONGRESS', 1),
('Basavaraj B', 'BJP', 1),
('Kumaraswamy H', 'JDS', 1),
('Priya R', 'Independent', 2),
('Sanjay Patil', 'BJP', 2);

-- Insert VOTERS (Referencing StationID)
-- All DoB are calculated to be before 2008-03-24 to satisfy the CHECK constraints
INSERT INTO VOTER (AadhaarNumber, Name, Email, DateOfBirth, StationID) VALUES 
('234567890123', 'Rahul Sharma', 'rahul.s@example.com', '1990-07-22', 1),
('876543210987', 'Neha Gowda', 'neha.g@example.com', '1985-11-12', 3),
('561237894561', 'Yash V', 'yash.v@example.com', '1998-03-15', 2),
('894561237894', 'Ananya Prasad', 'ananya.p@example.com', '1979-09-08', 4),
('216549873216', 'Prajwal D', 'prajwal.d@example.com', '2004-12-25', 1),
('223344556677', 'Kiran Kumar', 'kiran.k@example.com', '1993-01-30', 2);

-- Insert REGISTRATION_APPLICATIONS (Referencing VoterID)
INSERT INTO REGISTRATION_APPLICATION (VoterID, Status, Reason) VALUES 
(1, 'Approved', 'Identity and address verified'),
(2, 'Approved', 'Verified through regional office'),
(3, 'Pending', 'Awaiting Aadhaar link confirmation'),
(4, 'Rejected', 'Invalid address proof provided'),
(5, 'Approved', 'Verified completely'),
(6, 'Rejected', 'Age verification failed during audit');

-- Insert VOTES (Referencing VoterID, CandidateID, ElectionID)
-- Ensuring Voter voted for a Candidate standing in that Election
INSERT INTO VOTE (VoterID, CandidateID, ElectionID) VALUES 
(1, 1, 1),
(2, 2, 1),
(5, 3, 1),
(5, 4, 2); -- Prajwal D voting in the municipal election too
