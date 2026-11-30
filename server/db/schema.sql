-- =============================================================================
-- SUPABASE POSTGRESQL SCHEMA MIGRATION: PORTFOLIO PLATFORM
-- Production Security Hardened with Role-Based RLS and Admin Authorization
-- =============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- =============================================================================
-- 1. TABLE: admin_users (Role-Based Access Control)
-- =============================================================================
CREATE TABLE IF NOT EXISTS public.admin_users (
    user_id UUID PRIMARY KEY,
    email TEXT NOT NULL UNIQUE,
    role TEXT NOT NULL DEFAULT 'admin' CHECK (role IN ('admin', 'superadmin')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

-- Only existing admins can read the admin list
DROP POLICY IF EXISTS "Admins can view admin_users" ON public.admin_users;

-- =============================================================================
-- 2. SECURITY DEFINER HELPER: is_admin()
-- Evaluates whether the current request is executed by an authorized administrator
-- Hardened with explicit search_path to prevent search_path hijacking
-- =============================================================================
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
STABLE
AS $$
BEGIN
    -- 1. Check if user ID exists in public.admin_users
    IF auth.uid() IS NOT NULL AND EXISTS (
        SELECT 1 FROM public.admin_users WHERE user_id = auth.uid()
    ) THEN
        RETURN true;
    END IF;

    -- 2. Check if user's verified email exists in public.admin_users
    IF (auth.jwt() ->> 'email') IS NOT NULL AND EXISTS (
        SELECT 1 FROM public.admin_users WHERE lower(email) = lower(auth.jwt() ->> 'email')
    ) THEN
        RETURN true;
    END IF;

    -- 3. Check if user's JWT app_metadata contains admin role
    IF (auth.jwt() -> 'app_metadata' ->> 'role') IN ('admin', 'superadmin') THEN
        RETURN true;
    END IF;

    -- 4. Check if executing with service_role secret
    IF (auth.jwt() ->> 'role') = 'service_role' THEN
        RETURN true;
    END IF;

    RETURN false;
END;
$$;

-- Restrict function execution permissions
REVOKE ALL ON FUNCTION public.is_admin() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated, anon, service_role;

DROP POLICY IF EXISTS "Admins can view admin_users" ON public.admin_users;
CREATE POLICY "Admins can view admin_users"
    ON public.admin_users
    FOR SELECT
    TO authenticated
    USING (public.is_admin());

-- =============================================================================
-- 3. TABLE: projects
-- =============================================================================
CREATE TABLE IF NOT EXISTS public.projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    legacy_mongo_id TEXT,
    title TEXT NOT NULL CHECK (length(trim(title)) > 0),
    description TEXT NOT NULL CHECK (length(trim(description)) > 0),
    short_description TEXT,
    category TEXT NOT NULL CHECK (length(trim(category)) > 0),
    technologies TEXT[] NOT NULL DEFAULT '{}',
    image_url TEXT,
    github_url TEXT,
    live_url TEXT,
    featured BOOLEAN NOT NULL DEFAULT false,
    display_order INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Indexes for projects
CREATE UNIQUE INDEX IF NOT EXISTS idx_projects_title_unique ON public.projects(title);
CREATE INDEX IF NOT EXISTS idx_projects_category ON public.projects(category);
CREATE INDEX IF NOT EXISTS idx_projects_featured_order ON public.projects(featured DESC, display_order ASC, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_projects_legacy_mongo_id ON public.projects(legacy_mongo_id);

-- Updated_at trigger function (hardened with explicit search_path)
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS tr_projects_updated_at ON public.projects;
CREATE TRIGGER tr_projects_updated_at
    BEFORE UPDATE ON public.projects
    FOR EACH ROW
    EXECUTE FUNCTION public.handle_updated_at();

-- =============================================================================
-- 4. TABLE: messages
-- =============================================================================
CREATE TABLE IF NOT EXISTS public.messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    legacy_mongo_id TEXT,
    name TEXT NOT NULL CHECK (length(trim(name)) >= 2 AND length(name) <= 120),
    email TEXT NOT NULL CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'),
    subject TEXT DEFAULT '',
    message TEXT NOT NULL CHECK (length(trim(message)) >= 2 AND length(message) <= 5000),
    status TEXT NOT NULL DEFAULT 'unread' CHECK (status IN ('unread', 'read', 'archived')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Indexes for messages
CREATE INDEX IF NOT EXISTS idx_messages_created_at ON public.messages(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_messages_status ON public.messages(status);
CREATE INDEX IF NOT EXISTS idx_messages_email ON public.messages(email);
CREATE UNIQUE INDEX IF NOT EXISTS idx_messages_legacy_mongo_id ON public.messages(legacy_mongo_id);

-- Double-lock admin_users privileges (Default Deny for modifications)
REVOKE ALL ON TABLE public.admin_users FROM PUBLIC, anon, authenticated;
GRANT SELECT ON TABLE public.admin_users TO authenticated, service_role;

-- =============================================================================
-- 5. ROW LEVEL SECURITY (RLS) POLICIES & PERMISSIONS
-- =============================================================================

ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;

-- Grant schema and table usage to API roles
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT ON public.projects TO anon, authenticated;
GRANT INSERT ON public.messages TO anon, authenticated;

-- Drop obsolete or insecure policies
DROP POLICY IF EXISTS "Public can view projects" ON public.projects;
DROP POLICY IF EXISTS "Admins can insert projects" ON public.projects;
DROP POLICY IF EXISTS "Admins can update projects" ON public.projects;
DROP POLICY IF EXISTS "Admins can delete projects" ON public.projects;

DROP POLICY IF EXISTS "Anyone can submit contact message" ON public.messages;
DROP POLICY IF EXISTS "Only admins can view messages" ON public.messages;
DROP POLICY IF EXISTS "Only admins can update messages" ON public.messages;
DROP POLICY IF EXISTS "Only admins can delete messages" ON public.messages;

-- PROJECTS POLICIES:
-- 1. Anyone (public anonymous or authenticated) can view published projects
CREATE POLICY "Public can view projects"
    ON public.projects
    FOR SELECT
    TO anon, authenticated
    USING (true);

-- 2. ONLY verified administrators can insert projects (Ordinary authenticated users BLOCKED)
CREATE POLICY "Admins can insert projects"
    ON public.projects
    FOR INSERT
    TO authenticated
    WITH CHECK (public.is_admin());

-- 3. ONLY verified administrators can update projects (Ordinary authenticated users BLOCKED)
CREATE POLICY "Admins can update projects"
    ON public.projects
    FOR UPDATE
    TO authenticated
    USING (public.is_admin())
    WITH CHECK (public.is_admin());

-- 4. ONLY verified administrators can delete projects (Ordinary authenticated users BLOCKED)
CREATE POLICY "Admins can delete projects"
    ON public.projects
    FOR DELETE
    TO authenticated
    USING (public.is_admin());

-- MESSAGES POLICIES:
-- 1. Anyone (public anonymous visitors and authenticated users) can submit contact messages
CREATE POLICY "Anyone can submit contact message"
    ON public.messages
    FOR INSERT
    TO anon, authenticated
    WITH CHECK (true);

-- 2. STRICT PRIVACY: ONLY verified administrators can view inquiries (Ordinary authenticated users & Anonymous BLOCKED)
CREATE POLICY "Only admins can view messages"
    ON public.messages
    FOR SELECT
    TO authenticated
    USING (public.is_admin());

-- 3. ONLY verified administrators can update message status (read / unread / archived)
CREATE POLICY "Only admins can update messages"
    ON public.messages
    FOR UPDATE
    TO authenticated
    USING (public.is_admin())
    WITH CHECK (public.is_admin());

-- 4. ONLY verified administrators can delete inquiries
CREATE POLICY "Only admins can delete messages"
    ON public.messages
    FOR DELETE
    TO authenticated
    USING (public.is_admin());
