# Lawyer Management System (LMS)

A modern, full-stack web application for managing legal practice operations including clients, cases, hearings, tasks, and documents.

## Features

### 🎨 Modern UI/UX
- Glassmorphic login/register pages with gradient backgrounds
- Clean, professional dashboard
- Responsive design
- Dark sidebar navigation

### 👥 Client Management
- Add, edit, and manage client information
- Client-specific document storage
- Quick search and filtering

### 📋 Case Management
- Create and track legal cases
- Link cases to clients
- Case status workflow (Open/Closed)
- Detailed case views with descriptions

### 📊 Analytics & Insights
- Interactive charts showing monthly trends
- New clients and cases statistics
- 6-month historical data visualization
- Powered by Recharts

### 📅 Hearings & Tasks
- Schedule and manage court hearings
- Create and track tasks with due dates
- Edit and delete functionality
- Dashboard widgets for upcoming items
- **🔔 Automated notifications** for hearings happening tomorrow

### 📄 Document Management
- Upload client documents (PDF, DOC, DOCX, images)
- View documents directly in browser
- Document descriptions and metadata
- Organized by client

### 🔐 Authentication
- Secure JWT-based authentication
- User registration and login
- Protected routes
- Session management

## Tech Stack

### Frontend
- React 18
- React Router v6
- Recharts (for analytics)
- Modern CSS with glassmorphism effects
- Axios for API calls

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT authentication
- Multer (file uploads)

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/tejjaassss/LMS2.git
   cd LMS2
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   ```
   
   Create `.env` file:
   ```env
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   PORT=5000
   ```

3. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   ```

4. **Run the Application**
   
   Terminal 1 (Backend):
   ```bash
   cd backend
   npm run dev
   ```
   
   Terminal 2 (Frontend):
   ```bash
   cd frontend
   npm run dev
   ```

5. **Access the Application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5000

## Usage

1. **Register/Login**: Create an account or login
2. **Add Clients**: Start by adding your clients
3. **Create Cases**: Link cases to clients
4. **Upload Documents**: Attach relevant documents to clients
5. **Schedule Hearings**: Keep track of court dates
6. **Manage Tasks**: Track your to-do items
7. **View Insights**: Monitor your practice growth

## Project Structure

```
LMS2/
├── backend/
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API endpoints
│   ├── middleware/      # Auth middleware
│   ├── uploads/         # Document storage
│   └── server.js        # Entry point
├── frontend/
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── pages/       # Page components
│   │   ├── services/    # API service
│   │   └── styles.css   # Global styles
│   └── index.html
└── README.md
```

## Screenshots

### Login Page
Modern glassmorphic design with gradient background

### Dashboard
Clean overview of practice statistics

### Insights
Interactive charts showing growth trends

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the MIT License.

## Author

Tejas Natekar
- GitHub: [@tejjaassss](https://github.com/tejjaassss)

## Acknowledgments

- Built with React and Express
- Charts powered by Recharts
- Icons and design inspiration from modern web design trends
