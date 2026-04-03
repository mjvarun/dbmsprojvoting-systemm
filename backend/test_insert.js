const db = require('./config/db');

async function test() {
    try {
        console.log("Testing delete...");
        const result = await db.run(`DELETE FROM VOTER WHERE VoterID = ?`, [10]);
        console.log("Result:", result);
    } catch (err) {
        console.error("DB Error:", err);
    }
}
test();
