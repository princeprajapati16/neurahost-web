const axios = require('axios');

async function testEndpoint() {
    try {
        console.log("Testing API endpoint...");
        const response = await axios.post('http://localhost:5000/api/auth/forgot-password', {
            email: 'princeprajapati16904@gmail.com'
        });
        console.log("Response status:", response.status);
        console.log("Response data:", response.data);
    } catch (error) {
        if (error.response) {
            console.log("Error Status:", error.response.status);
            console.log("Error Data:", error.response.data);
        } else {
            console.log("Error:", error.message);
        }
    }
}

testEndpoint();
