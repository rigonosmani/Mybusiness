-- =============================================================
-- Të dhëna fillestare (seed) – marrë nga lista e culture01.net
-- KUJDES: koordinatat (lat/lng) janë të përafërta – verifikoji
-- dhe plotësoji përshkrimet/fotot nga paneli ose Supabase Studio.
-- =============================================================

insert into public.categories (slug, name, color, icon, sort_order) values
  ('monumente',     '{"sq":"Monumente","en":"Monuments","de":"Denkmäler","it":"Monumenti","tr":"Anıtlar","sr":"Spomenici"}', '#C8102E', '🗿', 1),
  ('objekte',       '{"sq":"Objekte","en":"Landmarks","de":"Bauwerke","it":"Edifici","tr":"Yapılar","sr":"Objekti"}',          '#1F3A5F', '🏛️', 2),
  ('institucione',  '{"sq":"Institucione kulturore","en":"Cultural institutions","de":"Kultureinrichtungen","it":"Istituzioni culturali","tr":"Kültür kurumları","sr":"Kulturne institucije"}', '#7A4EAB', '🎭', 3),
  ('fetare',        '{"sq":"Objekte fetare","en":"Religious sites","de":"Religiöse Stätten","it":"Luoghi religiosi","tr":"Dini yapılar","sr":"Verski objekti"}', '#B07D2B', '🕌', 4),
  ('murale',        '{"sq":"Murale & art urban","en":"Murals & street art","de":"Wandbilder","it":"Murales","tr":"Duvar resimleri","sr":"Murali"}', '#E4572E', '🎨', 5),
  ('parqe',         '{"sq":"Parqe","en":"Parks","de":"Parks","it":"Parchi","tr":"Parklar","sr":"Parkovi"}',                       '#2E8B57', '🌳', 6)
on conflict (slug) do nothing;

