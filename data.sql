-- ===============================
-- DATABASE
-- ===============================
CREATE DATABASE IF NOT EXISTS employee_management;
USE employee_management;

-- ===============================
-- USERS (LOGIN)
-- ===============================
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL,
  password VARCHAR(50) NOT NULL
);

INSERT INTO users (username, password)
VALUES ('admin', 'admin');

-- ===============================
-- DEPARTMENTS
-- ===============================
CREATE TABLE IF NOT EXISTS departments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL
);

INSERT INTO departments (name) VALUES
('HR'),
('IT'),
('Accounts');

-- ===============================
-- POSITIONS
-- ===============================
CREATE TABLE IF NOT EXISTS positions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  department VARCHAR(100),
  salary DECIMAL(10,2),
  level VARCHAR(50)
);

INSERT INTO positions (name, department, salary, level) VALUES
('Manager', 'HR', 40000, 'Senior'),
('Developer', 'IT', 35000, 'Mid'),
('Accountant', 'Accounts', 30000, 'Junior');

-- ===============================
-- EMPLOYEES
-- ===============================
CREATE TABLE IF NOT EXISTS employees (
  id INT AUTO_INCREMENT PRIMARY KEY,
  emp_id VARCHAR(50),
  name VARCHAR(100),
  department VARCHAR(100),
  position VARCHAR(100),
  email VARCHAR(100),
  phone VARCHAR(20),
  status VARCHAR(20)
);

INSERT INTO employees (emp_id, name, department, position, email, phone, status) VALUES
('EMP-1001', 'Rahim', 'HR', 'Manager', 'rahim@mail.com', '01700000001', 'Active'),
('EMP-1002', 'Karim', 'IT', 'Developer', 'karim@mail.com', '01700000002', 'Active'),
('EMP-1003', 'Hasan', 'Accounts', 'Accountant', '01700000003', 'Inactive');

-- ===============================
-- SALARIES
-- ===============================
CREATE TABLE IF NOT EXISTS salaries (
  id INT AUTO_INCREMENT PRIMARY KEY,
  employee VARCHAR(100) NOT NULL,
  position VARCHAR(100) NOT NULL,
  amount DECIMAL(10,2) NOT NULL
);

INSERT INTO salaries (employee, position, amount) VALUES
('Rahim', 'Manager', 40000),
('Karim', 'Developer', 35000),
('Hasan', 'Accountant', 30000);
