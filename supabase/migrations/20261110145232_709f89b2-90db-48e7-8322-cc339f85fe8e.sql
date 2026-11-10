ALTER TABLE public.tasks ADD COLUMN IF NOT EXISTS image text;
ALTER TABLE public.withdrawals ADD COLUMN IF NOT EXISTS tx_note text;
INSERT INTO public.tasks (title, description, kind, url, target, reward, icon, active, sort, image)
VALUES ('Follow Zoomex on X', 'Follow @ZoomexOfficial on X', 'link', 'https://x.com/ZoomexOfficial', 1, 10, 'link', true, 15, 'https://unavatar.io/x/ZoomexOfficial');