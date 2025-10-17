#!/bin/sh
set -e

echo "Waiting for postgres to be ready..."
until npx prisma db push --skip-generate 2>/dev/null; do
  echo "Postgres is unavailable - sleeping"
  sleep 2
done

echo "Postgres is up - running migrations"
npx prisma migrate deploy

echo "Seeding database..."
npm run db:seed

echo "Database initialization complete"
