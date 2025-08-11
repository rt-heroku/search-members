const express = require('express');
const axios = require('axios');
const path = require('path');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/results', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'results.html'));
});

// API endpoints
app.get('/api/customers', async (req, res) => {
    try {
        const { name, memberId } = req.query;
        
        // Replace with your actual API endpoint
        const API_ENDPOINT = process.env.API_ENDPOINT || '  https://pos-prc-api-ikbx42.5sc6y6-1.usa-e2.cloudhub.io/customers';
        const API_KEY = process.env.API_KEY; // If needed for authentication
        
        let url = API_ENDPOINT;
        const params = new URLSearchParams();
        
        if (name) params.append('name', name);
        if (memberId) params.append('member_id', memberId);
        
        if (params.toString()) {
            url += '?' + params.toString();
        }
        
        const headers = {};
        if (API_KEY) {
            headers['Authorization'] = `Bearer ${API_KEY}`;
            // Or use headers['X-API-Key'] = API_KEY; depending on your API
        }
        
        const response = await axios.get(url, { headers });
        res.json(response.data);
        
    } catch (error) {
        console.error('API Error:', error.message);
        
        // Return mock data for development/demo purposes
        const mockData = [
            {
                "Location": "Manhattan Flagship • NYC001",
                "Count": 2,
                "Members": [
                    {
                        "name": "Jane Smith",
                        "email": "jane@email.com",
                        "phone": "555-0456",
                        "points": 4954,
                        "loyalty_number": "LOY002",
                        "member_status": "Active",
                        "enrollment_date": "2025-07-31",
                        "member_type": "Individual",
                        "sf_id": null,
                        "customer_tier": "Gold"
                    },
                    {
                        "name": "John Doe",
                        "email": "john@email.com",
                        "phone": "555-0123",
                        "points": 3804,
                        "loyalty_number": "LOY001",
                        "member_status": "Active",
                        "enrollment_date": "2025-07-31",
                        "member_type": "Individual",
                        "sf_id": null,
                        "customer_tier": "Gold"
                    }
                ]
            },
            {
                "Location": "Loyalty System",
                "Count": 2,
                "Members": [
                    {
                        "name": "Lauren Bailey",
                        "email": "lbailey@example.com",
                        "phone": "9176552659",
                        "points": 3805,
                        "loyalty_number": "1000046",
                        "member_status": "Active",
                        "enrollment_date": "2025-08-11",
                        "member_type": "Individual",
                        "sf_id": "003Ho000026n9FBIAY",
                        "customer_tier": "Gold"
                    },
                    {
                        "name": "Paul Bailey",
                        "email": "pbailey@salesforce.com",
                        "phone": null,
                        "points": 100,
                        "loyalty_number": "1000045",
                        "member_status": "Active",
                        "enrollment_date": "2025-06-27",
                        "member_type": "Individual",
                        "sf_id": "003Ho000025BwG5IAK",
                        "customer_tier": "Silver"
                    }
                ]
            }
        ];
        
        res.json(mockData);
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});