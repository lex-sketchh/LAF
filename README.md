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

TEAM & ROLES
Ronilo Omac Project Manager / System Analyst
Cesar Orillan UI/UX Designer / Frontend Developer
Axell Laag Backend Developer / Database Administrator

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

Project Structure
- index.html        - Main user interface (Landing page, Workspace, Modals)
- styles.css        - Application styling, color palette, and responsive layout
- app.js            - Frontend logic, search/filtering, view switching, and API requests
- server.js         - Node.js/Express backend server and PostgreSQL REST API endpoints
- package.json      - Project metadata and npm dependencies
- package-lock.json - Locked dependency versions
- .env              - Local environment variables (excluded from public repo)
- README.md         - Project overview, setup, and run documentation

