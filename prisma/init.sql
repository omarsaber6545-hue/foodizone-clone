-- Foodizone Database Initialization Script
-- Run this after Prisma migrations to set up initial data

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";
CREATE EXTENSION IF NOT EXISTS "btree_gin";

-- Create custom types
DO $$ BEGIN
    CREATE TYPE user_role AS ENUM ('OWNER', 'ADMIN', 'MANAGER', 'CASHIER', 'KITCHEN', 'WAITER', 'DELIVERY', 'ACCOUNTANT');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
    CREATE TYPE order_status AS ENUM ('PENDING', 'CONFIRMED', 'PREPARING', 'READY', 'OUT_FOR_DELIVERY', 'DELIVERED', 'CANCELLED', 'REFUNDED');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
    CREATE TYPE order_type AS ENUM ('DINE_IN', 'TAKEAWAY', 'DELIVERY', 'ONLINE', 'WHATSAPP');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
    CREATE TYPE payment_method AS ENUM ('CASH', 'CARD', 'MEDEE', 'APPLE_PAY', 'STC_PAY', 'URPAY', 'TABBY', 'TAMARA');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
    CREATE TYPE payment_status AS ENUM ('PENDING', 'PAID', 'PARTIAL', 'REFUNDED', 'FAILED');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
    CREATE TYPE inventory_unit AS ENUM ('KG', 'G', 'L', 'ML', 'PCS', 'BOX', 'PACK');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
    CREATE TYPE recipe_unit AS ENUM ('KG', 'G', 'L', 'ML', 'PCS');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
    CREATE TYPE reservation_status AS ENUM ('PENDING', 'CONFIRMED', 'SEATED', 'COMPLETED', 'CANCELLED', 'NO_SHOW');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
    CREATE TYPE branch_status AS ENUM ('ACTIVE', 'INACTIVE', 'MAINTENANCE');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
    CREATE TYPE zatca_invoice_type AS ENUM ('STANDARD', 'SIMPLIFIED');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
    CREATE TYPE zatca_invoice_status AS ENUM ('DRAFT', 'SIGNED', 'REPORTED', 'CLEARED', 'REJECTED');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
    CREATE TYPE notification_type AS ENUM ('ORDER_NEW', 'ORDER_READY', 'ORDER_DELIVERED', 'INVENTORY_LOW', 'RESERVATION_NEW', 'RESERVATION_REMINDER', 'PAYMENT_RECEIVED', 'SYSTEM_ALERT');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- Create indexes for better performance
-- These will be created by Prisma migrations, but we can add additional ones here

-- Full-text search indexes
-- CREATE INDEX IF NOT EXISTS idx_products_name_search ON "Product" USING gin ("name" gin_trgm_ops);
-- CREATE INDEX IF NOT EXISTS idx_customers_name_search ON "Customer" USING gin ("name" gin_trgm_ops);

-- Composite indexes for common queries
-- CREATE INDEX IF NOT EXISTS idx_orders_branch_status_created ON "Order" ("branchId", "status", "createdAt" DESC);
-- CREATE INDEX IF NOT EXISTS idx_inventory_branch_stock ON "InventoryItem" ("branchId", "currentStock", "minStock");

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW."updatedAt" = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply updated_at trigger to all tables with updatedAt column
-- This will be handled by Prisma, but we can add it here for tables not managed by Prisma

-- Grant permissions
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO foodizone;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO foodizone;
GRANT ALL PRIVILEGES ON ALL FUNCTIONS IN SCHEMA public TO foodizone;

-- Set default privileges for future objects
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO foodizone;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO foodizone;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON FUNCTIONS TO foodizone;

-- Set timezone
SET TIME ZONE 'Asia/Riyadh';

-- Log initialization
INSERT INTO "AuditLog" ("branchId", "action", "entityType", "entityId", "newValues", "createdAt")
VALUES ('system', 'DATABASE_INIT', 'SYSTEM', 'init', '{"message": "Database initialized"}', NOW())
ON CONFLICT DO NOTHING;