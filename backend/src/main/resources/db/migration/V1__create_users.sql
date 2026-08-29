CREATE TABLE IF NOT EXISTS users (
    id         BIGINT AUTO_INCREMENT PRIMARY KEY,
    name       VARCHAR(120) NOT NULL,
    email      VARCHAR(200) NOT NULL UNIQUE,
    password   VARCHAR(255) NOT NULL,
    role       VARCHAR(20)  NOT NULL DEFAULT 'STUDENT',
    section    VARCHAR(20),
    department VARCHAR(50),
    roll_no    VARCHAR(30),
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Admin only seeded. Students register via /register page.
-- Password = password123  (BCrypt 2a)
INSERT INTO users (name, email, password, role) VALUES
  ('Admin User', 'admin@proctai.edu', '$2a$10$d2aUTttCJOVS3akhYCMSo.I55ModXJ0wdF4o2tBlQcs8mj7joYfRO', 'ADMIN');
