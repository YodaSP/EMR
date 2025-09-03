# iHQ EMR - Electronic Medical Records System

A comprehensive Electronic Medical Records (EMR) system built with React, Express.js, and MongoDB Atlas. This system allows patients to manage their health records and doctors to provide better healthcare services.

## 🚀 Features

### For Patients
- **User Registration & Authentication** - Secure signup/login with Google OAuth support
- **Patient Dashboard** - Overview of appointments, medical records, and health statistics
- **Appointment Booking** - Find and book appointments with verified doctors
- **Medical Records Access** - View and manage personal medical history
- **Profile Management** - Update personal information and emergency contacts

### For Doctors
- **Doctor Registration** - Professional registration with license verification
- **Doctor Dashboard** - Manage patients, appointments, and medical records
- **Patient Management** - Access patient information and medical history
- **Medical Record Creation** - Create and update patient medical records
- **Appointment Management** - View and manage patient appointments
- **Prescription Management** - Create and manage prescriptions

### System Features
- **Secure Authentication** - JWT-based authentication with role-based access
- **Real-time Data** - MongoDB Atlas for reliable data storage
- **Responsive Design** - Modern UI with Tailwind CSS
- **Google OAuth Integration** - Easy login with Google accounts
- **File Upload Support** - For medical documents and images
- **Search & Filter** - Find doctors and medical records efficiently

## 🛠️ Tech Stack

### Frontend
- **React 19** - Modern React with hooks
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **Google OAuth** - Authentication integration

### Backend
- **Express.js** - Node.js web framework
- **MongoDB** - NoSQL database with Mongoose ODM
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing
- **Multer** - File upload handling
- **CORS** - Cross-origin resource sharing

### Database
- **MongoDB Atlas** - Cloud-hosted MongoDB database

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **MongoDB Atlas account** (free tier available)

## 🔧 Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd emr-app
```

### 2. Install Dependencies
```bash
# Install root dependencies
npm install

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 3. MongoDB Atlas Setup

#### Step 1: Create MongoDB Atlas Account
1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Sign up for a free account
3. Create a new cluster (choose the free M0 tier)

#### Step 2: Configure Database Access
1. In your Atlas dashboard, go to "Database Access"
2. Click "Add New Database User"
3. Create a user with read/write permissions
4. Note down the username and password

#### Step 3: Configure Network Access
1. Go to "Network Access" in your Atlas dashboard
2. Click "Add IP Address"
3. Add your current IP address or use `0.0.0.0/0` for development (not recommended for production)

#### Step 4: Get Connection String
1. Go to "Clusters" and click "Connect"
2. Choose "Connect your application"
3. Copy the connection string
4. Replace `<password>` with your database user password
5. Replace `<dbname>` with your database name (e.g., `EMR_Backend`)

### 4. Environment Configuration

#### Backend Environment Variables
Create a `.env` file in the `backend` directory:

```env
# MongoDB Atlas Connection
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/EMR_Backend?retryWrites=true&w=majority&appName=Cluster0

# JWT Secret (generate a strong secret key)
JWT_SECRET=your_super_secret_jwt_key_here_make_it_long_and_random

# Google OAuth (Optional - for Google login)
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

# Email Configuration (Optional - for notifications)
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password

# Server Configuration
PORT=5000
NODE_ENV=development
```

#### Frontend Environment Variables
Create a `.env` file in the `frontend` directory:

```env
# Google OAuth Client ID (same as backend)
REACT_APP_GOOGLE_CLIENT_ID=your_google_client_id
```

### 5. Google OAuth Setup (Optional)

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable Google+ API
4. Go to "Credentials" and create OAuth 2.0 Client ID
5. Add authorized redirect URIs:
   - `http://localhost:3000` (for development)
   - `http://localhost:5000` (for backend)
6. Copy the Client ID and Client Secret to your environment variables

## 🚀 Running the Application

### Development Mode
```bash
# From the root directory, run both frontend and backend
npm run dev
```

This will start:
- Backend server on `http://localhost:5000`
- Frontend development server on `http://localhost:3000`

### Individual Services
```bash
# Backend only
cd backend
npm run dev

# Frontend only
cd frontend
npm start
```

## 📁 Project Structure

