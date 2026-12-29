-- Cafe POS MySQL Database Schema
-- For production use with persistent storage

-- Database creation
CREATE DATABASE IF NOT EXISTS cafe_pos_db;
USE cafe_pos_db;

-- Products table
CREATE TABLE IF NOT EXISTS products (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  price_cents INT NOT NULL,
  category VARCHAR(50) NOT NULL,
  image_emoji VARCHAR(10) DEFAULT '☕',
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Orders table
CREATE TABLE IF NOT EXISTS orders (
  id INT PRIMARY KEY AUTO_INCREMENT,
  order_number INT NOT NULL UNIQUE,
  total_cents INT NOT NULL,
  paid_cents INT NOT NULL,
  change_cents INT NOT NULL,
  time DATETIME NOT NULL,
  status ENUM('paid', 'refunded', 'cancelled') DEFAULT 'paid',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Order items table
CREATE TABLE IF NOT EXISTS order_items (
  id INT PRIMARY KEY AUTO_INCREMENT,
  order_id INT NOT NULL,
  product_id INT NOT NULL,
  name VARCHAR(100) NOT NULL,
  price_cents INT NOT NULL,
  qty INT NOT NULL,
  subtotal_cents INT NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- Create indexes for performance
CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_orders_time ON orders(time);
CREATE INDEX idx_order_items_order_id ON order_items(order_id);

-- Insert sample products
INSERT INTO products (name, price_cents, category, image_emoji, description) VALUES
  ('Latte', 250, 'Coffee', '☕', 'A creamy and rich coffee beverage'),
  ('Americano', 200, 'Coffee', '☕', 'A strong and refreshing coffee'),
  ('Espresso', 180, 'Coffee', '☕', 'A concentrated shot of coffee'),
  ('Cappuccino', 260, 'Coffee', '☕', 'A coffee with milk and foam'),
  ('Flat White', 270, 'Coffee', '☕', 'A creamy coffee with less foam'),
  ('Green Tea', 200, 'Tea', '🍵', 'A refreshing green tea beverage'),
  ('Black Tea', 180, 'Tea', '🍵', 'A classic black tea'),
  ('Earl Grey', 210, 'Tea', '🍵', 'A black tea with bergamot'),
  ('Chamomile', 190, 'Tea', '🍵', 'A calming herbal tea'),
  ('Croissant', 175, 'Food', '🥐', 'A buttery flaky pastry'),
  ('Muffin', 150, 'Food', '🧁', 'A sweet baked treat'),
  ('Sandwich', 350, 'Food', '🥪', 'A fresh and filling sandwich'),
  ('Cookies', 125, 'Food', '🍪', 'Delicious chocolate chip cookies'),
  ('Orange Juice', 300, 'Juice', '🍊', 'Fresh squeezed orange juice'),
  ('Apple Juice', 280, 'Juice', '🍎', 'Fresh apple juice'),
  ('Smoothie', 400, 'Juice', '🥤', 'A fruit blend smoothie');

-- Create a view for easy querying
CREATE OR REPLACE VIEW order_summary AS
SELECT 
  o.id as order_id,
  o.order_number,
  o.time,
  o.total_cents,
  o.paid_cents,
  o.change_cents,
  o.status,
  COUNT(oi.id) as item_count,
  SUM(oi.qty) as total_items
FROM orders o
LEFT JOIN order_items oi ON o.id = oi.order_id
GROUP BY o.id
ORDER BY o.time DESC;
