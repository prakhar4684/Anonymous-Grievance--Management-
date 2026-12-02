# 🛡️ Anonymous Grievance & Complaint Redressal Platform

A full-stack, secure, and privacy-first grievance management platform designed for educational institutions and organizations. Students and members can submit complaints 100% anonymously with multimedia evidence (images, audio clips, videos, and documents). Automated transactional email alerts dispatch directly to designated department coordinators, while administrators can manage multi-institute departments and oversight.

---

## 🚀 Features

- **🔒 100% Anonymous Submissions**: No personal identifier or tracking cookies required from the submitter. Unique tracking codes (e.g., `CMP-XXXX`) are generated for follow-ups.
- **📎 Multimedia Evidence Support**:
  - **Images**: JPG, PNG, WEBP, GIF, SVG, BMP, TIFF
  - **Audio Recordings**: MP3, WAV, M4A, AAC, OGG, WebM, FLAC
  - **Videos**: MP4, MOV, WebM, MKV, AVI, 3GP
  - **Documents**: PDF, TXT, DOCX
- **📧 Automated Coordinator Email Notifications**: Real-time transactional emails sent via Brevo (Sendinblue) with rich HTML templates, status badges, and Base64-encoded media attachments.
- **🏢 Multi-Institute & Department Management (Admin)**:
  - Register and login as an administrator.
  - Create and configure multiple institutes and departments.
  - Delete departments with safety confirmation.
- **🎯 Coordinator Portal**:
  - Search by assigned coordinator email.
  - View incoming complaints with multimedia preview modals (image viewer, custom audio player, video playback).
  - Update complaint status (`Pending` ➔ `In Progress` ➔ `Resolved`).
- **📊 Public Transparency Dashboard**:
  - Overview of resolved vs. pending grievances across all departments.

---

## 🛠️ Tech Stack

### Frontend
- **React 18** with **Vite**
- **Tailwind CSS** (Custom theme & responsive components)
- **Lucide React** (Icons)
- **Axios** (API communication with request/response interceptors)
- **React Router DOM v6** (SPA routing and protected routes)

### Backend
- **Node.js** & **Express.js**
- **MongoDB Atlas** with **Mongoose** ORM
- **Multer** (Multipart file upload processing)
- **@getbrevo/brevo** (Transactional email delivery)
- **JWT & bcryptjs** (Admin authentication & security)
- **CORS** & **Dotenv**

---

## 📁 Repository Structure

```
complaint/
├── backend/
│   ├── config/             # Database connection setup
│   ├── controllers/        # Request handlers (admin, complaint, coordinator, org, page)
│   ├── middleware/         # Auth verification & Multer file filter
│   ├── models/             # Mongoose schemas (Admin, Complaint, Organization, Page)
│   ├── routes/             # Express API route definitions
│   ├── utils/              # Email dispatchers and helper utilities
│   ├── .env.example        # Backend environment template
│   ├── package.json        # Backend dependencies & scripts
│   └── server.js           # Server entry point
│
├── frontendForComplaint/
│   ├── src/
│   │   ├── components/     # Reusable UI components & modals
│   │   ├── context/        # Auth & Toast context providers
│   │   ├── hooks/          # Custom hooks (useComplaints, useOrganizations, etc.)
│   │   ├── pages/          # Application views (Home, Submit, Admin, Coordinator)
│   │   ├── routes/         # Router configuration & Protected routes
│   │   ├── services/       # Axios API client & endpoint definitions
│   │   └── utils/          # Formatting helpers & constants
│   ├── .env.example        # Frontend environment template
│   ├── index.html          # HTML entry point
│   ├── package.json        # Frontend dependencies & scripts
│   ├── tailwind.config.js  # Tailwind theme configuration
│   └── vite.config.js      # Vite build configuration
│
├── .gitignore              # Root Git ignore rules
└── README.md               # Project documentation
```

---

## ⚙️ Installation & Setup

### Prerequisites
- [Node.js](https://nodejs.org/) (v18.x or higher)
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account (or local MongoDB)
- [Brevo](https://www.brevo.com/) account for transactional emails (API key & verified sender email)

---

### 1. Clone the Repository
```bash
git clone https://github.com/<your-username>/<your-repo-name>.git
cd complaint
```

---

### 2. Backend Setup
1. Navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create your `.env` file from the template:
   ```bash
   cp .env.example .env
   ```
4. Fill in the environment variables in `backend/.env`:
   ```env
   PORT=5000
   MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/complaints?retryWrites=true&w=majority
   JWT_SECRET=your_super_secret_jwt_key
   BREVO_API_KEY=your_brevo_api_key
   BREVO_SENDER_EMAIL=your_verified_sender@example.com
   BREVO_SENDER_NAME="Grievance Platform"
   ```
5. Start the backend server:
   ```bash
   # Development mode with nodemon
   npm run dev

   # Or standard start
   npm start
   ```
   *Backend will run on [http://localhost:5000](http://localhost:5000).*

---

### 3. Frontend Setup
1. Open a new terminal and navigate to the `frontendForComplaint` folder:
   ```bash
   cd frontendForComplaint
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create your `.env` file from the template:
   ```bash
   cp .env.example .env
   ```
4. Ensure `VITE_API_BASE_URL` points to your backend:
   ```env
   VITE_API_BASE_URL=http://localhost:5000/api
   ```
5. Start the Vite development server:
   ```bash
   npm run dev
   ```
   *Frontend will run on [http://localhost:3000](http://localhost:3000).*

---

## 📡 API Endpoints Reference

### 🔐 Admin Authentication
| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `POST` | `/api/admin/register` | Register new admin | No |
| `POST` | `/api/admin/login` | Login admin & retrieve JWT | No |
| `GET` | `/api/admin/profile` | Get current admin details | Yes (Bearer Token) |

### 🏢 Organizations & Departments
| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `POST` | `/api/organizations/create` | Create an institute/organization | Yes (Bearer Token) |
| `GET` | `/api/organizations` | List all organizations | No |
| `GET` | `/api/organizations/:id` | Get organization details | No |
| `POST` | `/api/pages/create` | Add department to organization | Yes (Bearer Token) |
| `GET` | `/api/pages` | Get departments (by `?organizationId=...`) | No |
| `DELETE` | `/api/pages/:pageId` | Delete a department | Yes (Bearer Token) |

### 📝 Complaints
| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `POST` | `/api/complaints/create` | Submit anonymous complaint (multipart) | No |
| `GET` | `/api/complaints/:id` | Get single complaint by ID | No |
| `GET` | `/api/coordinator/:email` | Get grievances for assigned coordinator | No |
| `PATCH` | `/api/coordinator/status/:complaintId` | Update complaint status | No |

---

## 🔒 Security & Privacy Best Practices

- **Zero IP / PII Logging**: Submissions do not attach IP addresses, email, or device fingerprints to complaint records.
- **Sanitized Uploads**: Multer discards files immediately after email Base64 serialization, keeping the server storage clean.
- **Environment Isolation**: All sensitive credentials (`MONGO_URI`, `JWT_SECRET`, `BREVO_API_KEY`) are kept in `.env` files which are excluded from Git.

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
