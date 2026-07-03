# QuickRide - Ride Booking Platform

QuickRide is a full-stack ride-booking demo with separate Rider and Driver web apps.

## Tech Stack

- Backend: Node.js, Express, Socket.IO, MongoDB, Mongoose
- Frontend: React, Vite, CSS, Leaflet maps
- Auth: JWT with hashed passwords

## Project Structure

- `backend/` - API and Socket.IO server on port `5000`
- `rider-app/` - Rider app on port `5173`
- `driver-app/` - Driver app on port `5174`

## Environment

Create `backend/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/quickride
JWT_SECRET=replace-this-with-a-strong-secret
RAZORPAY_KEY_ID=rzp_test_your_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

Optional frontend `.env` files:

```env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

## Run Locally

On Windows PowerShell, use `npm.cmd` if plain `npm` is blocked by the execution policy.

You can start all three services from the project root:

```bat
start-quickride.cmd
```

Install dependencies in each app:

```bash
cd backend
npm install
npm.cmd start
```

```bash
cd rider-app
npm install
npm.cmd run dev
```

```bash
cd driver-app
npm install
npm.cmd run dev
```

## Features

- Rider and driver signup/login
- Driver online/offline availability
- Rider booking with pickup and destination
- Fare and distance calculation
- Online payment through Razorpay checkout, with backend signature and fare verification
- Driver incoming ride requests
- Ride accept, reject, start, complete, and cancel flows
- Realtime ride updates with Socket.IO
- Live driver location updates
- Rider ride history and driver rating

## Notes

- MongoDB must be running before starting the backend.
- Rider app runs at `http://localhost:5173`.
- Driver app runs at `http://localhost:5174`.
- Backend runs at `http://localhost:5000`.
