CREATE DATABASE IF NOT EXISTS krishisetu;
USE krishisetu;

-- Farmers table
CREATE TABLE IF NOT EXISTS farmers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  mobile VARCHAR(20) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE,
  password VARCHAR(255) NOT NULL,
  village VARCHAR(100),
  district VARCHAR(100),
  state VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Soil readings submitted by farmers
CREATE TABLE IF NOT EXISTS soil_readings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  farmer_id INT NOT NULL,
  location VARCHAR(120),
  ph DECIMAL(4,2),
  moisture_percent INT,
  npk VARCHAR(32),
  last_crop VARCHAR(64),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (farmer_id) REFERENCES farmers(id) ON DELETE CASCADE,
  INDEX idx_soil_farmer (farmer_id)
);

-- Advice results linked to a soil reading
CREATE TABLE IF NOT EXISTS advice (
  id INT AUTO_INCREMENT PRIMARY KEY,
  farmer_id INT NOT NULL,
  reading_id INT,
  recommended_crop VARCHAR(64),
  reasoning TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (farmer_id) REFERENCES farmers(id) ON DELETE CASCADE,
  FOREIGN KEY (reading_id) REFERENCES soil_readings(id) ON DELETE CASCADE,
  INDEX idx_advice_farmer (farmer_id)
);
