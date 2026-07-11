import { body, validationResult } from 'express-validator';

// Honeypot: bot'lar görünmez "website" alanını doldurur.
// Dolu gelirse 200 dönülür ama hiçbir işlem yapılmaz (route içinde kontrol edilir).
export const HONEYPOT_FIELD = 'website';

const nameRules = (field, label) =>
  body(field)
    .exists({ values: 'falsy' })
    .withMessage(`${label} zorunludur.`)
    .bail()
    .isString()
    .withMessage(`${label} metin olmalıdır.`)
    .bail()
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage(`${label} 2-100 karakter olmalıdır.`)
    .escape();

const emailRules = () =>
  body('email')
    .exists({ values: 'falsy' })
    .withMessage('E-posta zorunludur.')
    .bail()
    .isString()
    .bail()
    .trim()
    .isEmail()
    .withMessage('Geçerli bir e-posta adresi giriniz.')
    .isLength({ max: 254 })
    .withMessage('E-posta çok uzun.')
    .normalizeEmail();

const phoneRules = (required) => {
  let chain = body('phone');
  chain = required
    ? chain.exists({ values: 'falsy' }).withMessage('Telefon zorunludur.').bail()
    : chain.optional({ values: 'falsy' });
  return chain
    .isString()
    .withMessage('Telefon metin olmalıdır.')
    .bail()
    .trim()
    .matches(/^\+?[0-9\s()-]{7,20}$/)
    .withMessage('Geçerli bir telefon numarası giriniz.');
};

const messageRules = (required = true) => {
  let chain = body('message');
  chain = required
    ? chain.exists({ values: 'falsy' }).withMessage('Mesaj zorunludur.').bail()
    : chain.optional({ values: 'falsy' });
  return chain
    .isString()
    .withMessage('Mesaj metin olmalıdır.')
    .bail()
    .trim()
    .isLength({ min: 10, max: 2000 })
    .withMessage('Mesaj 10-2000 karakter olmalıdır.')
    .escape();
};

// Honeypot alanı: varsa string ve kısa olmalı (tip karmaşası engellenir)
const honeypotRules = () =>
  body(HONEYPOT_FIELD).optional().isString().isLength({ max: 200 });

// POST /api/contact — {name, email, phone?, subject, message}
export const contactValidators = [
  nameRules('name', 'Ad Soyad'),
  emailRules(),
  phoneRules(false),
  body('subject')
    .exists({ values: 'falsy' })
    .withMessage('Konu zorunludur.')
    .bail()
    .isString()
    .withMessage('Konu metin olmalıdır.')
    .bail()
    .trim()
    .isLength({ min: 2, max: 150 })
    .withMessage('Konu 2-150 karakter olmalıdır.')
    .escape(),
  messageRules(true),
  honeypotRules(),
];

// POST /api/dealership — {company, name, email, phone, city, message}
export const dealershipValidators = [
  nameRules('company', 'Firma adı'),
  nameRules('name', 'Ad Soyad'),
  emailRules(),
  phoneRules(true),
  body('city')
    .exists({ values: 'falsy' })
    .withMessage('Şehir zorunludur.')
    .bail()
    .isString()
    .withMessage('Şehir metin olmalıdır.')
    .bail()
    .trim()
    .isLength({ min: 2, max: 60 })
    .withMessage('Şehir 2-60 karakter olmalıdır.')
    .escape(),
  messageRules(true),
  honeypotRules(),
];

// Validation sonucu kontrolü — hatalıysa 400 + alan bazlı mesajlar
export function handleValidation(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Form alanlarında hatalar var.',
      errors: errors.array().map((e) => ({ field: e.path, message: e.msg })),
    });
  }
  next();
}
