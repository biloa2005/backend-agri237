import argon2 from 'argon2';
import jwt, { type SignOptions } from 'jsonwebtoken';
import { prisma } from '../config/prisma.js';
import { env } from '../config/env.js';
import type { LoginInput, RegisterInput } from './auth.schema.js';

export class AuthError extends Error {
  constructor(
    public statusCode: number,
    message: string
  ) {
    super(message);
    this.name = 'AuthError';
  }
}

const utilisateurPublicSelect = {
  id: true,
  nom: true,
  prenom: true,
  email: true,
  telephone: true,
  role: true,
  estAgriculteur: true,
  photoUrl: true,
  adresse: true,
  estActif: true,
  createdAt: true,
};

function signToken(utilisateurId: string, role: string): string {
  const options: SignOptions = {
    expiresIn: env.jwtExpiresIn as SignOptions['expiresIn'],
  };
  return jwt.sign({ sub: utilisateurId, role }, env.jwtSecret, options);
}

export async function registerUser(input: RegisterInput) {
  const existingEmail = await prisma.utilisateur.findUnique({
    where: { email: input.email },
    select: { id: true },
  });
  if (existingEmail) {
    throw new AuthError(409, 'Un compte utilise déjà cet email');
  }

  if (input.telephone) {
    const existingPhone = await prisma.utilisateur.findUnique({
      where: { telephone: input.telephone },
      select: { id: true },
    });
    if (existingPhone) {
      throw new AuthError(409, 'Un compte utilise déjà ce numéro de téléphone');
    }
  }

  // Hachage sécurisé avec Argon2id (par défaut dans argon2)
  const motDePasseHash = await argon2.hash(input.motDePasse, {
    type: argon2.argon2id,
  });

  // Le rôle est forcé à USER à l'inscription (jamais ADMIN depuis l'API publique)
  const utilisateur = await prisma.utilisateur.create({
    data: {
      nom: input.nom,
      prenom: input.prenom,
      email: input.email,
      telephone: input.telephone,
      motDePasse: motDePasseHash,
      role: 'USER',
      estAgriculteur: input.estAgriculteur ?? false,
      adresse: input.adresse,
    },
    select: utilisateurPublicSelect,
  });

  const token = signToken(utilisateur.id, utilisateur.role);
  return { utilisateur, token };
}

export async function loginUser(input: LoginInput) {
  const userWithHash = await prisma.utilisateur.findUnique({
    where: { email: input.email },
  });

  if (!userWithHash) {
    throw new AuthError(401, 'Identifiants invalides');
  }

  const passwordValid = await argon2.verify(
    userWithHash.motDePasse,
    input.motDePasse
  );
  if (!passwordValid) {
    throw new AuthError(401, 'Identifiants invalides');
  }

  if (!userWithHash.estActif) {
    throw new AuthError(403, 'Ce compte est suspendu');
  }

  const { motDePasse: _, ...utilisateur } = userWithHash;
  const token = signToken(utilisateur.id, utilisateur.role);

  return { utilisateur, token };
}

export async function getCurrentUser(utilisateurId: string) {
  const utilisateur = await prisma.utilisateur.findUnique({
    where: { id: utilisateurId },
    select: utilisateurPublicSelect,
  });

  if (!utilisateur) {
    throw new AuthError(404, 'Utilisateur introuvable');
  }

  if (!utilisateur.estActif) {
    throw new AuthError(403, 'Ce compte est suspendu');
  }

  return utilisateur;
}