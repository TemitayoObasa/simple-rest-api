# Simple REST API

A simple REST API built with **Node.js**, **Express.js**, and **Firebase Cloud Firestore**.

This project demonstrates fundamental backend development concepts by providing CRUD (Create, Read, Update, Delete) operations for users, expenses, and income.

## Technologies Used

- Node.js
- Express.js
- Firebase Admin SDK
- Cloud Firestore
- dotenv
- Thunder Client

## Features

The API supports CRUD operations for:

- Users
- Expenses
- Income

### CRUD Operations

- **Create** — POST
- **Read** — GET
- **Update** — PUT
- **Delete** — DELETE

## API Endpoints

### Users

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/users` | Retrieve all users |
| POST | `/users` | Add a new user |
| PUT | `/users/:id` | Update an existing user by ID |
| DELETE | `/users/:id` | Delete a user by ID |

### Expenses

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/expenses` | Retrieve all expenses |
| POST | `/expenses` | Add a new expense |
| PUT | `/expenses/:id` | Update an existing expense by ID |
| DELETE | `/expenses/:id` | Delete an expense by ID |

### Income

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/income` | Retrieve all income |
| POST | `/income` | Add new income |
| PUT | `/income/:id` | Update existing income by ID |
| DELETE | `/income/:id` | Delete income by ID |

## Getting Started

### Prerequisites

Before running the project, make sure you have the following installed:

- Node.js
- npm
- A Firebase project with Cloud Firestore enabled
- Thunder Client or another API testing tool

### Installation

1. Clone the repository:

```bash
git clone https://github.com/TemitayoObasa/simple-rest-api
```

2. Navigate to the project directory:

```bash
cd "Simple Rest API"
```

3. Install the project dependencies:

```bash
npm install
```

### Firebase Configuration

This project uses the **Firebase Admin SDK** to connect to Cloud Firestore.

Create a Firebase project and enable Cloud Firestore.

For local development, Firebase credentials are stored in:

```text
serviceAccountKey.json
```

The credentials file contains sensitive information and **must not be uploaded to GitHub**.

### Environment Variables

The project also includes a `.env` file for environment configuration.

Example:

```env
PORT=3000
```

Sensitive credentials should never be committed to the repository.

### Running the Application

Start the server using:

```bash
node server.js
```

The API will be available at:

```text
http://localhost:3000
```

You should see:

```text
Server is running on http://localhost:3000
```

## API Usage

The API can be tested using **Thunder Client** or another REST API testing tool.

### Example: Create a User

**POST**

```text
http://localhost:3000/users
```

JSON body:

```json
{
  "name": "John Doe",
  "email": "john@example.com"
}
```

### Example: Create an Expense

**POST**

```text
http://localhost:3000/expenses
```

JSON body:

```json
{
  "description": "Groceries",
  "amount": 50
}
```

### Example: Create Income

**POST**

```text
http://localhost:3000/income
```

JSON body:

```json
{
  "source": "Salary",
  "amount": 2500
}
```

### Example: Retrieve Data

Use a GET request:

```text
GET http://localhost:3000/users
```

```text
GET http://localhost:3000/expenses
```

```text
GET http://localhost:3000/income
```

### Example: Update Data

Use the document ID returned when the item is created.

**PUT**

```text
http://localhost:3000/expenses/DOCUMENT_ID
```

JSON body:

```json
{
  "amount": 25
}
```

Replace `DOCUMENT_ID` with the actual Firestore document ID.

### Example: Delete Data

**DELETE**

```text
http://localhost:3000/expenses/DOCUMENT_ID
```

Replace `DOCUMENT_ID` with the actual Firestore document ID.

## Error Handling

The API uses `try...catch` blocks to handle errors that may occur during database operations.

When an error occurs, the API logs the error and returns an appropriate HTTP status code and error message.

For example:

```text
500 - Error getting users
500 - Error creating expense
500 - Error updating income
500 - Error deleting user
```

## Project Structure

```text
Simple Rest API/
│
├── controllers/
├── routes/
├── .gitignore
├── firebase.js
├── package.json
├── package-lock.json
├── README.md
└── server.js
```

### Important Files

- `server.js` — Main Express server and API configuration.
- `firebase.js` — Firebase Admin SDK and Firestore connection.
- `routes/` — API route definitions.
- `controllers/` — Business logic for users, expenses, and income.
- `.env` — Local environment configuration.
- `.gitignore` — Prevents sensitive and unnecessary files from being committed.

## Security

The following files contain sensitive information or generated dependencies and should not be committed to GitHub:

```text
.env
serviceAccountKey.json
node_modules/
```

These files are included in `.gitignore`.

Never share Firebase private keys or service account credentials publicly.

## Dependencies

The project dependencies can be installed with:

```bash
npm install
```

The main dependencies include:

- Express.js
- Firebase Admin SDK
- dotenv

## Testing

The API was tested using Thunder Client.

The following operations were tested:

- Creating users, expenses, and income
- Retrieving users, expenses, and income
- Updating users, expenses, and income
- Deleting users, expenses, and income

## Author

**Temitayo Obasa**