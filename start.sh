#!/bin/bash

# Exit on any error
set -e

echo "Building frontend..."
cd frontend
npm run build
cd ..

echo "Starting backend server..."
cd backend
npm start