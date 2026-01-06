CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('user', 'admin') DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_role (role)
);
-- Insert default admin user (password: admin123)
INSERT INTO users (name, email, password, role) 
VALUES (
  'Admin', 
  'admin@clinic.com', 
  '$2b$10$rQYzE6gJ6oVQ8xK.fJ5YQO5pzW5KqF5J4eJ5J5J5J5J5J5J5J5J5O',
  'admin'
) ON DUPLICATE KEY UPDATE id=id;