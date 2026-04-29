
// const API_URL = "http://localhost:3000";

// /* ================= PAGE LOAD ================= */
// document.addEventListener("DOMContentLoaded", () => {
//   const isLoggedIn = localStorage.getItem("isLoggedIn");

//   if(isLoggedIn === "true"){
//     document.getElementById("loginPage").style.display = "none";
//     document.getElementById("mainDashboard").style.display = "block";

//     loadDashboard();
//     loadEmployees();
//     loadDepartments();
//     loadPositions();
//     loadSalaries();
//     loadSettings();
//   } else {
//     document.getElementById("loginPage").style.display = "flex";
//     document.getElementById("mainDashboard").style.display = "none";
//   }

//   // Search Employees
//   document.getElementById("searchInput").addEventListener("keyup", function () {
//     const value = this.value.toLowerCase();
//     document.querySelectorAll("#employeeTable tbody tr").forEach(row => {
//       row.style.display = row.textContent.toLowerCase().includes(value) ? "" : "none";
//     });
//   });
// });


// /* ================= LOGIN ================= */
// function login() {
//   const username = document.getElementById("username").value;
//   const password = document.getElementById("password").value;

//   fetch(`${API_URL}/login`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({ username, password })
//   })
//   .then(res => res.json())
//   .then(data => {
//     if (data.success) {
//   localStorage.setItem("isLoggedIn", "true"); // ✅ save login status
//   document.getElementById("loginPage").style.display = "none";
//   document.getElementById("mainDashboard").style.display = "block";

//   loadDashboard();
//   loadEmployees();
//   loadDepartments();
//   loadPositions();
//   loadSalaries();
//   loadSettings();
// } else {
//       document.getElementById("errorMsg").innerText = "Invalid username or password";
//     }
//   });
// }

// function logout() {
//   localStorage.removeItem("isLoggedIn"); // ✅ remove login status
//   document.getElementById("loginPage").style.display = "flex";
//   document.getElementById("mainDashboard").style.display = "none";
// }


// /* ================= DASHBOARD ================= */
// function loadDashboard() {
//   fetch(`${API_URL}/dashboard`)
//     .then(res => res.json())
//     .then(data => {
//       document.getElementById("totalEmployees").innerText = data.totalEmployees;
//       document.getElementById("activeEmployees").innerText = data.activeEmployees;
//       document.getElementById("totalDepartments").innerText = data.departments;
//       document.getElementById("totalPositions").innerText = data.positions;
//     });
// }

// /* ================= EMPLOYEES ================= */
// function loadEmployees() {
//   fetch(`${API_URL}/employees`)
//     .then(res => res.json())
//     .then(data => {
//       const tbody = document.querySelector("#employeeTable tbody");
//       tbody.innerHTML = "";
//       data.forEach(emp => {
//         const row = document.createElement("tr");
//         row.innerHTML = `
//           <td>${emp.emp_id}</td>
//           <td>${emp.name}</td>
//           <td>${emp.department}</td>
//           <td>${emp.position}</td>
//           <td>${emp.email}</td>
//           <td>${emp.phone}</td>
//           <td>${emp.status}</td>
//           <td>
//             <button class="edit-btn" onclick="editEmployee(${emp.id})">✏️</button>
//             <button class="delete-btn" onclick="deleteEmployee(${emp.id})">🗑️</button>
//           </td>
//         `;
//         tbody.appendChild(row);
//       });
//     });
// }

// function deleteEmployee(id) {
//   if (!confirm("Delete employee?")) return;
//   fetch(`${API_URL}/employees/${id}`, { method: "DELETE" })
//     .then(() => {
//       loadEmployees();
//       loadDashboard();
//       loadDepartments();
//       loadPositions();
//       loadSalaries();
//     });
// }

