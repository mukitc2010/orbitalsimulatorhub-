-- sandbox only; do not run against production until the owner approves.
-- Drops the unused main-site tables. The community schema lives in 001–004.
DROP TABLE IF EXISTS public.blog_posts, public.newsletter_signups, public.page_feedback;
