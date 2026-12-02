const express = require("express");
const { Pool } = require("pg");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json({ limit: "5mb" }));

const PORT = process.env.PORT || 5000;

// PostgreSQL Connection Pool Setup (Supports Supabase or Local URL)
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl:
    process.env.DATABASE_URL && process.env.DATABASE_URL.includes("supabase")
      ? { rejectUnauthorized: false }
      : false,
});

pool.connect((err, client, release) => {
  if (err) {
    return console.error(
      "Error acquiring client connection to PostgreSQL:",
      err.stack,
    );
  }
  console.log("Successfully connected to PostgreSQL database!");
  release();
});

// Helper: Get current date (YYYY-MM-DD) in Philippine Time (Asia/Manila)
function getManilaTodayStr() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Manila",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

// --- API Endpoints ---

// 1. Get all reports (Search & Filter - FR-005)
app.get("/api/reports", async (req, res) => {
  try {
    const { rows } = await pool.query(
      "SELECT * FROM item_reports ORDER BY created_at DESC",
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 1.1 Get reports submitted by a specific user (My Activity)
app.get("/api/reports/user/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const { rows } = await pool.query(
      "SELECT * FROM item_reports WHERE reporter_id = $1 ORDER BY created_at DESC",
      [userId],
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 1.2 Get all registered users (Admin Dashboard User Directory)
app.get("/api/users", async (req, res) => {
  try {
    const { rows } = await pool.query(
      "SELECT user_id, full_name, univ_id, email, mobile, role FROM users ORDER BY full_name ASC",
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. Submit new report (FR-003, FR-004)
app.post("/api/reports", async (req, res) => {
  const {
    type,
    name,
    category,
    description,
    location,
    date,
    custodyLocation,
    custody_location,
    reporterId,
    reporter_id,
    photoDataUrl,
    image_url,
  } = req.body;

  const finalCustody = custodyLocation ?? custody_location ?? "";
  const finalReporterId = reporterId ?? reporter_id ?? null;
  const finalImageUrl = photoDataUrl ?? image_url ?? null;

  // DF-03: Reject missing or future report date (Philippine time)
  const dateStr = typeof date === "string" ? date.trim().slice(0, 10) : "";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    return res
      .status(400)
      .json({ error: "A valid report date (YYYY-MM-DD) is required." });
  }
  const todayManila = getManilaTodayStr();
  if (dateStr > todayManila) {
    return res
      .status(400)
      .json({ error: "Report date cannot be in the future." });
  }

  const reportId = `REP-2026-${Math.floor(104 + Math.random() * 895)}`;

  try {
    const query = `
      INSERT INTO item_reports (report_id, type, name, category, description, location, date, custody_location, status, reporter_id, image_url)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 'Open', $9, $10) RETURNING *;
    `;
    const values = [
      reportId,
      type,
      name,
      category,
      description,
      location,
      dateStr,
      finalCustody,
      finalReporterId,
      finalImageUrl,
    ];
    const { rows } = await pool.query(query, values);
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error("Report creation error:", err.message);
    res.status(500).json({ error: err.message });
  }
});

// 2.1 Archive / Close Report Endpoint (DF-05 / FR-014 / BR-008)
app.delete("/api/reports/:reportId", async (req, res) => {
  const { reportId } = req.params;
  try {
    const result = await pool.query(
      "UPDATE item_reports SET status = 'Closed' WHERE report_id = $1 RETURNING *",
      [reportId],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Report not found." });
    }

    res.json({
      success: true,
      message: "Report archived (Closed) successfully.",
      report: result.rows[0],
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3. User Authentication & Login (FR-002, NFR-004)
app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    const { rows } = await pool.query("SELECT * FROM users WHERE email = $1", [
      email,
    ]);
    if (rows.length === 0)
      return res.status(401).json({ error: "Invalid email or password." });

    const user = rows[0];
    if (!user.active)
      return res.status(403).json({ error: "Account is deactivated." });
    if (user.password_hash !== password)
      return res.status(401).json({ error: "Invalid email or password." });

    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 4. Registration Endpoint for New Accounts (FR-001, DF-01, DF-02)
app.post("/api/register", async (req, res) => {
  try {
    const fullName = req.body.fullName ?? req.body.full_name;
    const univId = req.body.univId ?? req.body.univ_id;
    const { email, mobile, role, password } = req.body;

    if (!email || !email.endsWith("@carsu.edu.ph")) {
      return res.status(400).json({
        error:
          "Please use your official Caraga State University email (@carsu.edu.ph).",
      });
    }

    // DF-01: Enforce minimum 8-character password
    if (typeof password !== "string" || password.length < 8) {
      return res.status(400).json({
        error: "Password must be at least 8 characters long.",
      });
    }

    // DF-02: Only Student and Faculty / Staff may self-register
    const allowedRoles = ["Student", "Faculty / Staff"];
    if (!allowedRoles.includes(role)) {
      return res.status(400).json({
        error:
          "Self-registration is only allowed for Student or Faculty / Staff roles.",
      });
    }

    const query = `
      INSERT INTO users (full_name, univ_id, email, mobile, role, password_hash)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING user_id, full_name, email, role;
    `;

    const values = [fullName, univId, email, mobile, role, password];
    const result = await pool.query(query, values);

    res.status(201).json({
      success: true,
      message: "Account created successfully!",
      user: result.rows[0],
    });
  } catch (err) {
    console.error("Registration error:", err.message);
    if (err.code === "23505") {
      return res
        .status(400)
        .json({ error: "Email or University ID is already registered." });
    }
    res
      .status(500)
      .json({ error: "Database error during registration: " + err.message });
  }
});

// 5. Submit Claim for Found Item (FR-008, DF-04)
app.post("/api/claims", async (req, res) => {
  const reportId = req.body.reportId ?? req.body.report_id;
  const claimantId = req.body.claimantId ?? req.body.claimant_id;
  const proofDescription =
    req.body.proofDescription ?? req.body.proof_description;
  const claimId = `CLM-2026-${Math.floor(104 + Math.random() * 895)}`;

  try {
    const reportRes = await pool.query(
      "SELECT report_id, status, reporter_id FROM item_reports WHERE report_id = $1",
      [reportId],
    );
    if (reportRes.rows.length === 0) {
      return res.status(404).json({ error: "Report not found." });
    }

    const report = reportRes.rows[0];
    if (report.status !== "Open") {
      return res.status(400).json({
        error: `Item is not available for claims (current status: ${report.status}).`,
      });
    }

    if (report.reporter_id && claimantId && report.reporter_id === claimantId) {
      return res.status(400).json({
        error: "Reporter cannot claim their own report.",
      });
    }

    const query = `
      INSERT INTO claims (claim_id, report_id, claimant_id, proof_description, status)
      VALUES ($1, $2, $3, $4, 'Pending') RETURNING *;
    `;
    const values = [claimId, reportId, claimantId, proofDescription];
    const { rows } = await pool.query(query, values);

    await pool.query(
      "UPDATE item_reports SET status = 'Claim Pending' WHERE report_id = $1",
      [reportId],
    );

    res.status(201).json(rows[0]);
  } catch (err) {
    console.error("Claim error:", err.message);
    res.status(500).json({ error: err.message });
  }
});

// 6. Get all claims
app.get("/api/claims", async (req, res) => {
  try {
    const { rows } = await pool.query(`
      SELECT c.*, r.name as item_name, r.type as item_type, r.report_id as item_report_id, r.custody_location, r.location, u.full_name as claimant_name, u.email as claimant_email
      FROM claims c
      JOIN item_reports r ON c.report_id = r.report_id
      JOIN users u ON c.claimant_id = u.user_id
      ORDER BY c.created_at DESC
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 6.1 Get claims submitted by a specific user (My Records)
app.get("/api/claims/user/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const { rows } = await pool.query(
      `
      SELECT c.*, r.name as item_name, r.type as item_type, r.report_id as item_report_id, r.custody_location, r.location
      FROM claims c
      JOIN item_reports r ON c.report_id = r.report_id
      WHERE c.claimant_id = $1
      ORDER BY c.created_at DESC
    `,
      [userId],
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 7. Update Claim Status (Approve or Reject by Staff/Admin)
app.put("/api/claims/:claimId/status", async (req, res) => {
  const { claimId } = req.params;
  const { status } = req.body;

  try {
    const claimRes = await pool.query(
      "UPDATE claims SET status = $1 WHERE claim_id = $2 RETURNING *",
      [status, claimId],
    );

    if (claimRes.rows.length === 0) {
      return res.status(404).json({ error: "Claim not found." });
    }

    const claim = claimRes.rows[0];

    if (status === "Approved") {
      await pool.query(
        "UPDATE item_reports SET status = 'Returned' WHERE report_id = $1",
        [claim.report_id],
      );
    } else if (status === "Rejected") {
      await pool.query(
        "UPDATE item_reports SET status = 'Open' WHERE report_id = $1",
        [claim.report_id],
      );
    }

    res.json({ success: true, claim: claim });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () =>
  console.log(`HANAP Backend server running on port ${PORT}`),
);
