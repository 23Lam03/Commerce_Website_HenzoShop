// backend/server.ts
import express from 'express';
import cors from 'cors';

const app = express();

// CORS - Cấu hình đơn giản và mạnh nhất
app.use(cors({
  origin: '*',                    // Tạm thời cho phép tất cả (dễ test)
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Test route
app.get('/', (req, res) => {
  res.json({ message: '✅ Backend đang chạy tốt!' });
});

// Route test products
app.get('/api/products', (req, res) => {
  res.json({
    success: true,
    data: []
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server đang chạy tại http://localhost:${PORT}`);
});