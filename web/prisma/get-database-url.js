#!/usr/bin/env node
// Helper script to construct DATABASE_URL for Prisma CLI commands
const user = process.env.POSTGRES_USER || "admin";
const password = process.env.POSTGRES_PASSWORD || "password123";
const host = process.env.POSTGRES_HOST || "localhost";
const port = process.env.POSTGRES_PORT || "5432";
const db = process.env.POSTGRES_DB || "hackathon";

const url = `postgresql://${user}:${password}@${host}:${port}/${db}?schema=public`;

// Set DATABASE_URL for Prisma CLI
process.env.DATABASE_URL = url;

// Export for child processes
console.log(`export DATABASE_URL="${url}"`);
