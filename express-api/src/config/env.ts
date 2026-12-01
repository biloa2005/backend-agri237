const jwtSecret = process.env.JWT_SECRET;
if (!jwtSecret) {
  throw new Error('JWT_SECRET manquante dans les variables d’environnement');
}

export const env = {
  port: Number(process.env.PORT) || 3,
  jwtSecret,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || 'demander moi les clés',
};