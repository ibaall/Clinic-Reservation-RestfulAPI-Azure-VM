-- SERVICES TABLE
CREATE TABLE IF NOT EXISTS services (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_name (name)
);

-- SCHEDULES TABLE
CREATE TABLE IF NOT EXISTS schedules (
  id INT AUTO_INCREMENT PRIMARY KEY,
  doctor_name VARCHAR(100) NOT NULL,
  date DATE NOT NULL,
  time TIME NOT NULL,
  quota INT NOT NULL,
  available INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_date (date),
  INDEX idx_doctor (doctor_name),
  UNIQUE KEY unique_schedule (doctor_name, date, time)
);

-- RESERVATIONS TABLE
CREATE TABLE IF NOT EXISTS reservations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  schedule_id INT NOT NULL,
  status ENUM('booked', 'cancelled', 'completed') DEFAULT 'booked',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (schedule_id) REFERENCES schedules(id) ON DELETE CASCADE,
  INDEX idx_user (user_id),
  INDEX idx_schedule (schedule_id),
  INDEX idx_status (status),
  UNIQUE KEY unique_booking (user_id, schedule_id)
);

-- Insert sample services
INSERT INTO services (name, description, price) VALUES
('General Checkup', 'Pemeriksaan kesehatan umum', 150000),
('Dental Care', 'Perawatan gigi dan mulut', 200000),
('Eye Examination', 'Pemeriksaan mata lengkap', 175000)
ON DUPLICATE KEY UPDATE id=id;

-- Insert sample schedules
INSERT INTO schedules (doctor_name, date, time, quota, available) VALUES
('Dr. John Doe', '2026-01-10', '09:00:00', 10, 10),
('Dr. John Doe', '2026-01-10', '13:00:00', 10, 10),
('Dr. Jane Smith', '2026-01-11', '10:00:00', 8, 8),
('Dr. Jane Smith', '2026-01-11', '14:00:00', 8, 8)
ON DUPLICATE KEY UPDATE id=id;