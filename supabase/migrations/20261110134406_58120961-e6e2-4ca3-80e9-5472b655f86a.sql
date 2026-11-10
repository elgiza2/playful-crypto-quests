update public.tasks set title = case title
 when 'انضم لمجتمع الأخبار' then 'Join the News Community'
 when 'شاهد 3 إعلانات' then 'Watch 3 ads'
 when 'شاهد 10 إعلانات' then 'Watch 10 ads'
 when 'شاهد 25 إعلان' then 'Watch 25 ads'
 when 'ادعُ صديقًا واحدًا' then 'Invite 1 friend'
 when 'ادعُ 3 أصدقاء' then 'Invite 3 friends'
 when 'ادعُ 5 أصدقاء' then 'Invite 5 friends'
 when 'ادعُ 10 أصدقاء' then 'Invite 10 friends'
 when 'ادعُ 25 صديق' then 'Invite 25 friends'
 when 'ادعُ 50 صديق' then 'Invite 50 friends'
 when 'العب 3 جولات' then 'Play 3 rounds'
 when 'العب 10 جولات' then 'Play 10 rounds'
 else title end,
 description = case description when 'تابع آخر التحديثات' then 'Follow the latest updates' when 'اليوم' then 'Today' else description end;