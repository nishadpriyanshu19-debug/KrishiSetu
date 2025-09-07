import express from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import path from "path";
import { fileURLToPath } from "url";
import { pool } from "./db.js";
import { auth } from "./auth.js";
import { advise } from "./advisor.js";

dotenv.config();
const app = express();

// Disable helmet CSP so inline <script> works
app.use(
  helmet({
    contentSecurityPolicy: false,
  })
);

app.use(cors({ origin: "*" }));
app.use(express.json());

const PORT = process.env.PORT || 8080;
const JWT_SECRET = process.env.JWT_SECRET || "secret";

// Fix __dirname for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ✅ Serve static frontend
app.use(express.static(path.join(__dirname, "../client")));

/** Health */
app.get("/api/health", (req, res) => res.json({ ok: true, ts: Date.now() }));

/** Signup */
app.post("/api/auth/signup", async (req, res) => {
  try {
    const { name, mobile, email, password, village, district, state } = req.body || {};
    if (!name || !mobile || !password) {
      return res.status(400).json({ error: "name, mobile, password required" });
    }
    const hash = await bcrypt.hash(password, 10);
    const [r] = await pool.execute(
      "INSERT INTO farmers(name, mobile, email, password, village, district, state) VALUES (?,?,?,?,?,?,?)",
      [name, mobile, email || null, hash, village || null, district || null, state || null]
    );
    const id = r.insertId;
    const token = jwt.sign({ id, name, mobile }, JWT_SECRET, { expiresIn: "7d" });
    res.status(201).json({ token, user: { id, name, mobile, email, village, district, state } });
  } catch (err) {
    if (err.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ error: "mobile or email already registered" });
    }
    console.error(err);
    res.status(500).json({ error: "server error" });
  }
});

/** Login */
app.post("/api/auth/login", async (req, res) => {
  try {
    const { mobile, password } = req.body || {};
    if (!mobile || !password) {
      return res.status(400).json({ error: "mobile and password required" });
    }

    const [rows] = await pool.execute("SELECT * FROM farmers WHERE mobile=?", [mobile]);
    const user = rows[0];
    if (!user) return res.status(401).json({ error: "invalid credentials" });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(401).json({ error: "invalid credentials" });

    const token = jwt.sign(
      { id: user.id, name: user.name, mobile: user.mobile },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    delete user.password;
    res.json({ token, user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "server error" });
  }
});

/** Advice */
app.post("/api/advice", auth, async (req, res) => {
  try {
    let { location, ph, moisture, npk, lastCrop } = req.body || {};

    // Convert empty strings → null
    ph = ph === "" ? null : ph;
    moisture = moisture === "" ? null : moisture;
    npk = npk === "" ? null : npk;
    lastCrop = lastCrop === "" ? null : lastCrop;
    location = location === "" ? null : location;

    const [r1] = await pool.execute(
      "INSERT INTO soil_readings(farmer_id, location, ph, moisture_percent, npk, last_crop) VALUES (?,?,?,?,?,?)",
      [req.user.id, location, ph, moisture, npk, lastCrop]
    );

    const readingId = r1.insertId;
    const result = advise({ ph, moisture, npk, lastCrop });

    await pool.execute(
      "INSERT INTO advice(farmer_id, reading_id, recommended_crop, reasoning) VALUES (?,?,?,?)",
      [req.user.id, readingId, result.recommended, result.reasoning]
    );

    res.status(201).json({ readingId, advice: result });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "server error" });
  }
});

/** Advice history */
app.get("/api/advice/history", auth, async (req, res) => {
  const [rows] = await pool.execute(
    `SELECT a.id, a.recommended_crop AS recommended, a.reasoning, a.created_at,
            s.location, s.ph, s.moisture_percent AS moisture, s.npk, s.last_crop AS lastCrop
     FROM advice a
     LEFT JOIN soil_readings s ON a.reading_id=s.id
     WHERE a.farmer_id=? ORDER BY a.created_at DESC LIMIT 100`,
    [req.user.id]
  );
  res.json(rows);
});

app.delete("/api/advice/history", auth, async (req, res) => {
  try {
    await pool.execute("DELETE FROM advice WHERE farmer_id=?", [req.user.id]);
    await pool.execute("DELETE FROM soil_readings WHERE farmer_id=?", [req.user.id]);
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "server error" });
  }
});

// Default route → index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../client/index.html"));
});

app.listen(PORT, () => {
  console.log(`KrishiSetu backend running on :${PORT}`);
});
