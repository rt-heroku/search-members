# Customer Search Web Application

A modern web application for searching customers through an external API, built with Node.js, Express, and Bootstrap. Designed for easy deployment on Heroku.

## Features

- **Search Options**: 
  - Fetch all customers with one click
  - Search by customer name
  - Search by member ID
  - Combined search (name + member ID)

- **Results Display**:
  - Tabbed interface organized by location
  - Beautiful customer cards showing all relevant information
  - Responsive design that works on all devices
  - Visual indicators for customer tiers (Gold, Silver, Bronze)
  - Status indicators (Active/Inactive)

- **Professional UI**:
  - Modern gradient design
  - Smooth animations and transitions
  - Bootstrap 5 for responsive layout
  - Font Awesome icons

## Quick Start

### Local Development

1. **Clone and Setup**
   ```bash
   git clone <your-repo-url>
   cd customer-search-app
   npm install
   ```

2. **Environment Configuration**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` with your API details:
   ```
   API_ENDPOINT=https://your-api-endpoint.com/customers
   API_KEY=your-api-key-here
   ```

3. **Run Locally**
   ```bash
   npm run dev  # For development with nodemon
   # or
   npm start    # For production
   ```

4. **Access the App**
   Open http://localhost:3000 in your browser

### Heroku Deployment

1. **Create Heroku App**
   ```bash
   heroku create your-app-name
   ```

2. **Set Environment Variables**
   ```bash
   heroku config:set API_ENDPOINT=https://your-api-endpoint.com/customers
   heroku config:set API_KEY=your-api-key-here
   ```

3. **Deploy**
   ```bash
   git add .
   git commit -m "Initial deployment"
   git push heroku main
   ```

4. **Open App**
   ```bash
   heroku open
   ```

## API Integration

The app expects your external API to return data in this format:

```json
[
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
      }
    ]
  }
]
```

### API Endpoints

- **Fetch All**: `GET /api/customers`
- **Search by Name**: `GET /api/customers?name=John`
- **Search by Member ID**: `GET /api/customers?memberId=LOY001`
- **Combined Search**: `GET /api/customers?name=John&memberId=LOY001`

## Customization

### Updating API Integration

Modify `server.js` to match your API:

```javascript
// Update the API endpoint and authentication
const API_ENDPOINT = process.env.API_ENDPOINT || 'https://your-api.com/customers';

// Modify headers for your API authentication
const headers = {
  'Authorization': `Bearer ${API_KEY}`,
  // or 'X-API-Key': API_KEY,
  // or 'Authorization': `Basic ${base64Credentials}`
};
```

### Styling Changes

- Edit CSS in `public/index.html` and `public/results.html`
- Colors, gradients, and animations can be customized
- Bootstrap classes can be modified for different layouts

### Adding Fields

To display additional customer fields:

1. Update the `createMemberCard()` function in `results.html`
2. Add new detail items following the existing pattern:

```javascript
<div class="detail-item">
    <i class="fas fa-your-icon detail-icon"></i>
    <span class="detail-label">Your Field:</span>
    <span class="detail-value">${member.your_field || 'N/A'}</span>
</div>
```

## File Structure

```
customer-search-app/
├── server.js              # Express server and API routes
├── package.json           # Dependencies and scripts
├── Procfile              # Heroku deployment config
├── .env.example          # Environment variables template
├── README.md             # This file
└── public/
    ├── index.html        # Search page
    └── results.html      # Results display page
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `PORT` | Server port (auto-set by Heroku) | No |
| `API_ENDPOINT` | Your external API URL | Yes |
| `API_KEY` | API authentication key | Yes* |

*Required if your API needs authentication

## Development Notes

- The app includes mock data for development/testing
- If the external API fails, mock data is returned automatically
- Session storage is used to pass data between pages
- No database required - this is a pure API client

## Troubleshooting

### Common Issues

1. **API Connection Fails**
   - Check your `API_ENDPOINT` and `API_KEY` in environment variables
   - Verify your API accepts the authentication method used
   - Check API CORS settings if running locally

2. **Heroku Deployment Issues**
   - Ensure all environment variables are set: `heroku config`
   - Check logs: `heroku logs --tail`
   - Verify `package.json` has correct start script

3. **Styling Issues**
   - Clear browser cache
   - Check if CDN links are accessible
   - Verify Bootstrap and Font Awesome are loading

### Getting Help

- Check Heroku logs: `heroku logs --tail`
- Test API endpoints directly with curl or Postman
- Verify environment variables: `heroku config`

## License

MIT License - feel free to modify and use for your projects.