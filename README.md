# 📄 Secure & Share Govt Documents

A secure, responsive web application to store, manage, and share government documents digitally.  
Includes OTP-based login, public sharing, 3D document viewing, and more.

---

## 🚀 Features

- **OTP Authentication**: Firebase Phone Auth with reCAPTCHA for secure login.
- **Document Upload**: Store multiple documents (images) in Firebase + Cloudinary.
- **3D Document View**: Render documents as 3D planes using Three.js.
- **Public Sharing**: Share selected documents publicly via unique links.
- **Data Management**: Tenstack Query for efficient and reactive Firestore data handling.
- **Light/Dark Theme**: Switch between light and dark modes.
- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop.
- **Logging**: Track user actions for security and transparency.

---

## 🛠️ Tech Stack

- **Frontend**: React + Vite + TailwindCSS
- **Backend**: Firebase (Auth, Firestore, Storage)
- **Image Storage**: Cloudinary
- **Data Fetching**: Tenstack Query (React Query)
- **3D Rendering**: Three.js + React Three Fiber
- **Auth**: Firebase Phone (OTP) Authentication

---

## 📂 Project Structure (frontend)
```
src/
 ├── api/          # APIs
 ├── components/   # UI components
 ├── config/       # Config files
 ├── pages/        # Pages & views
 ├── routes/       # Private route
 ├── hooks/        # Custom hooks
 ├── utils/        # Helper functions
 ├── App.jsx
 ├── index.css
 └── main.jsx
```

---

## 🔑 Environment Variables
Create a `.env` file with:
```
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_BACKEND_API_URL=your_backend_api_url
```

---

## 📄 How to Run
- Frontend :
1. Clone the repo
   ```bash
   git clone https://github.com/psathul073/digi-docs.git
   cd Client
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Add your Firebase config in `firebase.js`

4. Run the app
   ```bash
   npm run dev
   ```
- Backend :
1. Clone the repo
   ```bash
   git clone https://github.com/psathul073/digi-docs-server.git
   cd Server
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Add your Firebase SDK config in `firebase.js`

4. Run the app
   ```bash
   npm start
   ```

---

## 🔐 Security Rules
- **Firestore**: Users can only read/write their own documents.
- **Public Documents**: Readable by anyone; write access restricted.
- **Storage**: Only owners can upload/delete their files.

---

## 📜 License
This project is licensed under the MIT License.
