/**
 * Cross-references DateOfBirth and RegistrationStatus to flag eligibility.
 * 
 * @param {string} dob - Date of Birth (YYYY-MM-DD or DateTime)
 * @param {string} status - Application Status ('Pending', 'Approved', 'Rejected')
 * @returns {Object} - { isEligible: boolean, message: string }
 */
const calculateVoterEligibility = (dob, status) => {
    // 1. Calculate Age
    const birthDate = new Date(dob);
    const ageDifMs = Date.now() - birthDate.getTime();
    const ageDate = new Date(ageDifMs);
    const age = Math.abs(ageDate.getUTCFullYear() - 1970);

    let isEligible = false;
    let message = '';

    if (age < 18) {
        message = 'Ineligible: Voter is under 18 years of age.';
        return { isEligible, message };
    }

    // 2. Cross-reference Registration Application Status
    switch (status) {
        case 'Approved':
            isEligible = true;
            message = 'Eligible: Application approved.';
            break;
        case 'Pending':
            message = 'Ineligible: Registration matching Aadhaar is still Pending.';
            break;
        case 'Rejected':
            message = 'Ineligible: Registration matching Aadhaar was Rejected. Please check the reason in the application dashboard.';
            break;
        default:
            message = 'Ineligible: Unknown registration status (No Application found).';
    }

    return { isEligible, message };
};

/**
 * Automatically populates the Remarks column based on Voter context.
 * @param {number} age - Voter's age
 * @param {string} city - Voter's Polling Station City
 * @returns {string} - AI generated remarks
 */
const generateSmartRemarks = (age, city) => {
    let remarks = [];
    if (city && city.toLowerCase() === 'chennai') {
        remarks.push('Priority Processing Zone');
    }
    if (age === 18) {
        remarks.push('First-Time Voter - Verify Aadhaar');
    }
    return remarks.length > 0 ? remarks.join(' | ') : 'Standard Processing';
};

module.exports = { calculateVoterEligibility, generateSmartRemarks };
