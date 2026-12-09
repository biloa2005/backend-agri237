import 'dotenv/config';

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value || value.trim() === '') {
    throw new Error(`Variable d'environnement manquante ou vide : ${name}`);
  }
  return value.trim();
}

export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.API_PORT || 3000),
  databaseUrl: requireEnv('DATABASE_URL'),

  // Authentification JWT
  jwtSecret: requireEnv('JWT_SECRET'),
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',

  // Compte administrateur initial
  adminEmail: requireEnv('ADMIN_EMAIL').toLowerCase(),
  adminPassword: requireEnv('ADMIN_PASSWORD'),

  // CORS & Frontend
  corsOrigin: process.env.CORS_ORIGIN || 'http://127.0.0.1:5173',
  frontendUrl: process.env.FRONTEND_URL || 'http://127.0.0.1:5173',

  // Google OAuth 2.0
  googleClientId: requireEnv('GOOGLE_CLIENT_ID'),
  googleClientSecret: requireEnv('GOOGLE_CLIENT_SECRET'),
  googleCallbackUrl:
    process.env.GOOGLE_CALLBACK_URL ||
    'http://localhost:3000/api/auth/google/callback',

  // E-mail / SMTP (Resend)
  smtpHost: process.env.SMTP_HOST?.trim() || 'smtp.resend.com',
  smtpPort: Number(process.env.SMTP_PORT || 465),
  smtpSecure: process.env.SMTP_SECURE
    ? process.env.SMTP_SECURE.trim().toLowerCase() === 'true'
    : true,
  smtpUser: process.env.SMTP_USER?.trim() || 'resend',
  smtpPass: requireEnv('SMTP_PASS'),
  mailFrom:
    process.env.MAIL_FROM?.trim() || '"Support" <onboarding@resend.dev>',

  // Chatbot Gemini
  geminiApiKey: process.env.GEMINI_API_KEY || '',
  geminiModel: process.env.GEMINI_MODEL || 'gemini-2.5-flash',
} as const;