const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

/* ================= DATABASE ================= */
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "employee_management"
});

db.connect(err => {
  if (err) console.log("❌ DB Error:", err);
  else console.log("✅ Database Connected");
});

/* ================= LOGIN ================= */
app.post("/login", (req, res) => {
  const { username, password } = req.body;
  db.query(
    "SELECT * FROM users WHERE username=? AND password=?",
    [username, password],
    (err, result) => {
      res.send({ success: !err && result.length > 0 });
    }
  );
});

/* ================= EMPLOYEES ================= */
app.get("/employees", (req, res) => {
  db.query("SELECT * FROM employees", (err, rows) => {
    res.send(err ? [] : rows);
  });
});

app.post("/employees", (req, res) => {
  const e = req.body;
  db.query(
    `INSERT INTO employees (emp_id,name,department,position,email,phone,status)
     VALUES (?,?,?,?,?,?,?)`,
    [e.emp_id, e.name, e.department, e.position, e.email, e.phone, e.status],
    err => res.send({ success: !err })
  );
});

app.put("/employees/:id", (req, res) => {
  const e = req.body;
  db.query(
    `UPDATE employees 
     SET emp_id=?, name=?, department=?, position=?, email=?, phone=?, status=? 
     WHERE id=?`,
    [e.emp_id, e.name, e.department, e.position, e.email, e.phone, e.status, req.params.id],
    err => res.send({ success: !err })
  );
});

app.delete("/employees/:id", (req, res) => {
  db.query("DELETE FROM employees WHERE id=?", [req.params.id], err =>
    res.send({ success: !err })
  );
});

/* ================= DEPARTMENTS ================= */
/* FULLY FIXED: returns totalEmployees & totalSalary, supports add/edit/delete */

app.get("/departments", (req, res) => {
  const sql = `
    SELECT 
      d.id,
      d.name,
      COUNT(e.id) AS totalEmployees,
      COALESCE(SUM(s.amount),0) AS totalSalary
    FROM departments d
    LEFT JOIN employees e ON e.department = d.name
    LEFT JOIN salaries s ON s.employee = e.name
    GROUP BY d.id
  `;
  db.query(sql, (err, rows) => {
    if (err) {
      console.log("Error fetching departments:", err);
      return res.send([]);
    }
    res.send(rows);
  });
});

app.post("/departments", (req, res) => {
  const { name } = req.body;
  db.query("INSERT INTO departments (name) VALUES (?)", [name], err => {
    if (err) {
      console.log("Error adding department:", err);
      return res.send({ success: false });
    }
    res.send({ success: true });
  });
});

app.put("/departments", (req, res) => {
  const { id, name } = req.body;
  db.query("UPDATE departments SET name=? WHERE id=?", [name, id], err => {
    if (err) {
      console.log("Error updating department:", err);
      return res.send({ success: false });
    }
    res.send({ success: true });
  });
});

app.delete("/departments/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM departments WHERE id=?", [id], err => {
    if (err) {
      console.log("Error deleting department:", err);
      return res.send({ success: false });
    }
    res.send({ success: true });
  });
});


/* ================= POSITIONS ================= */
/* FIXED: full data save + update */
app.get("/positions", (req, res) => {
  db.query("SELECT * FROM positions", (err, rows) => {
    res.send(err ? [] : rows);
  });
});

app.post("/positions", (req, res) => {
  const { name, department, salary, level } = req.body;
  db.query(
    "INSERT INTO positions (name, department, salary, level) VALUES (?,?,?,?)",
    [name, department, salary, level],
    err => res.send({ success: !err })
  );
});

app.put("/positions", (req, res) => {
  const { id, name, department, salary, level } = req.body;
  db.query(
    "UPDATE positions SET name=?, department=?, salary=?, level=? WHERE id=?",
    [name, department, salary, level, id],
    err => res.send({ success: !err })
  );
});

app.delete("/positions/:id", (req, res) => {
  db.query(
    "DELETE FROM positions WHERE id=?",
    [req.params.id],
    err => res.send({ success: !err })
  );
});

/* ================= SALARIES ================= */
app.get("/salaries", (req, res) => {
  db.query("SELECT * FROM salaries", (err, rows) => {
    res.send(err ? [] : rows);
  });
});

app.post("/salaries", (req, res) => {
  const { employee, position, amount } = req.body;
  db.query(
    "INSERT INTO salaries (employee, position, amount) VALUES (?,?,?)",
    [employee, position, amount],
    err => res.send({ success: !err })
  );
});

app.delete("/salaries/:id", (req, res) => {
  db.query(
    "DELETE FROM salaries WHERE id=?",
    [req.params.id],
    err => res.send({ success: !err })
  );
});

/* ================= DASHBOARD ================= */
app.get("/dashboard", (req, res) => {
  const data = {};
  db.query("SELECT COUNT(*) t FROM employees", (_, r1) => {
    data.totalEmployees = r1[0].t;
    db.query("SELECT COUNT(*) a FROM employees WHERE status='Active'", (_, r2) => {
      data.activeEmployees = r2[0].a;
      db.query("SELECT COUNT(*) d FROM departments", (_, r3) => {
        data.departments = r3[0].d;
        db.query("SELECT COUNT(*) p FROM positions", (_, r4) => {
          data.positions = r4[0].p;
          res.send(data);
        });
      });
    });
  });
});

/* ================= SERVER ================= */
app.listen(3000, () => {
  console.log("🚀 Server running on http://localhost:3000");
});