// function editEmployee(id) {
//   fetch(`${API_URL}/employees`)
//     .then(res => res.json())
//     .then(data => {
//       const emp = data.find(e => e.id === id);
//       if (!emp) return alert("Employee not found");
//       showAddModal("employee", emp);
//     });
// }

// /* ================= DEPARTMENTS ================= */
// function loadDepartments() {
//   fetch(`${API_URL}/departments`)
//     .then(res => res.json())
//     .then(data => {
//       const tbody = document.querySelector("#departmentTable tbody");
//       tbody.innerHTML = "";
//       data.forEach(d => {
//         const row = document.createElement("tr");
//         row.innerHTML = `
//           <td>${d.id}</td>
//           <td>${d.name}</td>
//           <td>${d.totalEmployees ?? 0}</td>
//           <td>৳ ${d.totalSalary ?? 0}</td>
//           <td>
//             <button class="edit-btn" onclick="editDepartment(${d.id})">✏️</button>
//             <button class="delete-btn" onclick="deleteDepartment(${d.id})">🗑️</button>
//           </td>
//         `;
//         tbody.appendChild(row);
//       });
//     });
// }

// function deleteDepartment(id) {
//   if (!confirm("Delete department?")) return;
//   fetch(`${API_URL}/departments/${id}`, { method: "DELETE" })
//     .then(() => {
//       loadDepartments();
//       loadDashboard();
//     });
// }

// function editDepartment(id) {
//   fetch(`${API_URL}/departments`)
//     .then(res => res.json())
//     .then(data => {
//       const dep = data.find(d => d.id === id);
//       if (!dep) return alert("Department not found");
//       showAddModal("department", dep);
//     });
// }

// /* ================= POSITIONS ================= */
// function loadPositions() {
//   fetch(`${API_URL}/positions`)
//     .then(res => res.json())
//     .then(data => {
//       const tbody = document.querySelector("#positionTable tbody");
//       tbody.innerHTML = "";
//       data.forEach(p => {
//         const row = document.createElement("tr");
//         row.innerHTML = `
//           <td>${p.id}</td>
//           <td>${p.name}</td>
//           <td>${p.department ?? "-"}</td>
//           <td>৳ ${p.salary ?? 0}</td>
//           <td>${p.level ?? "N/A"}</td>
//           <td>
//             <button class="edit-btn" onclick="editPosition(${p.id})">✏️</button>
//             <button class="delete-btn" onclick="deletePosition(${p.id})">🗑️</button>
//           </td>
//         `;
//         tbody.appendChild(row);
//       });
//     });
// }

// function deletePosition(id) {
//   if (!confirm("Delete position?")) return;
//   fetch(`${API_URL}/positions/${id}`, { method: "DELETE" })
//     .then(() => {
//       loadPositions();
//       loadDashboard();
//     });
// }

// function editPosition(id) {
//   fetch(`${API_URL}/positions`)
//     .then(res => res.json())
//     .then(data => {
//       const pos = data.find(p => p.id === id);
//       if (!pos) return alert("Position not found");
//       showAddModal("position", pos);
//     });
// }

// /* ================= SALARIES ================= */
// function loadSalaries() {
//   const tbody = document.querySelector("#salaryTable tbody");
//   tbody.innerHTML = "";
//   fetch(`${API_URL}/salaries`)
//     .then(res => res.json())
//     .then(data => {
//       data.forEach(s => {
//         const row = document.createElement("tr");
//         row.innerHTML = `
//           <td>${s.employee}</td>
//           <td>${s.position}</td>
//           <td>${s.amount}</td>
//           <td>
//             <button class="delete-btn" onclick="deleteSalary(${s.id})">🗑️</button>
//           </td>
//         `;
//         tbody.appendChild(row);
//       });
//     });
// }

// function deleteSalary(id) {
//   if (!confirm("Delete salary?")) return;
//   fetch(`${API_URL}/salaries/${id}`, { method: "DELETE" })
//     .then(() => loadSalaries());
// }

