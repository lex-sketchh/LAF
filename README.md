HANAP — CSU Lost & Found Management System

1. Overview
HANAP is a centralized web application built for Caraga State University (CSU) students, faculty, and staff. It solves the problem of scattered and unsafe lost-and-found reporting by providing one official portal to report lost items, log found belongings, and verify ownership claims through CSU Security Personnel and OCSS—without exposing personal contact details to the public.
2. Features (Implemented)
- User Registration & Login: Account creation and sign-in restricted to official @carsu.edu.ph emails, supporting Student, Faculty/Staff, Security Personnel, and Administrator roles (FR-002).
- Submit Lost & Found Reports: Users can report lost or found items with descriptions, categories, dates, locations, and custody details while keeping contact info private (FR-003, FR-004).
- Search & Filter Directory: Real-time search by keyword and filters by report type (Lost/Found), category, and active status (FR-005).
- Claim Submission: Users can submit proof of ownership on open found items (FR-008).
- Claim Verification Queue: Security Personnel and Administrators can review, approve, or reject ownership claims and update item statuses.
- Personal Activity Tracking: Users can view and manage their own submitted reports and track approved claims.
- Admin Governance Dashboard: Administrators can view registered users and delete invalid reports.

3. Technologies and Versions
- Frontend: HTML5, CSS3, Vanilla JavaScript
- Backend: Node.js, Express.js (v5.3.0), CORS (v2.8.6), dotenv (v18.0.10)
- Database: PostgreSQL (pg v8.23.1 / Supabase)

4. Installation and Setup:
   
   1. Requirements:
   - Node.js (v18 or higher)
   - PostgreSQL database (local or cloud-hosted like Supabase)
   - Modern web browser
     
   2. Download / Clone:
   git clone <your-repository-url>
   cd <project-folder>

  3. Install Dependencies:
   npm install
  
