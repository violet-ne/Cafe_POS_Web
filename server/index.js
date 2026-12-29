import express from 'express';
import cors from 'cors';
import mysql from 'mysql2';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// MySQL connection pool
const pool = await mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'root',
  database: 'cafe_pos_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Health check
app.get('/api/health', async (req, res) => {
  try {
    const [rows] = await mysql.pool.query('SELECT 1 as ok');
    res.json({ ok: true, message: 'Cafe POS API is running' });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// Get all products
app.get('/api/products', async (req, res) => {
  try {
    const [rows] = await mysql.pool.query(
      'SELECT id, name, price_cents, category, image_emoji FROM products ORDER BY category, name'
    );
    res.json({
      success: true,
      products: rows.map(p => ({
        id: p.id,
        name: p.name,
        price: p.price_cents,
        category: p.category,
        image: p.image_emoji,
      })),
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Get products by category
app.get('/api/products/:category', async (req, res) => {
  try {
    const category = req.params.category;
    const [rows] = await mysql.pool.query(
      'SELECT id, name, price_cents, category, image_emoji FROM products WHERE category = ? ORDER BY name',
      [category]
    );
    res.json({
      success: true,
      category,
      products: rows.map(p => ({
        id: p.id,
        name: p.name,
        price: p.price_cents,
        category: p.category,
        image: p.image_emoji,
      })),
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Get categories
app.get('/api/categories', async (req, res) => {
  try {
    const [rows] = await mysql.pool.query('SELECT DISTINCT category FROM products ORDER BY category');
    res.json({
      success: true,
      categories: rows.map(r => r.category),
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Get all orders
app.get('/api/orders', async (req, res) => {
  try {
    const [rows] = await mysql.pool.query(`
      SELECT 
        o.id,
        o.order_number,
        o.total_cents,
        o.paid_cents,
        o.change_cents,
        o.time,
        o.status,
        (SELECT GROUP_CONCAT(CONCAT(oi.qty, 'x', oi.name) ORDER BY oi.id) FROM order_items oi WHERE oi.order_id = o.id) as items
      FROM orders o
      ORDER BY o.time DESC
    `);
    res.json({
      success: true,
      orders: rows.map(o => ({
        id: o.id,
        order_number: o.order_number,
        total: o.total_cents,
        paid: o.paid_cents,
        change: o.change_cents,
        time: o.time,
        status: o.status,
        items: o.items,
      })),
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Create a new order (checkout)
app.post('/api/orders', async (req, res) => {
  try {
    const { items, total, paid, change } = req.body;
    
    // Generate order number
    const [result] = await mysql.pool.query('SELECT MAX(order_number) as max_num FROM orders');
    const orderNumber = (result[0].max_num || 0) + 1;
    
    const orderData = { order_number: orderNumber, total: total, paid: paid, change: change, time: new Date() };
    
    // Insert order
    const [orderResult] = await mysql.pool.query('INSERT INTO orders SET ?', orderData);
    
    // Insert order items
    for (const item of items) {
      await mysql.pool.query(`
        INSERT INTO order_items (order_id, product_id, name, price_cents, qty, subtotal_cents)
        VALUES (?, ?, ?, ?, ?, ?)
      `, [
        orderResult.insertId,
        item.id,
        item.name,
        item.price,
        item.qty,
        item.price * item.qty,
      ]);
    }
    
    res.status(201).json({
      success: true,
      order_id: orderResult.insertId,
      order_number: orderNumber,
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Reset data (for development)
app.post('/api/reset', async (req, res) => {
  try {
    await mysql.pool.query('DELETE FROM order_items');
    await mysql.pool.query('DELETE FROM orders');
    res.json({ success: true, message: 'Data reset successfully' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Cafe POS API running on http://localhost:${PORT}`);
});
