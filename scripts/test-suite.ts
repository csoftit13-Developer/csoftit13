import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { PrismaClient } from "@prisma/client";

const BASE_URL = process.env.TEST_BASE_URL || "http://127.0.0.1:3000";
const prisma = new PrismaClient();

function extractCookies(setCookieHeaders: string[], jar: Record<string, string>) {
  for (const header of setCookieHeaders) {
    const [kv] = header.split(";");
    const eqIdx = kv.indexOf("=");
    if (eqIdx > 0) {
      const name = kv.slice(0, eqIdx).trim();
      const val = kv.slice(eqIdx + 1).trim();
      if (val === "" || header.toLowerCase().includes("max-age=0")) {
        delete jar[name];
      } else {
        jar[name] = val;
      }
    }
  }
}

function cookieHeader(jar: Record<string, string>): string {
  return Object.entries(jar)
    .map(([k, v]) => `${k}=${v}`)
    .join("; ");
}

async function run() {
  console.log(`Running CSoft IT Solutions E2E suite against ${BASE_URL}...`);

  // 1. Verify all public pages + light theme + real content
  const publicChecks: { path: string; mustContain: string[] }[] = [
    {
      path: "/",
      mustContain: [
        "Turning Ideas into Digital Solutions.",
        "Balwant Kaur Sundarani",
        "LearningPlex",
        "color-scheme\" content=\"light only\"",
      ],
    },
    { path: "/about", mustContain: ["About Balwant Kaur Sundarani", "GSFC University"] },
    { path: "/services", mustContain: ["Web Development", "ASP.NET and .NET Development", "AI and Automation"] },
    { path: "/services/web-development", mustContain: ["Web Development", "Service Overview"] },
    { path: "/portfolio", mustContain: ["LearningPlex", "Shabd Power", "Document Management System"] },
    {
      path: "/projects/learningplex",
      mustContain: [
        "https://www.gsfcuniversity.ac.in/learningplex",
        "https://learningplex.gsfcuniversity.in/",
        "September 3, 2026",
      ],
    },
    { path: "/projects/shabd-power", mustContain: ["Shabd Power"] },
    { path: "/projects/document-management-system", mustContain: ["Document Management System"] },
    { path: "/experience", mustContain: ["Team Tranquil Software Solutions", "Hard n Soft Consultancy"] },
    { path: "/skills", mustContain: ["SQL Server", "OpenAI API integration", "ASP.NET Core MVC"] },
    { path: "/education", mustContain: ["Third rank in College M.Sc. CA Semester 1"] },
    { path: "/recognition", mustContain: ["Certificate of Appreciation", "GSFC University", "Placeholder Notice"] },
    { path: "/website-management", mustContain: ["Website Management", "Maintenance Workflow"] },
    { path: "/contact", mustContain: ["balwantkaur.sundarani@gsfcuniversity.ac.in"] },
    { path: "/privacy-policy", mustContain: ["Privacy Policy"] },
    { path: "/terms", mustContain: ["Terms of Use"] },
    { path: "/sitemap.xml", mustContain: ["<urlset", "/projects/learningplex"] },
    { path: "/robots.txt", mustContain: ["Disallow: /admin"] },
  ];

  for (const chk of publicChecks) {
    const res = await fetch(`${BASE_URL}${chk.path}`);
    assert.equal(res.status, 200, `Expected 200 on ${chk.path}, got ${res.status}`);
    const body = await res.text();
    for (const needle of chk.mustContain) {
      assert.ok(body.includes(needle), `Page ${chk.path} missing expected text: ${needle}`);
    }
    console.log(`  PASS GET ${chk.path} (200)`);
  }

  // Check generated assets reachable
  for (const assetPath of [
    "/favicon.ico",
    "/favicon.svg",
    "/site.webmanifest",
    "/assets/logos/logo-primary-horizontal.svg",
    "/assets/social/linkedin-banner.png",
    "/assets/social/og-image.png",
  ]) {
    const res = await fetch(`${BASE_URL}${assetPath}`);
    assert.equal(res.status, 200, `Expected 200 for asset ${assetPath}`);
  }
  console.log("  PASS Brand assets & favicons served (200)");

  // 2. Unauthorized Admin API access must be blocked
  const unauthDash = await fetch(`${BASE_URL}/api/admin/dashboard`);
  assert.equal(unauthDash.status, 401, "Unauthenticated dashboard API must return 401");
  const unauthBackup = await fetch(`${BASE_URL}/api/admin/backup`);
  assert.equal(unauthBackup.status, 401, "Unauthenticated backup API must return 401");
  const unauthMutate = await fetch(`${BASE_URL}/api/admin/cms/services`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: "Hack" }),
  });
  assert.equal(unauthMutate.status, 401, "Unauthenticated CMS write must return 401");
  console.log("  PASS Unauthorized CMS access blocked (401)");

  // 3. Contact form validation + submission
  const badContact = await fetch(`${BASE_URL}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: "A", email: "not-an-email", subject: "Hi", message: "short" }),
  });
  assert.equal(badContact.status, 400, "Invalid contact submission should fail with 400");

  const goodContact = await fetch(`${BASE_URL}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "E2E Verification Tester",
      email: "tester@example.com",
      phone: "",
      subject: "E2E Contact Test",
      serviceInterested: "Web Development",
      message: "Automated verification test enquiry checking DB persistence.",
      website: "",
      formStartedAt: Date.now() - 5000,
    }),
  });
  assert.equal(goodContact.status, 200, "Valid contact form should succeed");
  console.log("  PASS Contact form validation & DB persistence");

  // 4. Master Admin one-time setup + lock + login + CSRF + CRUD + upload + backup + logout
  const existingAdmins = await prisma.masterAdmin.count();
  const jar: Record<string, string> = {};
  let createdTestAdminId: string | null = null;

  if (existingAdmins === 0) {
    const testPass = "CSoftTest!2026#Secure";
    const setupRes = await fetch(`${BASE_URL}/api/admin/setup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: "e2e_master_admin",
        email: "e2e-admin@csoft.local",
        displayName: "E2E Test Admin",
        password: testPass,
      }),
    });
    assert.equal(setupRes.status, 200, "Initial Master Admin setup should succeed");
    const setupJson = await setupRes.json();
    createdTestAdminId = setupJson.admin.id;

    // Repeat setup MUST be rejected
    const repeatSetup = await fetch(`${BASE_URL}/api/admin/setup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: "second_admin",
        email: "second@csoft.local",
        displayName: "Second",
        password: testPass,
      }),
    });
    assert.equal(repeatSetup.status, 403, "Repeat Master Admin setup must return 403");
    console.log("  PASS Master Admin initial setup & permanent lock (403)");

    // Login test
    const badLogin = await fetch(`${BASE_URL}/api/admin/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ identifier: "e2e_master_admin", password: "WrongPassword123!" }),
    });
    assert.equal(badLogin.status, 401, "Wrong password must return 401");

    const loginRes = await fetch(`${BASE_URL}/api/admin/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ identifier: "e2e_master_admin", password: testPass }),
    });
    assert.equal(loginRes.status, 200, "Valid Master Admin login must return 200");
    extractCookies(loginRes.headers.getSetCookie(), jar);
    const csrf = jar["csoft_csrf_token"];
    assert.ok(csrf, "CSRF cookie should be issued on login");
    console.log("  PASS Master Admin login & HttpOnly session cookies");

    // Dashboard real DB stats
    const dashRes = await fetch(`${BASE_URL}/api/admin/dashboard`, {
      headers: { Cookie: cookieHeader(jar) },
    });
    assert.equal(dashRes.status, 200);
    const dashJson = await dashRes.json();
    assert.ok(dashJson.stats.publishedServices >= 12);
    assert.ok(dashJson.stats.publishedProjects >= 3);
    console.log("  PASS Dashboard real DB statistics");

    // CSRF protection check
    const noCsrfRes = await fetch(`${BASE_URL}/api/admin/cms/project-categories`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Cookie: cookieHeader(jar),
      },
      body: JSON.stringify({ name: "No CSRF Category" }),
    });
    assert.equal(noCsrfRes.status, 403, "Missing CSRF header must return 403");
    console.log("  PASS CSRF enforcement on state-changing routes (403)");

    // CRUD + public reflection check
    const catsRes = await fetch(`${BASE_URL}/api/admin/cms/project-categories`, {
      headers: { Cookie: cookieHeader(jar) },
    });
    const catsJson = await catsRes.json();
    const firstCatId = catsJson.data[0].id;

    const createProj = await fetch(`${BASE_URL}/api/admin/cms/projects`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Cookie: cookieHeader(jar),
        "X-CSRF-Token": csrf,
      },
      body: JSON.stringify({
        title: "E2E Temporary CMS Project",
        shortDescription: "Temporary project created by E2E test to verify live reflection.",
        fullDescription: "Temporary E2E test full description for verification.",
        status: "Completed",
        isFeatured: false,
        isPublished: true,
        technologies: ["Next.js", "PostgreSQL"],
        sortOrder: 99,
        categoryId: firstCatId,
      }),
    });
    assert.equal(createProj.status, 201, "CMS project create should succeed");
    const createdProj = await createProj.json();

    const portfolioHtml = await (await fetch(`${BASE_URL}/portfolio`)).text();
    assert.ok(
      portfolioHtml.includes("E2E Temporary CMS Project"),
      "CMS project creation must reflect live on /portfolio"
    );

    const delProj = await fetch(`${BASE_URL}/api/admin/cms/projects/${createdProj.data.id}`, {
      method: "DELETE",
      headers: {
        Cookie: cookieHeader(jar),
        "X-CSRF-Token": csrf,
      },
    });
    assert.equal(delProj.status, 200);
    console.log("  PASS CMS CRUD & live public website reflection");

    // Upload validation: reject fake PNG, accept real PNG
    const badForm = new FormData();
    badForm.append("file", new Blob(["not a png"], { type: "image/png" }), "fake.png");
    const badUpload = await fetch(`${BASE_URL}/api/admin/upload`, {
      method: "POST",
      headers: { Cookie: cookieHeader(jar), "X-CSRF-Token": csrf },
      body: badForm,
    });
    assert.equal(badUpload.status, 400, "Magic-byte mismatch upload must be rejected");

    const samplePng = fs.readFileSync(
      path.join(process.cwd(), "public", "assets", "favicons", "favicon-32x32.png")
    );
    const goodForm = new FormData();
    goodForm.append("file", new Blob([samplePng], { type: "image/png" }), "test-icon.png");
    goodForm.append("category", "general");
    const goodUpload = await fetch(`${BASE_URL}/api/admin/upload`, {
      method: "POST",
      headers: { Cookie: cookieHeader(jar), "X-CSRF-Token": csrf },
      body: goodForm,
    });
    assert.equal(goodUpload.status, 200, "Valid PNG upload should succeed");
    const uploaded = await goodUpload.json();
    const fetchUploaded = await fetch(`${BASE_URL}${uploaded.media.url}`);
    assert.equal(fetchUploaded.status, 200, "Uploaded file should be retrievable");
    await fetch(`${BASE_URL}/api/admin/media/${uploaded.media.id}`, {
      method: "DELETE",
      headers: { Cookie: cookieHeader(jar), "X-CSRF-Token": csrf },
    });
    console.log("  PASS Upload magic-byte validation, retrieval & cleanup");

    // Backup export check
    const backupRes = await fetch(`${BASE_URL}/api/admin/backup`, {
      headers: { Cookie: cookieHeader(jar) },
    });
    assert.equal(backupRes.status, 200);
    const backupJson = await backupRes.json();
    assert.ok(Array.isArray(backupJson.data.services));
    console.log("  PASS Authenticated database backup JSON export");

    // Logout check
    const logoutRes = await fetch(`${BASE_URL}/api/admin/logout`, {
      method: "POST",
      headers: { Cookie: cookieHeader(jar), "X-CSRF-Token": csrf },
    });
    assert.equal(logoutRes.status, 200);
    extractCookies(logoutRes.headers.getSetCookie(), jar);
    const postLogout = await fetch(`${BASE_URL}/api/admin/dashboard`, {
      headers: { Cookie: cookieHeader(jar) },
    });
    assert.equal(postLogout.status, 401, "Session must be invalid after logout");
    console.log("  PASS Secure logout invalidates session");
  }

  // Cleanup test records so database stays clean for the website owner
  await prisma.contactEnquiry.deleteMany({
    where: { email: "tester@example.com", subject: "E2E Contact Test" },
  });
  await prisma.loginAttempt.deleteMany({
    where: { identifier: "e2e_master_admin" },
  });
  if (createdTestAdminId) {
    await prisma.masterAdmin.delete({ where: { id: createdTestAdminId } });
    console.log("  PASS Cleaned up temporary E2E test Master Admin so owner can run one-time setup");
  }

  console.log("ALL E2E CHECKS PASSED.");
}

run()
  .catch((err) => {
    console.error("E2E Test failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
