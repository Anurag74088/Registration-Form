#!/bin/bash

# Start backend server in the background
echo "Starting backend server..."
cd backend
npm run dev &
BACKEND_PID=$!
cd ..

# Start frontend development server
echo "Starting frontend development server..."
cd frontend
npm run dev

# Kill backend process when frontend is stopped
trap "kill $BACKEND_PID" EXIT