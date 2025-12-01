# eBank Backend (PHP)

PHP backend API for the eBank application.

## Requirements

- PHP >= 7.4
- Composer (optional, for dependency management)

## Setup

1. Install dependencies (if using Composer):
   ```bash
   composer install
   ```

2. Create a `.env` file in the backend root:
   ```
   APP_NAME=eBank
   APP_ENV=development
   DB_HOST=localhost
   DB_NAME=ebank
   DB_USER=root
   DB_PASS=
   ```

## Running the Server

Use PHP's built-in development server:

```bash
php -S localhost:8000 -t public
```

The server will start on `http://localhost:8000`

## API Endpoints

- `GET /` or `GET /api/health` - Health check
- `POST /api/login` - User login
- `GET /api/accounts` - Get all accounts
- `POST /api/accounts` - Create new account

## Project Structure

```
backend/
├── public/          # Public web root (entry point)
│   └── index.php    # Main router
├── routes/          # API route handlers
│   ├── login.php
│   └── accounts.php
├── src/             # Application source code
├── .env             # Environment variables
├── composer.json    # PHP dependencies
└── README.md
```

## Development

The backend uses a simple routing system. To add new routes:

1. Create a new PHP file in the `routes/` folder
2. The file will be accessible at `/api/{filename}` (without .php extension)
3. Handle different HTTP methods (GET, POST, PUT, DELETE) as needed

