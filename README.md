# Instagram UI Clone

A responsive Instagram web application built with **React**, **Vite**, **Bootstrap**, **React Router**, and **json-server** to practice frontend state management and REST API CRUD operations.

## Features
- **Feed & Posts:** Loads user posts, captions, likes, and comments from a local REST API.
- **Dynamic Stories:** Clickable story viewer with dynamic React Router routes and fallback error handling.
- **Profile Management:** Live profile editing using controlled form state.
- **Follow / Unfollow Sync:** Bidirectional follow state synced across Home Suggestions and Profile pages via API calls.

## Tech Stack
- React.js (Hooks, React Router)
- Vite
- Bootstrap 5 & Bootstrap Icons
- Axios
- json-server (Mock REST Backend)

## Run Locally
1. Clone the repository: `git clone https://github.com/Akash03-wr/insta-ui-clone.git`
2. Open the folder: `cd instagram-ui-clone`
3. Install dependencies: `npm install`
4. Start the mock backend: `npx json-server --watch db/db.json --port 3000`
5. In a second terminal, start the React app: `npm run dev`
