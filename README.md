# Akluj City Project — Frontend

## About the Project

Akluj City Project is an Angular-based web application designed to provide information about Akluj city. It offers users a convenient way to explore local education, restaurants, tourist attractions, galleries, and other city-related information through a user-friendly interface.

The frontend communicates with backend REST APIs to support application functionality.

## Features

- User registration and login
- Home page with city-related information
- Education and institution details
- Restaurant information
- Tourist attractions
- Gallery and image content
- About Us and Contact Us pages
- User dashboard and admin panel, where implemented
- Angular routing and route guards
- REST API integration
- Responsive user interface

## Technologies Used

- Angular
- TypeScript
- HTML5
- CSS3 / SCSS
- Angular Material
- Angular Router
- RxJS
- HTTP Client
- JWT authentication, if configured

## Prerequisites

Install the following before running the application:

- Node.js and npm
- Angular CLI compatible with the project
- Git
- Visual Studio Code (recommended)
- Running backend API, if the application depends on one

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/97Aditya/akluj-city-frontend.git
```

### 2. Navigate to the Project

```bash
cd <FRONTEND_PROJECT_FOLDER>
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure the Backend API URL

Verify the API base URL in the environment configuration or API service files.

For example:

```typescript
apiUrl = 'http://localhost:8080';
```

Use the actual URL and API prefix configured in your backend.

### 5. Start the Development Server

```bash
ng serve
```

Open your browser at:

http://localhost:4200/

## Available Commands

| Command | Description |
|---|---|
| `npm install` | Installs project dependencies |
| `ng serve` | Starts the development server |
| `ng build` | Builds the application |
| `ng test` | Runs unit tests, if configured |

## Backend Integration

The frontend may require the Akluj City backend to be running for authentication, data retrieval, and other API-dependent features.

Ensure that the backend API URL and CORS configuration are correct.

## Project Structure

```text
src/
├── app/
│   ├── components/
│   ├── services/
│   ├── guards/
│   ├── models/
│   └── app-routing.module.ts
├── assets/
├── environments/
├── index.html
└── styles.scss
```

The structure may vary according to the Angular version and project configuration.

## Author

**Aditya Burade**

Software Developer | Angular | TypeScript | JavaScript

## License

This project is intended for learning and portfolio purposes. Add a license if you intend to distribute it under specific reuse terms.
