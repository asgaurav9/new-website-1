# Node Express Neon App

## Overview
This project is a simple web application built using Node.js and Express. It connects to a Neon database and provides basic user management functionality.

## Project Structure
```
node-express-neon-app
├── src
│   ├── app.js                # Entry point of the application
│   ├── routes                # Contains route definitions
│   │   └── index.js
│   ├── controllers           # Contains controller logic
│   │   └── index.js
│   ├── db                   # Database connection and queries
│   │   └── index.js
│   ├── models                # Database models
│   │   └── user.js
│   └── public                # Static files
│       ├── css
│       │   └── styles.css    # Lightweight CSS styles
│       └── index.html        # Main HTML file
├── .env.example              # Example environment variables
├── package.json              # NPM configuration file
├── Procfile                  # Deployment configuration
└── README.md                 # Project documentation
```

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd node-express-neon-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   - Copy `.env.example` to `.env` and fill in the required values. For Neon, paste the DATABASE_URL provided by Neon.

## Running the Application (Local)

Start the app in development:

```bash
npm run dev
```

Or start normally:

```bash
npm start
```

Open http://localhost:3000 (or the port in your `.env`) to view the app. Health check endpoint: http://localhost:3000/health

## Deploying with Neon (free)

1. Create a free Neon project and note the DATABASE_URL it provides.
2. Configure your deployment platform (Render/Heroku) to set `DATABASE_URL` and `PORT` environment variables.
3. Deploy; the `Procfile` will run `node src/app.js`.

## API Endpoints
- GET /users - list users (id, username, email, created_at)
- POST /users - create user (body: { username, email, password })

## Ports and URLs
- Local: http://localhost:3000 (default)
- Health: http://localhost:3000/health

## Notes
- This app uses Postgres (pg) to talk to Neon. Passwords are hashed with bcrypt.

## Usage
- Navigate to the main page to interact with the application.
- Use the provided routes to create and retrieve user data.

## Deployment
This application can be deployed on platforms like Heroku. Ensure that the `Procfile` is correctly configured to run the application.

## License
This project is licensed under the MIT License.