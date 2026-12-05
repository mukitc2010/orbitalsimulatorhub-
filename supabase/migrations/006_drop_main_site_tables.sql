-- sandbox only; do not run against production until the owner approves.
-- Drops the unused main-site tables. Community schema is 001–003, plus seed.sql.
-- Numbers 004 and 005 are reserved for sandbox/all-features.
DROP TABLE IF EXISTS public.blog_posts, public.newsletter_signups, public.page_feedback;
