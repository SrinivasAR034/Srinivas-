# Netflix Clone

A high-quality, responsive Netflix-style web application built with React, Tailwind CSS, and the OMDb API.

## Features

- **Authentication**: Sign up and Sign in functionality using local storage (mock backend).
- **Responsive Design**: Fully responsive UI that works on mobile, tablet, and desktop.
- **Movie Browsing**: Dashboard with featured content and movie grids.
- **Search**: Real-time search with debouncing to find movies by title.
- **Movie Details**: Comprehensive details page including plot, cast, and ratings.
- **Protected Routes**: Secure navigation ensuring only authenticated users can access content.

## Tech Stack

- **Frontend**: React (Vite)
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **State Management**: React Context API
- **Icons**: Lucide React
- **Build Tool**: Vite

## Getting Started

### Prerequisites

- Node.js installed on your machine.
- An OMDb API Key (optional, a demo key is included).

### Installation

1.  Clone the repository or navigate to the project directory.
2.  Install dependencies:

    ```bash
    npm install
    ```

3.  Start the development server:

    ```bash
    npm run dev
    ```

4.  Open your browser and navigate to `http://localhost:5173`.

## Usage

1.  **Sign Up**: Create a new account with your email and name.
2.  **Login**: Use your credentials to log in.
3.  **Explore**: Browse the dashboard or search for your favorite movies.
4.  **View Details**: Click on any movie poster to see full details.

## API Key

This project uses the OMDb API. A demo key is provided in `src/context/MovieContext.jsx`. For production or heavy usage, please replace it with your own key from [omdbapi.com](https://www.omdbapi.com/apikey.aspx).

```javascript
const API_KEY = 'YOUR_API_KEY';
```

## License

MIT
