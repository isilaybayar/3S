import { Router } from 'express';
import { query, validationResult } from 'express-validator';
import { loadData, saveSubmission } from '../utils/dataStore.js';
import { formLimiter } from '../middleware/rateLimiters.js';
import {
  contactValidators,
  dealershipValidators,
  handleValidation,
  HONEYPOT_FIELD,
} from '../validators/forms.js';

const router = Router();

// Async route hatalarını merkezi handler'a taşı
const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

// GET /api/health
router.get('/health', (req, res) => {
  res.json({ status: 'ok', uptime: Math.floor(process.uptime()), timestamp: new Date().toISOString() });
});

// GET /api/products?category=<slug>
router.get(
  '/products',
  query('category').optional().isString().trim().isLength({ max: 60 }).matches(/^[a-z0-9-]*$/),
  asyncHandler(async (req, res) => {
    if (!validationResult(req).isEmpty()) {
      return res.status(400).json({ success: false, message: 'Geçersiz kategori parametresi.' });
    }
    const products = await loadData('products');
    const { category } = req.query;
    const result = category ? products.filter((p) => p.category === category) : products;
    res.json(result);
  })
);

// GET /api/categories
router.get(
  '/categories',
  asyncHandler(async (req, res) => {
    res.json(await loadData('categories'));
  })
);

// GET /api/brands
router.get(
  '/brands',
  asyncHandler(async (req, res) => {
    res.json(await loadData('brands'));
  })
);

// GET /api/posts
router.get(
  '/posts',
  asyncHandler(async (req, res) => {
    res.json(await loadData('posts'));
  })
);

// GET /api/temsilciler — bölge temsilcileri ve şube iletişim bilgileri
router.get(
  '/temsilciler',
  asyncHandler(async (req, res) => {
    res.json(await loadData('temsilciler'));
  })
);

// Ortak form işleme: honeypot doluysa 200 dön ama kaydetme
function createFormHandler(type, fields) {
  return asyncHandler(async (req, res) => {
    if (req.body[HONEYPOT_FIELD]) {
      // Bot tespit edildi — başarı taklidi yap, işlem yapma
      return res.status(200).json({ success: true, message: 'Mesajınız alındı.' });
    }
    const payload = {};
    for (const field of fields) {
      if (req.body[field] !== undefined && req.body[field] !== '') {
        payload[field] = req.body[field];
      }
    }
    await saveSubmission(type, payload);
    res.status(200).json({ success: true, message: 'Mesajınız alındı. En kısa sürede size dönüş yapacağız.' });
  });
}

// POST /api/contact
router.post(
  '/contact',
  formLimiter,
  contactValidators,
  handleValidation,
  createFormHandler('contact', ['name', 'email', 'phone', 'subject', 'message'])
);

// POST /api/dealership
router.post(
  '/dealership',
  formLimiter,
  dealershipValidators,
  handleValidation,
  createFormHandler('dealership', ['company', 'name', 'email', 'phone', 'city', 'message'])
);

export default router;
