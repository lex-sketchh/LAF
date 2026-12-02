const BASE_URL = process.env.API_BASE_URL || "http://localhost:5000";

async function req(method, path, body) {
  const opts = {
    method,
    headers: { "Content-Type": "application/json" }
  };
  if (body !== undefined) opts.body = JSON.stringify(body);
  const res = await fetch(`${BASE_URL}${path}`, opts);
  let data = null;
  const text = await res.text();
  try {
    data = JSON.parse(text);
  } catch {
    data = text;
  }
  return { status: res.status, data };
}

async function run() {
  const results = [];
  const record = (tc, name, passed, detail) => {
    results.push({ tc, name, passed, detail });
    console.log(`${passed ? "PASS" : "FAIL"} | ${tc} - ${name}: ${detail}`);
  };

  const uniq = Date.now();
  const r1 = await req("POST", "/api/register", {
    fullName: "Run1 Student",
    univId: `2026-${String(uniq).slice(-5)}`,
    email: `run1.stu.${uniq}@carsu.edu.ph`,
    mobile: "09175550101",
    role: "Student",
    password: "ValidPassword123!"
  });
  record("TC-01", "Valid student registration", r1.status === 200 || r1.status === 201, `HTTP ${r1.status}`);

  const r2 = await req("POST", "/api/register", {
    fullName: "Run1 Dup",
    univId: `2026-${String(uniq + 1).slice(-5)}`,
    email: `run1.stu.${uniq}@carsu.edu.ph`,
    mobile: "09175550102",
    role: "Student",
    password: "ValidPassword123!"
  });
  record("TC-02", "Duplicate email rejected", r2.status >= 400 && r2.status < 500, `HTTP ${r2.status}`);

  const r3 = await req("POST", "/api/register", {
    fullName: "Run1 ShortPass",
    univId: `2026-${String(uniq + 2).slice(-5)}`,
    email: `run1.short.${uniq}@carsu.edu.ph`,
    mobile: "09175550103",
    role: "Student",
    password: "123"
  });
  record("TC-03", "Short password rejected", r3.status >= 400 && r3.status < 500, `HTTP ${r3.status}`);

  const r4 = await req("POST", "/api/auth/login", {
    email: `run1.stu.${uniq}@carsu.edu.ph`,
    password: "ValidPassword123!"
  });
  record("TC-04", "Valid login", r4.status === 200, `HTTP ${r4.status}`);

  const r5 = await req("POST", "/api/auth/login", {
    email: `run1.stu.${uniq}@carsu.edu.ph`,
    password: "WrongPassword!"
  });
  record("TC-05", "Invalid password rejected", r5.status === 401 || r5.status === 400, `HTTP ${r5.status}`);

  const reporterId = r4.data?.user?.user_id || r4.data?.user_id || r4.data?.id || "USR-TEST-STU-01";
  const r6 = await req("POST", "/api/reports", {
    type: "Lost",
    name: "Run1 Test Bag",
    category: "Bags",
    description: "Black backpack left in lab",
    location: "CCIS Lab",
    date: "2026-11-25",
    custodyLocation: "",
    reporterId
  });
  const createdReportId = r6.data?.report?.report_id || r6.data?.report_id || r6.data?.id;
  record("TC-06", "Create valid report", r6.status === 200 || r6.status === 201, `HTTP ${r6.status}, id=${createdReportId}`);

  const r7 = await req("POST", "/api/reports", {
    type: "Lost",
    name: "",
    category: "Bags",
    description: "Future item",
    location: "Library",
    date: "2099-12-31",
    reporterId
  });
  record("TC-07", "Reject invalid/future report", r7.status >= 400 && r7.status < 500, `HTTP ${r7.status}`);

  const r8 = await req("GET", "/api/reports");
  const list = Array.isArray(r8.data) ? r8.data : (r8.data?.reports || []);
  record("TC-08", "Fetch reports list", r8.status === 200 && Array.isArray(list), `HTTP ${r8.status}, count=${list.length}`);

  const r9 = createdReportId
    ? await req("POST", "/api/claims", {
        reportId: createdReportId,
        claimantId: reporterId,
        proofDescription: "Has a blue keychain zipper pull."
      })
    : { status: 0 };
  record("TC-09", "Submit claim", r9.status === 200 || r9.status === 201, `HTTP ${r9.status}`);

  const r10 = createdReportId
    ? await req("POST", "/api/claims", {
        reportId: createdReportId,
        claimantId: reporterId,
        proofDescription: "Duplicate claim attempt."
      })
    : { status: 0 };
  record("TC-10", "Duplicate claim rejected", r10.status >= 400 && r10.status < 500, `HTTP ${r10.status}`);

  const r11 = await req("GET", "/api/claims");
  record("TC-11", "Fetch claims list", r11.status === 200, `HTTP ${r11.status}`);

  const r12 = createdReportId
    ? await req("DELETE", `/api/reports/${createdReportId}`)
    : { status: 0 };
  record("TC-12", "Delete/archive report endpoint", r12.status === 200 || r12.status === 204, `HTTP ${r12.status}`);

  const passedCount = results.filter((x) => x.passed).length;
  console.log(`\nSummary: ${passedCount}/${results.length} passed`);
}

run().catch((err) => {
  console.error("Runner error:", err.message);
  process.exit(1);
});
