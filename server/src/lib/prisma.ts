// src/lib/prisma.ts
// Instance unique du client Prisma pour toute l'application
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default prisma;
