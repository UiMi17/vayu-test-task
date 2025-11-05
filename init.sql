-- Enums
DO $$ BEGIN
  CREATE TYPE "UserStatus" AS ENUM ('pending','active','blocked');
EXCEPTION WHEN duplicate_object THEN null; END $$;

DO $$ BEGIN
  CREATE TYPE "GroupStatus" AS ENUM ('empty','notEmpty');
EXCEPTION WHEN duplicate_object THEN null; END $$;

-- Tables
CREATE TABLE IF NOT EXISTS "Group" (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  status "GroupStatus" NOT NULL DEFAULT 'notEmpty'
);

CREATE TABLE IF NOT EXISTS "User" (
  id SERIAL PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  status "UserStatus" NOT NULL DEFAULT 'pending',
  "groupId" INTEGER REFERENCES "Group"(id) ON DELETE SET NULL
);

-- Seed data
INSERT INTO "Group" (name, status) VALUES
  ('Admins', 'notEmpty'),
  ('Users', 'notEmpty')
ON CONFLICT (name) DO NOTHING;

INSERT INTO "User" (email, name, status, "groupId") VALUES
  ('john@example.com', 'John Doe', 'active', 1),
  ('jane@example.com', 'Jane Smith', 'pending', 2)
ON CONFLICT (email) DO NOTHING;