insert into public.places (slug, name, summary, lat, lng, featured) values
  ('sheshi-adem-jashari',           'Sheshi Adem Jashari',               '{"sq":"Shesh qendror në zemër të Prishtinës.","en":"Central square in the heart of Prishtina."}', 42.6617, 21.1626, true),
  ('xhamia-sultan-mehmet-fatih',    'Xhamia Sultan Mehmet Fatih',        '{"sq":"Xhamia e Madhe e Prishtinës, nga shekulli XV.","en":"The Great Mosque of Prishtina, 15th century."}', 42.6694, 21.1666, true),
  ('xhamia-e-llapit',               'Xhamia e Llapit',                   '{"sq":"Xhami historike në qytetin e vjetër.","en":"Historic mosque in the old town."}', 42.6686, 21.1680, false),
  ('xhamia-e-jashar-pashes',        'Xhamia e Jashar Pashës',            '{"sq":"Xhami osmane me dekorime të pasura.","en":"Ottoman mosque with rich decoration."}', 42.6687, 21.1652, false),
  ('xhamia-e-carshise',             'Xhamia e Çarshisë',                 '{"sq":"Një nga xhamitë më të vjetra të qytetit.","en":"One of the oldest mosques in the city."}', 42.6699, 21.1663, false),
  ('tyrbja-e-shehlereve',           'Tyrbja e Shehlerëve në Prishtinë',  '{"sq":"Tyrbe historike në qytetin e vjetër.","en":"Historic mausoleum in the old town."}', 42.6697, 21.1672, false),
  ('teatri-oda',                    'Teatri Oda',                        '{"sq":"Teatër i pavarur bashkëkohor.","en":"Independent contemporary theatre."}', 42.6592, 21.1588, false),
  ('teatri-kombetar-i-kosoves',     'Teatri Kombëtar i Kosovës',         '{"sq":"Skena kryesore teatrore e vendit.","en":"The country''s main theatre stage."}', 42.6628, 21.1641, true),
  ('teatri-dodona',                 'Teatri Dodona',                     '{"sq":"Teatër me traditë për fëmijë dhe të rritur.","en":"Long-standing theatre for children and adults."}', 42.6652, 21.1718, false),
  ('varrezat-hebraike',             'Varrezat hebraike',                 '{"sq":"Varrezat historike hebraike të Prishtinës.","en":"Historic Jewish cemetery of Prishtina."}', 42.6566, 21.1792, false),
  ('statuja-e-skenderbeut',         'Statuja e Skënderbeut',             '{"sq":"Monumenti i heroit kombëtar.","en":"Monument to the national hero."}', 42.6624, 21.1640, true),
  ('shatervani-i-qytetit',          'Shatërvani i Qytetit',              '{"sq":"Shatërvan historik i qytetit.","en":"Historic city fountain."}', 42.6688, 21.1668, false),
  ('muralet-rruga-b',               'Muralet – Rruga B',                 '{"sq":"Murale urbane përgjatë Rrugës B.","en":"Urban murals along Street B."}', 42.6522, 21.1700, false),
  ('memoriali-pranvera-shqiptare-81','Memoriali "Pranvera Shqiptare ''81"','{"sq":"Memorial kushtuar demonstratave të vitit 1981.","en":"Memorial to the 1981 demonstrations."}', 42.6562, 21.1612, false),
  ('bulevardi-bill-klinton',        'Bulevardi Bill Klinton',            '{"sq":"Bulevard kryesor i qytetit.","en":"One of the city''s main boulevards."}', 42.6505, 21.1555, false),
  ('stacioni-i-trenit',             'Stacioni i Trenit',                 '{"sq":"Stacioni hekurudhor i Prishtinës.","en":"Prishtina railway station."}', 42.6560, 21.1490, false),
  ('stacioni-kulturor',             'Stacioni Kulturor',                 '{"sq":"Hapësirë kulturore pranë stacionit.","en":"Cultural space by the station."}', 42.6572, 21.1500, false),
  ('muralet-hekurudha',             'Muralet – Hekurudha',               '{"sq":"Murale përgjatë hekurudhës.","en":"Murals along the railway."}', 42.6545, 21.1505, false),
  ('muralet-m9',                    'Muralet – M9',                      '{"sq":"Murale në lagjen M9.","en":"Murals in the M9 neighbourhood."}', 42.6480, 21.1640, false),
  ('bulevardi-nene-tereza',         'Bulevardi Nënë Tereza',             '{"sq":"Bulevardi këmbësor në qendër të qytetit.","en":"The pedestrian boulevard in the city centre."}', 42.6605, 21.1628, true),
  ('sheshi-zahir-pajaziti',         'Sheshi Zahir Pajaziti',             '{"sq":"Shesh me monumentin e heroit.","en":"Square with the hero''s monument."}', 42.6636, 21.1652, false),
  ('kisha-shen-nikolles',           'Kisha Ortodokse e Shën Nikollës',   '{"sq":"Kishë ortodokse e shekullit XIX.","en":"19th-century Orthodox church."}', 42.6691, 21.1694, false),
  ('kisha-shen-ndou',               'Kisha Shën Ndou',                   '{"sq":"Kishë katolike në Prishtinë.","en":"Catholic church in Prishtina."}', 42.6530, 21.1720, false),
  ('katedralja-nene-tereza',        'Katedralja Nënë Tereza',            '{"sq":"Katedralja katolike e Prishtinës.","en":"Prishtina''s Catholic cathedral."}', 42.6573, 21.1588, true),
  ('hamami-i-madh',                 'Hamami i Madh',                     '{"sq":"Hamam osman i shekullit XV.","en":"15th-century Ottoman bath."}', 42.6692, 21.1660, false),
  ('biblioteka-kombetare',          'Biblioteka Kombëtare e Kosovës',    '{"sq":"Ndërtesë ikonike me kube, simbol i Prishtinës.","en":"Iconic domed building, a symbol of Prishtina."}', 42.6570, 21.1612, true),
  ('biblioteka-hivzi-sylejmani',    'Biblioteka e Qytetit Hivzi Sylejmani','{"sq":"Biblioteka e qytetit.","en":"The city library."}', 42.6641, 21.1660, false),
  ('galeria-kombetare',             'Galeria Kombëtare e Kosovës',       '{"sq":"Galeria kryesore e arteve pamore.","en":"The main visual arts gallery."}', 42.6578, 21.1596, false),
  ('galeria-e-arteve-prishtines',   'Galeria e Arteve e Prishtinës',     '{"sq":"Galeri arti e qytetit.","en":"Municipal art gallery."}', 42.6648, 21.1646, false),
  ('muzeu-i-kosoves',               'Muzeu i Kosovës',                   '{"sq":"Muzeu kombëtar në ndërtesë austro-hungareze.","en":"National museum in an Austro-Hungarian building."}', 42.6698, 21.1660, true),
  ('muzeu-etnologjik',              'Muzeu Etnologjik',                  '{"sq":"Kompleksi Emin Gjiku me jetën tradicionale.","en":"Emin Gjiku complex showing traditional life."}', 42.6714, 21.1690, true),
  ('muzeu-i-pavaresise',            'Muzeu i Pavarësisë',                '{"sq":"Muze kushtuar rrugës drejt pavarësisë.","en":"Museum dedicated to the path to independence."}', 42.6693, 21.1653, false),
  ('kino-armata',                   'Kino Armata',                       '{"sq":"Kinema e rikthyer në jetë.","en":"A revived cinema."}', 42.6620, 21.1662, false),
  ('pallati-i-rinise',              'Pallati i Rinisë dhe Sportit',      '{"sq":"Kompleks sportiv dhe kulturor.","en":"Sports and culture complex."}', 42.6590, 21.1583, false),
  ('hotel-union',                   'Hotel Union',                       '{"sq":"Ndërtesë historike në qendër.","en":"Historic building in the centre."}', 42.6640, 21.1640, false),
  ('sahat-kulla',                   'Sahat Kulla',                       '{"sq":"Kulla e sahatit nga shekulli XIX.","en":"19th-century clock tower."}', 42.6696, 21.1667, true),
  ('heroinat-memorial',             'Heroinat Memorial',                 '{"sq":"Memorial kushtuar grave gjatë luftës.","en":"Memorial dedicated to women during the war."}', 42.6584, 21.1596, false),
  ('statuja-e-ibrahim-rugoves',     'Statuja e Ibrahim Rugovës',         '{"sq":"Monument i presidentit historik.","en":"Monument to the historic president."}', 42.6606, 21.1624, false),
  ('newborn',                       'Newborn',                           '{"sq":"Monumenti i shpalljes së pavarësisë (2008).","en":"Monument of the 2008 declaration of independence."}', 42.6595, 21.1600, true),
  ('germia-park',                   'Parku i Gërmisë',                   '{"sq":"Parku më i madh natyror i Prishtinës.","en":"Prishtina''s largest natural park."}', 42.6740, 21.2050, true),
  ('parku-arkeologjik',             'Parku Arkeologjik',                 '{"sq":"Park me gjetje arkeologjike në qendër.","en":"Park with archaeological finds in the centre."}', 42.6680, 21.1641, false),
  ('ulpiana',                       'Parku Arkeologjik Ulpiana',         '{"sq":"Qyteti antik romak Ulpiana.","en":"The ancient Roman city of Ulpiana."}', 42.5980, 21.1810, true),
  ('taukbashqe',                    'Taukbashqe',                        '{"sq":"Park dhe lagje historike.","en":"Historic park and neighbourhood."}', 42.6560, 21.1780, false),
  ('kompleksi-emin-gjiku',          'Kompleksi i banimit Emin Gjiku',    '{"sq":"Shtëpi tradicionale osmane.","en":"Traditional Ottoman residence."}', 42.6716, 21.1693, false)
