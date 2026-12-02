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
