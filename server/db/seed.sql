-- =============================================================================
-- SEED DATA: PORTFOLIO PLATFORM
-- Preserves existing MongoDB records and seeds complete portfolio projects
-- =============================================================================

-- Seed Projects
INSERT INTO public.projects (
    legacy_mongo_id,
    title,
    description,
    short_description,
    category,
    technologies,
    image_url,
    github_url,
    live_url,
    featured,
    display_order
) VALUES
(
    NULL,
    'NextStep AI',
    'AI-powered career development platform that analyzes resumes, evaluates ATS compatibility, and identifies skill gaps using Gemini AI. Features personalized learning roadmaps, career recommendations, and AI-powered mock interviews.',
    'AI-powered career development platform with resume analysis and roadmap generation.',
    'AI / ML',
    ARRAY['React.js', 'FastAPI', 'Python', 'Supabase', 'Gemini AI', 'Tailwind CSS'],
    'nextstep_ai.png',
    'https://github.com/Soumyaaa09/nextstep.ai',
    'https://nextstep-ai-demo.vercel.app',
    true,
    1
),
(
    '69fe285bc49ea8cabc793ede',
    'House Price Predictor',
    'Machine learning project for predicting property prices based on various property attributes and historical transaction datasets using trained regression models.',
    'Property price prediction engine using scikit-learn regression models.',
    'AI / ML',
    ARRAY['Python', 'Machine Learning', 'Scikit-Learn', 'Pandas', 'Flask'],
    'project2.jpg',
    'https://github.com/Soumyaaa09/House-price-predictor',
    '',
    false,
    2
),
(
    '69fe285bc49ea8cabc793edf',
    'Vehicle Renting Portal',
    'Web-based vehicle rental system with separate user and admin modules. Includes comprehensive booking workflow with administrator approval logic and responsive UI.',
    'Cloud-connected vehicle rental system with admin management workflow.',
    'Cloud',
    ARRAY['Flask', 'Python', 'HTML', 'CSS', 'MySQL', 'Supabase', 'AWS'],
    'project3.jpg',
    'https://github.com/Soumyaaa09/renting-portal',
    '',
    false,
    3
),
(
    NULL,
    'Task Management Suite',
    'Collaborative productivity and workflow tracking suite with Kanban boards, real-time status updates, priority tagging, and team assignment capabilities.',
    'Collaborative productivity suite featuring dynamic Kanban workflows.',
    'Full Stack',
    ARRAY['React.js', 'Node.js', 'Express', 'Socket.io', 'Supabase'],
    'task_management.png',
    'https://github.com/Soumyaaa09/Task-management',
    '',
    false,
    4
),
(
    NULL,
    'Portfolio Website',
    'Modern responsive developer portfolio with 3D WebGL animations, interactive category filtering, glassmorphic cyberpunk UI, smooth transitions, and full-stack contact API.',
    'Cyberpunk 3D developer portfolio and platform with Supabase backend.',
    'Frontend',
    ARRAY['React.js', 'Node.js', 'Supabase', 'Three.js', 'Framer Motion', 'Vite'],
    'portfolio_website.png',
    'https://github.com/Soumyaaa09/Portfolio',
    'https://portfolio-nu-mocha-89.vercel.app',
    false,
    5
)
ON CONFLICT (title) DO NOTHING;

-- Seed Messages (from existing MongoDB records)
INSERT INTO public.messages (
    legacy_mongo_id,
    name,
    email,
    subject,
    message,
    status,
    created_at
) VALUES
(
    '6a591e6cbc02e06c00b78627',
    'Soumya Ranjan Rout',
    'rsoumyaranjan214@gmail.com',
    'Inquiry',
    'Hiiii - testing contact message from portfolio.',
    'read',
    '2026-07-16T18:09:48.782Z'
),
(
    '6b0cfb131104637a3be4cc2f',
    'Soumya Ranjan Rout',
    'rsoumyaranjan214@gmail.com',
    'Project Discussion',
    'Hello from contact form submission.',
    'unread',
    '2026-11-30T04:26:59.896Z'
)
ON CONFLICT (legacy_mongo_id) DO NOTHING;
