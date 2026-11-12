ALTER TABLE public.servers ADD COLUMN IF NOT EXISTS max_supply integer;
UPDATE public.servers SET active = false;
INSERT INTO public.servers (name, tier, price_ton, rate_per_hour, duration_days, active, sort, image, max_supply) VALUES
('Frost Fox', 1, 5, 1000, 30, true, 101, 'nft-1', 500),
('Mochi Cat', 1, 7, 1400, 30, true, 102, 'nft-2', 400),
('Lily Frog', 1, 10, 2000, 30, true, 103, 'nft-3', 300),
('Bao Panda', 2, 12, 2400, 30, true, 104, 'nft-4', 250),
('Hoot Owl', 2, 15, 3000, 30, true, 105, 'nft-5', 200),
('Nibbles Bunny', 2, 18, 3600, 30, true, 106, 'nft-6', 150),
('Waddle Duck', 3, 20, 4000, 30, true, 107, 'nft-7', 120),
('Koa Koala', 3, 25, 5000, 30, true, 108, 'nft-8', 100),
('Bandit Raccoon', 3, 30, 6000, 30, true, 109, 'nft-9', 80),
('Rexy Dino', 4, 35, 7000, 30, true, 110, 'nft-10', 60),
('Sunny Shiba', 4, 40, 8000, 30, true, 111, 'nft-11', 50),
('Captain Inky', 4, 50, 10000, 30, true, 112, 'nft-12', 40),
('Gold Tora', 5, 60, 12000, 30, true, 113, 'nft-13', 30),
('Princess Axo', 5, 70, 14000, 30, true, 114, 'nft-14', 20),
('Ice Ursa', 6, 85, 17000, 30, true, 115, 'nft-15', 15),
('King Leo', 7, 100, 20000, 30, true, 116, 'nft-16', 10);