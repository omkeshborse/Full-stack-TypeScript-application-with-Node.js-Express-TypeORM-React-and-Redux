# Express & TypeORM API

This is a RESTful API built with Express, TypeScript, and TypeORM. It provides a set of endpoints for managing users, and it's designed to be a starting point for more complex applications.

## Project Structure

The project is divided into a `frontend` and a `backend` directory. The backend is the focus of this README, and its structure is as follows:

```
backend/
├── src/
│   ├── config/             # Database and repository context configuration
│   ├── controllers/        # Express controllers for handling API requests
│   ├── entities/           # TypeORM entities (database models)
│   ├── middleware/         # Custom Express middleware
│   ├── routes/             # Express routes
│   ├── services/           # Business logic
│   ├── types/              # TypeScript type definitions
│   └── index.ts            # Main application entry point
├── .env.example          # Example environment variables
├── .gitignore            # Files to be ignored by Git
├── package.json          # Project dependencies and scripts
└── tsconfig.json         # TypeScript compiler options
```

## Getting Started

### Prerequisites

*   Node.js (v18 or higher)
*   npm
*   A running PostgreSQL database

### Installation & Setup

1.  **Clone the repository:**

    ```bash
    git clone <your-repo-url>
    ```

2.  **Navigate to the backend directory:**

    ```bash
    cd backend
    ```

3.  **Install dependencies:**

    ```bash
    npm install
    ```

4.  **Create a `.env` file:**

    Copy the `.env.example` file to a new file named `.env` and fill in your database credentials.

    ```bash
    cp .env.example .env
    ```

5.  **Start the server:**

    ```bash
    npm run dev
    ```

The server will start on the port specified in your `.env` file (default is 5000).

## API Endpoints

The following endpoints are available for managing users:

*   `GET /api/users` - Get all users
*   `GET /api/users/:id` - Get a single user by ID
*   `POST /api/users` - Create a new user
*   `PUT /api/users/:id` - Update an existing user
*   `DELETE /api/users/:id` - Delete a user

## API Usage (cURL)

Replace `<user-id>` with an actual user ID from your database.

### Get all users

```bash
curl http://localhost:5000/api/users
```

### Get a single user

```bash
curl http://localhost:5000/api/users/<user-id>
```

### Create a new user

```bash
curl -X POST -H "Content-Type: application/json" \
-d '{"name": "John Doe", "email": "john.doe@example.com"}' \
http://localhost:5000/api/users
```

### Update an existing user

```bash
curl -X PUT -H "Content-Type: application/json" \
-d '{"name": "John Smith"}' \
http://localhost:5000/api/users/<user-id>
```

### Delete a user

```bash
curl -X DELETE http://localhost:5000/api/users/<user-id>
```

## Key Features & Design Choices

*   **Modular & Scalable:** The application is designed to be easy to extend. New entities, controllers, and services can be added with minimal boilerplate.
*   **Dependency Injection with Context:** A custom middleware injects a repository context into every request, decoupling the controllers and services from the database layer.
*   **Centralized Error Handling:** A dedicated error handling middleware ensures that all errors are handled consistently.
*   **TypeScript:** The entire codebase is written in TypeScript, providing type safety and improved developer experience.
*   **TypeORM:** A powerful and flexible ORM for working with databases in a type-safe manner.

## Next Steps & Future Improvements

*   **Authentication & Authorization:** Add a robust authentication and authorization layer to secure the API.
*   **Input Validation:** Implement input validation to ensure the integrity of incoming data.
*   **Testing:** Write unit and integration tests to ensure the reliability of the codebase.
