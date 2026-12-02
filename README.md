   HANAP — CSU Lost & Found Management System

HANAP is a centralized web application built for Caraga State University (CSU) students, faculty, and staff to report lost items, log found belongings, and safely verify ownership claims through CSU Security Personnel and OCSS. It replaces scattered lost-and-found posts with one organized, privacy-protected directory where personal contact information stays hidden from public listings.


Setup
1. Prerequisites:
   - Node.js (v18 or higher)
   - PostgreSQL database (local or cloud-hosted via Supabase)
   - Modern web browser

2. Clone the Repository:
   git clone <your-repository-url>
   cd <repository-folder>

3. Install Dependencies:
   npm install

4. Environment Configuration:
   Create a .env file in the root folder and add your database connection details (do not commit real passwords to Git):
   PORT=5000
   DATABASE_URL=postgresql://<username>:<password>@<host>:5432/<database>

Run Instructions
1. Start the Backend Server:
   node server.js
   (You should see: "HANAP Backend server running on port 5000" and "Successfully connected to PostgreSQL database!")

2. Launch the Frontend:
   Open index.html in your web browser (or serve it locally using an extension like VS Code Live Server).

3. Demo Login Accounts (for testing):
   - Student: jane.rivera@carsu.edu.ph | Password: Password123
   - Security Personnel: security@carsu.edu.ph | Password: Password123
   - Administrator: admin@carsu.edu.ph | Password: Password123