// /* ================= SETTINGS ================= */
// function loadSettings() {
//   fetch(`${API_URL}/settings`)
//     .then(res => res.json())
//     .then(data => {
//       if (data && data.company_name)
//         document.getElementById("companyName").value = data.company_name;
//     });
// }

// function saveSettings() {
//   fetch(`${API_URL}/settings`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({ company_name: document.getElementById("companyName").value })
//   }).then(() => alert("Settings saved"));
// }

// /* ================= MODAL ================= */
// function showAddModal(type, editData = null) {
//   const modal = document.getElementById("addModal");
//   modal.classList.add("show");
//   modal.dataset.type = type;

//   const title = document.getElementById("modalTitle");
//   const inputName = document.getElementById("modalInput");
//   const inputEmail = document.getElementById("empEmail");
//   const inputPhone = document.getElementById("empPhone");
//   const inputPosition = document.getElementById("empPosition");
//   const inputStatus = document.getElementById("empStatusSelect");
//   const inputSalary = document.getElementById("salaryAmount");

//   // Hide all by default
//   inputName.style.display = "block";
//   inputEmail.style.display = "none";
//   inputPhone.style.display = "none";
//   inputPosition.style.display = "none";
//   inputStatus.style.display = "none";
//   inputSalary.style.display = "none";

//   // ================= EMPLOYEE =================
//   if(type === "employee") {
//     title.innerText = editData ? "Edit Employee" : "Add Employee";
//     inputName.placeholder = "Employee Name";
//     inputEmail.style.display = "block";
//     inputPhone.style.display = "block";
//     inputPosition.style.display = "block";
//     inputStatus.style.display = "block";

//     if(editData){
//       inputName.value = editData.name;
//       inputEmail.value = editData.email;
//       inputPhone.value = editData.phone;
//       inputPosition.value = editData.position;
//       inputStatus.value = editData.status;
//       modal.dataset.editId = editData.id;
//     } else {
//       inputName.value = inputEmail.value = inputPhone.value = inputPosition.value = "";
//       inputStatus.value = "Active";
//       modal.dataset.editId = "";
//     }
//   }

//   // ================= DEPARTMENT =================
//   else if(type === "department") {
//     title.innerText = editData ? "Edit Department" : "Add Department";
//     inputName.placeholder = "Department Name";
//     inputName.value = editData ? editData.name : "";
//     modal.dataset.editId = editData ? editData.id : "";
//   }

//   // ================= POSITION =================
//   else if(type === "position") {
//     title.innerText = editData ? "Edit Position" : "Add Position";
//     inputName.placeholder = "Position Name";
//     inputName.value = editData ? editData.name : "";

//     inputPosition.style.display = "block"; // department
//     inputSalary.style.display = "block";   // salary
//     inputStatus.style.display = "block";   // level

//     inputPosition.value = editData ? editData.department : "";
//     inputSalary.value = editData ? editData.salary : "";
//     inputStatus.value = editData ? editData.level : "";

//     modal.dataset.editId = editData ? editData.id : "";
//   }

//   // ================= SALARY =================
//   else if(type === "salary") {
//     title.innerText = editData ? "Edit Salary" : "Add Salary";
//     inputName.placeholder = "Employee Name";
//     inputPosition.style.display = "block";
//     inputSalary.style.display = "block";

//     inputName.value = editData ? editData.employee : "";
//     inputPosition.value = editData ? editData.position : "";
//     inputSalary.value = editData ? editData.amount : "";

//     modal.dataset.editId = editData ? editData.id : "";
//   }
// }

// function closeModal() {
//   const modal = document.getElementById("addModal");
//   modal.classList.remove("show");
//   modal.dataset.editId = "";
//   document.getElementById("modalInput").value = "";
//   document.getElementById("empEmail").value = "";
//   document.getElementById("empPhone").value = "";
//   document.getElementById("empPosition").value = "";
//   document.getElementById("empStatusSelect").value = "Active";
//   document.getElementById("salaryAmount").value = "";
// }

