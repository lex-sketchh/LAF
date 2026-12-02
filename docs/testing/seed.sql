BEGIN;

DELETE FROM claims WHERE claim_id LIKE 'CLM-TEST-%';
DELETE FROM item_reports WHERE report_id LIKE 'REP-TEST-%';
DELETE FROM users WHERE email IN (
  'student.test@carsu.edu.ph',
  'security.test@carsu.edu.ph',
  'admin.test@carsu.edu.ph'
);

INSERT INTO users (user_id, full_name, univ_id, email, mobile, role, password_hash, active)
VALUES
  ('USR-TEST-STU-01', 'Juan Dela Cruz', '2024-00001', 'student.test@carsu.edu.ph', '09171110001', 'Student', 'TestPass123!', true),
  ('USR-TEST-SEC-01', 'Guard Pedro Reyes', 'SEC-001', 'security.test@carsu.edu.ph', '09171110002', 'Security Personnel', 'TestPass123!', true),
  ('USR-TEST-ADM-01', 'Admin Maria Santos', 'ADM-001', 'admin.test@carsu.edu.ph', '09171110003', 'Administrator', 'TestPass123!', true);

INSERT INTO item_reports (
  report_id, type, name, category, description, location, date, custody_location, status, reporter_id, image_url, created_at
)
VALUES
  ('REP-TEST-001', 'Lost', 'Scientific Calculator', 'Electronics', 'Casio fx-991ES Plus with name sticker on back', 'Main Library 2nd Floor', '2026-11-20', '', 'Open', 'USR-TEST-STU-01', NULL, NOW() - INTERVAL '12 days'),
  ('REP-TEST-002', 'Lost', 'Blue Insulated Tumbler', 'Personal Items', '500ml stainless tumbler with minor dent at base', 'CCIS Building Room 204', '2026-11-21', '', 'Open', 'USR-TEST-STU-01', NULL, NOW() - INTERVAL '11 days'),
  ('REP-TEST-003', 'Lost', 'Student ID Lanyard', 'IDs & Documents', 'Caraga State University lanyard with ID and dorm key', 'Student Center', '2026-11-22', '', 'Claim Pending', 'USR-TEST-STU-01', NULL, NOW() - INTERVAL '10 days'),
  ('REP-TEST-004', 'Lost', 'Black Umbrella', 'Accessories', 'Foldable black umbrella left near entrance', 'Main Gate Guardhouse', '2026-11-23', '', 'Open', 'USR-TEST-STU-01', NULL, NOW() - INTERVAL '9 days'),
  ('REP-TEST-005', 'Lost', 'USB Flash Drive 64GB', 'Electronics', 'Silver metal 64GB flash drive with small key ring', 'Computer Lab 1', '2026-11-24', '', 'Returned', 'USR-TEST-STU-01', NULL, NOW() - INTERVAL '8 days'),
  ('REP-TEST-006', 'Lost', 'Notebook with Lecture Notes', 'Books & Notes', 'Spiral notebook containing IS and SE notes', 'Engineering Hall 102', '2026-11-25', '', 'Open', 'USR-TEST-STU-01', NULL, NOW() - INTERVAL '7 days'),
  ('REP-TEST-007', 'Found', 'Brown Leather Wallet', 'Personal Items', 'Bi-fold brown wallet found on bench', 'Main Gate Guardhouse', '2026-11-20', 'Main Gate Security Desk', 'Open', 'USR-TEST-SEC-01', NULL, NOW() - INTERVAL '6 days'),
  ('REP-TEST-008', 'Found', 'Wireless Earbuds Case', 'Electronics', 'White charging case found near study tables', 'University Library', '2026-11-21', 'Security Office - Admin Bldg', 'Claim Pending', 'USR-TEST-SEC-01', NULL, NOW() - INTERVAL '5 days'),
  ('REP-TEST-009', 'Found', 'Brass Key with Tag', 'Keys', 'Single brass key with red plastic tag', 'Gymnasium Bleachers', '2026-11-22', 'Main Gate Security Desk', 'Open', 'USR-TEST-SEC-01', NULL, NOW() - INTERVAL '4 days'),
  ('REP-TEST-010', 'Found', 'Eyeglasses in Hard Case', 'Accessories', 'Tortoiseshell frames inside gray zipper case', 'Science Building Lobby', '2026-11-23', 'Security Office - Admin Bldg', 'Returned', 'USR-TEST-SEC-01', NULL, NOW() - INTERVAL '3 days'),
  ('REP-TEST-011', 'Found', 'Green Backpack', 'Bags', 'Medium green canvas backpack found after class', 'CCIS Lobby', '2026-11-24', 'Main Gate Security Desk', 'Open', 'USR-TEST-ADM-01', NULL, NOW() - INTERVAL '2 days'),
  ('REP-TEST-012', 'Found', 'Flashlight', 'Electronics', 'Compact LED flashlight found on walkway', 'Canteen Area', '2026-11-25', 'Security Office - Admin Bldg', 'Open', 'USR-TEST-ADM-01', NULL, NOW() - INTERVAL '1 day');

INSERT INTO claims (claim_id, report_id, claimant_id, proof_description, status, created_at)
VALUES
  ('CLM-TEST-001', 'REP-TEST-008', 'USR-TEST-STU-01', 'Case has a small scratch on the hinge and was paired with my phone.', 'Pending', NOW() - INTERVAL '4 days'),
  ('CLM-TEST-002', 'REP-TEST-010', 'USR-TEST-STU-01', 'Prescription lenses with slight smudge on left corner and gray case.', 'Approved', NOW() - INTERVAL '2 days');

COMMIT;