on conflict (slug) do nothing;

-- Lidhjet vend ↔ kategori
insert into public.place_categories (place_id, category_id)
select p.id, c.id
from (values
  ('sheshi-adem-jashari','objekte'),
  ('xhamia-sultan-mehmet-fatih','fetare'), ('xhamia-e-llapit','fetare'), ('xhamia-e-jashar-pashes','fetare'),
  ('xhamia-e-carshise','fetare'), ('tyrbja-e-shehlereve','fetare'), ('kisha-shen-nikolles','fetare'),
  ('kisha-shen-ndou','fetare'), ('katedralja-nene-tereza','fetare'),
  ('teatri-oda','institucione'), ('teatri-kombetar-i-kosoves','institucione'), ('teatri-dodona','institucione'),
  ('biblioteka-kombetare','institucione'), ('biblioteka-kombetare','objekte'),
  ('biblioteka-hivzi-sylejmani','institucione'), ('galeria-kombetare','institucione'),
  ('galeria-e-arteve-prishtines','institucione'), ('muzeu-i-kosoves','institucione'),
  ('muzeu-etnologjik','institucione'), ('muzeu-i-pavaresise','institucione'), ('kino-armata','institucione'),
  ('varrezat-hebraike','monumente'), ('statuja-e-skenderbeut','monumente'), ('shatervani-i-qytetit','monumente'),
  ('memoriali-pranvera-shqiptare-81','monumente'), ('memoriali-pranvera-shqiptare-81','objekte'),
  ('heroinat-memorial','monumente'), ('statuja-e-ibrahim-rugoves','monumente'), ('newborn','monumente'),
  ('sahat-kulla','monumente'), ('sahat-kulla','objekte'),
  ('muralet-rruga-b','murale'), ('muralet-hekurudha','murale'), ('muralet-m9','murale'),
  ('bulevardi-bill-klinton','objekte'), ('stacioni-i-trenit','objekte'), ('stacioni-kulturor','institucione'),
  ('bulevardi-nene-tereza','objekte'), ('sheshi-zahir-pajaziti','objekte'), ('hamami-i-madh','objekte'),
  ('pallati-i-rinise','objekte'), ('hotel-union','objekte'), ('kompleksi-emin-gjiku','objekte'),
  ('germia-park','parqe'), ('parku-arkeologjik','parqe'), ('ulpiana','parqe'), ('ulpiana','objekte'),
  ('taukbashqe','parqe')
) as m(place_slug, cat_slug)
join public.places p on p.slug = m.place_slug
join public.categories c on c.slug = m.cat_slug
on conflict do nothing;