// /* ================= ADD / EDIT ITEM ================= */
// function addItem() {
//   const modal = document.getElementById("addModal");
//   const type = modal.dataset.type;
//   const editId = modal.dataset.editId;

//   const name = document.getElementById("modalInput").value.trim();
//   const email = document.getElementById("empEmail").value.trim();
//   const phone = document.getElementById("empPhone").value.trim();
//   const position = document.getElementById("empPosition").value.trim();
//   const status = document.getElementById("empStatusSelect").value;
//   const salary = document.getElementById("salaryAmount").value.trim();

//   if(!name) return alert("Enter a name");

//   if(type === "employee") {
//     const data = {
//       emp_id: editId ? undefined : "emp-" + Math.floor(Math.random()*10000),
//       name, email, phone, position, department: position, status
//     };
//     fetch(`${API_URL}/employees${editId ? "/" + editId : ""}`, {
//       method: editId ? "PUT" : "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(data)
//     }).then(() => {
//       closeModal();
//       loadEmployees();
//       loadDashboard();
//     });
//   } 
//   else if(type === "department") {
//     const payload = editId ? { id: editId, name } : { name };
//     fetch(`${API_URL}/departments${editId ? "" : ""}`, {
//       method: editId ? "PUT" : "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(payload)
//     }).then(() => {
//       closeModal();
//       loadDepartments();
//       loadDashboard();
//     });
//   } 
//   else if(type === "position") {
//     const payload = editId ? { id: editId, name, department: position, salary, level: status } : { name, department: position, salary, level: status };
//     fetch(`${API_URL}/positions${editId ? "" : ""}`, {
//       method: editId ? "PUT" : "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(payload)
//     }).then(() => {
//       closeModal();
//       loadPositions();
//       loadDashboard();
//     });
//   } 
//   else if(type === "salary") {
//     fetch(`${API_URL}/salaries`, {
//       method: editId ? "PUT" : "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ employee: name, position, amount: salary })
//     }).then(() => {
//       closeModal();
//       loadSalaries();
//     });
//   }
// }

// /* ================= SECTION SWITCH ================= */
// const sections = document.querySelectorAll(".section");
// const links = document.querySelectorAll(".sidebar a");

// links.forEach(link => {
//   link.addEventListener("click", () => {
//     sections.forEach(s => s.classList.remove("active"));
//     links.forEach(l => l.classList.remove("active"));
//     const id = link.textContent.trim().toLowerCase();
//     document.getElementById(id).classList.add("active");
//     link.classList.add("active");
//   });
// });

const API_URL = "http://localhost:3000";

/* ================= PAGE LOAD ================= */
document.addEventListener("DOMContentLoaded", () => {
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  if (isLoggedIn === "true") {
    document.getElementById("loginPage").style.display = "none";
    document.getElementById("mainDashboard").style.display = "block";

    loadDashboard();
    loadEmployees();
    loadDepartments();
    loadPositions();
    loadSalaries();
    loadSettings();
  } else {
    document.getElementById("loginPage").style.display = "flex";
    document.getElementById("mainDashboard").style.display = "none";
  }

  /* ================= SEARCH FIX ================= */
  document.getElementById("searchInput").addEventListener("keyup", function () {
    const value = this.value.toLowerCase();

    // 🔥 Auto open Employees section when searching
    showSection("employees");

    document.querySelectorAll("#employeeTable tbody tr").forEach(row => {
      row.style.display = row.textContent.toLowerCase().includes(value)
        ? ""
        : "none";
    });
  });
});

