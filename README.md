# Multi-Form & Workflow Automation System

A professional, queue-based browser automation system built with **Playwright**, **Node.js**, and **React**.
This system automates the submission of complex web forms, effectively handling required field validation, file uploads, and iframe detections.

## 🚀 Key Features

*   **Queue-Based Execution**: Processes tasks one by one to ensure stability.
*   **Smart Form Filling**: Automatically detects fields by name, ID, or label.
*   **Required Field Validation**: Scans form DOM for required fields (including custom classes like `.required` or `.icon_required`) and prevents submission if data is missing.
*   **File Upload Support**:
    *   **UI Upload**: Select files directly from the "Add Task" frontend.
    *   **Smart Mapping**: Automatically detects file input fields and uploads the attachment without needing manual JSON configuration.
*   **Fault Tolerance**: Tracks task status (`PENDING`, `PROCESSING`, `COMPLETED`, `FAILED`) and handles timeouts or errors gracefully.
*   **Iframe Support**: Automatically detects and switches context to iframes (e.g., Formsite embeds).

## 🛠️ Technology Stack

*   **Frontend**: React, Vite
*   **Backend**: Node.js, Express, Multer (File Handling)
*   **Automation**: Playwright
*   **Database**: PostgreSQL (for persistent task tracking)

## 📂 Project Structure

```bash
multi-form-automation/
├── backend/
│   ├── src/
│   │   ├── automation/   # Playwright logic (runner)
│   │   ├── controllers/  # API controllers
│   │   ├── models/       # Database models
│   │   ├── queue/        # Task processing queue
│   │   ├── routes/       # API routes
│   │   └── server.js     # Entry point
│   ├── uploads/          # Temp storage for uploaded files
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── pages/        # UI Pages (AddForm, FormList)
│   │   └── services/     # API integration
│   └── package.json
└── README.md
```

## ⚡ Setup & Running

### 1. Backend
```bash
cd backend
npm install
npm start
# Server runs on http://localhost:5000
```

### 2. Frontend
```bash
cd frontend
npm install
npm run dev
# App runs on http://localhost:5173
```

## 📝 Usage

1.  Open the Web UI.
2.  **Add Automation Task**:
    *   **Form Name**: Give it a friendly name.
    *   **Form URL**: The target URL of the form to automate.
    *   **Payload**: JSON data mapping field IDs/names to values.
        ```json
        {
          "data": {
            "firstname": "John",
            "lastname": "Doe"
          }
        }
        ```
    *   **Attachment**: (Optional) Upload a file to be used in the form.
3.  **Monitor**: Watch the logs in the backend terminal or the UI dashboard (planned).

## 🧪 Testing

*   **Validation Test**: Submit a payload missing a required field. The task will fail with `Validation Failed`.
*   **Upload Test**: Upload a file via the UI. The runner will automatically upload it to any `input[type="file"]` found on the form.
