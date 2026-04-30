# URL Shortener

A small full-stack style project built around a backend URL shortener API.

The main goal of this project was to build something simple, practical, and easy to explain in an interview. The backend is built with Node.js, Express, MongoDB, and Mongoose, and there is a lightweight frontend page to make testing easier in the browser.

## What It Does

- takes a long URL and creates a short code
- stores the URL mapping in MongoDB
- redirects short URLs to the original link
- tracks how many times a short link was opened
- shows stats for any saved short URL

## Tech Stack

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- dotenv
- nanoid
- nodemon

## Project Structure

```text
public/
  index.html

src/
  config/
    db.js
  controllers/
    urlController.js
  middleware/
    errorHandler.js
  models/
    Url.js
  routes/
    urlRoutes.js
  utils/
    validateUrl.js
  app.js
  server.js
```

## How It Works

1. A user submits a long URL.
2. The server validates the URL.
3. A unique short code is generated using `nanoid`.
4. The URL and short code are saved in MongoDB.
5. When someone visits the short URL, the app redirects them and updates the click count.
6. Stats can be checked anytime using the short code.

## Features

### 1. Create Short URL

Endpoint: `POST /api/shorten`

Request body:

```json
{
  "longUrl": "https://example.com/some/very/long/link"
}
```

Response:

```json
{
  "message": "Short URL created successfully",
  "data": {
    "longUrl": "https://example.com/some/very/long/link",
    "shortCode": "Ab12Cd3",
    "shortUrl": "http://localhost:5000/Ab12Cd3"
  }
}
```

### 2. Redirect to Original URL

Endpoint: `GET /:shortCode`

Example:

```text
GET /Ab12Cd3
```

What happens:

- the app finds the short code in MongoDB
- the click count increases by 1
- `lastVisitedAt` is updated
- the user is redirected to the original URL

### 3. Get URL Stats

Endpoint: `GET /api/url/:shortCode`

Response:

```json
{
  "data": {
    "longUrl": "https://example.com/some/very/long/link",
    "shortCode": "Ab12Cd3",
    "shortUrl": "http://localhost:5000/Ab12Cd3",
    "clicks": 4,
    "createdAt": "2026-04-30T10:00:00.000Z",
    "lastVisitedAt": "2026-04-30T10:20:00.000Z"
  }
}
```

## Database Schema

The URL model stores:

- `longUrl`
- `shortCode`
- `clicks`
- `lastVisitedAt`
- `createdAt`
- `updatedAt`

## Local Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Create the environment file

```bash
cp .env.example .env
```

For Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

### 3. Add your MongoDB Atlas connection string

Update `.env` like this:

```env
PORT=5000
MONGODB_URI=mongodb://<username>:<password>@<host-1>:27017,<host-2>:27017,<host-3>:27017/url-shortener?ssl=true&replicaSet=<replica-set>&authSource=admin&appName=Cluster0
BASE_URL=http://localhost:5000
NODE_ENV=development
```

If Atlas gives you an SRV connection string (`mongodb+srv://...`) and it works on your machine, you can use that too.

### 4. Atlas checklist

Before running the project, make sure:

- your cluster is created
- your database user is created
- your current IP is added under `Network Access`
- your username and password in `.env` are correct

### 5. Run the project

Development mode:

```bash
npm run dev
```

Normal mode:

```bash
npm start
```

If port `5000` is already in use, either stop the old process or change the `PORT` in `.env`.

## Browser Testing

Once the server is running, open:

- `http://localhost:5000`

The homepage includes a small frontend form where you can paste a long URL and generate a short link without using Postman or the terminal.

## API Testing with cURL

Create a short URL:

```bash
curl -X POST http://localhost:5000/api/shorten \
  -H "Content-Type: application/json" \
  -d "{\"longUrl\":\"https://example.com/some/very/long/link\"}"
```

Get stats:

```bash
curl http://localhost:5000/api/url/Ab12Cd3
```

Open short URL:

```bash
curl -i http://localhost:5000/Ab12Cd3
```

## API Endpoints

- `GET /` -> frontend testing page
- `GET /api/health` -> basic health check
- `POST /api/shorten` -> create a short URL
- `GET /api/url/:shortCode` -> get stats for a short URL
- `GET /:shortCode` -> redirect to the original URL

## Error Handling

The API returns simple and clear responses for common cases:

- `400` for missing or invalid URLs
- `404` when the short code does not exist
- `500` for unexpected server errors

## Why This Project Is Interview-Friendly

- the folder structure is clean but not over-engineered
- the code uses simple async/await flow
- validation and error handling are easy to explain
- the main backend logic lives in one controller file
- the project solves a real-world problem without too much abstraction

## Future Improvements

- avoid creating multiple records for the same long URL
- support custom short codes
- add expiration dates for short links
- add tests with Jest and Supertest

## Author

Built as a student-friendly backend project for practice and portfolio use.