```
emr-app/
├── backend/
│   ├── controllers/          # Route controllers
│   ├── middleware/          # Authentication middleware
│   ├── models/             # MongoDB models
│   ├── routes/             # API routes
│   ├── uploads/            # File uploads directory
│   ├── server.js           # Main server file
│   └── package.json
├── frontend/
│   ├── public/             # Static files
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── context/        # React context
│   │   ├── App.js          # Main App component
│   │   └── index.js        # Entry point
│   └── package.json
├── package.json            # Root package.json
└── README.md
```

## 🔐 API Endpoints

### Authentication
- `POST /api/auth/register/patient` - Patient registration
- `POST /api/auth/register/doctor` - Doctor registration
- `POST /api/auth/login` - User login
- `POST /api/auth/google-login` - Google OAuth login
- `GET /api/auth/me` - Get current user

### Patients
- `GET /api/patients/profile/:id` - Get patient profile
- `PUT /api/patients/profile` - Update patient profile
- `GET /api/patients/appointments` - Get patient appointments
- `GET /api/patients/medical-records` - Get patient medical records
- `GET /api/patients/stats` - Get patient statistics

### Doctors
- `GET /api/doctors/profile/:id` - Get doctor profile
- `PUT /api/doctors/profile` - Update doctor profile
- `GET /api/doctors/appointments` - Get doctor appointments
- `GET /api/doctors/patients` - Get doctor's patients
- `GET /api/doctors/search` - Search doctors
- `GET /api/doctors/:doctorId/available-slots` - Get available time slots

### Appointments
- `POST /api/appointments/book` - Book appointment
- `GET /api/appointments` - Get appointments
- `GET /api/appointments/:id` - Get single appointment
- `PUT /api/appointments/:id/status` - Update appointment status
- `PUT /api/appointments/:id/cancel` - Cancel appointment
- `PUT /api/appointments/:id/prescription` - Add prescription

### Medical Records
- `POST /api/medical-records` - Create medical record
- `GET /api/medical-records` - Get medical records
- `GET /api/medical-records/:id` - Get single medical record
- `PUT /api/medical-records/:id` - Update medical record
- `PUT /api/medical-records/:id/lab-results` - Add lab results
- `PUT /api/medical-records/:id/imaging-results` - Add imaging results

## 🧪 Testing the Application

### 1. Test Backend Connection
```bash
curl http://localhost:5000/api/test
```

### 2. Test Environment Variables
```bash
curl http://localhost:5000/api/test-env
```

### 3. Register a Test Patient
```bash
curl -X POST http://localhost:5000/api/auth/register/patient \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "John Doe",
    "email": "john@example.com",
    "phone": "1234567890",
    "password": "password123",
    "dateOfBirth": "1990-01-01",
    "gender": "Male",
    "address": {
      "city": "Mumbai",
      "state": "Maharashtra"
    },
    "emergencyContact": {
      "name": "Jane Doe",
      "relationship": "Spouse",
      "phone": "0987654321"
    }
  }'
```

## 🚀 Deployment

### Backend Deployment (Heroku)
1. Create a Heroku app
2. Set environment variables in Heroku dashboard
3. Connect your GitHub repository
4. Deploy the backend

### Frontend Deployment (Netlify/Vercel)
1. Build the frontend: `npm run build`
2. Deploy the `build` folder to your hosting service
3. Set environment variables for production

### MongoDB Atlas Production
1. Create a production cluster
2. Configure network access for your hosting service
3. Update connection string in production environment

## 🔒 Security Considerations

- **JWT Secret**: Use a strong, random JWT secret in production
- **Password Hashing**: Passwords are automatically hashed using bcrypt
- **CORS**: Configure CORS properly for production
- **Rate Limiting**: Consider implementing rate limiting for API endpoints
- **Input Validation**: Validate all user inputs
- **HTTPS**: Use HTTPS in production
- **Database Security**: Use MongoDB Atlas security features

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the API endpoints

## 🎯 Roadmap

- [ ] Real-time notifications
- [ ] Video consultation integration
- [ ] Mobile app development
- [ ] Advanced analytics dashboard
- [ ] Integration with lab systems
- [ ] Multi-language support
- [ ] Advanced search and filtering
- [ ] Automated appointment reminders

---

**Note**: This is a development version. For production use, ensure proper security measures, testing, and compliance with healthcare regulations (HIPAA, etc.).

