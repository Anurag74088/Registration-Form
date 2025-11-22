# User Management System

A full-stack web application built with React.js, Node.js, Express.js, and MongoDB for user registration, authentication, and management.

## 🧩 Technology Stack

- **Frontend:** React.js (Vite) + Tailwind CSS
- **Backend:** Node.js + Express.js
- **Database:** MongoDB (Mongoose)
- **Authentication:** Email + Password login and Email OTP verification
- **UI Design:** Clean, modern interface with theme colors

## 🎨 Theme Colors

- Primary: `#0052cc`
- Accent: `#00c2a8`
- Background: `#f6f8fb`

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Setup

1. Install dependencies for both frontend and backend:
   ```bash
   cd backend && npm install && cd ../frontend && npm install && cd ..
   ```

2. Create a `.env` file in the backend directory with the following variables:
   ```env
   PORT=5000
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   EMAIL_HOST=smtp.your-email-provider.com
   EMAIL_PORT=587
   EMAIL_USER=your_email@example.com
   EMAIL_PASS=your_email_app_password
   ```

### Running the Application

#### Development Mode
Run both frontend and backend in development mode:
```bash
./dev.sh
```

#### Production Mode
Build and start the application in production mode:
```bash
./start.sh
```

Alternatively, you can run them separately:

**Backend:**
```bash
cd backend
npm run dev  # Development mode
# or
npm start    # Production mode
```

**Frontend:**
```bash
cd frontend
npm run dev     # Development mode
# or
npm run build   # Build for production
```

## 📁 Project Structure

```
.
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── utils/
│   ├── server.js
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── tailwind.config.js
├── dev.sh       # Development script
└── start.sh     # Production script
```

## 🧠 Core Features

### Registration Page (`/register`)
- Complete user registration form with validation
- OTP generation and email sending
- Redirects to OTP verification page after registration

### OTP Verification Page (`/verify-otp`)
- Email and OTP input validation
- OTP verification with 5-minute expiry
- Resend OTP functionality

### Login Page (`/login`)
- Email and password authentication
- JWT token generation and storage
- Redirects to dashboard on successful login

### Dashboard Page (`/dashboard`)
- Protected route accessible only after login
- Displays user profile information
- Logout functionality

## 🗄️ Database Structure

**User Model**
```js
{
  firstName: String,
  lastName: String,
  fatherName: String,
  email: String,
  password: String,
  mobile: String,
  dob: String,
  gender: String,
  currentAddress: String,
  permanentAddress: String,
  state: String,
  country: String,
  otp: String,
  otpExpires: Date,
  verified: Boolean,
  createdAt: { type: Date, default: Date.now }
}
```

## 🛠️ Development

### Available Scripts

**Backend:**
- `npm run dev` - Start development server with nodemon
- `npm start` - Start production server
- `npm run build` - Build frontend for production

**Frontend:**
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Scripts in Root Directory
- `./dev.sh` - Run both frontend and backend in development mode
- `./start.sh` - Build frontend and start backend in production mode

## 📧 Email Configuration

For email functionality, configure the following environment variables:
- `EMAIL_HOST`: SMTP server (e.g., smtp.gmail.com)
- `EMAIL_PORT`: SMTP port (e.g., 587)
- `EMAIL_USER`: Your email address
- `EMAIL_PASS`: Your email app password (not regular password)

## 🔐 Security

- Passwords are hashed using bcrypt
- JWT tokens for authentication
- OTP verification for email validation
- Helmet.js for HTTP header security
- CORS enabled for cross-origin requests