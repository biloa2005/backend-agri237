import argon2 from 'argon2';
import { env } from '../config/env.js';
import { prisma } from '../config/prisma.js';

export async function ensureAdminExists(): Promise<void> {
  const existingAdmin = await prisma.utilisateur.findFirst({
    where: { role: 'ADMIN' },
    select: { id: true },
  });

  if (existingAdmin) {
    console.info('Un administrateur existe déjà.');
    return;
  }

  const existingAccount = await prisma.utilisateur.findUnique({
    where: { email: env.adminEmail },
    select: { id: true },
  });

  if (existingAccount) {
    throw new Error(
      `Impossible de créer l'administrateur : l'adresse ${env.adminEmail} est déjà utilisée par un compte non administrateur.`
    );
  }

  const motDePasse = await argon2.hash(env.adminPassword, {
    type: argon2.argon2id,
  });

  await prisma.utilisateur.create({
    data: {
      nom: 'Admin',
      email: env.adminEmail,
      motDePasse,
      role: 'ADMIN',
    },
  });

  console.info(`Compte administrateur créé : ${env.adminEmail}`);
}