/* ================= LOGIN ================= */
function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  fetch(`${API_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password })
  })
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        localStorage.setItem("isLoggedIn", "true");
        document.getElementById("loginPage").style.display = "none";
        document.getElementById("mainDashboard").style.display = "block";

        loadDashboard();
        loadEmployees();
        loadDepartments();
        loadPositions();
        loadSalaries();
        loadSettings();
      } else {
        document.getElementById("errorMsg").innerText = "Invalid username or password";
      }
    });
}

function logout() {
  localStorage.removeItem("isLoggedIn");
  document.getElementById("loginPage").style.display = "flex";
  document.getElementById("mainDashboard").style.display = "none";
}

/* ================= DASHBOARD ================= */
function loadDashboard() {
  fetch(`${API_URL}/dashboard`)
    .then(res => res.json())
    .then(data => {
      document.getElementById("totalEmployees").innerText = data.totalEmployees;
      document.getElementById("activeEmployees").innerText = data.activeEmployees;
      document.getElementById("totalDepartments").innerText = data.departments;
      document.getElementById("totalPositions").innerText = data.positions;
    });
}

/* ================= EMPLOYEES ================= */
function loadEmployees() {
  fetch(`${API_URL}/employees`)
    .then(res => res.json())
    .then(data => {
      const tbody = document.querySelector("#employeeTable tbody");
      tbody.innerHTML = "";
      data.forEach(emp => {
        const row = document.createElement("tr");
        row.innerHTML = `
          <td>${emp.emp_id}</td>
          <td>${emp.name}</td>
          <td>${emp.department}</td>
          <td>${emp.position}</td>
          <td>${emp.email}</td>
          <td>${emp.phone}</td>
          <td>${emp.status}</td>
          <td>
            <button class="edit-btn" onclick="editEmployee(${emp.id})">✏️</button>
            <button class="delete-btn" onclick="deleteEmployee(${emp.id})">🗑️</button>
          </td>
        `;
        tbody.appendChild(row);
      });
    });
}

function deleteEmployee(id) {
  if (!confirm("Delete employee?")) return;
  fetch(`${API_URL}/employees/${id}`, { method: "DELETE" })
    .then(() => {
      loadEmployees();
      loadDashboard(); // ✅ dashboard auto update
      loadDepartments();
      loadPositions();
      loadSalaries();
    });
}

function editEmployee(id) {
  fetch(`${API_URL}/employees`)
    .then(res => res.json())
    .then(data => {
      const emp = data.find(e => e.id === id);
      if (!emp) return alert("Employee not found");
      showAddModal("employee", emp);
    });
}

/* ================= DEPARTMENTS ================= */
function loadDepartments() {
  fetch(`${API_URL}/departments`)
    .then(res => res.json())
    .then(data => {
      const tbody = document.querySelector("#departmentTable tbody");
      tbody.innerHTML = "";
      data.forEach(d => {
        const row = document.createElement("tr");
        row.innerHTML = `
          <td>${d.id}</td>
          <td>${d.name}</td>
          <td>${d.totalEmployees ?? 0}</td>
          <td>৳ ${d.totalSalary ?? 0}</td>
          <td>
            <button class="edit-btn" onclick="editDepartment(${d.id})">✏️</button>
            <button class="delete-btn" onclick="deleteDepartment(${d.id})">🗑️</button>
          </td>
        `;
        tbody.appendChild(row);
      });
    });
}

function deleteDepartment(id) {
  if (!confirm("Delete department?")) return;
  fetch(`${API_URL}/departments/${id}`, { method: "DELETE" })
    .then(() => {
      loadDepartments();
      loadDashboard(); // ✅
    });
}

function editDepartment(id) {
  fetch(`${API_URL}/departments`)
    .then(res => res.json())
    .then(data => {
      const dep = data.find(d => d.id === id);
      if (!dep) return alert("Department not found");
      showAddModal("department", dep);
    });
}

/* ================= POSITIONS ================= */
function loadPositions() {
  fetch(`${API_URL}/positions`)
    .then(res => res.json())
    .then(data => {
      const tbody = document.querySelector("#positionTable tbody");
      tbody.innerHTML = "";
      data.forEach(p => {
        const row = document.createElement("tr");
        row.innerHTML = `
          <td>${p.id}</td>
          <td>${p.name}</td>
          <td>${p.department ?? "-"}</td>
          <td>৳ ${p.salary ?? 0}</td>
          <td>${p.level ?? "N/A"}</td>
          <td>
            <button class="edit-btn" onclick="editPosition(${p.id})">✏️</button>
            <button class="delete-btn" onclick="deletePosition(${p.id})">🗑️</button>
          </td>
        `;
        tbody.appendChild(row);
      });
    });
}

function deletePosition(id) {
  if (!confirm("Delete position?")) return;
  fetch(`${API_URL}/positions/${id}`, { method: "DELETE" })
    .then(() => {
      loadPositions();
      loadDashboard(); // ✅
    });
}

function editPosition(id) {
  fetch(`${API_URL}/positions`)
    .then(res => res.json())
    .then(data => {
      const pos = data.find(p => p.id === id);
      if (!pos) return alert("Position not found");
      showAddModal("position", pos);
    });
}

/* ================= SALARIES ================= */
function loadSalaries() {
  const tbody = document.querySelector("#salaryTable tbody");
  tbody.innerHTML = "";
  fetch(`${API_URL}/salaries`)
    .then(res => res.json())
    .then(data => {
      data.forEach(s => {
        const row = document.createElement("tr");
        row.innerHTML = `
          <td>${s.employee}</td>
          <td>${s.position}</td>
          <td>${s.amount}</td>
          <td>
            <button class="delete-btn" onclick="deleteSalary(${s.id})">🗑️</button>
          </td>
        `;
        tbody.appendChild(row);
      });
    });
}

function deleteSalary(id) {
  if (!confirm("Delete salary?")) return;
  fetch(`${API_URL}/salaries/${id}`, { method: "DELETE" })
    .then(() => {
      loadSalaries();
      loadDashboard(); // ✅
    });
}

/* ================= SETTINGS ================= */
function loadSettings() {
  fetch(`${API_URL}/settings`)
    .then(res => res.json())
    .then(data => {
      if (data && data.company_name)
        document.getElementById("companyName").value = data.company_name;
    });
}

function saveSettings() {
  fetch(`${API_URL}/settings`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ company_name: document.getElementById("companyName").value })
  }).then(() => alert("Settings saved"));
}

/* ================= MODAL ================= */
function showAddModal(type, editData = null) {
  const modal = document.getElementById("addModal");
  modal.classList.add("show");
  modal.dataset.type = type;

  const title = document.getElementById("modalTitle");
  const inputName = document.getElementById("modalInput");
  const inputEmail = document.getElementById("empEmail");
  const inputPhone = document.getElementById("empPhone");
  const inputPosition = document.getElementById("empPosition");
  const inputStatus = document.getElementById("empStatusSelect");
  const inputSalary = document.getElementById("salaryAmount");

  inputName.style.display = "block";
  inputEmail.style.display = "none";
  inputPhone.style.display = "none";
  inputPosition.style.display = "none";
  inputStatus.style.display = "none";
  inputSalary.style.display = "none";

  if (type === "employee") {
    title.innerText = editData ? "Edit Employee" : "Add Employee";
    inputName.placeholder = "Employee Name";
    inputEmail.style.display = "block";
    inputPhone.style.display = "block";
    inputPosition.style.display = "block";
    inputStatus.style.display = "block";

    if (editData) {
      inputName.value = editData.name;
      inputEmail.value = editData.email;
      inputPhone.value = editData.phone;
      inputPosition.value = editData.position;
      inputStatus.value = editData.status;
      modal.dataset.editId = editData.id;
    } else {
      inputName.value = inputEmail.value = inputPhone.value = inputPosition.value = "";
      inputStatus.value = "Active";
      modal.dataset.editId = "";
    }
  }

  else if (type === "department") {
    title.innerText = editData ? "Edit Department" : "Add Department";
    inputName.placeholder = "Department Name";
    inputName.value = editData ? editData.name : "";
    modal.dataset.editId = editData ? editData.id : "";
  }

  else if (type === "position") {
    title.innerText = editData ? "Edit Position" : "Add Position";
    inputName.placeholder = "Position Name";
    inputName.value = editData ? editData.name : "";

    inputPosition.style.display = "block";
    inputSalary.style.display = "block";
    inputStatus.style.display = "block";

    inputPosition.value = editData ? editData.department : "";
    inputSalary.value = editData ? editData.salary : "";
    inputStatus.value = editData ? editData.level : "";

    modal.dataset.editId = editData ? editData.id : "";
  }

  else if (type === "salary") {
    title.innerText = editData ? "Edit Salary" : "Add Salary";
    inputName.placeholder = "Employee Name";
    inputPosition.style.display = "block";
    inputSalary.style.display = "block";

    inputName.value = editData ? editData.employee : "";
    inputPosition.value = editData ? editData.position : "";
    inputSalary.value = editData ? editData.amount : "";

    modal.dataset.editId = editData ? editData.id : "";
  }
}

function closeModal() {
  const modal = document.getElementById("addModal");
  modal.classList.remove("show");
  modal.dataset.editId = "";
  document.getElementById("modalInput").value = "";
  document.getElementById("empEmail").value = "";
  document.getElementById("empPhone").value = "";
  document.getElementById("empPosition").value = "";
  document.getElementById("empStatusSelect").value = "Active";
  document.getElementById("salaryAmount").value = "";
}

/* ================= ADD / EDIT ITEM ================= */
function addItem() {
  const modal = document.getElementById("addModal");
  const type = modal.dataset.type;
  const editId = modal.dataset.editId;

  const name = document.getElementById("modalInput").value.trim();
  const email = document.getElementById("empEmail").value.trim();
  const phone = document.getElementById("empPhone").value.trim();
  const position = document.getElementById("empPosition").value.trim();
  const status = document.getElementById("empStatusSelect").value;
  const salary = document.getElementById("salaryAmount").value.trim();

  if (!name) return alert("Enter a name");

  if (type === "employee") {
    const data = {
      emp_id: editId ? undefined : "emp-" + Math.floor(Math.random() * 10000),
      name, email, phone, position, department: position, status
    };
    fetch(`${API_URL}/employees${editId ? "/" + editId : ""}`, {
      method: editId ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    }).then(() => {
      closeModal();
      loadEmployees();
      loadDashboard(); // ✅
    });
  }

  else if (type === "department") {
    fetch(`${API_URL}/departments`, {
      method: editId ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editId ? { id: editId, name } : { name })
    }).then(() => {
      closeModal();
      loadDepartments();
      loadDashboard(); // ✅
    });
  }

  else if (type === "position") {
    fetch(`${API_URL}/positions`, {
      method: editId ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editId
        ? { id: editId, name, department: position, salary, level: status }
        : { name, department: position, salary, level: status }
      )
    }).then(() => {
      closeModal();
      loadPositions();
      loadDashboard(); // ✅
    });
  }

  else if (type === "salary") {
    fetch(`${API_URL}/salaries`, {
      method: editId ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ employee: name, position, amount: salary })
    }).then(() => {
      closeModal();
      loadSalaries();
      loadDashboard(); // ✅
    });
  }
}

/* ================= SECTION SWITCH (FIXED) ================= */
function showSection(id) {
  document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
  document.querySelectorAll(".sidebar a").forEach(l => l.classList.remove("active"));

  document.getElementById(id).classList.add("active");

  document.querySelectorAll(".sidebar a").forEach(l => {
    if (l.textContent.trim().toLowerCase() === id) {
      l.classList.add("active");
    }
  });
}