insert into public.partners (role, name, website, sort_order) values
  ('{"sq":"Projekti është zbatuar nga","en":"Project implemented by"}',        'Besart Vllahinja', 'https://besartv.com', 1),
  ('{"sq":"Ky projekt është mbështetur nga","en":"Supported by"}',             'Komuna e Prishtinës', 'https://prishtina.rks-gov.net', 2),
  ('{"sq":"Partner i platformës","en":"Platform partner"}',                     'Prishtina Mall', 'https://www.prishtinamall.com', 3),
  ('{"sq":"Operimi & menaxhimi i platformës","en":"Platform operation & management"}', 'VLLNX Tech LLC', 'https://vllnx.com', 4);

-- Disa ngjarje shembull (fshiji kur të shtosh ngjarjet reale)
insert into public.events (slug, title, description, type, starts_at, ends_at, place_id, venue_name, price)
select v.slug, v.title::jsonb, v.description::jsonb, v.type, v.starts_at::timestamptz, v.ends_at::timestamptz,
       (select id from public.places where slug = v.place_slug), v.venue, v.price
from (values
  ('koncert-dhjetor-2026', '{"sq":"Koncert i fundvitit","en":"Year-end concert"}', '{"sq":"Ngjarje shembull – zëvendësoje me të dhëna reale.","en":"Sample event – replace with real data."}', 'koncert', '2026-12-20 19:00+01', '2026-12-20 21:30+01', 'teatri-kombetar-i-kosoves', null, 'Falas'),
  ('ekspozite-dimri-2026', '{"sq":"Ekspozitë dimri","en":"Winter exhibition"}', '{"sq":"Ngjarje shembull – zëvendësoje me të dhëna reale.","en":"Sample event – replace with real data."}', 'ekspozite', '2026-12-05 10:00+01', '2027-01-15 18:00+01', 'galeria-kombetare', null, 'Falas'),
  ('teater-femije-2026', '{"sq":"Shfaqje për fëmijë","en":"Children''s play"}', '{"sq":"Ngjarje shembull – zëvendësoje me të dhëna reale.","en":"Sample event – replace with real data."}', 'teater', '2026-12-13 17:00+01', null, 'teatri-dodona', null, '3 €')
) as v(slug, title, description, type, starts_at, ends_at, place_slug, venue, price)
on conflict (slug) do nothing;
