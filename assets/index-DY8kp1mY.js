var af=Object.defineProperty;var of=(i,e,t)=>e in i?af(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var Pe=(i,e,t)=>of(i,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const lf=`{
 "name": "Test – štvorec 40 × 30 m",
 "origin_5514": [-563000.0, -1217000.0],
 "lat_lon": [48.73, 17.03],
 "plot": [[0, 0], [40, 0], [40, 30], [0, 30]],
 "edges": ["Street", "Side", "Rear", "Side"],
 "access": [[10, 0], [30, 0]],
 "neighbours": [{"footprint": [[50, 5], [60, 5], [60, 20], [50, 20]], "height_m": 9.0}],
 "limits": {"max_coverage": 0.35, "max_floor_ratio": 1.2, "min_green": 0.25, "max_floors": 4, "max_height_m": 14.0},
 "terrain_z": null,
 "notes": "syntetický testovací pozemok"
}
`,cf=`# Referenčná vrstva: Neufert, Architects' Data, 4th ed. (EN) – BÝVANIE (PDF s. 148–179, tlačené s. 135–166).\r
# Všetko status = "unverified". DE prax (MBO, WoFlV, DIN) – SK vrstva (STN 73 4301 a i.) má prednosť.\r
\r
# ---------------------------------------------------------------- HUSTOTA\r
[[rule]]\r
id = "density.far_by_house_type"\r
domain = "urbanizmus"\r
text = "Index podlažných plôch (IPP, brutto podlažná plocha / pozemok) podľa typu zástavby, orientačne"\r
source = "Neufert 4th ed. EN, s. 137, obr. 1 (PDF s. 150)"\r
value = { detached = [0.3, 0.5], semi_detached = [0.5, 0.6], linked_courtyard = [0.6, 0.8], terraced_house = [0.6, 0.9], stepped_house = [1.5, 2.0], row_block_multistorey = [0.8, 99.0], perimeter_block = [0.8, 99.0], narrow_highrise = [1.2, 1.2], square_highrise = [1.2, 1.2] }\r
unit = "-"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "table"\r
\r
[[rule]]\r
id = "density.inhabitants_per_ha_by_house_type"\r
domain = "urbanizmus"\r
text = "Hustota obyvateľov (obyv./ha čistej stavebnej plochy) podľa typu zástavby, orientačne"\r
source = "Neufert 4th ed. EN, s. 137, obr. 1 (PDF s. 150)"\r
value = { detached = [70, 90], semi_detached = [115, 135], linked_courtyard = [150, 180], terraced_house = [200, 250], stepped_house = [300, 350], row_block_multistorey = [0, 400], perimeter_block = [400, 450], narrow_highrise = [450, 450], square_highrise = [450, 450] }\r
unit = "obyv/ha"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "table"\r
\r
[[rule]]\r
id = "density.plot_area_by_house_type"\r
domain = "urbanizmus"\r
text = "Typická výmera pozemku na jednotku (dom / blok / vežu) podľa typu zástavby; 0 = bez dolnej, 1e9 = bez hornej hranice"\r
source = "Neufert 4th ed. EN, s. 137, obr. 1 (PDF s. 150)"\r
value = { detached = [350, 450], semi_detached = [250, 300], linked_courtyard = [200, 250], terraced_house = [150, 200], row_block_multistorey = [625, 1e9], perimeter_block = [0, 1550], narrow_highrise = [5000, 1e9], square_highrise = [1875, 1e9] }\r
unit = "m2"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.5\r
check = "table"\r
\r
[[rule]]\r
id = "density.storeys_by_house_type"\r
domain = "urbanizmus"\r
text = "Podlažnosť podľa typu zástavby (nadzemné podlažia bez podkrovia)"\r
source = "Neufert 4th ed. EN, s. 137, obr. 1 (PDF s. 150)"\r
value = { detached = [1, 2], semi_detached = [1, 2], linked_courtyard = [1, 2], terraced_house = [2, 3], stepped_house = [1, 1], row_block_multistorey = [2, 4], perimeter_block = [5, 5], narrow_highrise = [10, 10], square_highrise = [10, 10] }\r
unit = "NP"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "table"\r
\r
[[rule]]\r
id = "density.gfa_by_house_type"\r
domain = "urbanizmus"\r
text = "Typická brutto podlažná plocha jednotky (dom; pri vežiach na podlažie, pri terasovom dome na terasu)"\r
source = "Neufert 4th ed. EN, s. 137, obr. 1 (PDF s. 150)"\r
value = { detached = [150, 160], semi_detached = [150, 160], linked_courtyard = [150, 160], terraced_house = [130, 150], stepped_house_per_terrace = [130, 150], row_block_multistorey = [500, 1e9], perimeter_block = [1250, 1250], narrow_highrise_per_storey = [600, 600], square_highrise_per_storey = [225, 225] }\r
unit = "m2"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.5\r
check = "table"\r
\r
[[rule]]\r
id = "density.quarter_model"\r
domain = "urbanizmus"\r
text = "Modelová štvrť: pri IPP 0,8 (viacpodlažné pásy) žije 6 500 obyv. na 75 ha brutto (900 × 900 m); pri IPP 0,4 (RD) na 235 ha (1 500 × 1 500 m)"\r
source = "Neufert 4th ed. EN, s. 137 (PDF s. 150)"\r
value = { inhabitants = 6500, far_dense = 0.8, area_ha_dense = 75.0, far_sparse = 0.4, area_ha_sparse = 235.0 }\r
unit = "-"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.5\r
check = "table"\r
\r
[[rule]]\r
id = "density.supply_distance_max"\r
domain = "urbanizmus"\r
text = "Najväčšia vzdialenosť k zariadeniam základnej vybavenosti, aby boli dostupné pešo/bicyklom"\r
source = "Neufert 4th ed. EN, s. 137 (PDF s. 150)"\r
value = 500.0\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "max"\r
\r
# ---------------------------------------------------------------- ORIENTÁCIA\r
[[rule]]\r
id = "orient.room_sector"\r
domain = "denne_svetlo"\r
text = "Odporúčaná svetová strana miestností (kompas optimálnej orientácie + text kapitol miestností)"\r
source = "Neufert 4th ed. EN, s. 138, obr. 1; s. 149, 154, 157, 160, 163 (PDF s. 151, 162, 167, 170, 173, 176)"\r
value = { living = ["S", "SW", "W"], dining = ["S", "W"], breakfast = ["S", "E", "SE"], bedroom_parents = ["E", "SE"], bedroom_children = ["S", "SW", "W"], guest = ["SE"], kitchen = ["NE", "NW"], bath = ["N"], wc = ["N", "NE"], utility = ["NE"], larder = ["N"], storage = ["N", "NW"], stair = ["NW", "N"], entrance = ["N", "NE"], terrace_loggia = ["S", "SW", "SE"] }\r
unit = "-"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "table"\r
\r
[[rule]]\r
id = "orient.plot_road_side"\r
domain = "denne_svetlo"\r
text = "Poloha domu na pozemku podľa strany cesty: pozemok južne od cesty → dom pri ceste, záhrada na juh; severne od cesty → dom vzadu, slnečná predzáhrada; cesta S–J → záhrada a obytné miestnosti na východ"\r
source = "Neufert 4th ed. EN, s. 138, obr. 4 (PDF s. 151)"\r
value = { plot_south_of_road = "house_front", plot_north_of_road = "house_back", road_north_south = "garden_east" }\r
unit = "-"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "table"\r
\r
# ---------------------------------------------------------------- PRÍSTUP / SEKCIE\r
[[rule]]\r
id = "housing.depth_min"\r
domain = "bytovy_dom"\r
text = "Najmenšia hĺbka traktu obojstranne orientovaného bytového domu (sekcia 2 byty/podlažie, chodbový pôdorys)"\r
source = "Neufert 4th ed. EN, s. 142, obr. 2; s. 145, obr. 1–2 (PDF s. 155, 158)"\r
value = 9.0\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "min"\r
\r
[[rule]]\r
id = "housing.depth_max"\r
domain = "bytovy_dom"\r
text = "Najväčšia bežná hĺbka traktu sekcie 2 byty/podlažie a radového domu (hlbšie len s centrálnou zónou alebo bodovým domom)"\r
source = "Neufert 4th ed. EN, s. 142, obr. 2; s. 144; s. 145, obr. 3 (PDF s. 155, 157, 158)"\r
value = 12.0\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "max"\r
\r
[[rule]]\r
id = "housing.section_by_flats_per_floor"\r
domain = "bytovy_dom"\r
text = "Rozmery sekcie podľa počtu bytov na podlažie pri jednom schodisku: šírka (pozdĺž fasády) a hĺbka v m"\r
source = "Neufert 4th ed. EN, s. 142, obr. 1, 2, 4 (PDF s. 155)"\r
value = { "1" = { w = [8.0, 10.0], d = [13.0, 16.0] }, "2" = { w = [10.0, 12.0], d = [10.0, 12.0] }, "2_deep" = { w = [13.0, 13.0], d = [15.0, 18.0] }, "4" = { w = [25.0, 35.0], d = [12.0, 15.0] } }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "table"\r
\r
[[rule]]\r
id = "housing.flats_per_core"\r
domain = "bytovy_dom"\r
text = "Počet bytov na schodisko a podlažie: 1 = neekonomické (mestská vila), 2 = najbežnejšie, 3 = vhodné aj do nárožia, 4 = bodový dom pri dobrom pôdoryse"\r
source = "Neufert 4th ed. EN, s. 142 (PDF s. 155)"\r
value = { min = 1, max = 4 }\r
unit = "ks"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "range"\r
\r
[[rule]]\r
id = "housing.lift_from_floors"\r
domain = "bytovy_dom"\r
text = "Výťah povinný pri viac ako 5 plných podlažiach (DE MBO); pri 1 byte/podlažie bez výťahu bežne max. 4 podlažia"\r
source = "Neufert 4th ed. EN, s. 142 (PDF s. 155)"\r
value = 6\r
unit = "NP"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.5\r
check = "min"\r
\r
[[rule]]\r
id = "housing.highrise_height"\r
domain = "poziar"\r
text = "Výška podlahy najvyššieho podlažia, od ktorej platia predpisy pre výškové budovy (DE: 22 m)"\r
source = "Neufert 4th ed. EN, s. 142 (PDF s. 155)"\r
value = 22.0\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.5\r
check = "max"\r
\r
[[rule]]\r
id = "housing.deck_bay"\r
domain = "bytovy_dom"\r
text = "Pavlačový dom – príklady modulu jednotky (šírka × hĺbka traktu): mezonet a jednopodlažný byt"\r
source = "Neufert 4th ed. EN, s. 140, obr. 3–5 (PDF s. 153)"\r
value = { maisonette = { w = 4.0, d = 10.0 }, flat = { w = 8.0, d = 10.0 }, split_level = { w = 8.0, d = 10.0 } }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.5\r
check = "table"\r
\r
[[rule]]\r
id = "housing.rowhouse_width"\r
domain = "bytovy_dom"\r
text = "Šírka radového domu"\r
source = "Neufert 4th ed. EN, s. 144 (PDF s. 157)"\r
value = { min = 4.0, max = 8.0 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "range"\r
\r
[[rule]]\r
id = "housing.rowhouse_depth_max"\r
domain = "bytovy_dom"\r
text = "Ekonomická hĺbka radového domu (nad ňu vzniká tmavá stredná zóna)"\r
source = "Neufert 4th ed. EN, s. 144 (PDF s. 157)"\r
value = 12.0\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "max"\r
\r
[[rule]]\r
id = "housing.rowhouse_storeys"\r
domain = "bytovy_dom"\r
text = "Rozumná podlažnosť domov s radovým prístupom (radové, átriové, reťazové)"\r
source = "Neufert 4th ed. EN, s. 139 (PDF s. 152)"\r
value = { min = 2, max = 3 }\r
unit = "NP"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "range"\r
\r
[[rule]]\r
id = "housing.stepped_slope"\r
domain = "bytovy_dom"\r
text = "Uhol terasovania terasového domu (výška podlažia / hĺbka terasy) zodpovedá sklonu svahu"\r
source = "Neufert 4th ed. EN, s. 141 (PDF s. 154)"\r
value = { min = 8.0, max = 40.0 }\r
unit = "°"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "range"\r
\r
[[rule]]\r
id = "housing.stepped_trough_depth"\r
domain = "bytovy_dom"\r
text = "Hĺbka zábradlového žľabu terasy proti pohľadu na nižšiu terasu: x = a · (ha − ht) / hc (a = krok terás, ha = výška oka, ht = výška žľabu/parapetu, hc = výška podlažia)"\r
source = "Neufert 4th ed. EN, s. 141, obr. 5 (PDF s. 154)"\r
value = "x = a * (ha - ht) / hc"\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.5\r
check = "geom"\r
\r
[[rule]]\r
id = "housing.entrance_recess"\r
domain = "bytovy_dom"\r
text = "Zapustený vstup do domu: šírka ≥ 1,25 m (lepšie 1,50 m), hĺbka cca 1,0 m"\r
source = "Neufert 4th ed. EN, s. 146, obr. 2, 5 (PDF s. 159)"\r
value = { w = 1.25, w_rec = 1.5, d = 1.0 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "size"\r
\r
[[rule]]\r
id = "housing.bike_storage_per_occupant"\r
domain = "bytovy_dom"\r
text = "Spoločná miestnosť pre bicykle a kočíky: rátať aspoň 1 vozidlo na obyvateľa (vrátane detí), pri vstupe/na úrovni ulice"\r
source = "Neufert 4th ed. EN, s. 165 (PDF s. 178)"\r
value = 1.0\r
unit = "ks/obyv"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "min"\r
\r
# ---------------------------------------------------------------- BYT\r
[[rule]]\r
id = "unit.area_by_persons"\r
domain = "byt"\r
text = "Horná hranica obytnej plochy dotovaného bytu podľa veľkosti domácnosti (DE príklad), +10 m² za každú ďalšiu osobu"\r
source = "Neufert 4th ed. EN, s. 136, obr. 4 (PDF s. 149)"\r
value = { "1" = 50.0, "2" = 60.0, "3" = 75.0, "4" = 85.0, extra_per_person = 10.0 }\r
unit = "m2"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.5\r
check = "table"\r
\r
[[rule]]\r
id = "unit.outdoor_area_factor"\r
domain = "byt"\r
text = "Započítanie balkóna/lodžie/terasy do obytnej plochy (DE WoFlV): bežne 25 %, najviac 50 %; priestor so svetlou výškou 1–2 m na 50 %, pod 1 m 0 %"\r
source = "Neufert 4th ed. EN, s. 136, obr. 3; s. 155 (PDF s. 149, 168)"\r
value = { balcony = 0.25, balcony_max = 0.5, height_1_2m = 0.5, height_lt_1m = 0.0 }\r
unit = "-"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.5\r
check = "ratio"\r
\r
[[rule]]\r
id = "unit.entry_door"\r
domain = "byt"\r
text = "Vstupné dvere bytu prístupného výťahom: svetlá šírka ≥ 0,90 m, výška ≥ 2,10 m, bez prahu"\r
source = "Neufert 4th ed. EN, s. 146 (PDF s. 159)"\r
value = { w = 0.9, h = 2.1 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.9\r
check = "size"\r
\r
[[rule]]\r
id = "unit.storage_share"\r
domain = "byt"\r
text = "Skladovací priestor vo väčších bytoch ≈ 2 % podlahovej plochy (môže byť rozdelený), časť pri kuchyni"\r
source = "Neufert 4th ed. EN, s. 162 (PDF s. 175)"\r
value = 0.02\r
unit = "-"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "ratio"\r
\r
[[rule]]\r
id = "room.clear_height_min"\r
domain = "byt"\r
text = "Najmenšia svetlá výška obytnej miestnosti (vrátane kuchyne) – DE"\r
source = "Neufert 4th ed. EN, s. 149; s. 167 (PDF s. 162, 180)"\r
value = 2.4\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "min"\r
\r
[[rule]]\r
id = "room.window_floor_ratio_min"\r
domain = "denne_svetlo"\r
text = "Plocha okna (stavebný otvor) obytnej miestnosti a kuchyne ≥ 1/8 podlahovej plochy – DE"\r
source = "Neufert 4th ed. EN, s. 149; s. 167 (PDF s. 162, 180)"\r
value = 0.125\r
unit = "-"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "ratio"\r
\r
[[rule]]\r
id = "room.entrance_hall_size"\r
domain = "byt"\r
text = "Pohybová plocha predsiene (privítanie, vyzliekanie kabátov): ≥ 2,15 × 1,30 m; šatník 1,0 m na 6 háčikov"\r
source = "Neufert 4th ed. EN, s. 147, obr. 1–4, 6 (PDF s. 160)"\r
value = { w = 2.15, d = 1.3 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "size"\r
\r
[[rule]]\r
id = "room.hall_width_min"\r
domain = "byt"\r
text = "Najmenšia šírka chodby v byte (umožní míňanie dvoch osôb; bez skríň)"\r
source = "Neufert 4th ed. EN, s. 148 (PDF s. 161)"\r
value = 1.0\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "min"\r
\r
[[rule]]\r
id = "room.corridor_width_by_doors"\r
domain = "byt"\r
text = "Najmenšia šírka chodby podľa usporiadania a otvárania dverí; [malá prevádzka, silná prevádzka], null = neuvedené"\r
source = "Neufert 4th ed. EN, s. 148, obr. 2 (PDF s. 161)"\r
value = { one_side_into_rooms = [0.9, 1.3], both_sides_into_rooms = [1.6, 1.6], one_side_into_corridor = [1.4, 1.8], both_sides_into_corridor = [2.2, 2.2], both_sides_opposite_into_corridor = [2.4, 2.6] }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "table"\r
\r
[[rule]]\r
id = "room.kitchen_area_min"\r
domain = "byt"\r
text = "Plocha pracovnej kuchyne (1-radová, 2-radová, U) – spodná hranica rozsahu 5,5–9,5 m²"\r
source = "Neufert 4th ed. EN, s. 150 (PDF s. 163)"\r
value = 5.5\r
unit = "m2"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "min"\r
\r
[[rule]]\r
id = "room.kitchen_area_by_type"\r
domain = "byt"\r
text = "Plocha kuchyne podľa typu: pracovná 5,5–9,5; s jedálenským kútom od cca 10; dobrá L-kuchyňa s jedálňou cca 14"\r
source = "Neufert 4th ed. EN, s. 150 (PDF s. 163)"\r
value = { working = [5.5, 9.5], with_dining = [10.0, 14.0] }\r
unit = "m2"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "table"\r
\r
[[rule]]\r
id = "room.kitchen_aisle_width"\r
domain = "byt"\r
text = "Pohybový priestor medzi linkami kuchyne: odporúčané 1,50 m, min. 1,20 m"\r
source = "Neufert 4th ed. EN, s. 149, obr. 1 (PDF s. 162)"\r
value = 1.2\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "min"\r
\r
[[rule]]\r
id = "room.kitchen_width_min"\r
domain = "byt"\r
text = "Svetlá šírka dvojradovej kuchyne (2 × 0,60 linka + ulička): odporúčané 2,70 m, min. 2,40 m (+ cca 3 cm k stene na každej strane)"\r
source = "Neufert 4th ed. EN, s. 149, obr. 1 (PDF s. 162)"\r
value = 2.4\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "min"\r
\r
[[rule]]\r
id = "room.kitchen_run_elements"\r
domain = "byt"\r
text = "Minimálne dĺžky prvkov kuchynskej linky (hĺbka 0,60 m; horné skrinky ≤ 0,40 m)"\r
source = "Neufert 4th ed. EN, s. 149, obr. 3 (PDF s. 162)"\r
value = { depth = 0.6, worktop_cooker_sink = 0.6, worktop_large = 1.2, worktop_beside_cooker = 0.3, worktop_beside_sink = 0.6, set_down = 0.6, cooker = 0.6, fridge = 0.6, dishwasher = 0.6, sink_single = 0.9, sink_double = 1.2, broom_cupboard = 0.6 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "table"\r
\r
[[rule]]\r
id = "room.dining_place"\r
domain = "byt"\r
text = "Plocha stola na jedno miesto (š × h) + stredný pás 0,20 m"\r
source = "Neufert 4th ed. EN, s. 154, obr. 1 (PDF s. 167)"\r
value = { w = 0.6, d = 0.4 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "size"\r
\r
[[rule]]\r
id = "room.dining_min_persons"\r
domain = "byt"\r
text = "Jedálenský kút má vždy umožniť stolovanie najmenej 4 osôb"\r
source = "Neufert 4th ed. EN, s. 154 (PDF s. 167)"\r
value = 4\r
unit = "osôb"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "min"\r
\r
[[rule]]\r
id = "room.dining_area_by_persons"\r
domain = "byt"\r
text = "Plocha jedálenskej zostavy (stôl + stoličky) podľa počtu osôb: [bez odsunutia stoličky, s odsunutím]"\r
source = "Neufert 4th ed. EN, s. 154, obr. 12 (PDF s. 167)"\r
value = { "4" = [2.34, 2.6], "5" = [3.24, 3.8], "6" = [3.51, 3.9], "7" = [4.41, 5.1], "8" = [4.68, 5.2] }\r
unit = "m2"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "table"\r
\r
[[rule]]\r
id = "room.dining_clearance"\r
domain = "byt"\r
text = "Pohybový pás vedľa stola (vľavo a vpravo) / prírastok na každé ďalšie miesto pri rohovej lavici"\r
source = "Neufert 4th ed. EN, s. 154 (PDF s. 167)"\r
value = 0.8\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "min"\r
\r
[[rule]]\r
id = "room.living_size_ref"\r
domain = "byt"\r
text = "Referenčné rozmery obývacej zóny: viacúčelová obývačka s kuchyňou a jedálňou 6,0 × 5,0 m; klasická obývačka s jedálňou 8,0 × 4,5 m"\r
source = "Neufert 4th ed. EN, s. 157, obr. 6–7 (PDF s. 170)"\r
value = { all_purpose = { w = 6.0, d = 5.0 }, classic_with_dining = { w = 8.0, d = 4.5 } }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.5\r
check = "table"\r
\r
[[rule]]\r
id = "room.bedroom_area_min"\r
domain = "byt"\r
text = "Najmenšia plocha spálne pre 1 osobu (detská/jednolôžková)"\r
source = "Neufert 4th ed. EN, s. 157, obr. 3 (PDF s. 170)"\r
value = 8.0\r
unit = "m2"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "min"\r
\r
[[rule]]\r
id = "room.bedroom_double_area_min"\r
domain = "byt"\r
text = "Najmenšia plocha spálne rodičov / dvojlôžkovej izby"\r
source = "Neufert 4th ed. EN, s. 157, obr. 2–3 (PDF s. 170)"\r
value = 13.0\r
unit = "m2"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "min"\r
\r
[[rule]]\r
id = "room.bedroom_width_min"\r
domain = "byt"\r
text = "Najmenšia šírka jednolôžkovej izby"\r
source = "Neufert 4th ed. EN, s. 157, obr. 3 (PDF s. 170)"\r
value = 2.6\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "min"\r
\r
[[rule]]\r
id = "room.bedroom_size_by_type"\r
domain = "byt"\r
text = "Minimálne rozmery izieb (š × h): jednolôžková, malá dvojlôžková, rodičovská, flexibilná individuálna (vozík 1,5 × 1,5), deliteľná dvojlôžková (16,5 m²)"\r
source = "Neufert 4th ed. EN, s. 157, obr. 1–4 (PDF s. 170)"\r
value = { single = { w = 2.6, d = 3.1 }, twin_small = { w = 3.5, d = 3.1 }, parents = { w = 3.6, d = 3.5 }, flexible_wheelchair = { w = 3.6, d = 3.5 }, twin_partitionable = { w = 5.0, d = 3.1 } }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "table"\r
\r
[[rule]]\r
id = "room.walkin_wardrobe_depth"\r
domain = "byt"\r
text = "Hĺbka prístavného šatníka (walk-in) pri rodičovskej spálni"\r
source = "Neufert 4th ed. EN, s. 157, obr. 2 (PDF s. 170)"\r
value = 1.6\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.5\r
check = "min"\r
\r
[[rule]]\r
id = "room.bath_area_min"\r
domain = "byt"\r
text = "Najmenšia kúpeľňa (sprchovací kút + umývadlo + WC): 1,60 × 2,00 m"\r
source = "Neufert 4th ed. EN, s. 161, obr. 5 (PDF s. 174)"\r
value = 3.2\r
unit = "m2"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "min"\r
\r
[[rule]]\r
id = "room.bath_size_by_type"\r
domain = "byt"\r
text = "Minimálne rozmery hygienických miestností (š × h)"\r
source = "Neufert 4th ed. EN, s. 161, obr. 3–8, 10–11 (PDF s. 174)"\r
value = { wc_washbasin = { w = 1.0, d = 2.1 }, wc_handbasin = { w = 1.15, d = 1.65 }, shower_room = { w = 1.6, d = 2.0 }, shower_room_washer = { w = 1.6, d = 2.15 }, bathtub_room = { w = 2.35, d = 1.7 }, full_bath = { w = 2.7, d = 1.55 }, full_bath_washer = { w = 3.15, d = 1.9 }, accessible_shower = { w = 3.15, d = 2.45 } }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "table"\r
\r
[[rule]]\r
id = "room.sanitary_fixture"\r
domain = "byt"\r
text = "Pôdorysné rozmery zariaďovacích predmetov (š × h)"\r
source = "Neufert 4th ed. EN, s. 160, obr. 2 (PDF s. 173)"\r
value = { washbasin = [0.6, 0.55], washbasin_double = [1.2, 0.55], vanity = [0.7, 0.6], hand_basin = [0.45, 0.35], bidet = [0.4, 0.6], bathtub = [1.7, 0.75], shower_tray = [0.8, 0.8], wc_flush = [0.4, 0.75], wc_wall_cistern = [0.4, 0.6], washing_machine = [0.6, 0.6] }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "table"\r
\r
[[rule]]\r
id = "room.sanitary_spacing"\r
domain = "byt"\r
text = "Osové vzdialenosti predmetov: os od steny 0,45 m (min. 0,40), os–os 0,675 m (min. 0,60)"\r
source = "Neufert 4th ed. EN, s. 160, obr. 3 (PDF s. 173)"\r
value = { wall_axis = 0.45, wall_axis_min = 0.4, axis_axis = 0.675, axis_axis_min = 0.6 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "table"\r
\r
[[rule]]\r
id = "room.storage_area_min"\r
domain = "byt"\r
text = "Komora v byte: ≥ 1 m² so svetlou šírkou ≥ 0,75 m (popri pivnici); dvere otvárať von"\r
source = "Neufert 4th ed. EN, s. 162 (PDF s. 175)"\r
value = 1.0\r
unit = "m2"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "min"\r
\r
[[rule]]\r
id = "room.storage_width_min"\r
domain = "byt"\r
text = "Najmenšia svetlá šírka komory v byte"\r
source = "Neufert 4th ed. EN, s. 162 (PDF s. 175)"\r
value = 0.75\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "min"\r
\r
[[rule]]\r
id = "room.utility_run_length"\r
domain = "byt"\r
text = "Dĺžka zostavy práčovne/technickej miestnosti (práčka+sušička, umývadlo, kôš, pracovná doska, žehlič, skrinka): cca 3,80 m, lepšie 4,60 m"\r
source = "Neufert 4th ed. EN, s. 163, obr. 9 (PDF s. 176)"\r
value = 3.8\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.5\r
check = "min"\r
\r
[[rule]]\r
id = "room.balcony_size"\r
domain = "byt"\r
text = "Minimálne rozmery vonkajšieho priestoru (š × h, vrátane miesta pre zábradlie/zeleň): otvorený balkón, rohový balkón, lodžia"\r
source = "Neufert 4th ed. EN, s. 155, obr. 3–5 (PDF s. 168)"\r
value = { open = { w = 1.8, d = 1.2 }, corner = { w = 2.8, d = 1.8 }, loggia = { w = 3.5, d = 2.1 } }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "table"\r
\r
[[rule]]\r
id = "room.balcony_area_by_persons"\r
domain = "byt"\r
text = "Plocha balkóna podľa počtu osôb: 1–2 os. 6 m²; 3–4 os. 7 m² (pohodlne 10 m²); 5–6 os. 9 m²"\r
source = "Neufert 4th ed. EN, s. 155, obr. 14–15 (PDF s. 168)"\r
value = { "1-2" = 6.0, "3-4" = 7.0, "3-4_rec" = 10.0, "5-6" = 9.0 }\r
unit = "m2"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "table"\r
`,uf=`# Neufert 4th ed. EN – referenčná vrstva: denné svetlo, preslnenie, tienenie, odstupy (DIN 5034, MBO).\r
# Status unverified. SK vrstva (STN 73 0580, STN 73 4301, vyhl. 532/2002) prepíše rovnaké id.\r
\r
[[rule]]\r
id = "daylight.df_min_residential"\r
domain = "denne_svetlo"\r
text = "Najmenší činiteľ denného osvetlenia D_min v obytnej miestnosti (kontrolný bod v strede miestnosti, rovina 0,85 m) – DIN 5034"\r
source = "Neufert 4th ed. EN, s. 495 (PDF s. 508)"\r
value = 1.0\r
unit = "%"\r
status = "unverified"\r
kind = "soft"\r
weight = 1.0\r
check = "min"\r
\r
[[rule]]\r
id = "daylight.df_min_work"\r
domain = "denne_svetlo"\r
text = "Najmenší činiteľ denného osvetlenia D_min v pracovnej miestnosti: bočné okná (najhlbší bod) / horné svetlo"\r
source = "Neufert 4th ed. EN, s. 495–497 (PDF s. 508–510)"\r
value = { side = 2.0, rooflight = 4.0 }\r
unit = "%"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.9\r
check = "min"\r
\r
[[rule]]\r
id = "daylight.uniformity_min"\r
domain = "denne_svetlo"\r
text = "Rovnomernosť denného osvetlenia G = D_min/D_max: bočné okná / horné svetlo"\r
source = "Neufert 4th ed. EN, s. 495–498 (PDF s. 508–511)"\r
value = { side = 0.1667, rooflight = 0.5 }\r
unit = "-"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "min"\r
\r
[[rule]]\r
id = "daylight.reference_plane"\r
domain = "denne_svetlo"\r
text = "Porovnávacia rovina pre výpočet D: výška nad podlahou a odsadenie kontrolných bodov od stien"\r
source = "Neufert 4th ed. EN, s. 495, obr. 3 (PDF s. 508)"\r
value = { h = 0.85, wall_offset = 1.0 }\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "size"\r
\r
[[rule]]\r
id = "daylight.window_width_ratio_min"\r
domain = "denne_svetlo"\r
text = "Najmenšia šírka okna (svetlá, pred povrchovými úpravami) ako podiel šírky miestnosti – kvôli výhľadu (DIN 5034)"\r
source = "Neufert 4th ed. EN, s. 495, obr. 6 (PDF s. 508)"\r
value = 0.65\r
unit = "-"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "ratio"\r
\r
[[rule]]\r
id = "daylight.depth_limit_by_obstruction"\r
domain = "denne_svetlo"\r
text = "Hĺbka miestnosti, do ktorej ešte stačí okno so šírkou 65 % šírky miestnosti, podľa uhla tienenia protiľahlou zástavbou α (referenčná miestnosť š 2,8 m, sv. výška 2,5 m, parapet 0,85 m, okno 1,35 m); za hranicou treba 65–100 % alebo nevyhovie. Hodnoty odčítané z grafu – PRIBLIŽNÉ"\r
source = "Neufert 4th ed. EN, s. 495, obr. 6 (PDF s. 508)"\r
value = [[0.0, 8.0], [15.0, 8.0], [30.0, 6.5], [45.0, 5.0]]\r
unit = "° → m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "table"\r
\r
[[rule]]\r
id = "daylight.window_area_by_depth"\r
domain = "denne_svetlo"\r
text = "Orientačná plocha okien ako podiel podlahovej plochy podľa hĺbky miestnosti (pracovné priestory): ≤ 8 m / 8–11 m / 11–14 m / > 14 m"\r
source = "Neufert 4th ed. EN, s. 496 (PDF s. 509)"\r
value = [[8.0, 0.16, 0.20], [11.0, 0.25, 0.25], [14.0, 0.30, 0.30], [999.0, 0.35, 0.35]]\r
unit = "m → - (hĺbka do, podiel min, max)"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "table"\r
\r
[[rule]]\r
id = "daylight.rooflight_area_ratio"\r
domain = "denne_svetlo"\r
text = "Plocha svetlíkov (horné svetlo) ako podiel pôdorysnej plochy pri G ≥ 1:2"\r
source = "Neufert 4th ed. EN, s. 497 (PDF s. 510)"\r
value = { min = 0.16, max = 0.22 }\r
unit = "-"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "range"\r
\r
[[rule]]\r
id = "daylight.rooflight_spacing_ratio"\r
domain = "denne_svetlo"\r
text = "Pomer osovej vzdialenosti svetlíkov k výške miestnosti (ke = O/h): cieľ 1,2–1,4, únosné do 1,7, kritické do 2,0, vyhnúť sa > 2,0"\r
source = "Neufert 4th ed. EN, s. 497, obr. 4 (PDF s. 510)"\r
value = { target_max = 1.4, tolerable_max = 1.7, critical_max = 2.0 }\r
unit = "-"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "max"\r
\r
[[rule]]\r
id = "daylight.side_vs_roof_factor"\r
domain = "denne_svetlo"\r
text = "Pomer plochy bočného okna k ploche strešného otvoru pre rovnakú osvetlenosť (zenit je 3× jasnejší ako horizont)"\r
source = "Neufert 4th ed. EN, s. 497 (PDF s. 510)"\r
value = 5.5\r
unit = "-"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.4\r
check = "ratio"\r
\r
[[rule]]\r
id = "daylight.sun_noon_elevation"\r
domain = "denne_svetlo"\r
text = "Výška slnka na poludnie: γ = 90° − φ + δ; deklinácia δ = +23,5° (21. 6.), 0° (21. 3./23. 9.), −23,5° (21. 12.). Pri φ = 51° dáva 62,5° / 39° / 15,5°; pre φ = 48° pripočítať cca 3,5°"\r
source = "Neufert 4th ed. EN, s. 488–490 (PDF s. 501–503)"\r
value = { decl_summer = 23.5, decl_equinox = 0.0, decl_winter = -23.5 }\r
unit = "°"\r
status = "unverified"\r
kind = "hard"\r
check = "geom"\r
\r
[[rule]]\r
id = "daylight.overhang_projection"\r
domain = "denne_svetlo"\r
text = "Vyloženie clony (prekladu/strechy/balkóna) nad južným oknom: A = tan(α) · H_okna − D_steny, kde α = 90° − výška slnka (tieňový uhol). Pri 51,5° s. š.: 21. 6. α = 27°, 1. 5./31. 7. α = 40°, rovnodennosť α = 50°"\r
source = "Neufert 4th ed. EN, s. 500, obr. 2 (PDF s. 513)"\r
value = { alpha_summer = 27.0, alpha_may_jul = 40.0, alpha_equinox = 50.0 }\r
unit = "°"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "geom"\r
\r
[[rule]]\r
id = "daylight.sun_hours_possible"\r
domain = "denne_svetlo"\r
text = "Astronomicky možné trvanie slnečného svitu (DE): 21. 5.–21. 7. / 21. 11.–21. 1.; reálne cca 40 % (oblačnosť)"\r
source = "Neufert 4th ed. EN, s. 490 (PDF s. 503)"\r
value = { summer_min = 16.0, summer_max = 16.75, winter_min = 7.5, winter_max = 8.25, real_share = 0.4 }\r
unit = "h | -"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.3\r
check = "table"\r
\r
[[rule]]\r
id = "spacing.setback_depth"\r
domain = "urbanizmus"\r
text = "Hĺbka odstupovej plochy pred vonkajšou stenou (MBO): T = 0,4 · H, najmenej 3 m; komerčné/priemyselné územie 0,2 · H, min. 3 m. H = výška steny; strecha ≤ 70° sa pripočíta 1/3, > 70° celá"\r
source = "Neufert 4th ed. EN, s. 64, obr. 5–7 (PDF s. 77)"\r
value = { factor = 0.4, factor_commercial = 0.2, min = 3.0, roof_le70_share = 0.333, roof_gt70_share = 1.0 }\r
unit = "- | m"\r
status = "unverified"\r
kind = "hard"\r
check = "geom"\r
\r
[[rule]]\r
id = "spacing.setback_overlap_angle"\r
domain = "urbanizmus"\r
text = "Odstupové plochy sa nesmú prekrývať, ibaže steny zvierajú uhol väčší ako 75° (alebo ide o záhradný dvor RD trieda 1–2)"\r
source = "Neufert 4th ed. EN, s. 64, obr. 3–4 (PDF s. 77)"\r
value = 75.0\r
unit = "°"\r
status = "unverified"\r
kind = "hard"\r
check = "min"\r
\r
[[rule]]\r
id = "spacing.setback_projection"\r
domain = "urbanizmus"\r
text = "Prvky predstupujúce pred stenu sa do odstupu nezapočítajú, ak: spolu ≤ 1/3 šírky steny, vyloženie ≤ 1,5 m, od hranice pozemku ≥ 2 m"\r
source = "Neufert 4th ed. EN, s. 64, obr. 8 (PDF s. 77)"\r
value = { width_share_max = 0.333, depth_max = 1.5, boundary_min = 2.0 }\r
unit = "- | m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "table"\r
\r
[[rule]]\r
id = "spacing.setback_ancillary"\r
domain = "urbanizmus"\r
text = "V odstupovej ploche prípustné garáže / solárne zariadenia: priemerná výška steny ≤ 3 m, dĺžka ≤ 9 m na hranicu, spolu ≤ 15 m na pozemok; oporné múry a ploty v komerč. území do 2 m"\r
source = "Neufert 4th ed. EN, s. 64, obr. 9–10 (PDF s. 77)"\r
value = { h_max = 3.0, len_per_boundary_max = 9.0, len_total_max = 15.0, wall_h_max = 2.0 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "table"\r
`,hf=`# Neufert 4th ed. EN - referenčná vrstva: doprava (cesty, parkovanie, rampy, bicykle, MHD)\r
# Všetky hodnoty status = unverified. Hodnoty z figúr prečítané z obrazu strán.\r
\r
[[rule]]\r
id = "road.traffic_space.vehicle_height"\r
domain = "doprava"\r
text = "Priechodná výška dopravného priestoru pre vozidlá: základ, s bezpečnostnou rezervou, odporúčaná rezerva"\r
source = "Neufert 4th ed. EN, s. 379, text (PDF s. 392)"\r
value = { base = 4.2, with_margin = 4.5, better = 4.7 }\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "table"\r
\r
[[rule]]\r
id = "road.clear_height.ped_cycle"\r
domain = "doprava"\r
text = "Najmenšia priechodná výška nad chodníkom a cyklotrasou"\r
source = "Neufert 4th ed. EN, s. 379, text (PDF s. 392)"\r
value = 2.5\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "min"\r
\r
[[rule]]\r
id = "road.assess_vehicle_width"\r
domain = "doprava"\r
text = "Šírka posudzovaného vozidla (európske normy) – rozsah"\r
source = "Neufert 4th ed. EN, s. 379, text (PDF s. 392)"\r
value = { min = 2.55, max = 2.6 }\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "range"\r
\r
[[rule]]\r
id = "road.encounter_width.full_speed"\r
domain = "doprava"\r
text = "Čistá šírka jazdnej dráhy pre stretnutie dvoch dopravných prúdov pri rýchlosti >= 50 km/h (podľa dvojice účastníkov)"\r
source = "Neufert 4th ed. EN, s. 379, obr. 1-9 (PDF s. 392)"\r
value = { truck_truck = 6.25, truck_car = 5.5, truck_bicycle = 4.25, van_van = 5.45, van_car = 5.1, van_bicycle = 3.85, bus_bus = 6.5, car_car = 4.75, car_bicycle = 3.5 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.9\r
check = "table"\r
\r
[[rule]]\r
id = "road.encounter_width.reduced_speed"\r
domain = "doprava"\r
text = "Čistá šírka jazdnej dráhy pre stretnutie pri znížených rýchlostiach <= 40 km/h (podľa dvojice účastníkov)"\r
source = "Neufert 4th ed. EN, s. 379, obr. 10-19 (PDF s. 392)"\r
value = { truck_truck = 5.5, truck_car = 4.75, truck_bicycle = 4.0, van_van = 4.7, van_car = 4.35, van_bicycle = 3.6, bus_bus = 6.0, car_car = 4.0, car_bicycle = 3.25 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.9\r
check = "table"\r
\r
[[rule]]\r
id = "road.side_safety_space"\r
domain = "doprava"\r
text = "Bezpečnostný odstup od okraja dopravného priestoru k pevnej prekážke podľa dovolenej rýchlosti (v >= 70 km/h: 1,25, v tesnej situácii 1,00; v >= 50 km/h: 0,75)"\r
source = "Neufert 4th ed. EN, s. 379, text (PDF s. 392)"\r
value = { v70 = 1.25, v70_tight = 1.0, v50 = 0.75 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "table"\r
\r
[[rule]]\r
id = "road.sidewalk.width"\r
domain = "doprava"\r
text = "Chodník pozdĺž vozovky: odporúčaná celková šírka, z toho priechodná šírka a bezpečnostný odstup od vozovky; pri školách, obchodných centrách a pod. ideálne väčšia"\r
source = "Neufert 4th ed. EN, s. 382, text (PDF s. 395)"\r
value = { min_total = 2.0, clear = 1.5, safety_gap = 0.5, near_destinations = 3.0 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.9\r
check = "table"\r
\r
[[rule]]\r
id = "road.cycle.width"\r
domain = "doprava"\r
text = "Šírka cyklistickej komunikácie: jednosmerná pozdĺž cesty, obojsmerná (výnimočne menej), spoločná cyklo-pešia; bezpečnostný pás k vozovke"\r
source = "Neufert 4th ed. EN, s. 382, text a obr. 2-4 (PDF s. 395)"\r
value = { oneway = 1.0, twoway = 2.0, twoway_min = 1.6, shared_with_pedestrians = 2.5, shared_min = 2.0, safety_strip_to_road = 0.75 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.9\r
check = "table"\r
\r
[[rule]]\r
id = "road.cycle.traffic_space"\r
domain = "doprava"\r
text = "Priestor jazdy bicyklov: rýchla jazda v jednom smere (min/odporúčané), míňanie a protismer pri znížení rýchlosti (rozsah), s prívesmi (rozsah)"\r
source = "Neufert 4th ed. EN, s. 384, text (PDF s. 397)"\r
value = { oneway_min = 1.4, oneway_better = 1.6, meeting_min = 1.6, meeting_max = 2.0, trailers_min = 2.0, trailers_max = 2.5 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "table"\r
\r
[[rule]]\r
id = "road.cycle.geom"\r
domain = "doprava"\r
text = "Geometria cyklotrasy: min. polomer oblúka, max. pozdĺžny sklon (výnimky pre krátke úseky), min. polomer vrcholového a údolného oblúka, min. priechodná výška"\r
source = "Neufert 4th ed. EN, s. 382, tab. návrhových parametrov, obr. 2-6 (PDF s. 395)"\r
value = { r_min = 10.0, slope_max_pct = 3.0, slope_max_pct_if_under_250m = 4.0, slope_max_pct_if_under_30m = 8.0, r_crest_min = 30.0, r_dip_min = 10.0, clear_h = 2.5 }\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "table"\r
\r
[[rule]]\r
id = "road.footpath.geom"\r
domain = "doprava"\r
text = "Geometria chodníka: max. pozdĺžny sklon (výnimočne vyšší), min. priechodná výška"\r
source = "Neufert 4th ed. EN, s. 382, tab. návrhových parametrov, obr. 1 (PDF s. 395)"\r
value = { slope_max_pct = 6.0, slope_max_pct_exceptional = 12.0, clear_h = 2.5 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.9\r
check = "table"\r
\r
[[rule]]\r
id = "road.access_noveh"\r
domain = "doprava"\r
text = "Obslužný pešší prístup k domom bez vjazdu vozidiel: šírka, max. dĺžka podľa počtu podlaží, výška; max. sklon"\r
source = "Neufert 4th ed. EN, s. 382, obr. 7 a pozn. 3 (PDF s. 395)"\r
value = { width_min = 3.0, len_max_to_2_floors = 80.0, len_max_3_floors = 60.0, len_max_4plus_floors = 50.0, clear_h = 3.5, clear_h_existing = 2.5, slope_max_pct = 6.0 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "table"\r
\r
[[rule]]\r
id = "road.tree_strip.width_min"\r
domain = "doprava"\r
text = "Súvislý rad stromov vyžaduje pás výsadby široký aspoň"\r
source = "Neufert 4th ed. EN, s. 382, pozn. 5 (PDF s. 395)"\r
value = 2.5\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "min"\r
\r
[[rule]]\r
id = "road.width_split"\r
domain = "doprava"\r
text = "Žiaduci pomer šírok uličného profilu: vozidlový priestor k pešiemu (50/50 alebo chodník 30 % - vozovka 40 % - chodník 30 %)"\r
source = "Neufert 4th ed. EN, s. 377, obr. 3 (PDF s. 390)"\r
value = { symmetric = [0.5, 0.5], three_part = [0.3, 0.4, 0.3] }\r
unit = "-"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.5\r
check = "table"\r
\r
[[rule]]\r
id = "road.roundabout.diam"\r
domain = "doprava"\r
text = "Priemer okružnej križovatky: malá (rozsah) a veľká (min.)"\r
source = "Neufert 4th ed. EN, s. 381, text a obr. 14-15 (PDF s. 394)"\r
value = { small_min = 25.0, small_max = 40.0, large_min = 40.0 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "table"\r
\r
[[rule]]\r
id = "road.speed_calming"\r
domain = "doprava"\r
text = "Rýchlosť v upokojených uliciach: zóna 30 a zmiešaná plocha (max. rýchlosť chôdze)"\r
source = "Neufert 4th ed. EN, s. 385, obr. a text (PDF s. 398)"\r
value = { zone_30 = 30.0, mixed_area_max = 20.0 }\r
unit = "km/h"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "table"\r
\r
[[rule]]\r
id = "road.building_ban"\r
domain = "doprava"\r
text = "Zákaz a obmedzenie zástavby od okraja vozovky (DE): diaľnica 40 m zákaz, do 100 m obmedzenie; spolková hlavná cesta 20 m zákaz, do 40 m obmedzenie"\r
source = "Neufert 4th ed. EN, s. 378, obr. 8 a s. 381 text (PDF s. 391)"\r
value = { motorway_ban = 40.0, motorway_restricted = 100.0, main_road_ban = 20.0, main_road_restricted = 40.0 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.5\r
check = "table"\r
\r
[[rule]]\r
id = "road.turning.hammerhead_exempt_width"\r
domain = "doprava"\r
text = "Hammerhead (otočka s cúvaním) pre osobné autá nie je potrebný, ak je cesta širšia ako"\r
source = "Neufert 4th ed. EN, s. 389, text (PDF s. 402)"\r
value = 6.0\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.5\r
check = "min"\r
\r
[[rule]]\r
id = "road.truck_corner"\r
domain = "doprava"\r
text = "Priestor v rohu križovatky pre ťažké vozidlo pri šírke vedľajšej cesty 4,25: rozmer A podľa dĺžky vozidla"\r
source = "Neufert 4th ed. EN, s. 398, obr. 7 (PDF s. 411)"\r
value = { road_w = 4.25, len_10_70 = 7.6, len_12_20 = 8.5, len_13_70 = 10.4 }\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "table"\r
\r
[[rule]]\r
id = "road.std_section_outside"\r
domain = "doprava"\r
text = "Typové priečne rezy ciest mimo zastavaného územia (celková šírka koruny; šírka vozovky)"\r
source = "Neufert 4th ed. EN, s. 380, obr. 1 (PDF s. 393)"\r
value = { SC20 = { total = 20.0, carriageway = 7.5 }, "SC15.5" = { total = 15.5, carriageway = 11.5 }, "SC10.5" = { total = 10.5, carriageway = 7.5 }, "SC9.5" = { total = 9.5, carriageway = 6.5 }, "SC7.5" = { total = 7.5, carriageway = 5.5 } }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "table"\r
\r
[[rule]]\r
id = "road.std_section_motorway"\r
domain = "doprava"\r
text = "Typové rezy diaľnic: celková šírka koruny (SC 35.5 / 33 / 29.5 / 26)"\r
source = "Neufert 4th ed. EN, s. 378, obr. 1 (PDF s. 391)"\r
value = { "SC35.5" = 35.5, SC33 = 33.0, "SC29.5" = 29.5, SC26 = 26.0 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.4\r
check = "table"\r
\r
[[rule]]\r
id = "vehicle.dims"\r
domain = "doprava"\r
text = "Rozmery typických vozidiel a vonkajší polomer otáčania (l dĺžka, wb rázvor, w šírka bez zrkadiel, h výška, r_out vonkajší polomer otáčania)"\r
source = "Neufert 4th ed. EN, s. 389, tab. obr. 10 (PDF s. 402)"\r
value = { bicycle = { l = 1.9, w = 0.6, h = 1.0 }, moped = { l = 1.8, w = 0.6, h = 1.0 }, motorcycle = { l = 2.2, w = 0.7, h = 1.0 }, car = { l = 4.74, wb = 2.7, w = 1.76, h = 1.51, r_out = 5.85 }, van = { l = 6.89, wb = 3.95, w = 2.17, h = 2.7, r_out = 7.35 }, hgv_2axle = { l = 9.46, wb = 5.2, w = 2.29, h = 3.8, r_out = 9.77 }, hgv_3axle = { l = 10.1, wb = 5.3, w = 2.5, h = 3.8, r_out = 10.05 }, hgv_trailer_combo = { l = 18.71, w = 2.5, h = 4.0, r_out = 10.3 }, artic_lorry = { l = 16.5, w = 2.5, h = 4.0, r_out = 7.9 }, bus_12m = { l = 12.0, wb = 5.8, w = 2.5, h = 3.7, r_out = 10.5 }, bus_13_7m = { l = 13.7, wb = 6.35, w = 2.5, h = 3.7, r_out = 11.25 }, bus_14_95m = { l = 14.95, wb = 6.95, w = 2.5, h = 3.7, r_out = 11.95 }, artic_bus = { l = 18.75, w = 2.5, h = 2.95, r_out = 11.8 }, refuse_2axle = { l = 9.03, wb = 4.6, w = 2.5, h = 3.55, r_out = 9.4 }, refuse_3axle = { l = 9.9, wb = 4.77, w = 2.5, h = 3.55, r_out = 10.25 }, refuse_3axle_short = { l = 9.95, wb = 3.9, w = 2.5, h = 3.55, r_out = 8.6 } }\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "table"\r
\r
[[rule]]\r
id = "vehicle.turn_radius_design"\r
domain = "doprava"\r
text = "Návrhový vonkajší polomer otáčania podľa typu komunikácie (prístup k domom: osobné auto 6; obytná s 2-nápravovým zberovým vozidlom 8; zmiešaná so 3-nápravovým nákladným a štandardným autobusom 10, novšie autobusy 11; obchodná s kĺbovým autobusom a súpravou 12,5); mimo oblúka ponechať 1,00 m pre previsy"\r
source = "Neufert 4th ed. EN, s. 389, tab. obr. 11 (PDF s. 402)"\r
value = { access_car = 6.0, residential_refuse_2axle = 8.0, mixed_hgv3_bus = 10.0, newer_bus = 11.0, commercial_artic = 12.5, overhang_clear = 1.0 }\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "table"\r
\r
[[rule]]\r
id = "parking.stall"\r
domain = "doprava"\r
text = "Rozmer kolmého státia (šírka × hĺbka); ZŤP šírka"\r
source = "Neufert 4th ed. EN, s. 390, obr. 11, a s. 391 obr. 1 (PDF s. 403)"\r
value = { w = 2.5, d = 5.0, ztp_w = 3.5 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.9\r
check = "size"\r
\r
[[rule]]\r
id = "parking.stall.w_min"\r
domain = "doprava"\r
text = "Najmenšia šírka státia: nemecký garážový predpis a odporúčanie FGSV pre verejne prístupné státia"\r
source = "Neufert 4th ed. EN, s. 392 (PDF s. 405)"\r
value = { garage_reg = 2.3, public = 2.5 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "table"\r
\r
[[rule]]\r
id = "parking.stall.next_to_obstacle"\r
domain = "doprava"\r
text = "Šírka státia, ak susedí so stĺpom alebo so stenou: pri stĺpe, pri plnej stene"\r
source = "Neufert 4th ed. EN, s. 391, obr. 1 (PDF s. 404)"\r
value = { column = 2.6, wall = 2.85 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "table"\r
\r
[[rule]]\r
id = "parking.stall.border_add"\r
domain = "doprava"\r
text = "Zväčšenie šírky státia o hodnotu na každej strane ohraničenej stenou, stĺpom alebo pilierom"\r
source = "Neufert 4th ed. EN, s. 391, text (PDF s. 404)"\r
value = 0.1\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "min"\r
\r
[[rule]]\r
id = "parking.stall.angled"\r
domain = "doprava"\r
text = "Šikmé a pozdĺžne státie: šírka (pri 0 stupňoch dĺžka státia), hĺbka státia kolmo na jazdný pruh a šírka jazdného pruhu (jednosmerný pre 30-60 stupňov, obojsmerný pre 90). Modul radu = 2·d + aisle"\r
source = "Neufert 4th ed. EN, s. 390, obr. 1-5, 7 (PDF s. 403)"\r
value = { "0" = { w = 6.0, d = 2.0, aisle = 3.5 }, "30" = { w = 2.5, d = 4.65, aisle = 3.0 }, "45" = { w = 2.5, d = 5.3, aisle = 3.0 }, "60" = { w = 2.5, d = 5.58, aisle = 4.4 }, "90" = { w = 2.5, d = 5.0, aisle = 5.5 } }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "table"\r
\r
[[rule]]\r
id = "parking.aisle_w"\r
domain = "doprava"\r
text = "Šírka jazdného pruhu pri kolmom státí šírky 2,50 m (6,00 pri zväčšenom manévrovaní)"\r
source = "Neufert 4th ed. EN, s. 390, obr. 5, 7 (PDF s. 403)"\r
value = 5.5\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "min"\r
\r
[[rule]]\r
id = "parking.aisle_by_angle"\r
domain = "doprava"\r
text = "Šírka jazdného pruhu podľa uhla státia (jednosmerný pohyb pre uhly pod 90; pri 90 stupňoch obojsmerný, komfortne 6,00)"\r
source = "Neufert 4th ed. EN, s. 390, obr. 1-5 (PDF s. 403)"\r
value = { "0" = 3.5, "30" = 3.0, "45" = 3.0, "60" = 4.4, "90" = 5.5, "90_comfort" = 6.0 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "table"\r
\r
[[rule]]\r
id = "parking.garage_access_width"\r
domain = "doprava"\r
text = "Požadovaná šírka prístupu/jazdného pruhu pri garážových státiach podľa šírky státia 2,30 / 2,40 / 2,50 a uhla (90, 75, 60, 45, do 30 stupňov)"\r
source = "Neufert 4th ed. EN, s. 390, obr. 12 (PDF s. 403)"\r
value = { "90" = { w230 = 6.5, w240 = 6.0, w250 = 5.5 }, "75" = { w230 = 5.5, w240 = 5.25, w250 = 5.0 }, "60" = { w230 = 4.5, w240 = 4.25, w250 = 4.0 }, "45" = { w230 = 3.5, w240 = 3.25, w250 = 3.0 }, "30" = { w230 = 3.0, w240 = 3.0, w250 = 3.0 } }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "table"\r
\r
[[rule]]\r
id = "parking.capacity_by_angle"\r
domain = "doprava"\r
text = "Plocha na jedno státie vrátane jazdného pruhu, počet státí na 100 m² a na 100 m dĺžky cesty (jedna strana) pre státie šírky 2,50 m"\r
source = "Neufert 4th ed. EN, s. 390, tab. obr. 11 (PDF s. 403)"\r
value = { "0" = { area = 22.5, n_100m2 = 4.4, n_100m_road = 17 }, "30" = { area = 30.8, n_100m2 = 3.2, n_100m_road = 20 }, "45" = { area = 24.0, n_100m2 = 4.2, n_100m_road = 29 }, "60" = { area = 22.5, n_100m2 = 4.4, n_100m_road = 34 }, "90" = { area = 20.0, n_100m2 = 5.0, n_100m_road = 40 } }\r
unit = "m²"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "table"\r
\r
[[rule]]\r
id = "parking.capacity_by_angle_w230"\r
domain = "doprava"\r
text = "To isté pre šírku státia 2,30 m (len v odôvodnených výnimočných prípadoch)"\r
source = "Neufert 4th ed. EN, s. 390, tab. obr. 11, hodnoty v zátvorkách (PDF s. 403)"\r
value = { "30" = { area = 27.6, n_100m2 = 3.6, n_100m_road = 21 }, "45" = { area = 21.7, n_100m2 = 4.6, n_100m_road = 31 }, "60" = { area = 20.5, n_100m2 = 4.9, n_100m_road = 37 }, "90" = { area = 19.0, n_100m2 = 5.3, n_100m_road = 44 } }\r
unit = "m²"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.5\r
check = "table"\r
\r
[[rule]]\r
id = "parking.garage.clear_height"\r
domain = "doprava"\r
text = "Svetlá výška garáže: dopravná trasa (min.), celkom s dodatkom pre značenie a vrstvu povrchu, v peších priestoroch (min.), pre dodávky"\r
source = "Neufert 4th ed. EN, s. 392, text; s. 394 text (PDF s. 405)"\r
value = { access = 2.2, total_with_signage_resurfacing = 2.5, pedestrian_areas = 2.0, vans = 2.5 }\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "table"\r
\r
[[rule]]\r
id = "parking.garage.storey_height"\r
domain = "doprava"\r
text = "Výška podlažia hromadnej garáže podľa spôsobu konštrukcie"\r
source = "Neufert 4th ed. EN, s. 392, text (PDF s. 405)"\r
value = { min = 2.75, max = 3.5 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "range"\r
\r
[[rule]]\r
id = "parking.garage.escape_distance"\r
domain = "doprava"\r
text = "Najväčšia dĺžka únikovej cesty ku schodisku alebo východu v garáži (DE)"\r
source = "Neufert 4th ed. EN, s. 394, text (PDF s. 407)"\r
value = 30.0\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "max"\r
\r
[[rule]]\r
id = "parking.garage.open_ventilation"\r
domain = "doprava"\r
text = "Otvorená garáž: min. podiel otvorov na ploche obvodových stien a max. vzdialenosť protiľahlých stien (priečne vetranie)"\r
source = "Neufert 4th ed. EN, s. 394, text (PDF s. 407)"\r
value = { opening_share_min = 0.333, cross_distance_max = 70.0 }\r
unit = "-"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.5\r
check = "table"\r
\r
[[rule]]\r
id = "parking.truck.angled"\r
domain = "doprava"\r
text = "Šikmé státie nákladných vozidiel a autobusov pod 45 stupňov: šírka miesta, hĺbka a šírka jazdného pruhu; kĺbové súpravy; kolmé státie 12 m autobusu"\r
source = "Neufert 4th ed. EN, s. 398, obr. 1, 3 (PDF s. 411)"\r
value = { hgv_bus_45 = { bay_w = 3.5, d = 5.75, aisle = 11.25 }, artic_45 = { bay_w = 3.5, d = 6.5, aisle = 15.5 }, bus12_90 = { bay_w = 4.0, d = 12.0, aisle = 12.0 } }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "table"\r
\r
[[rule]]\r
id = "parking.truck.access_min"\r
domain = "doprava"\r
text = "Najmenšia šírka prístupu k státiu nákladného vozidla"\r
source = "Neufert 4th ed. EN, s. 398, obr. 10 (PDF s. 411)"\r
value = 3.5\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "min"\r
\r
[[rule]]\r
id = "parking.truck.manoeuvre_zone"\r
domain = "doprava"\r
text = "Voľná zóna pred státím pri kolmom nájazde: dĺžka vozidla a šírka miesta (3,00 / 3,65 / 4,25) → voľná dĺžka zóny c"\r
source = "Neufert 4th ed. EN, s. 398, tab. obr. 14 (PDF s. 411)"\r
value = { hgv22t_10m = { "3.00" = 14.0, "3.65" = 13.1, "4.25" = 11.9 }, hgv_12m = { "3.00" = 14.65, "3.65" = 13.5, "4.25" = 12.8 }, artic_15m = { "3.00" = 17.35, "3.65" = 15.0, "4.25" = 14.65 } }\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "table"\r
\r
[[rule]]\r
id = "ramp.slope_max"\r
domain = "doprava"\r
text = "Najväčší sklon rampy v garáži (všeobecne; malé garáže; rampa na voľnom priestranstve)"\r
source = "Neufert 4th ed. EN, s. 393, text a obr. 1 (PDF s. 406)"\r
value = { general = 15.0, small_garage = 20.0, open_air = 10.0 }\r
unit = "%"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.9\r
check = "table"\r
\r
[[rule]]\r
id = "ramp.floor_slope_max"\r
domain = "doprava"\r
text = "Šikmé podlažie (plná rampa bez straty plochy): sklon parkovacej plochy najviac"\r
source = "Neufert 4th ed. EN, s. 393, text (PDF s. 406)"\r
value = 6.0\r
unit = "%"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "max"\r
\r
[[rule]]\r
id = "ramp.dhumy_slope"\r
domain = "doprava"\r
text = "Krátke rampy polpodlaží (D'Humy): rozsah sklonu"\r
source = "Neufert 4th ed. EN, s. 393, obr. 8 (PDF s. 406)"\r
value = { min = 13.0, max = 15.0 }\r
unit = "%"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "range"\r
\r
[[rule]]\r
id = "ramp.run_to_road"\r
domain = "doprava"\r
text = "Vodorovný úsek medzi verejnou cestou a rampou: všeobecne; pre osobné autá pri sklone rampy do 10 % (prah „väčšieho sklonu“ v texte nečitateľný)"\r
source = "Neufert 4th ed. EN, s. 393, text; s. 392 obr. 9 (PDF s. 406)"\r
value = { general = 5.0, cars_slope_to_10pct = 3.0 }\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "table"\r
\r
[[rule]]\r
id = "ramp.vertical_curve"\r
domain = "doprava"\r
text = "Zaoblenie zmeny sklonu rampy: pri rozdiele sklonov nad 8 % zaoblenie; min. polomery vrchol / údolie; pri rozdiele do 15 % stačí zarovnanie v polovičnom sklone (dĺžka na vrchole a v údolí)"\r
source = "Neufert 4th ed. EN, s. 392, obr. 9 (PDF s. 405)"\r
value = { diff_pct_requires_rounding = 8.0, r_crest_min = 15.0, r_trough_min = 20.0, diff_pct_flatten_max = 15.0, flat_len_crest = 1.5, flat_len_trough = 2.5 }\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "table"\r
\r
[[rule]]\r
id = "ramp.width_straight"\r
domain = "doprava"\r
text = "Šírka priamej rampy v garáži: jednopruhová a dvojpruhová (pruh 2,75; okraj 0,25; deliaca bariéra 0,50)"\r
source = "Neufert 4th ed. EN, s. 392, obr. 7 (PDF s. 405)"\r
value = { single = 3.25, double = 6.5, lane = 2.75, edge = 0.25, divider = 0.5 }\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "table"\r
\r
[[rule]]\r
id = "ramp.spiral"\r
domain = "doprava"\r
text = "Špirálová rampa: min. vnútorný polomer jazdnej dráhy, min. priečny sklon, min. šírka zvýšeného chodníka (ak ju používajú chodci)"\r
source = "Neufert 4th ed. EN, s. 393, text (PDF s. 406)"\r
value = { r_inner_min = 5.0, cross_slope_min_pct = 3.0, sidewalk_w_min = 0.8 }\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "table"\r
\r
[[rule]]\r
id = "bike.dims"\r
domain = "doprava"\r
text = "Rozmery bicykla: dĺžka (rozsah), šírka, výška; s detskou sedačkou výška"\r
source = "Neufert 4th ed. EN, s. 383, obr. 1-2 (PDF s. 396)"\r
value = { l_min = 1.7, l_max = 1.9, w = 0.6, h_min = 1.0, h_max = 1.25, h_child_seat = 1.5 }\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "table"\r
\r
[[rule]]\r
id = "bike.parking.row"\r
domain = "doprava"\r
text = "Státie bicyklov: hĺbka státia (rozsah), prejazd medzi radmi, modul dvoch radov s prejazdom"\r
source = "Neufert 4th ed. EN, s. 383, obr. 5-9 (PDF s. 396)"\r
value = { row_depth_min = 1.9, row_depth_max = 2.0, passage = 1.8, module_two_rows = 5.8 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "table"\r
\r
[[rule]]\r
id = "bike.parking.passage_by_length"\r
domain = "doprava"\r
text = "Šírka prejazdu medzi stojanmi podľa dĺžky radu (do 10 m: 1,50, lepšie 2,00; do 15 m: 1,80; do 25 m: 2,20); prejazd každých 15 m; medzi poschodovými stojanmi min. 2,50"\r
source = "Neufert 4th ed. EN, s. 384, text (PDF s. 397)"\r
value = { to_10m_min = 1.5, to_10m_better = 2.0, to_15m = 1.8, to_25m = 2.2, cross_passage_every = 15.0, multi_storey = 2.5 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "table"\r
\r
[[rule]]\r
id = "bike.parking.demand"\r
domain = "doprava"\r
text = "Orientačný počet miest pre bicykle podľa využitia (kľúč = jednotka, hodnota = počet stojísk na jednotku alebo m² na 1 stojisko; viac funkcií v budove sa sčítava)"\r
source = "Neufert 4th ed. EN, s. 383, tab. obr. 11 (PDF s. 396)"\r
value = { flats_m2_residential_per_stand = 30.0, flats_visitors_m2_residential_per_stand = 200.0, student_residence_per_bed = 1.0, school_per_pupil = 0.7, adult_education_per_visitor = 0.5, lecture_theatre_per_seat = 0.7, library_m2_usable_per_stand = 40.0, college_refectory_per_seat = 0.3, workplace_per_workplace = 0.3, daily_shop_m2_sales_per_stand = 25.0, shopping_centre_m2_sales_per_stand = 80.0, shop_services_m2_sales_per_stand = 35.0, office_surgery_per_present_customer = 0.2, sport_per_cloakroom_place = 0.5, assembly_wide_visitor_places_per_stand = 20.0, other_assembly_visitor_places_per_stand = 7.0, pub_seats_per_stand = 7.0, beer_garden_seats_per_stand = 2.0 }\r
unit = "ks"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "table"\r
\r
[[rule]]\r
id = "bike.storage.bikesafe"\r
domain = "doprava"\r
text = "Veža na bicykle (Bike-Safe): pôdorysná plocha, výška, počet podlaží a kapacita"\r
source = "Neufert 4th ed. EN, s. 384, text (PDF s. 397)"\r
value = { footprint_w = 4.0, footprint_d = 4.0, height = 5.0, storeys_max = 3, cap_min = 15, cap_max = 42 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.3\r
check = "table"\r
\r
[[rule]]\r
id = "transit.stop_distance"\r
domain = "doprava"\r
text = "Najväčšia vzdušná vzdialenosť k zastávke: metro/mestská železnica (rail) a električka/autobus (tram_bus) podľa pásma"\r
source = "Neufert 4th ed. EN, s. 403, tab. obr. 1 (PDF s. 416)"\r
value = { core = { rail = 400, tram_bus = 300 }, high_density = { rail = 600, tram_bus = 400 }, low_density = { rail = 1000, tram_bus = 600 }, subsidiary_centre_core = { rail = 600, tram_bus = 400 }, subsidiary_remaining = { rail = 1000, tram_bus = 600 }, community = { rail = 1000, tram_bus = 600 } }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "table"\r
\r
[[rule]]\r
id = "transit.stop_spacing_typical"\r
domain = "doprava"\r
text = "Typické priemerné vzdialenosti medzi zastávkami [min, max]: mestský bus, bus/električka, metro, mestská železnica"\r
source = "Neufert 4th ed. EN, s. 403, obr. 2 (PDF s. 416)"\r
value = { city_bus = [150, 300], bus_tram = [250, 600], underground = [400, 1500], urban_rail = [600, 2500] }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.5\r
check = "table"\r
\r
[[rule]]\r
id = "transit.platform.tram_width"\r
domain = "doprava"\r
text = "Električkové nástupište: min. šírka; so čakárňou alebo obojstranné; absolútne min. v uličnom priestore, pri bočnom východe; bezpečnostný pás od vozidla"\r
source = "Neufert 4th ed. EN, s. 404, text (PDF s. 417)"\r
value = { min = 3.5, with_shelter_or_two_sided = 5.5, street_min = 1.5, street_min_side_exit = 2.0, safety_space = 0.85 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "table"\r
\r
[[rule]]\r
id = "transit.platform.length_extra"\r
domain = "doprava"\r
text = "Dĺžka nástupišťa metra a rýchlej mestskej dráhy: dĺžka najdlhšej súpravy plus"\r
source = "Neufert 4th ed. EN, s. 404, text (PDF s. 417)"\r
value = 5.0\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "min"\r
\r
[[rule]]\r
id = "transit.platform.width_min"\r
domain = "doprava"\r
text = "Min. šírka nástupišťa: bočné; stredové so schodmi na konci; stredové so schodmi v užitočnej dĺžke"\r
source = "Neufert 4th ed. EN, s. 404, text (PDF s. 417)"\r
value = { side = 3.0, central_stairs_at_end = 6.0, central_stairs_within = 7.0 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "table"\r
\r
[[rule]]\r
id = "transit.stairs.width_module"\r
domain = "doprava"\r
text = "Šírka pevného schodiska nástupišťa: násobok modulu a minimum (plus zábradlie); zábradlie aj v strede nad 6 m"\r
source = "Neufert 4th ed. EN, s. 404, text (PDF s. 417)"\r
value = { module = 0.6, min = 2.4, middle_handrail_above = 6.0 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "table"\r
\r
[[rule]]\r
id = "transit.lift.min_size"\r
domain = "doprava"\r
text = "Najmenšie vnútorné rozmery výťahu (šírka × hĺbka): 8 osôb bezbariérový, 13 osôb s nákladom, 19 osôb s bicyklami"\r
source = "Neufert 4th ed. EN, s. 404, tab. (PDF s. 417)"\r
value = { p8 = { w = 1.1, d = 1.4 }, p13 = { w = 1.1, d = 2.1 }, p19 = { w = 1.4, d = 2.1 } }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "table"\r
\r
[[rule]]\r
id = "transit.track.spacing"\r
domain = "doprava"\r
text = "Osová vzdialenosť koľají: min. podľa rozmerov vozidiel; odporúčaná v oblúkoch"\r
source = "Neufert 4th ed. EN, s. 405, text (PDF s. 418)"\r
value = { min_small = 2.6, min_large = 2.95, preferred = 3.1 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "table"\r
\r
[[rule]]\r
id = "transit.track.geom"\r
domain = "doprava"\r
text = "Geometria električkovej trate: preferovaný polomer oblúka, min. polomer vo vetvách a smyčkách, max. pozdĺžny sklon v promile, výnimočne"\r
source = "Neufert 4th ed. EN, s. 405, text (PDF s. 418)"\r
value = { r_preferred = 180.0, r_min_loops = 25.0, slope_max_permille = 25.0, slope_max_permille_exceptional = 40.0 }\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "table"\r
\r
[[rule]]\r
id = "transit.track.kerb_clearance"\r
domain = "doprava"\r
text = "Odstup obrubníka od telesa vozidla (špeciálne teleso); výnimočne"\r
source = "Neufert 4th ed. EN, s. 405, text (PDF s. 418)"\r
value = { normal = 0.5, exceptional = 0.3 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "table"\r
\r
[[rule]]\r
id = "transit.vehicle"\r
domain = "doprava"\r
text = "Rozmery vozidiel MHD: šírka, výška a výška nástupnej hrany (bus, električka, malý a veľký profil metra)"\r
source = "Neufert 4th ed. EN, s. 403, tab. obr. 3 (PDF s. 416)"\r
value = { bus = { w = 2.55, h = 2.9, platform_h_min = 0.12, platform_h_max = 0.24 }, tram = { w_min = 2.2, w_max = 2.65, h = 3.4, platform_h_min = 0.2, platform_h_max = 1.0 }, underground_small = { w = 2.3, h = 3.2, platform_h = 0.9 }, underground_large = { w = 2.9, h = 3.45, platform_h = 1.0 } }\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "table"\r
\r
[[rule]]\r
id = "transit.bus_bay"\r
domain = "doprava"\r
text = "Autobusová zastávková zátoka: šírka zátoky; dĺžky podľa vozidla (l = nástupná časť, L = zátoka s nájazdom a výjazdom)"\r
source = "Neufert 4th ed. EN, s. 406, tab. s obr. 8 (PDF s. 419)"\r
value = { width = 3.0, bus_12m = { l = 12.0, L = 40.5 }, two_buses = { l = 25.0, L = 53.5 }, artic_bus = { l = 18.0, L = 55.5 } }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "table"\r
\r
[[rule]]\r
id = "transit.bus_stop.step_height"\r
domain = "doprava"\r
text = "Nástupná výška nízkopodlažného autobusu (nástupište prispôsobiť)"\r
source = "Neufert 4th ed. EN, s. 406, obr. 1 (PDF s. 419)"\r
value = { min = 0.3, max = 0.35 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.5\r
check = "range"\r
\r
[[rule]]\r
id = "transit.bus_station.platform"\r
domain = "doprava"\r
text = "Nástupište autobusovej stanice: dĺžka a šírka podľa usporiadania (bez / s predbiehacím pruhom)"\r
source = "Neufert 4th ed. EN, s. 406, tab. obr. 9 (PDF s. 419)"\r
value = { no_passing = { len_bus = 24.0, width = 3.0 }, with_passing = { len_min = 36.0, len_max = 60.0, width_min = 3.5, width_max = 4.0 } }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.5\r
check = "table"\r
\r
[[rule]]\r
id = "transit.bus_station.parking_bay"\r
domain = "doprava"\r
text = "Státie autobusov: šírka miesta a šírka príjazdového pruhu (bus / kĺbový)"\r
source = "Neufert 4th ed. EN, s. 406, tab. obr. 10 (PDF s. 419)"\r
value = { bay_w = 3.5, arrival_lane_bus = 8.0, arrival_lane_artic = 14.0 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.5\r
check = "table"\r
`,df=`# Neufert 4th ed. EN – referenčná vrstva: exteriér (terén, oporné múry, chodníky, vonkajšie schody,\r
# odvodnenie, vegetácia, jazierka). Všetko DE prax, status unverified. SK vrstva prepíše rovnaké id.\r
\r
# ---------------------------------------------------------------- terén / zemné práce\r
\r
[[rule]]\r
id = "terrain.repose_angle"\r
domain = "exterier"\r
text = "Sypný uhol (prirodzený sklon) zemín podľa druhu a stavu – horná hranica nevystuženého svahu"\r
source = "Neufert 4th ed. EN, s. 428, obr. 6 (PDF s. 441)"\r
value = { topsoil_loose_dry = [35, 40], topsoil_loose_wet = [27, 30], topsoil_stamped_moist = 37, loam_loose_dry = [40, 45], loam_loose_wet = [20, 25], gravel_dry = [35, 40], gravel_moist = [25, 30], sand_dry = [30, 35], sand_wet = 25, clay_loose_dry = [40, 50], clay_loose_wet = [20, 25], clay_solid_moist = 70, rubble_dry = 35 }\r
unit = "°"\r
status = "unverified"\r
kind = "hard"\r
check = "table"\r
\r
[[rule]]\r
id = "terrain.slope_unreinforced_max"\r
domain = "exterier"\r
text = "Najstrmší svah bez technického zaistenia trávnika (strmší než 1:2 → kolíkovaný trávnik, fašiny, dlažba alebo múr)"\r
source = "Neufert 4th ed. EN, s. 439 (PDF s. 452); s. 440, obr. 3 (PDF s. 453)"\r
value = 0.5\r
unit = "-"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.9\r
check = "max"\r
\r
[[rule]]\r
id = "terrain.slope_supported_range"\r
domain = "exterier"\r
text = "Rozsah sklonov svahu, ktorý sa ešte dá udržať vegetačne-technicky (vrstvené drny, fašiny) – sklon v:š od 1:1,5 po 1:0,5; strmšie = oporný múr"\r
source = "Neufert 4th ed. EN, s. 439 (PDF s. 452)"\r
value = { min = 0.667, max = 2.0 }\r
unit = "-"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "range"\r
\r
[[rule]]\r
id = "terrain.bank_step_width_min"\r
domain = "exterier"\r
text = "Najmenšia šírka stupňa (lavičky) pri stupňovitom zaistení vyšších strmých násypov proti zosuvu"\r
source = "Neufert 4th ed. EN, s. 428, obr. 3 (PDF s. 441)"\r
value = 0.5\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "min"\r
\r
[[rule]]\r
id = "terrain.topsoil_pile"\r
domain = "exterier"\r
text = "Medziskládka ornice (výška × šírka základne) – plocha zariadenia staveniska"\r
source = "Neufert 4th ed. EN, s. 428, obr. 1 (PDF s. 441)"\r
value = { h_max = 1.2, w_min = 3.0, w_max = 4.0 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.5\r
check = "size"\r
\r
[[rule]]\r
id = "terrain.planting_soil_depth"\r
domain = "exterier"\r
text = "Hrúbka kyprej vrchnej vrstvy pôdy: trávnik / výsadbové plochy (pod chodníkmi plne zhutnené)"\r
source = "Neufert 4th ed. EN, s. 428 (PDF s. 441); s. 438 (PDF s. 451)"\r
value = { lawn = 0.10, planting = 0.40 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "table"\r
\r
[[rule]]\r
id = "terrain.retaining_wall_calc_from"\r
domain = "exterier"\r
text = "Výška múru, od ktorej sa má oporný/voľne stojaci múr staticky posúdiť"\r
source = "Neufert 4th ed. EN, s. 431 (PDF s. 444)"\r
value = 1.0\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "max"\r
\r
[[rule]]\r
id = "terrain.retaining_wall_l_heights"\r
domain = "exterier"\r
text = "Typové výšky prefabrikovaných L-prvkov oporných múrov (modul pre generátor terás); max. cca 4,55 m"\r
source = "Neufert 4th ed. EN, s. 431, obr. 13 (PDF s. 444)"\r
value = [0.55, 0.80, 1.05, 1.30, 1.55, 1.80, 2.05, 4.55]\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.5\r
check = "table"\r
\r
[[rule]]\r
id = "terrain.retaining_wall_frost_depth"\r
domain = "exterier"\r
text = "Hĺbka nezámrzného založenia oporného múru (DE, cca)"\r
source = "Neufert 4th ed. EN, s. 431, obr. 12 (PDF s. 444)"\r
value = 0.8\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "min"\r
\r
[[rule]]\r
id = "terrain.wall_coping_fall_min"\r
domain = "exterier"\r
text = "Najmenší priečny spád krycej dosky (koruny) múru"\r
source = "Neufert 4th ed. EN, s. 431 (PDF s. 444)"\r
value = 0.5\r
unit = "%"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.5\r
check = "min"\r
\r
[[rule]]\r
id = "terrain.wall_permit_free_height"\r
domain = "exterier"\r
text = "Výška oporného múru/oplotenia, do ktorej (príklad Berlín) netreba stavebné povolenie – len orientačný prah zložitosti"\r
source = "Neufert 4th ed. EN, s. 430 (PDF s. 443)"\r
value = 2.0\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.5\r
check = "max"\r
\r
[[rule]]\r
id = "terrain.fence_height"\r
domain = "exterier"\r
text = "Bežná výška oplotenia: minimálny spoločný plot / drevené ploty"\r
source = "Neufert 4th ed. EN, s. 430, obr. 1, 6 (PDF s. 443)"\r
value = { shared_mesh = 1.25, wood_min = 0.6, wood_max = 1.2 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.5\r
check = "table"\r
\r
# ---------------------------------------------------------------- chodníky, spevnené plochy\r
\r
[[rule]]\r
id = "path.cross_fall"\r
domain = "exterier"\r
text = "Priečny spád spevnených plôch (vždy od budovy); vo verejných plochách aspoň 2,5 %"\r
source = "Neufert 4th ed. EN, s. 435, obr. 1, 7 (PDF s. 448)"\r
value = { min = 1.0, max = 2.5, public_min = 2.5 }\r
unit = "%"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "range"\r
\r
[[rule]]\r
id = "path.stepping_stone_pitch"\r
domain = "exterier"\r
text = "Rozostup nášľapných platní v tráve = dĺžka kroku (os–os); hrúbka platne ≥ 3 cm"\r
source = "Neufert 4th ed. EN, s. 435, obr. 6 (PDF s. 448)"\r
value = 0.625\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "size"\r
\r
# ---------------------------------------------------------------- vonkajšie schody\r
\r
[[rule]]\r
id = "steps_ext.stride_rule"\r
domain = "exterier"\r
text = "Krokové pravidlo vonkajších schodov: 2h + b ≤ 0,65 m (h výška, b hĺbka stupňa)"\r
source = "Neufert 4th ed. EN, s. 435 (PDF s. 448)"\r
value = 0.65\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.9\r
check = "max"\r
\r
[[rule]]\r
id = "steps_ext.typical_riser_tread"\r
domain = "exterier"\r
text = "Typický vonkajší stupeň z kamenných blokov (výška × hĺbka)"\r
source = "Neufert 4th ed. EN, s. 435, obr. 16 (PDF s. 448)"\r
value = { h = 0.15, b = 0.35 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "size"\r
\r
[[rule]]\r
id = "steps_ext.ramp_step"\r
domain = "exterier"\r
text = "Rampové (stúpajúce) stupne: dĺžka stupňa cca 1,0 m, nástupná hĺbka 0,30–0,35 m"\r
source = "Neufert 4th ed. EN, s. 435, obr. 17 (PDF s. 448)"\r
value = { l = 1.0, b_min = 0.30, b_max = 0.35 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.5\r
check = "size"\r
\r
[[rule]]\r
id = "steps_ext.handrail_from_steps"\r
domain = "exterier"\r
text = "Zábradlie/madlo pri vonkajších schodoch, ak majú viac ako 3 stupne (počet, nad ktorým je povinné)"\r
source = "Neufert 4th ed. EN, s. 435 (PDF s. 448)"\r
value = 3\r
unit = "ks"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.9\r
check = "max"\r
\r
# ---------------------------------------------------------------- odvodnenie\r
\r
[[rule]]\r
id = "drainage.gully_catchment_max"\r
domain = "exterier"\r
text = "Najväčšia odvodňovaná plocha na jeden vpust: dvorový / cestný (RAS-Ew)"\r
source = "Neufert 4th ed. EN, s. 436 (PDF s. 449)"\r
value = { yard = 200.0, road = 400.0 }\r
unit = "m²"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "table"\r
\r
# ---------------------------------------------------------------- vegetácia / stromy\r
\r
[[rule]]\r
id = "tree.boundary_distance"\r
domain = "exterier"\r
text = "Odstup výsadby od hranice susedného pozemku (DE susedské právo, meria sa od osi kmeňa): živý plot ≤ 2 m / > 2 m, malý strom, veľký strom"\r
source = "Neufert 4th ed. EN, s. 438 (PDF s. 451)"\r
value = { hedge_le_2m = 0.5, hedge_gt_2m = 1.0, tree_small = 1.5, tree_large = 3.0 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "table"\r
\r
[[rule]]\r
id = "tree.planting_pit_factor"\r
domain = "exterier"\r
text = "Šírka výsadbovej jamy ako násobok priemeru koreňového balu"\r
source = "Neufert 4th ed. EN, s. 438 (PDF s. 451)"\r
value = 1.5\r
unit = "-"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "min"\r
\r
[[rule]]\r
id = "tree.root_zone_depth"\r
domain = "exterier"\r
text = "Hĺbka hlavnej koreňovej zóny / dosah koreňov do podložia (pre skladby nad podzemnými konštrukciami)"\r
source = "Neufert 4th ed. EN, s. 438, obr. 5 (PDF s. 451)"\r
value = { main_min = 0.20, main_max = 0.30, reach_max = 2.50 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "table"\r
\r
[[rule]]\r
id = "tree.avenue_clear_trunk"\r
domain = "exterier"\r
text = "Výška čistého kmeňa alejového stromu: obvod kmeňa do 25 cm / od 25 cm (priechodný profil pod korunou)"\r
source = "Neufert 4th ed. EN, s. 438, obr. 7 (PDF s. 451)"\r
value = { tc_lt_25cm = 2.2, tc_ge_25cm = 2.5 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "min"\r
\r
[[rule]]\r
id = "tree.grid_triangular"\r
domain = "exterier"\r
text = "Trojuholníkový (rovnostranný) raster výsadby stromov – rozostup a počet ks na 1/4 ha (De Haas)"\r
source = "Neufert 4th ed. EN, s. 437, obr. 3 (PDF s. 450)"\r
value = [[3.0, 320], [4.0, 178], [6.0, 80]]\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.5\r
check = "table"\r
\r
[[rule]]\r
id = "tree.planting_density"\r
domain = "exterier"\r
text = "Hustota výsadby: trvalky a pôdopokryvné (ks/m²), solitérne dreviny (ks/m²), jednoradový živý plot (ks/bm)"\r
source = "Neufert 4th ed. EN, s. 437 (PDF s. 450)"\r
value = { perennials_min = 6, perennials_max = 12, woody_min = 0.5, woody_max = 2, hedge_min = 3, hedge_max = 5 }\r
unit = "ks/m² | ks/bm"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.5\r
check = "range"\r
\r
[[rule]]\r
id = "tree.small_garden_forms"\r
domain = "exterier"\r
text = "Výška kmeňa tvarov ovocných stromov pre malé záhrady: vretenový krík / zákrsok / polokmeň"\r
source = "Neufert 4th ed. EN, s. 437, obr. 12 (PDF s. 450)"\r
value = { spindle_min = 0.40, spindle_max = 0.50, dwarf = 0.60, medium_min = 1.00, medium_max = 1.20 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.3\r
check = "table"\r
\r
# ---------------------------------------------------------------- jazierka / prírodné kúpaliská\r
\r
[[rule]]\r
id = "pond.area"\r
domain = "exterier"\r
text = "Plocha záhradného jazierka: ideál / minimum pre biotop"\r
source = "Neufert 4th ed. EN, s. 442 (PDF s. 455)"\r
value = { ideal_min = 20.0, ideal_max = 25.0, min = 3.0 }\r
unit = "m²"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.5\r
check = "range"\r
\r
[[rule]]\r
id = "pond.depth_zones"\r
domain = "exterier"\r
text = "Hĺbkové zóny jazierka: plytká zóna / hlboká (zimovisko) zóna"\r
source = "Neufert 4th ed. EN, s. 442, obr. 1, 2 (PDF s. 455)"\r
value = { shallow_min = 0.05, shallow_max = 0.20, deep_min = 0.80 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "table"\r
\r
[[rule]]\r
id = "pond.bank_slope"\r
domain = "exterier"\r
text = "Sklon brehu fóliového jazierka / prírodného kúpaliska"\r
source = "Neufert 4th ed. EN, s. 442, obr. 9 (PDF s. 455); s. 443, obr. 4 (PDF s. 456)"\r
value = { min = 25.0, max = 30.0 }\r
unit = "°"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "range"\r
\r
[[rule]]\r
id = "pond.sun_hours"\r
domain = "exterier"\r
text = "Denné preslnenie polohy jazierka (väčšina vodných rastlín)"\r
source = "Neufert 4th ed. EN, s. 442 (PDF s. 455)"\r
value = { min = 4.0, max = 6.0 }\r
unit = "h"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.5\r
check = "range"\r
\r
[[rule]]\r
id = "pond.natural_pool"\r
domain = "exterier"\r
text = "Prírodné kúpalisko: hĺbka plaveckej zóny, šírka brehovej zóny, podiel výsadbovej (regeneračnej) zóny na vodnej ploche"\r
source = "Neufert 4th ed. EN, s. 443, obr. 3–6 (PDF s. 456); s. 444 (PDF s. 457); s. 442, obr. 9 (PDF s. 455)"\r
value = { swim_depth_min = 1.35, swim_depth_max = 1.50, bank_zone_min = 0.5, bank_zone_max = 1.0, planting_share_min = 0.333, planting_share_typ = 0.5 }\r
unit = "m | -"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.5\r
check = "table"\r
`,ff=`# Neufert 4th ed.: kancelárie a výškové budovy. Referenčná vrstva, všetky hodnoty DOČASNÉ (status unverified).\r
\r
[[rule]]\r
id = "office.gross_area_per_workstation"\r
domain = "obcianska_vybavenost"\r
text = "Celková hrubá plocha kancelárskej budovy na pracovisko (vrátane 2,6 m² garáže)"\r
source = "Neufert 4th ed. EN, s. 238, obr. 8 (PDF s. 251)"\r
value = { min = 23, max = 45, avg = 35 }\r
unit = "m²/prac."\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "range"\r
\r
[[rule]]\r
id = "office.area_split_per_workstation"\r
domain = "obcianska_vybavenost"\r
text = "Priemerné rozdelenie hrubej plochy na pracovisko: pracovisko s prísl. / pomocné plochy (vč. garáže) / stavba (konštr., TZB, komunikácie)"\r
source = "Neufert 4th ed. EN, s. 238, obr. 8 (PDF s. 251)"\r
value = { workplace_total = 15.5, immediate_workstation = 13.0, additional_area = 2.5, subsidiary = 9.0, building = 10.5, construction = 3.0, building_services = 3.0, traffic = 4.5 }\r
unit = "m²/prac."\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "table"\r
\r
[[rule]]\r
id = "office.subsidiary_areas"\r
domain = "obcianska_vybavenost"\r
text = "Priemerné pomocné plochy na pracovisko: sociálne, konferencie, archív, sklady, jedáleň, vstup, zásobovanie, pošta, server, garáž"\r
source = "Neufert 4th ed. EN, s. 238, obr. 8 (PDF s. 251)"\r
value = { sanitary = 0.7, conference = 0.6, archive = 0.6, stores = 0.6, canteen_kitchen = 1.1, entrance = 0.4, supply_disposal = 1.0, post_room = 0.4, server = 1.0, garage = 2.6 }\r
unit = "m²/prac."\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "table"\r
\r
[[rule]]\r
id = "office.net_area_per_workstation_by_type"\r
domain = "obcianska_vybavenost"\r
text = "Plocha na pracovisko podľa typu kancelárie (Sommer): štandardná bunka / komfortná bunka / open space / skupinová / kombi (priradenie hodnôt k typom OVERIŤ na obrázku)"\r
source = "Neufert 4th ed. EN, s. 239, obr. 5 (PDF s. 252)"\r
value = { standard_partitioned = 22.4, comfortable_partitioned = 28.9, open_plan = 26.4, group_room = 25.6, combi = 23.1 }\r
unit = "m²/prac."\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "table"\r
\r
[[rule]]\r
id = "office.group_office_workstations"\r
domain = "obcianska_vybavenost"\r
text = "Počet pracovísk v skupinovej kancelárii"\r
source = "Neufert 4th ed. EN, s. 239 (PDF s. 252)"\r
value = { min = 4, max = 16 }\r
unit = "ks"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "range"\r
\r
[[rule]]\r
id = "office.open_plan_workstations_min"\r
domain = "obcianska_vybavenost"\r
text = "Open space (krajinná kancelária) tradične od počtu pracovísk"\r
source = "Neufert 4th ed. EN, s. 239 (PDF s. 252)"\r
value = 100\r
unit = "ks"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.3\r
check = "min"\r
\r
[[rule]]\r
id = "office.window_distance_group_room"\r
domain = "obcianska_vybavenost"\r
text = "Najväčšia vzdialenosť pracoviska od okna v skupinovej miestnosti"\r
source = "Neufert 4th ed. EN, s. 233 (PDF s. 246)"\r
value = 7.5\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "max"\r
\r
[[rule]]\r
id = "office.daylight_depth"\r
domain = "obcianska_vybavenost"\r
text = "Hĺbka miestnosti využiteľná denným svetlom (trojtrakt, svetlíky)"\r
source = "Neufert 4th ed. EN, s. 241 (PDF s. 254)"\r
value = 7.0\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "max"\r
\r
[[rule]]\r
id = "office.depth_openplan_historic"\r
domain = "obcianska_vybavenost"\r
text = "Historické hĺbky open space 20–30 m sa dnes neodporúčajú (náklady na TZB, nemožnosť okenného vetrania)"\r
source = "Neufert 4th ed. EN, s. 233 (PDF s. 246)"\r
value = { min = 20, max = 30 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.3\r
check = "range"\r
\r
[[rule]]\r
id = "office.building_depth_by_module"\r
domain = "obcianska_vybavenost"\r
text = "Ekonomická hĺbka dvojtraktu so stredovou chodbou podľa modulu fasády (1,50 m → 12,50 m; 1,35 m → 13,40 m)"\r
source = "Neufert 4th ed. EN, s. 240, obr. 1-2 (PDF s. 253)"\r
value = { "1.50" = 12.5, "1.35" = 13.4 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "table"\r
\r
[[rule]]\r
id = "office.facade_module"\r
domain = "obcianska_vybavenost"\r
text = "Modul fasády/priečok: jednobunkové kancelárie 1,50 m, kombi-kancelárie 1,35 m (možný aj 1,20 m)"\r
source = "Neufert 4th ed. EN, s. 240 (PDF s. 253)"\r
value = { single_room = 1.5, combi = 1.35, alt = 1.2 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "table"\r
\r
[[rule]]\r
id = "office.workstation_depth_double"\r
domain = "obcianska_vybavenost"\r
text = "Hĺbka dvojitého pracoviska pri module 1,50 m: stôl 0,80 + pohyb 1,00 + polica 0,40; svetlá šírka izby 4,40 m"\r
source = "Neufert 4th ed. EN, s. 240 (PDF s. 253)"\r
value = { depth = 2.2, clear_room_width = 4.4 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "size"\r
\r
[[rule]]\r
id = "office.combi_room_width"\r
domain = "obcianska_vybavenost"\r
text = "Šírka bunky v kombi-kancelárii pri module 1,35 m (≈ 18 m² úžitkovej plochy)"\r
source = "Neufert 4th ed. EN, s. 240 (PDF s. 253)"\r
value = 3.8\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "min"\r
\r
[[rule]]\r
id = "office.combi_depth_pattern"\r
domain = "obcianska_vybavenost"\r
text = "Rez hĺbky 15 m v kombi-kancelárii: izba / pás skla a políc / spoločná zóna / pás / izba"\r
source = "Neufert 4th ed. EN, s. 234, obr. 5-6 (PDF s. 247)"\r
value = [3.5, 1.5, 5.0, 1.5, 3.5]\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "table"\r
\r
[[rule]]\r
id = "office.floor_depth_15_options"\r
domain = "obcianska_vybavenost"\r
text = "Možné členenie rastra hĺbky 15 m: izba 3,6 / 4,0, spoločná zóna 4,4–5,0, pásy 1,5, skupinová kancelária 8 + priechod 2 + 5"\r
source = "Neufert 4th ed. EN, s. 234, obr. 6 (PDF s. 247)"\r
value = { room = 3.6, room_alt = 4.0, common_zone = 4.4, strip = 1.5, group_bay = 8.0, passage = 2.0, back_bay = 5.0 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "table"\r
\r
[[rule]]\r
id = "office.min_letting_unit_area"\r
domain = "obcianska_vybavenost"\r
text = "Najmenšia prenajímateľná jednotka (UFO Frankfurt: polovica rastra medzi dvoma jadrami, hĺbka cca 15 m, jadrá po 12,90 m)"\r
source = "Neufert 4th ed. EN, s. 234, obr. 3 (PDF s. 247)"\r
value = { area = 90, depth = 15.0, core_spacing = 12.9 }\r
unit = "m²"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "table"\r
\r
[[rule]]\r
id = "office.ceiling_height"\r
domain = "obcianska_vybavenost"\r
text = "Svetlá výška kancelárie: odporúčaná / znížená pri sedavej práci / chodby a sociálne"\r
source = "Neufert 4th ed. EN, s. 243 (PDF s. 256)"\r
value = { recommended = 2.75, min_clear = 2.5, corridor_wc = 2.3 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 1.0\r
check = "table"\r
\r
[[rule]]\r
id = "office.storey_height_by_installation"\r
domain = "obcianska_vybavenost"\r
text = "Výška podlažia podľa stupňa TZB: minimum / bez klimatizácie / klimatizácia / klimatizácia s kríženými potrubiami"\r
source = "Neufert 4th ed. EN, s. 242, obr. 1 (PDF s. 255)"\r
value = { low = 3.0, mech_vent_no_ac = 3.4, ac = 3.7, ac_crossing_ducts = 4.2 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "table"\r
\r
[[rule]]\r
id = "office.ceiling_void_ac"\r
domain = "obcianska_vybavenost"\r
text = "Podhľad pre klimatizáciu: odporúčaná výška inštalačnej zóny"\r
source = "Neufert 4th ed. EN, s. 242 (PDF s. 255)"\r
value = 0.5\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "min"\r
\r
[[rule]]\r
id = "office.workstation_movement_area"\r
domain = "obcianska_vybavenost"\r
text = "Voľná pohybová plocha pri počítačovom pracovisku"\r
source = "Neufert 4th ed. EN, s. 236 (PDF s. 249)"\r
value = 1.5\r
unit = "m²"\r
status = "unverified"\r
kind = "soft"\r
weight = 1.0\r
check = "min"\r
\r
[[rule]]\r
id = "office.desk_top_size"\r
domain = "obcianska_vybavenost"\r
text = "Pracovná doska počítačového pracoviska: bežná / pre špecialistov"\r
source = "Neufert 4th ed. EN, s. 236 (PDF s. 249)"\r
value = { normal = [1.2, 0.8], specialist = [2.0, 0.8] }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "table"\r
\r
[[rule]]\r
id = "office.lighting_level"\r
domain = "obcianska_vybavenost"\r
text = "Osvetlenie kancelárskeho pracoviska"\r
source = "Neufert 4th ed. EN, s. 236 (PDF s. 249)"\r
value = { min = 300, max = 500 }\r
unit = "lx"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "range"\r
\r
[[rule]]\r
id = "office.room_temperature"\r
domain = "obcianska_vybavenost"\r
text = "Teplota vzduchu v kancelárii (výklad nemeckej vyhlášky o pracoviskách)"\r
source = "Neufert 4th ed. EN, s. 242 (PDF s. 255)"\r
value = { min = 19, max = 26 }\r
unit = "°C"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.5\r
check = "range"\r
\r
[[rule]]\r
id = "office.wc_units_per_workstations"\r
domain = "obcianska_vybavenost"\r
text = "Jedna WC jednotka na 50–80 pracovísk; plocha sociálnych zariadení 0,6–0,8 m²/prac."\r
source = "Neufert 4th ed. EN, s. 238 (PDF s. 251)"\r
value = { workstations_per_unit = { min = 50, max = 80 }, area_per_workstation = { min = 0.6, max = 0.8 } }\r
unit = "ks"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "table"\r
\r
[[rule]]\r
id = "office.tea_kitchen"\r
domain = "obcianska_vybavenost"\r
text = "Čajová kuchynka cca 10 m² na každých 50–100 pracovísk, blízko pracovísk"\r
source = "Neufert 4th ed. EN, s. 238 (PDF s. 251)"\r
value = { area = 10.0, workstations = { min = 50, max = 100 } }\r
unit = "m²"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "table"\r
\r
[[rule]]\r
id = "office.conference_area_per_seat"\r
domain = "obcianska_vybavenost"\r
text = "Plocha konferenčnej sály na miesto (bez zázemia, ktoré je cca 1/5 plochy)"\r
source = "Neufert 4th ed. EN, s. 238 (PDF s. 251)"\r
value = 2.5\r
unit = "m²/miesto"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "min"\r
\r
[[rule]]\r
id = "office.cleaning_room_per_floor"\r
domain = "obcianska_vybavenost"\r
text = "Upratovacia miestnosť na každom podlaží"\r
source = "Neufert 4th ed. EN, s. 238 (PDF s. 251)"\r
value = 1\r
unit = "ks/podlažie"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "min"\r
\r
[[rule]]\r
id = "office.server_raised_floor"\r
domain = "obcianska_vybavenost"\r
text = "Serverovňa s dvojitou podlahou"\r
source = "Neufert 4th ed. EN, s. 238 (PDF s. 251)"\r
value = 0.7\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.4\r
check = "min"\r
\r
[[rule]]\r
id = "office.archive_floor_load"\r
domain = "obcianska_vybavenost"\r
text = "Návrhové zaťaženie archívu s pojazdnými regálmi"\r
source = "Neufert 4th ed. EN, s. 238 (PDF s. 251)"\r
value = { min = 7.5, max = 12.5 }\r
unit = "kN/m²"\r
status = "unverified"\r
kind = "hard"\r
check = "range"\r
\r
[[rule]]\r
id = "office.stair_distance_max"\r
domain = "obcianska_vybavenost"\r
text = "Najväčšia vzdialenosť ktoréhokoľvek bodu miestnosti od schodiska (MBO DE) a z toho odvodené rozostupy schodísk: od konca budovy 30 m, medzi sebou 60 m"\r
source = "Neufert 4th ed. EN, s. 241 (PDF s. 254)"\r
value = { point_to_stair = 35.0, stair_from_end = 30.0, stair_spacing = 60.0 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.9\r
check = "table"\r
\r
[[rule]]\r
id = "office.hot_desk_saving"\r
domain = "obcianska_vybavenost"\r
text = "Úspora plochy pri nepersonalizovaných pracoviskách (hot desk, telepráca)"\r
source = "Neufert 4th ed. EN, s. 239 (PDF s. 252)"\r
value = { min = 0.2, max = 0.5 }\r
unit = "pomer"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.3\r
check = "range"\r
\r
[[rule]]\r
id = "office.cantilever_ratio"\r
domain = "obcianska_vybavenost"\r
text = "Ekonomický previs stropnej dosky c = 1/5 až 1/3 rozpätia"\r
source = "Neufert 4th ed. EN, s. 243 (PDF s. 256)"\r
value = { min = 0.2, max = 0.333 }\r
unit = "pomer"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.4\r
check = "range"\r
\r
[[rule]]\r
id = "highrise.definition_height"\r
domain = "poziar"\r
text = "Vysoká budova: horná podlaha pobytovej miestnosti vyššie ako 22 m nad terénom"\r
source = "Neufert 4th ed. EN, s. 244, Definition (PDF s. 257)"\r
value = 22.0\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "min"\r
\r
[[rule]]\r
id = "highrise.groups"\r
domain = "poziar"\r
text = "Skupiny výškových budov podľa výšky nad úrovňou nástupnej plochy hasičov: I 22–30, II 30–60, III 60–200, IV nad 200 m"\r
source = "Neufert 4th ed. EN, s. 246, obr. 1 (PDF s. 259)"\r
value = { I = [22, 30], II = [30, 60], III = [60, 200], IV = [200, 9999] }\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "table"\r
\r
[[rule]]\r
id = "highrise.escape_corridor_width_min"\r
domain = "poziar"\r
text = "Najmenšia šírka únikových ciest vo výškovej budove"\r
source = "Neufert 4th ed. EN, s. 246 (PDF s. 259)"\r
value = 1.25\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 1.0\r
check = "min"\r
\r
[[rule]]\r
id = "highrise.escape_distance_max"\r
domain = "poziar"\r
text = "Najväčšia vzdialenosť z miesta v pobytovej miestnosti k schodisku"\r
source = "Neufert 4th ed. EN, s. 246 (PDF s. 259)"\r
value = 25.0\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 1.0\r
check = "max"\r
\r
[[rule]]\r
id = "highrise.corridor_length"\r
domain = "poziar"\r
text = "Najväčšia dĺžka chodby: s dvomi smermi úniku 40 m (po 20 m protidymové dvere); slepá odbočka 10 m, s druhou únikovou cestou 20 m"\r
source = "Neufert 4th ed. EN, s. 246 (PDF s. 259)"\r
value = { two_directions = 40.0, smoke_door_after = 20.0, dead_end = 10.0, dead_end_with_second_route = 20.0 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 1.0\r
check = "table"\r
\r
[[rule]]\r
id = "highrise.emergency_stairs"\r
domain = "poziar"\r
text = "Núdzové schodiská do 60 m: aspoň 2 oddelené; šírka ramena min. 1,25 m, schodiskové oko min. 0,80 m, odvod dymu 5 % plochy (min. 1 m²)"\r
source = "Neufert 4th ed. EN, s. 246 (PDF s. 259)"\r
value = { count_min = 2, flight_width_min = 1.25, well_width_min = 0.8, smoke_vent_share = 0.05, smoke_vent_min_area = 1.0 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 1.0\r
check = "table"\r
\r
[[rule]]\r
id = "highrise.fire_lift"\r
domain = "poziar"\r
text = "Požiarny výťah nad 30 m výšky: vlastná šachta, predsieň s hydrantom (nosidlá), dosah do každého miesta pobytovej miestnosti"\r
source = "Neufert 4th ed. EN, s. 246 (PDF s. 259)"\r
value = { height_threshold = 30.0, reach_radius = 50.0 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 1.0\r
check = "table"\r
\r
[[rule]]\r
id = "highrise.parapet"\r
domain = "poziar"\r
text = "Protipožiarny parapet (W 90 A) min. 1,0 m, alebo vodorovný vyložený prvok min. 1,5 m"\r
source = "Neufert 4th ed. EN, s. 246 (PDF s. 259)"\r
value = { parapet = 1.0, projection = 1.5 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 1.0\r
check = "table"\r
\r
[[rule]]\r
id = "highrise.lift_groups"\r
domain = "poziar"\r
text = "Výťahy: do ~25 podlaží jedna skupina; nad 6 výťahov rozdeliť na 2 skupiny; nad 3 skupiny neekonomické; nad ~200 m sky lobby"\r
source = "Neufert 4th ed. EN, s. 246 (PDF s. 259)"\r
value = { single_group_max_storeys = 25, max_lifts_per_group = 6, max_groups = 3, sky_lobby_from_height = 200.0 }\r
unit = "ks"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "table"\r
\r
[[rule]]\r
id = "highrise.sway_limit"\r
domain = "konstrukcie"\r
text = "Prípustný horizontálny posun vrcholu: najviac 1/600 výšky budovy"\r
source = "Neufert 4th ed. EN, s. 245 (PDF s. 258)"\r
value = 600.0\r
unit = "1:n"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "ratio"\r
\r
[[rule]]\r
id = "highrise.structure_spans"\r
domain = "konstrukcie"\r
text = "Rozpätia stropov vo výškovej budove: plná doska 2,5–5,5, rebrová 5,0–7,5, predpätá do 25 m; max. 12,5 m medzi hlavnými nosníkmi"\r
source = "Neufert 4th ed. EN, s. 245 (PDF s. 258)"\r
value = { solid_slab = { min = 2.5, max = 5.5 }, ribbed_slab = { min = 5.0, max = 7.5 }, main_beam_max = 12.5, prestressed_max = 25.0 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "table"\r
\r
[[rule]]\r
id = "highrise.frame_storeys"\r
domain = "konstrukcie"\r
text = "Hospodárna konštrukčná sústava podľa počtu podlaží: skelet bez stuženia do 10, so stužujúcimi stenami 20–30, nad to rúrková sústava"\r
source = "Neufert 4th ed. EN, s. 245 (PDF s. 258)"\r
value = { frame_no_bracing = 10, braced_min = 20, braced_max = 30 }\r
unit = "ks"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.5\r
check = "table"\r
`,pf=`# Neufert 4th ed. EN -> referencna vrstva: KONSTRUKCIE (okna, dvere, schodiska, eskalatory, vytahy)\r
# Vsetky pravidla status = unverified. Tlacene cislo strany = PDF s. - 13.\r
# Schodiskove a dopravne udaje su z nemeckej praxe (DIN 18065, MBO, EN 81) - pozri konflikty v konstrukcie.md.\r
\r
# ---------------------------------------------------------------- window.*\r
[[rule]]\r
id = "window.sill_height_by_use"\r
domain = "konstrukcie"\r
text = "Výška parapetu (spodná hrana okna nad podlahou) podľa spôsobu využitia miestnosti"\r
source = "Neufert 4th ed. EN, s. 96, obr. 10-15 (PDF s. 109)"\r
value = { view_seated = 0.50, table = 0.75, office = 1.00, kitchen_worktop = 1.25, filing_cabinet = 1.50, coat_rack = 1.75 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "table"\r
\r
[[rule]]\r
id = "window.sill_visual_range"\r
domain = "konstrukcie"\r
text = "Výška parapetu pre vizuálny kontakt s exteriérom v pracovných miestnostiach (zorné pole v úrovni očí)"\r
source = "Neufert 4th ed. EN, s. 97 (PDF s. 110)"\r
value = { min = 0.85, max = 1.25 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "range"\r
\r
[[rule]]\r
id = "window.escape_opening"\r
domain = "konstrukcie"\r
text = "Okno ako únikový východ: najmenší svetlý otvor (šírka × výška) a najvyšší parapet"\r
source = "Neufert 4th ed. EN, s. 97 (PDF s. 110)"\r
value = { w = 0.90, h = 1.20, sill_max = 1.20 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 1.0\r
check = "table"\r
\r
[[rule]]\r
id = "window.glass_area_ratio_min"\r
domain = "konstrukcie"\r
text = "Najmenšia presklená/otvorová plocha okien obytných miestností ako podiel podlahovej plochy miestnosti (1/8 alebo 1/10 podľa spolkovej krajiny; tu konzervatívne 1/8)"\r
source = "Neufert 4th ed. EN, s. 97 (PDF s. 110)"\r
value = 0.125\r
unit = "-"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.9\r
check = "ratio"\r
\r
[[rule]]\r
id = "window.glass_area_ratio_loose"\r
domain = "konstrukcie"\r
text = "Najmenší podiel okien na podlahovej ploche - miernejšia hranica niektorých krajín (1/10)"\r
source = "Neufert 4th ed. EN, s. 97 (PDF s. 110)"\r
value = 0.10\r
unit = "-"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "ratio"\r
\r
[[rule]]\r
id = "window.loft_glass_ratio_min"\r
domain = "konstrukcie"\r
text = "Strešné okná v obývaných podkrovných miestnostiach: najmenšia presklená plocha ako podiel podlahy"\r
source = "Neufert 4th ed. EN, s. 102 (PDF s. 115)"\r
value = 0.125\r
unit = "-"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.9\r
check = "ratio"\r
\r
[[rule]]\r
id = "window.workroom_view_width"\r
domain = "konstrukcie"\r
text = "Pracovné miestnosti: súčet šírok vizuálnych spojení s exteriérom aspoň tento podiel súčtu šírok všetkých stien miestnosti"\r
source = "Neufert 4th ed. EN, s. 97 (PDF s. 110)"\r
value = 0.10\r
unit = "-"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "ratio"\r
\r
[[rule]]\r
id = "window.tall_room_glass_share"\r
domain = "konstrukcie"\r
text = "Pracovné miestnosti vyššie ako 3,5 m: presklená plocha aspoň tento podiel plochy vonkajšej steny"\r
source = "Neufert 4th ed. EN, s. 97 (PDF s. 110)"\r
value = 0.30\r
unit = "-"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "ratio"\r
\r
[[rule]]\r
id = "window.glass_height_min"\r
domain = "konstrukcie"\r
text = "Najmenšia výška presklenia okna v miestnostiach rozmerov obývacej izby"\r
source = "Neufert 4th ed. EN, s. 97 (PDF s. 110)"\r
value = 1.30\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "min"\r
\r
[[rule]]\r
id = "window.glass_share_bars"\r
domain = "konstrukcie"\r
text = "Podiel skla z rozmeru otvoru po odpočítaní rámu a sklenených priečok (príklad otvoru 1,5 m, rozsah podľa rozdelenia)"\r
source = "Neufert 4th ed. EN, s. 97 (PDF s. 110)"\r
value = { min = 0.56, max = 0.66 }\r
unit = "-"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.5\r
check = "range"\r
\r
[[rule]]\r
id = "window.opening_module"\r
domain = "konstrukcie"\r
text = "Modul rozmerov okenných otvorov: šírka aj výška v násobkoch 125 mm (označenie napr. 9 × 11 = 1125 × 1375)"\r
source = "Neufert 4th ed. EN, s. 98, obr. 1 (PDF s. 111)"\r
value = 0.125\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "table"\r
\r
[[rule]]\r
id = "window.rooflight_dome_diameters"\r
domain = "konstrukcie"\r
text = "Typizované priemery okrúhlych kupolových svetlíkov"\r
source = "Neufert 4th ed. EN, s. 103 (PDF s. 116)"\r
value = [0.60, 0.90, 1.00, 1.20, 1.50, 1.80, 2.20, 2.50]\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.3\r
check = "table"\r
\r
[[rule]]\r
id = "window.stairwell_smoke_vent_storeys"\r
domain = "konstrukcie"\r
text = "Schodiskový priestor vyšší ako tento počet úplných podlaží vyžaduje odvod dymu (svetlík/otvor)"\r
source = "Neufert 4th ed. EN, s. 103 (PDF s. 116)"\r
value = 4\r
unit = "NP"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "max"\r
\r
# ---------------------------------------------------------------- door.*\r
[[rule]]\r
id = "door.clear_width_by_use"\r
domain = "konstrukcie"\r
text = "Svetlá šírka dverí v obytných budovách podľa účelu (izbové, kúpeľňa/WC, vstup do bytu - minimum, vstupné - najviac, dvojkrídlové)"\r
source = "Neufert 4th ed. EN, s. 113 (PDF s. 126)"\r
value = { room = 0.80, bath_wc = 0.70, flat_entrance_min = 0.90, front_max = 1.15, double_leaf = 1.70 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "table"\r
\r
[[rule]]\r
id = "door.clear_passage_min"\r
domain = "konstrukcie"\r
text = "Absolútne najmenšia svetlá šírka priechodu dverami pre chôdzu"\r
source = "Neufert 4th ed. EN, s. 113 (PDF s. 126)"\r
value = 0.55\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "min"\r
\r
[[rule]]\r
id = "door.clear_height"\r
domain = "konstrukcie"\r
text = "Svetlá výška vnútorných dverí: najmenšia a odporúčaný rozsah"\r
source = "Neufert 4th ed. EN, s. 113 (PDF s. 126)"\r
value = { min = 2.10, better_min = 2.10, better_max = 2.25 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.9\r
check = "table"\r
\r
[[rule]]\r
id = "door.opening_modular_sizes"\r
domain = "konstrukcie"\r
text = "Prednostné modulové rozmery stenových otvorov pre dvere [šírka, výška] (DIN 18100, modul 125 mm)"\r
source = "Neufert 4th ed. EN, s. 114, obr. 1-2 (PDF s. 127)"\r
value = [[0.875, 1.875], [0.625, 2.000], [0.750, 2.000], [0.875, 2.000], [1.000, 2.000], [0.750, 2.125], [0.875, 2.125], [1.000, 2.125], [1.125, 2.125]]\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "table"\r
\r
[[rule]]\r
id = "door.clear_opening_deduction"\r
domain = "konstrukcie"\r
text = "Prepočet stenového otvoru na svetlý otvor dverí v obložkovej zárubni: odpočet šírky a výšky (príklad otvor 875 × 2000 dáva svetlo cca 841 × 1983)"\r
source = "Neufert 4th ed. EN, s. 114, obr. 2 (PDF s. 127)"\r
value = { w = 0.034, h = 0.017 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.5\r
check = "table"\r
\r
[[rule]]\r
id = "door.revolving_diameter"\r
domain = "konstrukcie"\r
text = "Priemer otočných dverí: trojkrídlové (min/bežný/max) a štvorkrídlové (min/bežný/max)"\r
source = "Neufert 4th ed. EN, s. 115, obr. 2-3 (PDF s. 128)"\r
value = { p3_min = 1.50, p3_normal = 2.10, p3_max = 2.20, p4_min = 1.80, p4_normal = 2.40, p4_max = 2.60 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "table"\r
\r
[[rule]]\r
id = "door.no_revolving_at_escape"\r
domain = "konstrukcie"\r
text = "Otočné a posuvné dvere sa nesmú používať ako núdzový východ (blokujú únikovú cestu); 1 = zákaz"\r
source = "Neufert 4th ed. EN, s. 113 (PDF s. 126)"\r
value = 1\r
unit = "-"\r
status = "unverified"\r
kind = "hard"\r
check = "table"\r
\r
# ---------------------------------------------------------------- stair.*\r
[[rule]]\r
id = "stair.formula_stride"\r
domain = "konstrukcie"\r
text = "Vzorec schodu 2h + b (výška stupňa h, šírka nášľapu b) musí ležať v rozsahu dĺžky kroku dospelého"\r
source = "Neufert 4th ed. EN, s. 121, text (PDF s. 134)"\r
value = { min = 0.59, max = 0.65 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.9\r
check = "range"\r
\r
[[rule]]\r
id = "stair.comfort_ratio"\r
domain = "konstrukcie"\r
text = "Štandardný pohodlný pomer výška / nášľap (sklon cca 30°)"\r
source = "Neufert 4th ed. EN, s. 120-121 (PDF s. 133-134)"\r
value = { r = 0.17, t = 0.29 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "size"\r
\r
[[rule]]\r
id = "stair.limits_residential_le2flats"\r
domain = "konstrukcie"\r
text = "Schodisko v budove s najviac dvoma bytmi (DE tab. 3, r.1): najmenšia šírka ramena, najväčšia výška stupňa, najmenší nášľap"\r
source = "Neufert 4th ed. EN, s. 121, obr. 3 (PDF s. 134)"\r
value = { w_min = 0.80, r_max = 0.20, t_min = 0.23 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 1.0\r
check = "table"\r
\r
[[rule]]\r
id = "stair.limits_cellar"\r
domain = "konstrukcie"\r
text = "Pivničné schodisko (nevedie do obytných miestností): šírka, výška stupňa, nášľap"\r
source = "Neufert 4th ed. EN, s. 121, obr. 3 (PDF s. 134)"\r
value = { w_min = 0.80, r_max = 0.21, t_min = 0.21 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 1.0\r
check = "table"\r
\r
[[rule]]\r
id = "stair.limits_loft"\r
domain = "konstrukcie"\r
text = "Podkrovné schodisko (nevedie do obytných miestností): šírka, výška stupňa, nášľap"\r
source = "Neufert 4th ed. EN, s. 121, obr. 3 (PDF s. 134)"\r
value = { w_min = 0.50, r_max = 0.21, t_min = 0.21 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 1.0\r
check = "table"\r
\r
[[rule]]\r
id = "stair.limits_essential_other"\r
domain = "konstrukcie"\r
text = "Zákonom požadované schodisko v ostatných budovách: šírka, výška stupňa, nášľap (odporúčaný pomer 17/28)"\r
source = "Neufert 4th ed. EN, s. 120-121 (PDF s. 133-134)"\r
value = { w_min = 1.00, r_max = 0.19, t_min = 0.26 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 1.0\r
check = "table"\r
\r
[[rule]]\r
id = "stair.limits_additional"\r
domain = "konstrukcie"\r
text = "Prídavné (zákonom nevyžadované) schodisko vo všetkých budovách: šírka, výška stupňa, nášľap"\r
source = "Neufert 4th ed. EN, s. 121, obr. 3 (PDF s. 134)"\r
value = { w_min = 0.50, r_max = 0.21, t_min = 0.21 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 1.0\r
check = "table"\r
\r
[[rule]]\r
id = "stair.riser_min"\r
domain = "konstrukcie"\r
text = "Najmenšia výška stupňa"\r
source = "Neufert 4th ed. EN, s. 121, obr. 3, pozn. 2 (PDF s. 134)"\r
value = 0.14\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.9\r
check = "min"\r
\r
[[rule]]\r
id = "stair.tread_max"\r
domain = "konstrukcie"\r
text = "Najväčší nášľap (hranica daná pomerom výška/nášľap)"\r
source = "Neufert 4th ed. EN, s. 121, obr. 3, pozn. 3 (PDF s. 134)"\r
value = 0.37\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "max"\r
\r
[[rule]]\r
id = "stair.nosing_min"\r
domain = "konstrukcie"\r
text = "Presah nášľapu (nosing) pri schodoch bez plnej podstupnice a nášľape pod 0,26 m: najmenší presah; súčet nášľap + presah aspoň 0,26 m (0,24 m pri prídavných schodoch)"\r
source = "Neufert 4th ed. EN, s. 121-122 (PDF s. 134-135)"\r
value = { overhang_min = 0.03, total_tread_min = 0.26, total_tread_min_additional = 0.24 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "table"\r
\r
[[rule]]\r
id = "stair.width_min"\r
domain = "konstrukcie"\r
text = "Najmenšia použiteľná šírka ramena schodiska podľa typu budovy (rodinný dom/byt, bytovka nad 2 podlažia a ostatné, vysoká budova, vedľajšie schody)"\r
source = "Neufert 4th ed. EN, s. 120 (PDF s. 133), obr. 15-16"\r
value = { house = 0.80, multi_storey = 1.00, highrise_flats = 1.25, secondary = 0.50 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 1.0\r
check = "table"\r
\r
[[rule]]\r
id = "stair.width_for_passing"\r
domain = "konstrukcie"\r
text = "Šírka ramena pre vyhnutie dvoch osôb a pre troch osôb vedľa seba"\r
source = "Neufert 4th ed. EN, s. 120, obr. 11-13 (PDF s. 133)"\r
value = { two = 1.25, three = 1.875 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "table"\r
\r
[[rule]]\r
id = "stair.flight_steps"\r
domain = "konstrukcie"\r
text = "Počet stupňov v jednom ramene zákonom požadovaného schodiska (najmenej 3, najviac 18; pravidlo 18 stupňov je odporúčanie)"\r
source = "Neufert 4th ed. EN, s. 120 (PDF s. 133)"\r
value = { min = 3, max = 18 }\r
unit = "ks"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.9\r
check = "range"\r
\r
[[rule]]\r
id = "stair.landing_required_height"\r
domain = "konstrukcie"\r
text = "Zákonom požadované schodisko s výškou podlažia od tejto hodnoty musí mať podestu; šírka podesty aspoň šírka ramena"\r
source = "Neufert 4th ed. EN, s. 121, obr. 6 (PDF s. 134)"\r
value = 2.75\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.9\r
check = "min"\r
\r
[[rule]]\r
id = "stair.landing_length"\r
domain = "konstrukcie"\r
text = "Dĺžka podesty = n × dĺžka kroku + 1 nášľap (n = 1 alebo 2; dĺžka kroku 0,63 m)"\r
source = "Neufert 4th ed. EN, s. 120 (PDF s. 133)"\r
value = { stride = 0.63, n_min = 1, n_max = 2 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "table"\r
\r
[[rule]]\r
id = "stair.headroom_min"\r
domain = "konstrukcie"\r
text = "Priechodná výška nad schodiskom (v kolmom priereze od hrany stupňa)"\r
source = "Neufert 4th ed. EN, s. 120, obr. 7-9 (PDF s. 133)"\r
value = 2.00\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "min"\r
\r
[[rule]]\r
id = "stair.walking_line"\r
domain = "konstrukcie"\r
text = "Poloha chodnej čiary: pri priamom ramene 0,55 m od madla; pri zatáčaných stupňoch 0,35-0,40 m od vnútornej strany"\r
source = "Neufert 4th ed. EN, s. 120, obr. 10-11 (PDF s. 133)"\r
value = { straight_from_handrail = 0.55, winding_min = 0.35, winding_max = 0.40 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "table"\r
\r
[[rule]]\r
id = "stair.storey_risers"\r
domain = "konstrukcie"\r
text = "Tabuľka výšky podlažia H, počtu stupňov n a výšky stupňa r (jedno- a dvojramenné rovné schody); riadky [H, n, r]"\r
source = "Neufert 4th ed. EN, s. 120, obr. 14 (PDF s. 133)"\r
value = [[2.25, 13, 0.173], [2.50, 14, 0.1785], [2.50, 15, 0.1666], [2.625, 15, 0.175], [2.75, 16, 0.1718], [3.00, 18, 0.1666], [3.00, 17, 0.1764]]\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.5\r
check = "table"\r
\r
[[rule]]\r
id = "stair.guard_height"\r
domain = "konstrukcie"\r
text = "Výška zábradlia podľa výškového rozdielu (od 1 m výšky povinné); v pracovných priestoroch 1,00 m"\r
source = "Neufert 4th ed. EN, s. 122 (PDF s. 135)"\r
value = { drop_lt_12 = 0.90, drop_ge_12 = 1.10, workplace = 1.00, required_from_drop = 1.0 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 1.0\r
check = "table"\r
\r
[[rule]]\r
id = "stair.balustrade_gap_max"\r
domain = "konstrukcie"\r
text = "Najväčšia svetlá medzera v zábradlí schodiska v budovách s deťmi"\r
source = "Neufert 4th ed. EN, s. 120, obr. 17 (PDF s. 133)"\r
value = 0.12\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 1.0\r
check = "max"\r
\r
[[rule]]\r
id = "stair.handrail_rules"\r
domain = "konstrukcie"\r
text = "Madlá: obojstranné v budovách s verejným prístupom; stredové madlo od šírky ramena 4 m; schody s menej ako 5 stupňami bez madla"\r
source = "Neufert 4th ed. EN, s. 120, 25 (PDF s. 133, 38)"\r
value = { central_from_width = 4.0, no_handrail_below_steps = 5 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "table"\r
\r
[[rule]]\r
id = "stair.escape_distance_max"\r
domain = "konstrukcie"\r
text = "Najväčšia vzdialenosť ľubovoľného miesta v obytnej miestnosti od zákonom požadovaného schodiska/východu podľa typu budovy"\r
source = "Neufert 4th ed. EN, s. 121, obr. 4 (PDF s. 134)"\r
value = { highrise = 25.0, gathering_school_shop_garage_hospital = 30.0, other_hotel_restaurant = 35.0 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 1.0\r
check = "table"\r
\r
[[rule]]\r
id = "stair.pitch_optimum"\r
domain = "konstrukcie"\r
text = "Fyziologicky najvýhodnejší sklon schodiska"\r
source = "Neufert 4th ed. EN, s. 121, text (PDF s. 134)"\r
value = 30.0\r
unit = "°"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "penalty"\r
\r
[[rule]]\r
id = "stair.ramp_slope"\r
domain = "konstrukcie"\r
text = "Pohodlný sklon peších rámp (1:10 až 1:8) a horná hranica rámp všeobecne (cca 1:6)"\r
source = "Neufert 4th ed. EN, s. 120-121, obr. 2 (PDF s. 133-134), obr. 1"\r
value = { comfort_min = 10.0, comfort_max = 12.5, absolute_max = 16.7 }\r
unit = "%"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "table"\r
\r
[[rule]]\r
id = "stair.spiral_diameter"\r
domain = "konstrukcie"\r
text = "Točité schodisko ako jediné spojenie v dome: najmenší priemer pri šírke ramena 0,80 m; priemer pre šírku ramena 1,00 m"\r
source = "Neufert 4th ed. EN, s. 123-124 (PDF s. 136-137)"\r
value = { d_sole = 1.90, w_sole = 0.80, d_wide = 2.60, w_wide = 1.00 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.9\r
check = "table"\r
\r
[[rule]]\r
id = "stair.spiral_tread_walkline"\r
domain = "konstrukcie"\r
text = "Nášľap na chodnej čiare točitého schodiska: kruhové (šírka 0,80 m) a polozatáčané (šírka 0,90 m)"\r
source = "Neufert 4th ed. EN, s. 124, obr. 1-2 (PDF s. 137)"\r
value = { round_w080 = 0.24, semi_w090 = 0.265 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "table"\r
\r
[[rule]]\r
id = "stair.spiral_landing_angle"\r
domain = "konstrukcie"\r
text = "Úhol vstupnej/výstupnej podesty točitého schodiska"\r
source = "Neufert 4th ed. EN, s. 124 (PDF s. 137)"\r
value = { min = 60.0, max = 72.0 }\r
unit = "°"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "range"\r
\r
[[rule]]\r
id = "stair.alternating_riser_max"\r
domain = "konstrukcie"\r
text = "Schodisko so striedavými nášľapmi (samba): najväčšia výška stupňa; sklon rebríkových schodov 45-75°"\r
source = "Neufert 4th ed. EN, s. 122 (PDF s. 135)"\r
value = { riser_max = 0.20, loft_ladder_pitch_min = 45.0, loft_ladder_pitch_max = 75.0 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "table"\r
\r
[[rule]]\r
id = "stair.ladder_run_max"\r
domain = "konstrukcie"\r
text = "Stála prístupová rebrík: najväčšia výška jedného ramena, výška budovy od ktorej je potrebná ochrana chrbta a priemer obruče"\r
source = "Neufert 4th ed. EN, s. 125 (PDF s. 138)"\r
value = { run_max = 10.0, back_protection_from = 5.0, hoop_d = 0.70 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "table"\r
\r
# ---------------------------------------------------------------- escalator.*\r
[[rule]]\r
id = "escalator.pitch"\r
domain = "konstrukcie"\r
text = "Sklon eskalátora: 30° alebo 35° (35° úspornejší; pri dopravnej výške od 6 m je potrebný 30°)"\r
source = "Neufert 4th ed. EN, s. 126 (PDF s. 139)"\r
value = { options = [30.0, 35.0], rise_for_30_from = 6.0 }\r
unit = "°"\r
status = "unverified"\r
kind = "hard"\r
check = "table"\r
\r
[[rule]]\r
id = "escalator.step_width"\r
domain = "konstrukcie"\r
text = "Šírka stupňa eskalátora: 0,80 m (1-2 osoby) a 1,00 m (2 osoby); šírka 0,60 m už v Európe neprípustná"\r
source = "Neufert 4th ed. EN, s. 126, obr. 2, 4 (PDF s. 139)"\r
value = [0.80, 1.00]\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.9\r
check = "table"\r
\r
[[rule]]\r
id = "escalator.plan_length_factor"\r
domain = "konstrukcie"\r
text = "Dĺžka eskalátora v pôdoryse = faktor × výška podlažia (30°: 1,732; 35°: 1,428); pripočítať rovné nástupy (cca 9 m celkom pre H = 4,5 m)"\r
source = "Neufert 4th ed. EN, s. 126 (PDF s. 139)"\r
value = { a30 = 1.732, a35 = 1.428 }\r
unit = "-"\r
status = "unverified"\r
kind = "hard"\r
check = "table"\r
\r
[[rule]]\r
id = "escalator.queue_depth"\r
domain = "konstrukcie"\r
text = "Najmenšia hĺbka voľnej plochy pred nástupom a po výstupe z eskalátora"\r
source = "Neufert 4th ed. EN, s. 126 (PDF s. 139)"\r
value = 2.50\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.9\r
check = "min"\r
\r
[[rule]]\r
id = "escalator.speed"\r
domain = "konstrukcie"\r
text = "Rýchlosť eskalátora: obchody/kancelárie/letiská najviac 0,5 m/s; doprava (metro) 0,65 m/s"\r
source = "Neufert 4th ed. EN, s. 126 (PDF s. 139)"\r
value = { retail = 0.50, transit = 0.65 }\r
unit = "m/s"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "table"\r
\r
[[rule]]\r
id = "escalator.capacity_formula"\r
domain = "konstrukcie"\r
text = "Prepravná kapacita Q = 3600 · Gp · v / t · f (ľudí/h); Gp = osôb na stupeň 1 až 2, f = využitie 0,5 až 0,8; t = nášľap stupňa"\r
source = "Neufert 4th ed. EN, s. 126, obr. 3 (PDF s. 139)"\r
value = { gp_min = 1.0, gp_max = 2.0, f_min = 0.5, f_max = 0.8 }\r
unit = "-"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "table"\r
\r
[[rule]]\r
id = "escalator.capacity_table"\r
domain = "konstrukcie"\r
text = "Orientačná kapacita eskalátora pri rýchlosti 0,5 m/s: šírka stupňa 0,80 m a 1,00 m (ľudí/h, dolná-horná hranica)"\r
source = "Neufert 4th ed. EN, s. 126, obr. 4 (PDF s. 139)"\r
value = { w080 = [7000, 8000], w100 = [8000, 10000] }\r
unit = "ks/h"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.5\r
check = "table"\r
\r
[[rule]]\r
id = "escalator.retail_area_per_unit"\r
domain = "konstrukcie"\r
text = "Optimálna predajná plocha na jeden eskalátor v obchodnom dome (rozsah)"\r
source = "Neufert 4th ed. EN, s. 126 (PDF s. 139)"\r
value = { min = 500.0, max = 700.0 }\r
unit = "m²"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.5\r
check = "range"\r
\r
[[rule]]\r
id = "escalator.retail_traffic_split_up"\r
domain = "konstrukcie"\r
text = "Priemerné rozdelenie stúpajúcej dopravy v obchodnom dome: schody, osobné výťahy, eskalátory (podiel)"\r
source = "Neufert 4th ed. EN, s. 126 (PDF s. 139)"\r
value = { stairs = 0.02, lifts = 0.08, escalators = 0.90 }\r
unit = "-"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.4\r
check = "table"\r
\r
[[rule]]\r
id = "escalator.walkway_gradient_max"\r
domain = "konstrukcie"\r
text = "Pohyblivý chodník: najväčší sklon"\r
source = "Neufert 4th ed. EN, s. 127 (PDF s. 140)"\r
value = 12.0\r
unit = "°"\r
status = "unverified"\r
kind = "hard"\r
check = "max"\r
\r
[[rule]]\r
id = "escalator.walkway_params"\r
domain = "konstrukcie"\r
text = "Pohyblivý chodník: použiteľná šírka, rýchlosť (vodorovný / šikmý do 4°), dĺžka sekcie (bežná / najviac)"\r
source = "Neufert 4th ed. EN, s. 127 (PDF s. 140)"\r
value = { width_a = 0.80, width_b = 1.00, speed_flat_min = 0.50, speed_flat_max = 0.60, speed_inclined = 0.75, len_typical = 30.0, len_max = 250.0 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "table"\r
\r
[[rule]]\r
id = "escalator.walkway_capacity"\r
domain = "konstrukcie"\r
text = "Kapacita pohyblivého chodníka Q = K · W · v · 3600 / 0,25 (K = zaťaženie 0,5-0,9, priemer 0,7; 0,25 m² na osobu)"\r
source = "Neufert 4th ed. EN, s. 127 (PDF s. 140)"\r
value = { k_min = 0.5, k_max = 0.9, k_avg = 0.7, area_per_person = 0.25 }\r
unit = "-"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "table"\r
\r
# ---------------------------------------------------------------- lift.*\r
[[rule]]\r
id = "housing.lift"\r
domain = "bytovy_dom"\r
text = "Rozmer výťahovej šachty v bytovom dome pre kabínu 630 kg (vozík/kočiar; šírka × hĺbka); šírka šachty 1,60-1,80 m"\r
source = "Neufert 4th ed. EN, s. 130, obr. 8 (PDF s. 143)"\r
value = { w = 1.60, d = 2.10 }\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "size"\r
\r
[[rule]]\r
id = "lift.res_car_by_load"\r
domain = "konstrukcie"\r
text = "Obytné budovy, osobné výťahy: riadky [nosnosť kg, svetlá šírka kabíny, svetlá hĺbka kabíny, min. šírka šachty, min. hĺbka šachty, počet osôb]"\r
source = "Neufert 4th ed. EN, s. 130, obr. 8 (PDF s. 143)"\r
value = [[400, 1.10, 0.95, 1.60, 1.60, 5], [630, 1.10, 1.40, 1.60, 2.10, 8], [1000, 1.10, 2.10, 1.60, 2.60, 13]]\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "table"\r
\r
[[rule]]\r
id = "lift.office_car_by_load"\r
domain = "konstrukcie"\r
text = "Administratíva, hotely, nemocnice, osobné výťahy: riadky [nosnosť kg, šírka kabíny, hĺbka kabíny, min. šírka šachty, min. hĺbka šachty, počet osôb]"\r
source = "Neufert 4th ed. EN, s. 131, obr. 8 (PDF s. 144)"\r
value = [[800, 1.35, 1.40, 1.90, 2.30, 10], [1000, 1.50, 1.40, 2.40, 2.30, 13], [1600, 1.95, 1.75, 2.60, 2.60, 21]]\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "table"\r
\r
[[rule]]\r
id = "lift.bed_car_by_load"\r
domain = "konstrukcie"\r
text = "Lôžkové výťahy: riadky [nosnosť kg, šírka kabíny, hĺbka kabíny, počet osôb]; svetlá šírka dverí 1,30 m"\r
source = "Neufert 4th ed. EN, s. 131, obr. 9 (PDF s. 144)"\r
value = [[1600, 1.40, 2.40, 21], [2000, 1.50, 2.70, 26], [2500, 1.80, 2.70, 33]]\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "table"\r
\r
[[rule]]\r
id = "lift.door_clear"\r
domain = "konstrukcie"\r
text = "Svetlé dvere výťahu: šírka (min. 0,90 m pri bezbariérovom) a výška; kabína svetlá výška"\r
source = "Neufert 4th ed. EN, s. 130 (PDF s. 143)"\r
value = { w_min = 0.90, h = 2.00, car_h = 2.20 }\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "table"\r
\r
[[rule]]\r
id = "lift.pit_head_by_speed"\r
domain = "konstrukcie"\r
text = "Trakčný výťah do 1000 kg: riadky [rýchlosť m/s, min. hĺbka jamy, min. výška šachty nad najvyššou stanicou (head)]"\r
source = "Neufert 4th ed. EN, s. 130, obr. 8 (PDF s. 143)"\r
value = [[0.63, 1.40, 3.70], [1.00, 1.50, 3.80], [1.60, 1.70, 4.00], [2.50, 2.80, 5.00]]\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "table"\r
\r
[[rule]]\r
id = "lift.forecourt_depth"\r
domain = "konstrukcie"\r
text = "Čakacia plocha pred výťahom: hĺbka aspoň hĺbka kabíny (pri viacerých výťahoch hĺbka najhlbšej kabíny); plocha aspoň hĺbka kabíny × šírka šachty"\r
source = "Neufert 4th ed. EN, s. 130 (PDF s. 143)"\r
value = 1.0\r
unit = "-"\r
status = "unverified"\r
kind = "soft"\r
weight = 1.0\r
check = "ratio"\r
\r
[[rule]]\r
id = "lift.shaft_door_width_by_opening"\r
domain = "konstrukcie"\r
text = "Šírka šachty podľa typu dverí: jednostranne posuvné = 1,5 × svetlá šírka dverí + 0,27 m; stredovo posuvné = 2 × svetlá šírka dverí + 0,20 m"\r
source = "Neufert 4th ed. EN, s. 128 (PDF s. 141), obr. vzťah typu dverí a šírky šachty"\r
value = { side_k = 1.5, side_add = 0.27, centre_k = 2.0, centre_add = 0.20 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.5\r
check = "table"\r
\r
[[rule]]\r
id = "lift.traffic_capacity"\r
domain = "konstrukcie"\r
text = "Prepravná kapacita výťahov za 5 minút: C5 = 300 s · počet osôb v kabíne / (čas cyklu · počet výťahov); percento = 100 · C5 / počet užívateľov budovy"\r
source = "Neufert 4th ed. EN, s. 131 (PDF s. 144)"\r
value = { period_s = 300 }\r
unit = "s"\r
status = "unverified"\r
kind = "hard"\r
check = "table"\r
\r
[[rule]]\r
id = "lift.machine_room_area"\r
domain = "konstrukcie"\r
text = "Strojovňa výťahu (pri výťahoch so strojovňou): rozsah plochy podľa nosnosti 400-1000 kg; moderné výťahy bez strojovne - údaje výrobcu"\r
source = "Neufert 4th ed. EN, s. 130 (PDF s. 143)"\r
value = { min = 8.0, max = 15.0 }\r
unit = "m²"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.4\r
check = "range"\r
\r
[[rule]]\r
id = "lift.hydraulic_max_height"\r
domain = "konstrukcie"\r
text = "Hydraulický výťah: výhodný do výšky zdvihu; priame piestové do 17 m, nepriame do 34 m; rýchlosť 0,2-0,8 m/s"\r
source = "Neufert 4th ed. EN, s. 133 (PDF s. 146)"\r
value = { economic_max = 12.0, direct_max = 17.0, indirect_max = 34.0, speed_min = 0.2, speed_max = 0.8 }\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "table"\r
`,mf=`# Neufert 4th ed.: škôlky, ihriská, školy, predajne. Referenčná vrstva, všetky hodnoty DOČASNÉ (status unverified).\r
\r
[[rule]]\r
id = "kindergarten.group_size"\r
domain = "obcianska_vybavenost"\r
text = "Typická veľkosť skupiny detí podľa typu zariadenia (jasle, škôlka, školský klub)"\r
source = "Neufert 4th ed. EN, s. 188 (PDF s. 201)"\r
value = { creche = 10, kindergarten = 20, afterschool = 20 }\r
unit = "ks"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "table"\r
\r
[[rule]]\r
id = "kindergarten.group_room_area_per_child"\r
domain = "obcianska_vybavenost"\r
text = "Plocha herne/triedy skupiny na dieťa (orientačne)"\r
source = "Neufert 4th ed. EN, s. 189 (PDF s. 202)"\r
value = 2.5\r
unit = "m²/dieťa"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "min"\r
\r
[[rule]]\r
id = "kindergarten.wc_children_per_unit"\r
domain = "obcianska_vybavenost"\r
text = "Počet detí na jednu WC jednotku (jasle / škôlka / školský klub)"\r
source = "Neufert 4th ed. EN, s. 189, obr. Height guidelines for washbasins and WCs (PDF s. 202)"\r
value = { creche = 10, kindergarten = 5, afterschool = 10 }\r
unit = "detí/WC"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "table"\r
\r
[[rule]]\r
id = "kindergarten.stair_riser_max"\r
domain = "obcianska_vybavenost"\r
text = "Najväčšia výška stupňa schodiska v detskom zariadení"\r
source = "Neufert 4th ed. EN, s. 189 (PDF s. 202)"\r
value = 0.16\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "max"\r
\r
[[rule]]\r
id = "kindergarten.stair_tread"\r
domain = "obcianska_vybavenost"\r
text = "Šírka stupňa schodiska v detskom zariadení"\r
source = "Neufert 4th ed. EN, s. 189 (PDF s. 202)"\r
value = { min = 0.3, max = 0.32 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "range"\r
\r
[[rule]]\r
id = "kindergarten.play_deck_rail_height"\r
domain = "obcianska_vybavenost"\r
text = "Výška zábradlia herných podlaží: do výšky podlahy 1,5 m min. 0,70 m, nad 1,5 m min. 1,00 m"\r
source = "Neufert 4th ed. EN, s. 189 (PDF s. 202)"\r
value = { deck_up_to_1_5 = 0.7, deck_over_1_5 = 1.0 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "table"\r
\r
[[rule]]\r
id = "kindergarten.pond"\r
domain = "obcianska_vybavenost"\r
text = "Jazierko pri škôlke: min. vodná plocha (m²) a hĺbka (m)"\r
source = "Neufert 4th ed. EN, s. 189 (PDF s. 202)"\r
value = { area_min = 6.0, depth_min = 0.8 }\r
unit = "m,m²"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.5\r
check = "size"\r
\r
[[rule]]\r
id = "playground.area_per_resident"\r
domain = "obcianska_vybavenost"\r
text = "Plocha ihrísk na obyvateľa podľa vekovej skupiny"\r
source = "Neufert 4th ed. EN, s. 190 (PDF s. 203)"\r
value = { "0-6" = 0.6, "6-12" = 0.5, "12-18" = 0.9 }\r
unit = "m²/obyv."\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "table"\r
\r
[[rule]]\r
id = "playground.max_distance"\r
domain = "obcianska_vybavenost"\r
text = "Najväčšia dochádzková vzdialenosť k ihrisku od bydliska (0-6 r. aj na dohľad)"\r
source = "Neufert 4th ed. EN, s. 190 (PDF s. 203)"\r
value = { "0-6" = 200, "6-12" = 400, "12-18" = 1000 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.9\r
check = "table"\r
\r
[[rule]]\r
id = "playground.max_walk_time"\r
domain = "obcianska_vybavenost"\r
text = "Dochádzkový čas k ihrisku podľa vekovej skupiny"\r
source = "Neufert 4th ed. EN, s. 190 (PDF s. 203)"\r
value = { "0-6" = 2, "6-12" = 5, "12-18" = 15 }\r
unit = "min"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "table"\r
\r
[[rule]]\r
id = "playground.area_per_dwelling"\r
domain = "obcianska_vybavenost"\r
text = "Plocha ihriska na bytovú jednotku (podklad pre verejné ihriská)"\r
source = "Neufert 4th ed. EN, s. 190 (PDF s. 203)"\r
value = 5.0\r
unit = "m²/byt"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "min"\r
\r
[[rule]]\r
id = "playground.min_area"\r
domain = "obcianska_vybavenost"\r
text = "Najmenšia plocha jedného ihriska"\r
source = "Neufert 4th ed. EN, s. 190 (PDF s. 203)"\r
value = 40.0\r
unit = "m²"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "min"\r
\r
[[rule]]\r
id = "playground.required_from_dwellings"\r
domain = "obcianska_vybavenost"\r
text = "Súkromné ihrisko na pozemku povinné od počtu bytov"\r
source = "Neufert 4th ed. EN, s. 190 (PDF s. 203)"\r
value = 3\r
unit = "ks"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "min"\r
\r
[[rule]]\r
id = "playground.fence_height_min"\r
domain = "obcianska_vybavenost"\r
text = "Oplotenie/živý plot ihriska proti komunikácii, parkovisku, koľajam, vode, zrázom"\r
source = "Neufert 4th ed. EN, s. 190 (PDF s. 203)"\r
value = 1.0\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 1.0\r
check = "min"\r
\r
[[rule]]\r
id = "school.class_size_max"\r
domain = "obcianska_vybavenost"\r
text = "Najväčší počet žiakov v triede"\r
source = "Neufert 4th ed. EN, s. 191 (PDF s. 204)"\r
value = 32\r
unit = "ks"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "max"\r
\r
[[rule]]\r
id = "school.classroom_area_per_pupil"\r
domain = "obcianska_vybavenost"\r
text = "Smerná plocha učebne na žiaka"\r
source = "Neufert 4th ed. EN, s. 191 (PDF s. 204)"\r
value = { min = 1.8, max = 2.0 }\r
unit = "m²/žiak"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "range"\r
\r
[[rule]]\r
id = "school.classroom_volume_per_pupil"\r
domain = "obcianska_vybavenost"\r
text = "Smerný vzduchový objem učebne na žiaka"\r
source = "Neufert 4th ed. EN, s. 191 (PDF s. 204)"\r
value = { min = 5.0, max = 6.0 }\r
unit = "m³/žiak"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "range"\r
\r
[[rule]]\r
id = "school.classroom_depth_max_one_sided"\r
domain = "obcianska_vybavenost"\r
text = "Najväčšia hĺbka učebne pri jednostrannom osvetlení"\r
source = "Neufert 4th ed. EN, s. 191 (PDF s. 204)"\r
value = 7.2\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 1.0\r
check = "max"\r
\r
[[rule]]\r
id = "school.blackboard_distance_max"\r
domain = "obcianska_vybavenost"\r
text = "Najväčšia vzdialenosť tabule od posledného žiackeho miesta"\r
source = "Neufert 4th ed. EN, s. 191 (PDF s. 204)"\r
value = 9.0\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "max"\r
\r
[[rule]]\r
id = "school.classroom_ceiling_min"\r
domain = "obcianska_vybavenost"\r
text = "Najmenšia výška stropu učebne (lokálne zníženie max. o 0,30 m)"\r
source = "Neufert 4th ed. EN, s. 191 (PDF s. 204)"\r
value = 3.0\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "min"\r
\r
[[rule]]\r
id = "school.storeys"\r
domain = "obcianska_vybavenost"\r
text = "Odporúčaný počet podlaží školy (špeciálne školy 1–2)"\r
source = "Neufert 4th ed. EN, s. 191 (PDF s. 204)"\r
value = { min = 3, max = 4 }\r
unit = "ks"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.5\r
check = "range"\r
\r
[[rule]]\r
id = "school.science_area_per_place"\r
domain = "obcianska_vybavenost"\r
text = "Plocha na miesto v prírodovednej učebni: praktická / prednášková"\r
source = "Neufert 4th ed. EN, s. 192 (PDF s. 205)"\r
value = { practical = 2.5, lecture = 4.5 }\r
unit = "m²/miesto"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "table"\r
\r
[[rule]]\r
id = "school.science_room_area"\r
domain = "obcianska_vybavenost"\r
text = "Plocha prírodovednej učebne: demonštračno-praktická / prednášková s amfiteátrom"\r
source = "Neufert 4th ed. EN, s. 192 (PDF s. 205)"\r
value = { practical_demo = { min = 70, max = 80 }, lecture = 60 }\r
unit = "m²"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "table"\r
\r
[[rule]]\r
id = "school.library_area_per_pupil"\r
domain = "obcianska_vybavenost"\r
text = "Plocha knižnice a mediatéky na žiaka"\r
source = "Neufert 4th ed. EN, s. 193 (PDF s. 206)"\r
value = { min = 0.35, max = 0.55 }\r
unit = "m²/žiak"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "range"\r
\r
[[rule]]\r
id = "school.dining_area_per_seat"\r
domain = "obcianska_vybavenost"\r
text = "Plocha jedálne na miesto (nad 400 miest platí predpis o zhromaždeniach)"\r
source = "Neufert 4th ed. EN, s. 193 (PDF s. 206)"\r
value = { min = 1.2, max = 1.4 }\r
unit = "m²/miesto"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "range"\r
\r
[[rule]]\r
id = "school.break_area_per_pupil"\r
domain = "obcianska_vybavenost"\r
text = "Plocha krytých oddychových priestorov na žiaka"\r
source = "Neufert 4th ed. EN, s. 194 (PDF s. 207)"\r
value = { min = 0.4, max = 0.5 }\r
unit = "m²/žiak"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "range"\r
\r
[[rule]]\r
id = "school.corridor_width_min"\r
domain = "obcianska_vybavenost"\r
text = "Šírka chodby v učebnej časti (menšia hodnota len do 180 osôb)"\r
source = "Neufert 4th ed. EN, s. 194 (PDF s. 207)"\r
value = { standard = 2.0, up_to_180_persons = 1.25 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 1.0\r
check = "table"\r
\r
[[rule]]\r
id = "school.stair_width"\r
domain = "obcianska_vybavenost"\r
text = "Šírka schodiska v učebnej časti; kapacita 0,8 m na 100 osôb, v rozsahu 1,25–2,5 m"\r
source = "Neufert 4th ed. EN, s. 194 (PDF s. 207)"\r
value = { min = 1.25, max = 2.5, per_100_persons = 0.8 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 1.0\r
check = "table"\r
\r
[[rule]]\r
id = "school.escape_route_width"\r
domain = "obcianska_vybavenost"\r
text = "Šírka únikových ciest 1,00 m na 150 osôb; ostatné únikové cesty min. 1,00 m"\r
source = "Neufert 4th ed. EN, s. 194 (PDF s. 207)"\r
value = { per_150_persons = 1.0, min = 1.0 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "table"\r
\r
[[rule]]\r
id = "school.escape_length_max"\r
domain = "obcianska_vybavenost"\r
text = "Najväčšia dĺžka únikovej cesty od dverí schodiska k najvzdialenejšiemu miestu: priamo / nepriamo ku stredu miestnosti"\r
source = "Neufert 4th ed. EN, s. 194 (PDF s. 207)"\r
value = { straight = 25.0, indirect = 30.0 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 1.0\r
check = "table"\r
\r
[[rule]]\r
id = "school.ramp_slope_max"\r
domain = "obcianska_vybavenost"\r
text = "Najväčší sklon rampy v škole"\r
source = "Neufert 4th ed. EN, s. 194 (PDF s. 207)"\r
value = 6.0\r
unit = "%"\r
status = "unverified"\r
kind = "soft"\r
weight = 1.0\r
check = "max"\r
\r
[[rule]]\r
id = "school.stair_formula"\r
domain = "obcianska_vybavenost"\r
text = "Pravidlo kroku schodiska: 2 × výška stupňa + šírka stupňa"\r
source = "Neufert 4th ed. EN, s. 194 (PDF s. 207)"\r
value = { min = 0.59, max = 0.65 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "range"\r
\r
[[rule]]\r
id = "school.wc_door_distance_max"\r
domain = "obcianska_vybavenost"\r
text = "Vzdialenosť hodinového WC od učebne (vrátane schodov)"\r
source = "Neufert 4th ed. EN, s. 194, obr. Recommended WC facilities (PDF s. 207)"\r
value = 40.0\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "max"\r
\r
[[rule]]\r
id = "school.model_programme_primary"\r
domain = "obcianska_vybavenost"\r
text = "Modelový program ZŠ: celková plocha budovy (bez telocvične a vonkajších plôch) pre 4 a 8 tried"\r
source = "Neufert 4th ed. EN, s. 196, obr. 1 (PDF s. 209)"\r
value = { "4_classes_120_pupils" = { min = 446, max = 510, m2_per_pupil = 4.0 }, "8_classes_240_pupils" = { min = 928, max = 1084, m2_per_pupil = 4.2 } }\r
unit = "m²"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "table"\r
\r
[[rule]]\r
id = "school.model_room_areas"\r
domain = "obcianska_vybavenost"\r
text = "Modelové plochy miestností ZŠ: trieda, skupinová, viacúčelová, odborná učebňa, jedáleň, kuchynka"\r
source = "Neufert 4th ed. EN, s. 196, obr. 1 (PDF s. 209)"\r
value = { classroom = { min = 50, max = 66, places_min = 24, places_max = 32 }, group_room = { min = 36, max = 50, places_min = 12, places_max = 18 }, multipurpose = 72, workroom_16_places = 72, music_32_places = 72, dining_multipurpose = 50, kitchen_servery = 24 }\r
unit = "m²"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "table"\r
\r
[[rule]]\r
id = "school.outdoor_programme_primary"\r
domain = "obcianska_vybavenost"\r
text = "Modelové vonkajšie plochy ZŠ pre 4 / 8 tried: oddychové plochy so zariadením, školská záhrada, trávnik na gymnastiku"\r
source = "Neufert 4th ed. EN, s. 196, obr. 1 (PDF s. 209)"\r
value = { break_area_4cl = 600, break_area_8cl = 1200, garden_4cl = 150, garden_8cl = 300, gym_lawn = 400, sports_hall_8cl = 600, caretaker_flat_8cl = 80 }\r
unit = "m²"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "table"\r
\r
[[rule]]\r
id = "retail.regulation_threshold"\r
domain = "obcianska_vybavenost"\r
text = "Predpisy pre veľké predajne platia od súčtu predajnej plochy a pasáží nad 2 000 m²"\r
source = "Neufert 4th ed. EN, s. 255 (PDF s. 268)"\r
value = 2000.0\r
unit = "m²"\r
status = "unverified"\r
kind = "soft"\r
weight = 1.0\r
check = "min"\r
\r
[[rule]]\r
id = "retail.shop_passage_width_min"\r
domain = "obcianska_vybavenost"\r
text = "Najmenšia šírka obchodnej pasáže"\r
source = "Neufert 4th ed. EN, s. 255 (PDF s. 268)"\r
value = 5.0\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 1.0\r
check = "min"\r
\r
[[rule]]\r
id = "retail.sales_floor_level"\r
domain = "obcianska_vybavenost"\r
text = "Predajné podlažie v rozsahu: najviac 22 m nad terénom, najviac 5 m pod terénom"\r
source = "Neufert 4th ed. EN, s. 255 (PDF s. 268)"\r
value = { above = 22.0, below = 5.0 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 1.0\r
check = "table"\r
\r
[[rule]]\r
id = "retail.fire_compartment_max"\r
domain = "obcianska_vybavenost"\r
text = "Najväčší požiarny úsek predajne: so sprinklerom prízemie 10 000 / ďalšie 5 000; bez sprinklera prízemie 3 000 (obr.; tabuľka uvádza 5 000 – rozpor) / ďalšie 1 500"\r
source = "Neufert 4th ed. EN, s. 255 (PDF s. 268)"\r
value = { sprinkler_ground = 10000, sprinkler_upper = 5000, none_ground = 3000, none_ground_table = 5000, none_upper = 1500 }\r
unit = "m²"\r
status = "unverified"\r
kind = "soft"\r
weight = 1.0\r
check = "table"\r
\r
[[rule]]\r
id = "retail.exit_width_per_100m2"\r
domain = "obcianska_vybavenost"\r
text = "Šírka východov z podlažia: 0,30 m na 100 m² predajnej plochy, min. 2,0 m (pri plochách do 500 m² stačí 1,0 m); do 100 m² stačí jeden východ"\r
source = "Neufert 4th ed. EN, s. 255 (PDF s. 268)"\r
value = { per_100m2 = 0.3, min = 2.0, min_up_to_500m2 = 1.0 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 1.0\r
check = "table"\r
\r
[[rule]]\r
id = "retail.escape_distance_max"\r
domain = "obcianska_vybavenost"\r
text = "Najväčšia vzdialenosť k východu: z predajnej plochy 25 m, z ostatných priestorov a pasáží 35 m; hlavný vchod alebo pasáž do 10 m"\r
source = "Neufert 4th ed. EN, s. 255 (PDF s. 268)"\r
value = { sales_area = 25.0, other = 35.0, entrance_or_passage = 10.0 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 1.0\r
check = "table"\r
\r
[[rule]]\r
id = "retail.emergency_stair_width"\r
domain = "obcianska_vybavenost"\r
text = "Šírka núdzových schodísk pre zákazníkov 2,0–2,5 m (1,25 m pri predajnej ploche do 500 m²); núdzová chodba min. 2,0 m (1,40 m do 500 m²)"\r
source = "Neufert 4th ed. EN, s. 255 (PDF s. 268)"\r
value = { stair = { min = 2.0, max = 2.5, small = 1.25 }, corridor = { min = 2.0, small = 1.4 } }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 1.0\r
check = "table"\r
\r
[[rule]]\r
id = "retail.entrance_door"\r
domain = "obcianska_vybavenost"\r
text = "Vstup do predajne: do 2 000 m² šírka min. 1,0 m; nad 2 000 m² automatické dvere, svetlá šírka min. 2,0 m; svetlá výška min. 2,2 m"\r
source = "Neufert 4th ed. EN, s. 256 (PDF s. 269)"\r
value = { width_small = 1.0, width_large = 2.0, height = 2.2, threshold_area = 2000.0 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 1.0\r
check = "table"\r
\r
[[rule]]\r
id = "retail.checkout_passage_width"\r
domain = "obcianska_vybavenost"\r
text = "Najmenšia priechodná šírka medzi pokladňami (vozík, kočiar, vozík)"\r
source = "Neufert 4th ed. EN, s. 257 (PDF s. 270)"\r
value = 1.0\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 1.0\r
check = "min"\r
\r
[[rule]]\r
id = "retail.shop_width_min"\r
domain = "obcianska_vybavenost"\r
text = "Najmenšia šírka predajne (úzka predajňa) – lepšie 5,0 m"\r
source = "Neufert 4th ed. EN, s. 260 (PDF s. 273)"\r
value = { min = 4.0, better = 5.0 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "table"\r
\r
[[rule]]\r
id = "retail.escalator_per_area"\r
domain = "obcianska_vybavenost"\r
text = "Jeden eskalátor na cca 1 000 m² predajnej plochy"\r
source = "Neufert 4th ed. EN, s. 259 (PDF s. 272)"\r
value = 1000.0\r
unit = "m²/ks"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "ratio"\r
\r
[[rule]]\r
id = "retail.shelf_heights"\r
domain = "obcianska_vybavenost"\r
text = "Nástenné regály v samoobsluhe: spodná polica 0,30 m, horná 1,80 m (dosah)"\r
source = "Neufert 4th ed. EN, s. 262 (PDF s. 275)"\r
value = { bottom = 0.3, top = 1.8 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "range"\r
\r
[[rule]]\r
id = "retail.specialist_shop_area"\r
domain = "obcianska_vybavenost"\r
text = "Špecializovaná predajňa: typicky 50–500 m²"\r
source = "Neufert 4th ed. EN, s. 254 (PDF s. 267)"\r
value = { min = 50, max = 500 }\r
unit = "m²"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.4\r
check = "range"\r
\r
[[rule]]\r
id = "retail.arcade_area"\r
domain = "obcianska_vybavenost"\r
text = "Obchodná pasáž: od 10 000 m², obvykle 20 000–25 000 m², 2–3 podlažia, min. 2 vonkajšie vstupy"\r
source = "Neufert 4th ed. EN, s. 254 (PDF s. 267)"\r
value = { min = 10000, typical_min = 20000, typical_max = 25000, storeys_min = 2, storeys_max = 3, entrances_min = 2 }\r
unit = "m²"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.4\r
check = "table"\r
\r
[[rule]]\r
id = "retail.food_unit_area"\r
domain = "obcianska_vybavenost"\r
text = "Potravinové jednotky: pekáreň/mäsiar/ryby predaj 40–80 m², s posedením 80–120 m²; kaviareň s posedením od 220 m²"\r
source = "Neufert 4th ed. EN, s. 258 (PDF s. 271)"\r
value = { sales_only = { min = 40, max = 80 }, with_seating = { min = 80, max = 120 }, cafe_with_seating_from = 220 }\r
unit = "m²"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.4\r
check = "table"\r
\r
[[rule]]\r
id = "retail.butcher_back_ratio"\r
domain = "obcianska_vybavenost"\r
text = "Mäsiarstvo: spracovanie a chladiarne 1,5–2× plocha predajne"\r
source = "Neufert 4th ed. EN, s. 261 (PDF s. 274)"\r
value = { min = 1.5, max = 2.0 }\r
unit = "pomer"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.5\r
check = "range"\r
\r
[[rule]]\r
id = "retail.supermarket_by_sales_area"\r
domain = "obcianska_vybavenost"\r
text = "Samoobsluha podľa predajnej plochy (priemery): pokladne pri východe, vozíky, zamestnanci — 400–499 m²: 2,9/105/12,9; 600–799: 3,9/150/17,7; 1000–1499: 6,3/240/30,2; do 399: 2,5/85/10,6; 500–599: 3,4/120/15,3; 800–899: 4,9/180/22,1"\r
source = "Neufert 4th ed. EN, s. 262, obr. 2 (PDF s. 275)"\r
value = { up_to_399 = { checkouts = 2.5, trolleys = 85, staff = 10.6 }, "400_499" = { checkouts = 2.9, trolleys = 105, staff = 12.9 }, "500_599" = { checkouts = 3.4, trolleys = 120, staff = 15.3 }, "600_799" = { checkouts = 3.9, trolleys = 150, staff = 17.7 }, "800_899" = { checkouts = 4.9, trolleys = 180, staff = 22.1 }, "1000_1499" = { checkouts = 6.3, trolleys = 240, staff = 30.2 } }\r
unit = "ks"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "table"\r
`,vf=`# Neufert 4th ed. EN – referenčná vrstva: požiarna ochrana (DE: MBO, DIN 4102, DIN 14090).\r
# VŠETKO DE PRAX – OVERIŤ NA STN 92 0201-1 až -4 a vyhl. MV SR 94/2004 Z. z. SK vrstva prepíše rovnaké id.\r
\r
[[rule]]\r
id = "housing.escape_length_max"\r
domain = "poziar"\r
text = "Najväčšia dĺžka únikovej cesty z ktoréhokoľvek miesta pobytovej miestnosti k nevyhnutnému schodisku alebo na voľné priestranstvo (DE MBO; v SK iná definícia – OVERIŤ STN 92 0201-3)"\r
source = "Neufert 4th ed. EN, s. 511, obr. 3–4 (PDF s. 524)"\r
value = 35.0\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "max"\r
\r
[[rule]]\r
id = "fire.escape_routes_min"\r
domain = "poziar"\r
text = "Počet nezávislých únikových ciest z jednotky s pobytovou miestnosťou na každom podlaží (2. cesta môže byť záchranná technika hasičov; netreba pri bezpečnom/nezadymiteľnom schodisku)"\r
source = "Neufert 4th ed. EN, s. 511, obr. 3–5 (PDF s. 524)"\r
value = 2\r
unit = "ks"\r
status = "unverified"\r
kind = "hard"\r
check = "min"\r
\r
[[rule]]\r
id = "fire.corridor_smoke_section_max"\r
domain = "poziar"\r
text = "Najväčšia dĺžka nevyhnutnej chodby bez rozdelenia samozatváracími dymotesnými dverami"\r
source = "Neufert 4th ed. EN, s. 517 (PDF s. 530)"\r
value = 30.0\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "max"\r
\r
[[rule]]\r
id = "fire.compartment_length_max"\r
domain = "poziar"\r
text = "Najväčšia vzdialenosť požiarnych (deliacich) stien – dĺžka požiarneho úseku rozsiahlej budovy (DE MBO)"\r
source = "Neufert 4th ed. EN, s. 513 (PDF s. 526)"\r
value = 40.0\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "max"\r
\r
[[rule]]\r
id = "fire.boundary_wall_distance"\r
domain = "poziar"\r
text = "Vonkajšia stena bližšie k hranici pozemku ako táto vzdialenosť musí byť požiarnou stenou (DE MBO)"\r
source = "Neufert 4th ed. EN, s. 513 (PDF s. 526)"\r
value = 2.5\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "min"\r
\r
[[rule]]\r
id = "fire.wall_inner_corner_offset"\r
domain = "poziar"\r
text = "Požiarna stena v kúte budovy: odsadiť od vnútorného rohu ≥ 5 m, alebo stenu predĺžiť o 5 m (na jednu či obe strany)"\r
source = "Neufert 4th ed. EN, s. 513, obr. 5 (PDF s. 526)"\r
value = 5.0\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "min"\r
\r
[[rule]]\r
id = "fire.wall_above_roof"\r
domain = "poziar"\r
text = "Prevýšenie požiarnej steny nad strechu: tvrdá krytina / mäkká krytina (priemysel) – alebo ukončenie nehorľavou doskou s presahom 0,5 m na obe strany"\r
source = "Neufert 4th ed. EN, s. 513, obr. 6 (PDF s. 526)"\r
value = { hard_roof = 0.30, soft_roof = 0.50, slab_overhang = 0.50 }\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "min"\r
\r
[[rule]]\r
id = "fire.roof_safety_distance"\r
domain = "poziar"\r
text = "Bezpečnostná vzdialenosť, v ktorej strechy prístavieb pred stenou s otvormi musia mať požiarnu odolnosť stropu pripojenej budovy"\r
source = "Neufert 4th ed. EN, s. 515 (PDF s. 528)"\r
value = 5.0\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "min"\r
\r
[[rule]]\r
id = "fire.g_glazing_sill_corridor"\r
domain = "poziar"\r
text = "Najnižšia výška spodnej hrany G-zasklenia v stenách únikových chodieb nad podlahou"\r
source = "Neufert 4th ed. EN, s. 516 (PDF s. 529)"\r
value = 1.8\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "min"\r
\r
[[rule]]\r
id = "fire.smoke_vent"\r
domain = "poziar"\r
text = "Zariadenia na odvod dymu a tepla (strecha): ≥ 1 klapka na 200 m², min. rozmer 1,0 × 1,0 m, vzájomne a od okraja strechy 5–20 m, od požiarnej steny ≥ 5 m, výpočtová vrstva bez dymu ≥ 2,5 m"\r
source = "Neufert 4th ed. EN, s. 519 (PDF s. 532)"\r
value = { area_per_vent_max = 200.0, size_min = 1.0, spacing_min = 5.0, spacing_max = 20.0, firewall_min = 5.0, smoke_free_h_min = 2.5 }\r
unit = "m² | m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "table"\r
\r
# ---------------------------------------------------------------- prístup hasičov (DIN 14090)\r
\r
[[rule]]\r
id = "fire.access_road_width"\r
domain = "poziar"\r
text = "Šírka prístupovej komunikácie pre hasičov: priamy úsek / pás v oblúku (pri vonkajšom priemere 21 m)"\r
source = "Neufert 4th ed. EN, s. 283, obr. 1, 3 (PDF s. 296)"\r
value = { straight = 3.0, curve = 5.0 }\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "min"\r
\r
[[rule]]\r
id = "fire.access_curve_width"\r
domain = "poziar"\r
text = "Najmenšia šírka prístupovej komunikácie v oblúku podľa vonkajšieho priemeru oblúka"\r
source = "Neufert 4th ed. EN, s. 283, obr. 1 (PDF s. 296)"\r
value = [[21.0, 5.0], [24.0, 4.5], [30.0, 4.0], [40.0, 3.5], [80.0, 3.2], [140.0, 3.0]]\r
unit = "m → m"\r
status = "unverified"\r
kind = "hard"\r
check = "table"\r
\r
[[rule]]\r
id = "fire.access_curve_diameter_min"\r
domain = "poziar"\r
text = "Najmenší vonkajší priemer oblúka prístupovej komunikácie (pri napojení na verejnú cestu tiež ≥ 21 m)"\r
source = "Neufert 4th ed. EN, s. 283, obr. 1 (PDF s. 296)"\r
value = 21.0\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "min"\r
\r
[[rule]]\r
id = "fire.access_passage"\r
domain = "poziar"\r
text = "Prejazd budovou pre hasičov: svetlá výška, svetlá šírka; pri dĺžke prejazdu ≥ 12 m šírka ≥ 3,5 m"\r
source = "Neufert 4th ed. EN, s. 283, obr. 1, 4 (PDF s. 296)"\r
value = { h = 3.5, w = 3.0, w_long = 3.5, long_from = 12.0 }\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "size"\r
\r
[[rule]]\r
id = "fire.access_gradient"\r
domain = "poziar"\r
text = "Najväčší pozdĺžny sklon prístupu/prejazdu pre hasičov; prechody sklonu zaobliť na dĺžke ≥ 8 m"\r
source = "Neufert 4th ed. EN, s. 283, obr. 2 (PDF s. 296)"\r
value = { max = 10.0, transition_len_min = 8.0 }\r
unit = "% | m"\r
status = "unverified"\r
kind = "hard"\r
check = "max"\r
\r
[[rule]]\r
id = "fire.access_axle_load"\r
domain = "poziar"\r
text = "Únosnosť prístupovej komunikácie a nástupných plôch – zaťaženie nápravou"\r
source = "Neufert 4th ed. EN, s. 283, obr. 3 (PDF s. 296)"\r
value = 10.0\r
unit = "t"\r
status = "unverified"\r
kind = "hard"\r
check = "min"\r
\r
[[rule]]\r
id = "fire.setup_area_parallel"\r
domain = "poziar"\r
text = "Nástupná plocha pre výškovú techniku rovnobežná s fasádou: šírka, dĺžka, vzdialenosť od fasády 3–9 m, presah za posledné záchranné miesto ≥ 8 m"\r
source = "Neufert 4th ed. EN, s. 283, obr. 1 (PDF s. 296)"\r
value = { w = 3.5, l_min = 11.0, dist_min = 3.0, dist_max = 9.0, beyond_last_point = 8.0 }\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "geom"\r
\r
[[rule]]\r
id = "fire.setup_area_perpendicular"\r
domain = "poziar"\r
text = "Nástupná plocha kolmá na fasádu: dĺžka ≥ 11 m, koniec ≤ 1 m od fasády, bočné pásy bez pevných prekážok 1,25 m (interpretácia obrázka)"\r
source = "Neufert 4th ed. EN, s. 283, obr. 1 (PDF s. 296)"\r
value = { w = 3.5, l_min = 11.0, facade_gap_max = 1.0, side_strip = 1.25 }\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "geom"\r
\r
[[rule]]\r
id = "fire.pedestrian_access"\r
domain = "poziar"\r
text = "Peší prístup hasičov k budove: šírka (v dverách/bránach ≥ 1,0 m), svetlá výška"\r
source = "Neufert 4th ed. EN, s. 283, obr. 5 (PDF s. 296)"\r
value = { w = 1.25, w_door = 1.0, h = 2.0 }\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "size"\r
\r
[[rule]]\r
id = "fire.design_vehicle"\r
domain = "poziar"\r
text = "Návrhové hasičské vozidlo – automobilový rebrík DL 30 / LB 30/5 (dĺžka, šírka, výška, priemer otáčania, hmotnosť) pre vlečné krivky a obratiská"\r
source = "Neufert 4th ed. EN, s. 283, obr. 9 (PDF s. 296)"\r
value = { DL30 = { l = 9.8, w = 2.43, h = 3.25, turning_d = 18.6, mass_t = 13.0 }, LB30_5 = { l = 9.8, w = 2.49, h = 3.30, turning_d = 19.9, mass_t = 21.0 } }\r
unit = "m | t"\r
status = "unverified"\r
kind = "hard"\r
check = "table"\r
`,_f=`# Referenčná vrstva: Neufert, Architects' Data, 4th ed. (EN) – UBYTOVANIE: študentské, seniorské bývanie, hotely
# (PDF s. 180–186, tlačené s. 167–173). Všetko status = "unverified". DE prax (MBO, DEHOGA, Heimgesetz).

# ---------------------------------------------------------------- ŠTUDENTSKÉ BÝVANIE
[[rule]]
id = "student.room_area"
domain = "bytovy_dom"
text = "Odporúčaná plocha miesta v internáte: jednolôžková izba cca 12 m², garsónka (izba so sprchou, príp. kuchynkou) cca 16 m² (DE smernice)"
source = "Neufert 4th ed. EN, s. 167 (PDF s. 180)"
value = { single_room = 12.0, flat = 16.0 }
unit = "m2"
status = "unverified"
kind = "soft"
weight = 0.7
check = "table"

[[rule]]
id = "student.room_area_min"
domain = "bytovy_dom"
text = "Najmenšia plocha obytnej miestnosti v internáte (všeobecná požiadavka stavebného poriadku, DE)"
source = "Neufert 4th ed. EN, s. 167 (PDF s. 180)"
value = 8.0
unit = "m2"
status = "unverified"
kind = "soft"
weight = 0.8
check = "min"

[[rule]]
id = "student.flatshare_group"
domain = "bytovy_dom"
text = "Zdieľaný byt (WG): skupina 4–8 izieb so spoločnou kuchyňou a kúpeľňou, lineárne alebo centrálne usporiadanie"
source = "Neufert 4th ed. EN, s. 167, obr. 2–3 (PDF s. 180)"
value = { min = 4, max = 8 }
unit = "izieb"
status = "unverified"
kind = "soft"
weight = 0.7
check = "range"

[[rule]]
id = "student.module"
domain = "bytovy_dom"
text = "Moduly študentských jednotiek (šírka osi × hĺbka): garsónka 3,10 × (3,80 izba + 1,70 kúpeľňa/vstup); dvojbyt 2 × 2,60 so spoločnou zónou 1,90 (kúpeľňa, kuchynka, skrine), hĺbka izby 3,80"
source = "Neufert 4th ed. EN, s. 167, obr. 4–6 (PDF s. 180)"
value = { flat = { w = 3.1, d_room = 3.8, d_wet = 1.7 }, double_room = { w = 2.6, d_room = 3.8 }, double_shared_zone = { w = 1.9 } }
unit = "m"
status = "unverified"
kind = "soft"
weight = 0.6
check = "table"

[[rule]]
id = "student.residence_size"
domain = "bytovy_dom"
text = "Veľkosť internátu: malé (dvor/skupina objektov) 20–30 jednotiek; veľké budovy 80 a viac jednotiek"
source = "Neufert 4th ed. EN, s. 167 (PDF s. 180)"
value = { small = [20, 30], large_min = 80 }
unit = "jednotiek"
status = "unverified"
kind = "soft"
weight = 0.4
check = "table"

[[rule]]
id = "student.escape_routes"
domain = "poziar"
text = "Z každého podlažia dve nezávislé únikové cesty, z toho jedna nevyhnutné schodisko (DE)"
source = "Neufert 4th ed. EN, s. 167 (PDF s. 180)"
value = 2
unit = "ks"
status = "unverified"
kind = "soft"
weight = 0.6
check = "min"

# ---------------------------------------------------------------- SENIORI
[[rule]]
id = "elderly.flat_area_by_persons"
domain = "bytovy_dom"
text = "Plocha bytu pre seniorov (samostatný byt): 1 osoba 25–35 m², 2 osoby 45–55 m²"
source = "Neufert 4th ed. EN, s. 168 (PDF s. 181)"
value = { "1" = [25.0, 35.0], "2" = [45.0, 55.0] }
unit = "m2"
status = "unverified"
kind = "soft"
weight = 0.7
check = "table"

[[rule]]
id = "elderly.balcony"
domain = "bytovy_dom"
text = "Balkón bytu pre seniorov: chránený pred počasím, ≥ 3 m², hĺbka ≥ 1,40 m, dvere bez prahu"
source = "Neufert 4th ed. EN, s. 168 (PDF s. 181)"
value = { area = 3.0, depth = 1.4 }
unit = "m2 / m"
status = "unverified"
kind = "soft"
weight = 0.7
check = "table"

[[rule]]
id = "elderly.share_in_area"
domain = "urbanizmus"
text = "Podiel bytov pre seniorov rozptýlených v obytnom území"
source = "Neufert 4th ed. EN, s. 168 (PDF s. 181)"
value = { min = 0.02, max = 0.10 }
unit = "-"
status = "unverified"
kind = "soft"
weight = 0.4
check = "range"

[[rule]]
id = "elderly.assisted_flat_area_min"
domain = "bytovy_dom"
text = "Plocha bytu v dome s opatrovateľskou službou (doplnený spoločenskými miestnosťami s čajovou kuchynkou)"
source = "Neufert 4th ed. EN, s. 168 (PDF s. 181)"
value = 20.0
unit = "m2"
status = "unverified"
kind = "soft"
weight = 0.6
check = "min"

[[rule]]
id = "elderly.parking_per_occupants"
domain = "doprava"
text = "Bývanie s opatrovaním: 1 parkovacie miesto na 5–8 obyvateľov"
source = "Neufert 4th ed. EN, s. 168 (PDF s. 181)"
value = { min = 5, max = 8 }
unit = "obyv/stojisko"
status = "unverified"
kind = "soft"
weight = 0.5
check = "range"

[[rule]]
id = "elderly.home_capacity"
domain = "obcianska_vybavenost"
text = "Ekonomická veľkosť domova pre seniorov s opatrovaním, funkčnými a terapeutickými miestnosťami"
source = "Neufert 4th ed. EN, s. 168 (PDF s. 181)"
value = 120
unit = "miest"
status = "unverified"
kind = "soft"
weight = 0.4
check = "min"

[[rule]]
id = "elderly.stair_step"
domain = "bytovy_dom"
text = "Schodiskový stupeň v domove pre seniorov (výška / šírka), madlá obojstranne, farebne zvýraznené hrany"
source = "Neufert 4th ed. EN, s. 168 (PDF s. 181)"
value = { h = 0.16, g = 0.30 }
unit = "m"
status = "unverified"
kind = "soft"
weight = 0.6
check = "size"

[[rule]]
id = "elderly.daycentre"
domain = "obcianska_vybavenost"
text = "Denné centrum pre seniorov: cca 1 na 1 600 seniorov; zasadačka (deliteľná) do 120 m², poradňa 20 m²"
source = "Neufert 4th ed. EN, s. 168 (PDF s. 181)"
value = { catchment_elderly = 1600, meeting_room_max = 120.0, consulting_room = 20.0 }
unit = "osôb / m2"
status = "unverified"
kind = "soft"
weight = 0.4
check = "table"

[[rule]]
id = "elderly.care_room_area"
domain = "obcianska_vybavenost"
text = "Opatrovateľský domov – smerné plochy izieb: jednolôžková 18 m², dvojlôžková 20 m² (príklad realizácie: 16 / 24 / bezbariérová 18 m²); pri oddelenej spálni 7 m² (1 lôžko) / 12 m² (2 lôžka)"
source = "Neufert 4th ed. EN, s. 169; s. 170, obr. 8 (PDF s. 182, 183)"
value = { single = 18.0, double = 20.0, bedroom_single = 7.0, bedroom_double = 12.0 }
unit = "m2"
status = "unverified"
kind = "soft"
weight = 0.6
check = "table"

[[rule]]
id = "elderly.care_single_share"
domain = "obcianska_vybavenost"
text = "Opatrovateľský domov: podiel jednolôžkových izieb"
source = "Neufert 4th ed. EN, s. 169 (PDF s. 182)"
value = 0.5
unit = "-"
status = "unverified"
kind = "soft"
weight = 0.5
check = "ratio"

[[rule]]
id = "elderly.care_entrance"
domain = "obcianska_vybavenost"
text = "Vstupný priestor izby v opatrovateľskom domove (vozík) – š × h; hygienická bunka s WC, umývadlom a sprchou"
source = "Neufert 4th ed. EN, s. 169 (PDF s. 182)"
value = { w = 1.25, d = 1.25 }
unit = "m"
status = "unverified"
kind = "soft"
weight = 0.8
check = "size"

[[rule]]
id = "elderly.care_group"
domain = "obcianska_vybavenost"
text = "Bytová skupina 8–10 seniorov so spoločnou obývačkou a čajovou kuchynkou; 1 upravený kúpeľ na 2 skupiny"
source = "Neufert 4th ed. EN, s. 169 (PDF s. 182)"
value = { residents = [8, 10], groups_per_assisted_bath = 2 }
unit = "osôb"
status = "unverified"
kind = "soft"
weight = 0.6
check = "table"

# ---------------------------------------------------------------- HOTELY
[[rule]]
id = "hotel.area_share"
domain = "obcianska_vybavenost"
text = "Podiel plôch hotela podľa funkcie (z plochy hotela, bez parkovania)"
source = "Neufert 4th ed. EN, s. 171, obr. 3 (PDF s. 184)"
value = { rooms_bath_corridors = [0.50, 0.80], public_lobby = [0.04, 0.07], catering = [0.04, 0.08], events = [0.04, 0.12], wellness = [0.05, 0.10], other = [0.01, 0.02], admin = [0.01, 0.02], service_kitchen_staff = [0.09, 0.14], building_services = [0.05, 0.10] }
unit = "-"
status = "unverified"
kind = "soft"
weight = 0.6
check = "table"

[[rule]]
id = "hotel.gross_area_per_room"
domain = "obcianska_vybavenost"
text = "Hrubá plocha hotela na 1 izbu podľa kategórie"
source = "Neufert 4th ed. EN, s. 171, obr. 3 (PDF s. 184)"
value = { luxury = [90.0, 110.0], first_class = [60.0, 70.0], comfort = [50.0, 60.0], standard = [40.0, 60.0], tourist = [15.0, 20.0] }
unit = "m2/izba"
status = "unverified"
kind = "soft"
weight = 0.7
check = "table"

[[rule]]
id = "hotel.room_area_by_stars"
domain = "obcianska_vybavenost"
text = "Najmenšia plocha hotelovej izby podľa DEHOGA (pre 75 % izieb; 1* bez kúpeľne, od 2* vrátane kúpeľne a predsiene): [jednolôžková, dvojlôžková]"
source = "Neufert 4th ed. EN, s. 172 (PDF s. 185)"
value = { "1" = [8.0, 12.0], "2" = [12.0, 16.0], "3" = [14.0, 18.0], "4" = [16.0, 22.0], "5" = [18.0, 26.0] }
unit = "m2"
status = "unverified"
kind = "soft"
weight = 0.7
check = "table"

[[rule]]
id = "hotel.room_bay_3star"
domain = "obcianska_vybavenost"
text = "Typická 3* izba: hĺbka obytnej časti 4,00 m + zóna kúpeľne/predsiene 3,50 m pri chodbe; dvojlôžková 18 m², jednolôžková 15 m²"
source = "Neufert 4th ed. EN, s. 172, obr. 1 (PDF s. 185)"
value = { d_room = 4.0, d_bath_zone = 3.5, area_double = 18.0, area_single = 15.0 }
unit = "m / m2"
status = "unverified"
kind = "soft"
weight = 0.5
check = "table"

[[rule]]
id = "hotel.bed_clearance"
domain = "obcianska_vybavenost"
text = "Najmenší voľný priestor pri hotelových lôžkach: bočný 0,50 m, medzi lôžkami 0,80 m"
source = "Neufert 4th ed. EN, s. 172, obr. 10 (PDF s. 185)"
value = { side = 0.5, between = 0.8 }
unit = "m"
status = "unverified"
kind = "soft"
weight = 0.6
check = "table"

[[rule]]
id = "hotel.suite_share_5star"
domain = "obcianska_vybavenost"
text = "5* hotel: apartmány (suity) 2 % izieb, najmenej 2"
source = "Neufert 4th ed. EN, s. 172 (PDF s. 185)"
value = { share = 0.02, min_count = 2 }
unit = "-"
status = "unverified"
kind = "soft"
weight = 0.4
check = "table"
`,gf=`# Neufert 4th ed. EN -> referencna vrstva: ZAKLADY (pristupnost, clovek, moduly a rastre)\r
# Vsetky pravidla status = unverified. Tlacene cislo strany = PDF s. - 13.\r
\r
# ---------------------------------------------------------------- access.*\r
[[rule]]\r
id = "access.wheelchair_dims"\r
domain = "zaklady"\r
text = "Štandardný invalidný vozík: dĺžka × šírka (obrys v pôdoryse)"\r
source = "Neufert 4th ed. EN, s. 21, obr. 1-3 (PDF s. 34)"\r
value = { l = 1.07, w = 0.70 }\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "size"\r
\r
[[rule]]\r
id = "access.turn_space"\r
domain = "zaklady"\r
text = "Otáčací priestor vozíčkara v každej miestnosti (štvorec, min. strana)"\r
source = "Neufert 4th ed. EN, s. 21-23, obr. 12 (PDF s. 34-36)"\r
value = { w = 1.50, d = 1.50 }\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "size"\r
\r
[[rule]]\r
id = "access.movement_area_wide"\r
domain = "zaklady"\r
text = "Pohybová plocha (1,50 × 1,50 m) pred ručne ovládanými posuvnými dverami, na začiatku a konci rampy, pred výťahom, pri pultoch a automatoch, pri schodoch hore/dole, pri dlhej strane postele a pred kuchynskými zariadeniami"\r
source = "Neufert 4th ed. EN, s. 22-23 (PDF s. 35-36)"\r
value = { w = 1.50, d = 1.50 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 1.0\r
check = "size"\r
\r
[[rule]]\r
id = "access.movement_area_narrow"\r
domain = "zaklady"\r
text = "Najmenšia šírka pohybovej plochy pri jazde popri nábytku/zariadení, medzi stenami v byte, na trasách v dome a pred bočne otváranými dverami"\r
source = "Neufert 4th ed. EN, s. 22-23 (PDF s. 35-36)"\r
value = 1.20\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 1.0\r
check = "min"\r
\r
[[rule]]\r
id = "access.side_route_width_min"\r
domain = "zaklady"\r
text = "Najmenšia šírka vedľajších trás a prístupov popri pokladniach a kontrolných miestach"\r
source = "Neufert 4th ed. EN, s. 22 (PDF s. 35)"\r
value = 0.90\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "min"\r
\r
[[rule]]\r
id = "access.corridor_width_min"\r
domain = "zaklady"\r
text = "Najmenšia šírka chodieb a vstupných hál v bezbariérovo prístupných verejných budovách (aj hlavné trasy, popri schodoch)"\r
source = "Neufert 4th ed. EN, s. 22, 25 (PDF s. 35, 38)"\r
value = 1.50\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 1.0\r
check = "min"\r
\r
[[rule]]\r
id = "access.passing_place"\r
domain = "zaklady"\r
text = "Výhybňa pre dvoch vozíčkarov na chodbách a trasách dlhších ako 15 m (štvorec, min. strana)"\r
source = "Neufert 4th ed. EN, s. 22 (PDF s. 35)"\r
value = { w = 1.80, d = 1.80, spacing_max = 15.0 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.9\r
check = "size"\r
\r
[[rule]]\r
id = "access.door_clear_width_min"\r
domain = "zaklady"\r
text = "Najmenšia svetlá šírka dverí na bezbariérovej trase (dvere WC, sprchy a prezliekární sa otvárajú smerom von)"\r
source = "Neufert 4th ed. EN, s. 22, 25 (PDF s. 35, 38)"\r
value = 0.90\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 1.0\r
check = "min"\r
\r
[[rule]]\r
id = "access.threshold_max"\r
domain = "zaklady"\r
text = "Najvyššia prípustná zarážka alebo prah pri dverách (ak sa mu nedá vyhnúť)"\r
source = "Neufert 4th ed. EN, s. 23 (PDF s. 36)"\r
value = 0.02\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 1.0\r
check = "max"\r
\r
[[rule]]\r
id = "access.ramp_slope_max"\r
domain = "zaklady"\r
text = "Najväčší sklon bezbariérovej rampy"\r
source = "Neufert 4th ed. EN, s. 22, 25 (PDF s. 35, 38)"\r
value = 6.0\r
unit = "%"\r
status = "unverified"\r
kind = "soft"\r
weight = 1.0\r
check = "max"\r
\r
[[rule]]\r
id = "access.ramp_width_min"\r
domain = "zaklady"\r
text = "Najmenšia svetlá šírka rampy medzi obrubami"\r
source = "Neufert 4th ed. EN, s. 22, 25 (PDF s. 35, 38)"\r
value = 1.20\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 1.0\r
check = "min"\r
\r
[[rule]]\r
id = "access.ramp_landing"\r
domain = "zaklady"\r
text = "Podesta rampy: dĺžka podesty na začiatku, konci a medzipodesta po každých 6 m dĺžky rampy"\r
source = "Neufert 4th ed. EN, s. 22, 25 (PDF s. 35, 38)"\r
value = { len_min = 1.50, interval_max = 6.0 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 1.0\r
check = "table"\r
\r
[[rule]]\r
id = "access.ramp_rail"\r
domain = "zaklady"\r
text = "Rampa: výška obrubníka kolies a výška madla (madlá na oboch stranách)"\r
source = "Neufert 4th ed. EN, s. 22 (PDF s. 35)"\r
value = { kerb_h = 0.10, handrail_h = 0.85 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "table"\r
\r
[[rule]]\r
id = "access.lift_car_min"\r
domain = "zaklady"\r
text = "Najmenšia svetlá kabína výťahu pre vozíčkara (šírka × hĺbka)"\r
source = "Neufert 4th ed. EN, s. 22 (PDF s. 35)"\r
value = { w = 1.10, d = 1.40 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 1.0\r
check = "size"\r
\r
[[rule]]\r
id = "access.lift_forecourt"\r
domain = "zaklady"\r
text = "Pohybová plocha pred dverami výťahu: veľkosť aspoň plochy kabíny, nie menej ako 1,50 × 1,50 m, bez prekrytia s inými trasami"\r
source = "Neufert 4th ed. EN, s. 22 (PDF s. 35)"\r
value = { w = 1.50, d = 1.50 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 1.0\r
check = "size"\r
\r
[[rule]]\r
id = "access.wheelchair_parking"\r
domain = "zaklady"\r
text = "Státie pre vozík pri vchode: šírka plochy (vozík + pohyb), pri každom vozíčkarovi jedno miesto"\r
source = "Neufert 4th ed. EN, s. 21 (PDF s. 34), obr. 4"\r
value = 1.90\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "min"\r
\r
[[rule]]\r
id = "access.car_side_space"\r
domain = "zaklady"\r
text = "Voľný pás popri dlhej strane auta (garáž, státie) pre vozíčkara"\r
source = "Neufert 4th ed. EN, s. 23 (PDF s. 36)"\r
value = 1.50\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 1.0\r
check = "min"\r
\r
[[rule]]\r
id = "access.wc_side_space"\r
domain = "zaklady"\r
text = "Pohybová plocha vedľa WC pre vozíčkara (šírka × hĺbka) a odstup od steny na opačnej strane"\r
source = "Neufert 4th ed. EN, s. 23 (PDF s. 36)"\r
value = { w = 0.95, d = 0.70, other_side = 0.30 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.9\r
check = "size"\r
\r
[[rule]]\r
id = "access.wc_seat_height"\r
domain = "zaklady"\r
text = "Výška sedadla WC pre vozíčkara"\r
source = "Neufert 4th ed. EN, s. 22 (PDF s. 35)"\r
value = 0.48\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "min"\r
\r
[[rule]]\r
id = "access.worktop_height"\r
domain = "zaklady"\r
text = "Výška pracovnej dosky v kuchyni pre vozíčkara (dohodnúť s používateľom) a vodorovný dosah"\r
source = "Neufert 4th ed. EN, s. 23 (PDF s. 36)"\r
value = { min = 0.75, max = 0.90 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "range"\r
\r
[[rule]]\r
id = "access.reach_range"\r
domain = "zaklady"\r
text = "Zvislý dosah vozíčkara (ovládacie prvky, police) a výška ovládacieho panela výťahu"\r
source = "Neufert 4th ed. EN, s. 23, 129 (PDF s. 36, 142)"\r
value = { reach_min = 0.40, reach_max = 1.40, panel_min = 0.85, panel_max = 1.00 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "table"\r
\r
[[rule]]\r
id = "access.entrance_hall_min"\r
domain = "zaklady"\r
text = "Najmenšia vstupná hala bytu (štvorec) a vstupná predsieň s jednokrídlovými dverami (šírka × hĺbka)"\r
source = "Neufert 4th ed. EN, s. 24 (PDF s. 37)"\r
value = { hall_w = 1.50, hall_d = 1.50, lobby_w = 1.70, lobby_d = 1.60 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.9\r
check = "table"\r
\r
[[rule]]\r
id = "access.living_area_min"\r
domain = "zaklady"\r
text = "Najmenšia podlahová plocha obývacej izby s jedálenským kútom v byte pre vozíčkara podľa počtu osôb"\r
source = "Neufert 4th ed. EN, s. 24 (PDF s. 37)"\r
value = { p1 = 22.0, p2_4 = 24.0, p5 = 26.0, p6 = 28.0 }\r
unit = "m²"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "table"\r
\r
[[rule]]\r
id = "access.living_width_min"\r
domain = "zaklady"\r
text = "Najmenšia šírka obývacej izby v byte pre vozíčkara (domácnosť 1-2 osoby)"\r
source = "Neufert 4th ed. EN, s. 24 (PDF s. 37)"\r
value = 3.75\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "min"\r
\r
[[rule]]\r
id = "access.outdoor_seat_min"\r
domain = "zaklady"\r
text = "Vonkajšie sedenie (terasa, lodžia, balkón) ku každému bytu: najmenšia plocha a pohybová plocha 1,50 × 1,50 m"\r
source = "Neufert 4th ed. EN, s. 24 (PDF s. 37)"\r
value = 4.5\r
unit = "m²"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "min"\r
\r
[[rule]]\r
id = "access.extra_area_wheelchair"\r
domain = "zaklady"\r
text = "Priemerný prírastok plochy bytu pre vozíčkara oproti bežnému bytu"\r
source = "Neufert 4th ed. EN, s. 24 (PDF s. 37)"\r
value = 15.0\r
unit = "m²"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "min"\r
\r
[[rule]]\r
id = "access.flat_area_by_type"\r
domain = "zaklady"\r
text = "Orientačná plocha bytu pre vozíčkara: jednoizbový a dvojizbový byt (rozsah)"\r
source = "Neufert 4th ed. EN, s. 24, obr. (PDF s. 37)"\r
value = { room1_min = 40.0, room1_max = 45.0, room2_min = 50.0, room2_max = 55.0 }\r
unit = "m²"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "table"\r
\r
[[rule]]\r
id = "access.view_parapet_max"\r
domain = "zaklady"\r
text = "Okno s výhľadom aspoň v jednej obývacej izbe: najvyšší parapet pre sediaceho/vozíčkara"\r
source = "Neufert 4th ed. EN, s. 24 (PDF s. 37)"\r
value = 0.60\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "max"\r
\r
[[rule]]\r
id = "access.accessible_flats_share"\r
domain = "zaklady"\r
text = "Budova s viac ako dvoma bytmi: byty na jednom podlaží musia byť bezbariérové (obytné izby, WC, kúpeľňa, kuchyňa); verejné budovy bez schodov, vstup min. 0,90 m"\r
source = "Neufert 4th ed. EN, s. 25 (PDF s. 38)"\r
value = { min_flats_on_storey = 1, entrance_clear = 0.90 }\r
unit = "ks"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.9\r
check = "table"\r
\r
# ---------------------------------------------------------------- human.*\r
[[rule]]\r
id = "human.width_between_walls"\r
domain = "zaklady"\r
text = "Šírka priestoru pre ľudí vedľa seba pri chôdzi (medzi stenami): dvaja (rozsah), traja, štyria"\r
source = "Neufert 4th ed. EN, s. 29, obr. 2-4 (PDF s. 42)"\r
value = { p2_min = 1.00, p2_max = 1.15, p3 = 1.70, p4 = 2.25 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "table"\r
\r
[[rule]]\r
id = "human.crowd_density_max"\r
domain = "zaklady"\r
text = "Najväčší počet stojacich osôb na 1 m² (extrémne husté státie, napr. lanovka)"\r
source = "Neufert 4th ed. EN, s. 29, obr. 13 (PDF s. 42)"\r
value = 6.0\r
unit = "ks/m²"\r
status = "unverified"\r
kind = "hard"\r
check = "max"\r
\r
[[rule]]\r
id = "human.step_length"\r
domain = "zaklady"\r
text = "Dĺžka kroku: normálna chôdza, pochod, prechádzka (krok)"\r
source = "Neufert 4th ed. EN, s. 29, obr. 10-12 (PDF s. 42)"\r
value = { walk = 0.75, march = 0.875, stroll = 0.625 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "table"\r
\r
[[rule]]\r
id = "human.stride_stairs"\r
domain = "zaklady"\r
text = "Krok dospelého na rovine (základ vzorca stupňa 2h+b) a jeho rozsah"\r
source = "Neufert 4th ed. EN, s. 120-121 (PDF s. 133-134)"\r
value = { min = 0.59, nominal = 0.625, max = 0.65 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.9\r
check = "range"\r
\r
[[rule]]\r
id = "human.reach_envelope"\r
domain = "zaklady"\r
text = "Šírka voľného pohybu človeka: s taškou, s dáždnikom, s palicou, ruky do strán (priestor v šírke)"\r
source = "Neufert 4th ed. EN, s. 29, obr. 17-23 (PDF s. 42)"\r
value = { one_suitcase = 0.80, handbag = 0.875, stick = 0.75, umbrella = 1.125, two_umbrellas = 2.375, arms_out = 1.75 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.5\r
check = "table"\r
\r
[[rule]]\r
id = "human.group_width"\r
domain = "zaklady"\r
text = "Šírka skupiny štyroch ľudí vedľa seba: tesne, normálny odstup, spevácky zbor, dlhšie státie, s batohmi"\r
source = "Neufert 4th ed. EN, s. 29, obr. 5-9 (PDF s. 42)"\r
value = { packed = 1.25, normal = 1.875, choir = 2.00, standing = 2.125, backpacks = 2.25 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.5\r
check = "table"\r
\r
# ---------------------------------------------------------------- grid.*\r
[[rule]]\r
id = "grid.module_base"\r
domain = "zaklady"\r
text = "Modulová koordinácia: základný modul M, násobné moduly 3M, 6M, 12M a doplnkové nemodulové rozmery"\r
source = "Neufert 4th ed. EN, s. 35 (PDF s. 48)"\r
value = { M = 0.10, multi = [0.30, 0.60, 1.20], supplementary = [0.025, 0.050, 0.075] }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "table"\r
\r
[[rule]]\r
id = "grid.module_door_window"\r
domain = "zaklady"\r
text = "Modul otvorov (dvere, okná) v DIN praxi: násobky 125 mm (v britských normách 100 mm)"\r
source = "Neufert 4th ed. EN, s. 114 (PDF s. 127), s. 98 (PDF s. 111)"\r
value = 0.125\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "table"\r
\r
[[rule]]\r
id = "grid.preferred_numbers"\r
domain = "zaklady"\r
text = "Geometrický rad prednostných čísel (10-dielny, mm) pre stavebné rozmery"\r
source = "Neufert 4th ed. EN, s. 34 (PDF s. 47)"\r
value = [1, 2, 4, 8, 16, 31.5, 63, 125, 250, 500, 1000]\r
unit = "mm"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.4\r
check = "table"\r
\r
[[rule]]\r
id = "grid.brick_modular"\r
domain = "zaklady"\r
text = "Kontinentálna tehla: modulový rozmer a nominálny (hotový) rozmer d × š × v, plus britský koordinačný a pracovný rozmer"\r
source = "Neufert 4th ed. EN, s. 34, obr. 1 (PDF s. 47)"\r
value = { eu_modular = [250, 125, 62.5], eu_nominal = [240, 115, 52], uk_coordinating = [225, 112.5, 75], uk_work = [215, 102.5, 65] }\r
unit = "mm"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.5\r
check = "table"\r
\r
[[rule]]\r
id = "grid.golden_ratio"\r
domain = "zaklady"\r
text = "Zlatý rez ako preferovaný pomer strán a delenia (väčšia : menšia časť)"\r
source = "Neufert 4th ed. EN, s. 33 (PDF s. 46)"\r
value = 1.618\r
unit = "-"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.5\r
check = "ratio"\r
\r
[[rule]]\r
id = "grid.modulor_red"\r
domain = "zaklady"\r
text = "Le Corbusier Modulor, červený rad (m), základ výška človeka 1,829 m"\r
source = "Neufert 4th ed. EN, s. 33, obr. 4 (PDF s. 46)"\r
value = [0.26, 0.43, 0.70, 1.13, 1.83, 2.96, 4.79, 7.74, 12.53]\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.4\r
check = "table"\r
\r
[[rule]]\r
id = "grid.modulor_blue"\r
domain = "zaklady"\r
text = "Le Corbusier Modulor, modrý rad (m), dvojnásobok červeného radu od 2,26 m"\r
source = "Neufert 4th ed. EN, s. 33, obr. 4 (PDF s. 46)"\r
value = [0.53, 0.86, 1.40, 2.26, 3.66, 5.92, 9.57, 15.49, 25.07]\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.4\r
check = "table"\r
\r
[[rule]]\r
id = "grid.room_ratio_triples"\r
domain = "zaklady"\r
text = "Pytagorejské trojice (a, b, c) ako harmonické rozmery miestnosti (šírka, výška, dĺžka); trojice sa násobia mierkou m"\r
source = "Neufert 4th ed. EN, s. 30 (PDF s. 43)"\r
value = [[3, 4, 5], [5, 12, 13], [7, 24, 25], [8, 15, 17], [9, 40, 41], [12, 35, 37], [20, 21, 29], [28, 45, 53]]\r
unit = "-"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.4\r
check = "table"\r
\r
[[rule]]\r
id = "grid.room_ratio_intervals"\r
domain = "zaklady"\r
text = "Harmonické pomery strán obdĺžnika podľa hudobných intervalov (čitateľné: kvarta, tercia, malá tercia)"\r
source = "Neufert 4th ed. EN, s. 30 (PDF s. 43)"\r
value = [[3, 4], [4, 5], [5, 6]]\r
unit = "-"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.4\r
check = "table"\r
\r
[[rule]]\r
id = "grid.sqrt2_approx"\r
domain = "zaklady"\r
text = "Racionálne aproximácie pomeru 1:√2 (y:x) pre zosúladenie nepravouhlých prvkov do rastra"\r
source = "Neufert 4th ed. EN, s. 32 (PDF s. 45)"\r
value = [[3, 2], [7, 5], [17, 12], [41, 29]]\r
unit = "-"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.3\r
check = "table"\r
`,xf=`# Neufert 4th ed. EN - referenčná vrstva: zásobovanie a odpad\r
\r
[[rule]]\r
id = "loading.hgv_bay_shop"\r
domain = "zasobovanie"\r
text = "Obchody nad 200 m² predajnej plochy: státie pre nákladné vozidlo zásobovania (šírka × dĺžka); menšie prevádzky vystačia s dodávkou na bežnom parkovisku"\r
source = "Neufert 4th ed. EN, s. 461, text (PDF s. 474)"\r
value = { threshold_m2 = 200.0, w = 3.5, l = 12.0 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "size"\r
\r
[[rule]]\r
id = "loading.yard_by_sales_area"\r
domain = "zasobovanie"\r
text = "Zásobovací dvor veľkých obchodov podľa predajnej plochy (pásma 5-10, 10-15, 15-20, 20-30 tisíc m²): počet státí nákladných vozidiel pri rampe [min,max]; plocha čakania na zásobovanie; výťahová hala; plocha na odpad, obaly, zvitky papiera (m²)"\r
source = "Neufert 4th ed. EN, s. 461, tab. obr. 1 (PDF s. 474)"\r
value = { "5000_10000" = { hgv_places = [2, 3], waiting_area_m2 = 100, lift_lobby_m2 = 20, disposal_area_m2 = 30, empty_packaging_m2 = 20, waste_paper_bales_m2 = 15 }, "10000_15000" = { hgv_places = [3, 4], waiting_area_m2 = 120, lift_lobby_m2 = 30, disposal_area_m2 = 30, empty_packaging_m2 = 40, waste_paper_bales_m2 = 25 }, "15000_20000" = { hgv_places = [4, 5], waiting_area_m2 = 180, lift_lobby_m2 = 40, disposal_area_m2 = 50, empty_packaging_m2 = 60, waste_paper_bales_m2 = 35 }, "20000_30000" = { hgv_places = [5, 6], waiting_area_m2 = 250, lift_lobby_m2 = 40, disposal_area_m2 = 100, empty_packaging_m2 = 80, waste_paper_bales_m2 = 35 } }\r
unit = "m²"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "table"\r
\r
[[rule]]\r
id = "loading.press_zone"\r
domain = "zasobovanie"\r
text = "Voľná plocha pred rampou pre lis na odpad: stacionárny lis s kontajnerom; kanálový balíkovací lis s kontajnerom (šírka × dĺžka)"\r
source = "Neufert 4th ed. EN, s. 461, tab. obr. 1 (PDF s. 474)"\r
value = { stationary_press = { w = 3.0, l = 9.0 }, channel_baler = { w = 2.5, l = 9.0 } }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.5\r
check = "table"\r
\r
[[rule]]\r
id = "loading.yard.clear_height"\r
domain = "zasobovanie"\r
text = "Zastrešený zásobovací dvor: min. svetlá výška (pod osvetlením a technikou)"\r
source = "Neufert 4th ed. EN, s. 461, text, obr. 8 (PDF s. 474)"\r
value = 4.9\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "min"\r
\r
[[rule]]\r
id = "loading.ramp.width"\r
domain = "zasobovanie"\r
text = "Šírka priamej rampy zásobovacieho dvora: jednopruhová, obojsmerná"\r
source = "Neufert 4th ed. EN, s. 461, text (PDF s. 474)"\r
value = { single = 3.5, double = 6.75 }\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "table"\r
\r
[[rule]]\r
id = "loading.ramp.slope_max"\r
domain = "zasobovanie"\r
text = "Najväčší sklon rampy zásobovacieho dvora"\r
source = "Neufert 4th ed. EN, s. 461, text (PDF s. 474)"\r
value = 10.0\r
unit = "%"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.9\r
check = "max"\r
\r
[[rule]]\r
id = "loading.ramp.slope_change"\r
domain = "zasobovanie"\r
text = "Zmena sklonu nad 8 % vyžaduje prechodový oblúk s polomerom"\r
source = "Neufert 4th ed. EN, s. 461, text (PDF s. 474)"\r
value = { diff_pct = 8.0, r = 50.0 }\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "table"\r
\r
[[rule]]\r
id = "loading.truck_gap"\r
domain = "zasobovanie"\r
text = "Bezpečný odstup dvoch súprav s prívesom stojacich vedľa seba: pri rampách; pri nakladacích otvoroch"\r
source = "Neufert 4th ed. EN, s. 461, text (PDF s. 474)"\r
value = { ramp = 1.5, hatch = 3.0 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.8\r
check = "table"\r
\r
[[rule]]\r
id = "loading.dock.height"\r
domain = "zasobovanie"\r
text = "Výška nakladacej rampy (podlaha dvora → plocha rampy): bežné vozidlá a väčšie (mobilný nakladací most)"\r
source = "Neufert 4th ed. EN, s. 462, obr. 3 a text (PDF s. 475)"\r
value = { normal = 1.1, large = 1.25 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "table"\r
\r
[[rule]]\r
id = "loading.manoeuvre_zone"\r
domain = "zasobovanie"\r
text = "Voľná zóna pri státí nákladného vozidla kolmo k manipulačnej ploche: dĺžka vozidla a šírka miesta → voľná dĺžka zóny c"\r
source = "Neufert 4th ed. EN, s. 398, tab. obr. 14 (PDF s. 411)"\r
value = { hgv22t_10m = { "3.00" = 14.0, "3.65" = 13.1, "4.25" = 11.9 }, hgv_12m = { "3.00" = 14.65, "3.65" = 13.5, "4.25" = 12.8 }, artic_15m = { "3.00" = 17.35, "3.65" = 15.0, "4.25" = 14.65 } }\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "table"\r
\r
[[rule]]\r
id = "waste.gen_rate"\r
domain = "zasobovanie"\r
text = "Produkcia komunálneho odpadu na obyvateľa a deň; podiel vhodný na recykláciu"\r
source = "Neufert 4th ed. EN, s. 464, obr. 6 (PDF s. 477)"\r
value = { kg_per_person_day = 0.5, recyclable_share = 0.74 }\r
unit = "kg/os/deň"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.4\r
check = "table"\r
\r
[[rule]]\r
id = "waste.bin.dims"\r
domain = "zasobovanie"\r
text = "Rozmery zberných nádob (dĺžka × šírka × výška): 660 l; 240 l"\r
source = "Neufert 4th ed. EN, s. 464, obr. 1 (PDF s. 477)"\r
value = { l660 = { l = 1.36, w = 0.77, h = 1.25 }, l240 = { l = 0.75, w = 0.6, h = 1.1 } }\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "table"\r
\r
[[rule]]\r
id = "waste.store.dist_openings"\r
domain = "zasobovanie"\r
text = "Odstavné plochy nádob mimo budovy: min. odstup od otvorov obytných miestností a horľavých stavebných častí"\r
source = "Neufert 4th ed. EN, s. 464, text, obr. 2 (PDF s. 477)"\r
value = 5.0\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "min"\r
\r
[[rule]]\r
id = "waste.store.dist_boundary"\r
domain = "zasobovanie"\r
text = "Odstavné plochy nádob mimo budovy: min. odstup od hranice pozemku"\r
source = "Neufert 4th ed. EN, s. 464, text, obr. 2 (PDF s. 477)"\r
value = 2.0\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.6\r
check = "min"\r
\r
[[rule]]\r
id = "waste.store.dist_vehicle_max"\r
domain = "zasobovanie"\r
text = "Vzdialenosť odstavnej plochy nádob od prístupnej komunikácie pre zberové vozidlo najviac"\r
source = "Neufert 4th ed. EN, s. 464, text, obr. 2 (PDF s. 477)"\r
value = 30.0\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.7\r
check = "max"\r
\r
[[rule]]\r
id = "waste.room.required_threshold"\r
domain = "zasobovanie"\r
text = "Dočasné uloženie odpadu vnútri budovy (DE vzorový predpis) vyžaduje zbernú miestnosť s požiarnymi a vetracími požiadavkami pri budovách s viac ako 2 bytmi alebo úžitkovou plochou nad (m²)"\r
source = "Neufert 4th ed. EN, s. 464, text (PDF s. 477)"\r
value = { flats = 2, usable_area_m2 = 400.0 }\r
unit = "-"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.4\r
check = "table"\r
\r
[[rule]]\r
id = "waste.room.examples"\r
domain = "zasobovanie"\r
text = "Príkladné pôdorysné rozmery zberných miest podľa objemu: vstavaná skriňa 360 l; zastrešené státie 1680 l; miestnosť 2940 l (šírka × hĺbka)"\r
source = "Neufert 4th ed. EN, s. 464, obr. 3-5 (PDF s. 477)"\r
value = { box_360l = { w = 2.35, d = 0.75 }, roofed_1680l = { w = 3.4, d = 1.2 }, room_2940l = { w = 4.6, d = 3.4 } }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.4\r
check = "table"\r
\r
[[rule]]\r
id = "waste.commercial_room"\r
domain = "zasobovanie"\r
text = "Zberná miestnosť komerčného odpadu: plocha (rozsah podľa veľkosti prevádzky) a svetlá výška pri odvoze kontajnerov nákladným autom"\r
source = "Neufert 4th ed. EN, s. 464, text (PDF s. 477)"\r
value = { area_min = 90.0, area_max = 200.0, clear_h_min = 4.8, clear_h_pref = 4.9 }\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.4\r
check = "table"\r
`,yf=`# Bytový dom: trakt, únik, miestnosti, oslnenie, stúpačky. Všetky hodnoty DOČASNÉ (status unverified).\r
\r
[[rule]]\r
id = "housing.storey_height_min"\r
domain = "bytovy_dom"\r
text = "Najmenšia konštrukčná výška podlažia"\r
source = "OVERIŤ: STN 73 4301"\r
value = 2.9\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "min"\r
\r
[[rule]]\r
id = "housing.depth_min"\r
domain = "bytovy_dom"\r
text = "Najmenšia hĺbka traktu"\r
source = "Osnova – návrhový rozsah (nie predpis), OVERIŤ architektom"\r
value = 9.0\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "min"\r
\r
[[rule]]\r
id = "housing.depth_max"\r
domain = "bytovy_dom"\r
text = "Najväčšia hĺbka traktu (denné osvetlenie)"\r
source = "Osnova – návrhový rozsah (nie predpis), OVERIŤ: STN 73 0580"\r
value = 14.0\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "max"\r
\r
[[rule]]\r
id = "housing.escape_length_max"\r
domain = "poziar"\r
text = "Najväčšia dĺžka nechránenej únikovej cesty od dverí bytu ku schodisku"\r
source = "OVERIŤ: STN 92 0201-3, vyhláška MV SR 94/2004 Z. z."\r
value = 25.0\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "max"\r
\r
[[rule]]\r
id = "housing.stair_core"\r
domain = "bytovy_dom"\r
text = "Rozmer schodiskového jadra (šírka × hĺbka)"\r
source = "OVERIŤ: STN 73 4130 (šírka ramena, podesty)"\r
value = { w = 2.8, d = 5.6 }\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "size"\r
\r
[[rule]]\r
id = "housing.lift"\r
domain = "bytovy_dom"\r
text = "Rozmer výťahovej šachty (šírka × hĺbka)"\r
source = "OVERIŤ: STN EN 81-70, vyhláška 532/2002 Z. z."\r
value = { w = 1.8, d = 2.2 }\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "size"\r
\r
[[rule]]\r
id = "housing.lift_from_floors"\r
domain = "bytovy_dom"\r
text = "Výťah povinný od tohto počtu nadzemných podlaží"\r
source = "OVERIŤ: vyhláška 532/2002 Z. z. (bezbariérovosť)"\r
value = 4\r
unit = "NP"\r
status = "unverified"\r
kind = "hard"\r
check = "min"\r
\r
[[rule]]\r
id = "room.living_area_min"\r
domain = "byt"\r
text = "Najmenšia plocha obývacej izby"\r
source = "OVERIŤ: STN 73 4301"\r
value = 14.0\r
unit = "m2"\r
status = "unverified"\r
kind = "hard"\r
check = "min"\r
\r
[[rule]]\r
id = "room.bedroom_area_min"\r
domain = "byt"\r
text = "Najmenšia plocha spálne"\r
source = "OVERIŤ: STN 73 4301"\r
value = 8.0\r
unit = "m2"\r
status = "unverified"\r
kind = "hard"\r
check = "min"\r
\r
[[rule]]\r
id = "room.bedroom_width_min"\r
domain = "byt"\r
text = "Najmenšia šírka spálne"\r
source = "OVERIŤ: STN 73 4301"\r
value = 2.4\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "min"\r
\r
[[rule]]\r
id = "room.kitchen_area_min"\r
domain = "byt"\r
text = "Najmenšia plocha kuchyne alebo kuchynského kúta"\r
source = "OVERIŤ: STN 73 4301"\r
value = 5.0\r
unit = "m2"\r
status = "unverified"\r
kind = "hard"\r
check = "min"\r
\r
[[rule]]\r
id = "room.bath_area_min"\r
domain = "byt"\r
text = "Najmenšia plocha kúpeľne"\r
source = "OVERIŤ: STN 73 4301"\r
value = 3.2\r
unit = "m2"\r
status = "unverified"\r
kind = "hard"\r
check = "min"\r
\r
[[rule]]\r
id = "room.hall_width_min"\r
domain = "byt"\r
text = "Najmenšia šírka predsiene a chodby v byte"\r
source = "OVERIŤ: STN 73 4301, vyhláška 532/2002 Z. z."\r
value = 1.2\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "min"\r
\r
[[rule]]\r
id = "unit.area_by_type"\r
domain = "byt"\r
text = "Rozsah plochy bytu podľa typu"\r
source = "Osnova – trhové rozsahy (nie predpis), OVERIŤ architektom"\r
value = { "1kk" = [25.0, 42.0], "2kk" = [40.0, 62.0], "3kk" = [58.0, 88.0], "4kk" = [80.0, 115.0] }\r
unit = "m2"\r
status = "unverified"\r
kind = "hard"\r
check = "range"\r
\r
[[rule]]\r
id = "insolation.date"\r
domain = "oslnenie"\r
text = "Rozhodujúci deň preslnenia (mesiac-deň)"\r
source = "OVERIŤ: STN 73 4301"\r
value = "03-01"\r
unit = ""\r
status = "unverified"\r
kind = "hard"\r
check = "date"\r
\r
[[rule]]\r
id = "insolation.hours_min"\r
domain = "oslnenie"\r
text = "Najmenší čas priameho preslnenia obytnej miestnosti v rozhodujúci deň"\r
source = "OVERIŤ: STN 73 4301"\r
value = 1.5\r
unit = "h"\r
status = "unverified"\r
kind = "hard"\r
check = "min"\r
\r
[[rule]]\r
id = "insolation.share_rooms"\r
domain = "oslnenie"\r
text = "Najmenší podiel preslnených obytných miestností bytu"\r
source = "OVERIŤ: STN 73 4301"\r
value = 0.33\r
unit = "-"\r
status = "unverified"\r
kind = "hard"\r
check = "min"\r
\r
[[rule]]\r
id = "riser.offset_len_max"\r
domain = "tzb"\r
text = "Najväčšia dĺžka vodorovného preloženia stúpačky (v podhľade, so spádom)"\r
source = "Osnova – technický limit, OVERIŤ s projektantom ZTI"\r
value = 3.0\r
unit = "m"\r
status = "unverified"\r
kind = "hard"\r
check = "max"\r
\r
[[rule]]\r
id = "riser.offset_penalty"\r
domain = "tzb"\r
text = "Trest za preloženú stúpačku (na meter preloženia)"\r
source = "Osnova – hodnotenie (nie predpis)"\r
value = 0.05\r
unit = "1/m"\r
status = "unverified"\r
kind = "soft"\r
weight = 1.0\r
check = "penalty"\r
\r
[[rule]]\r
id = "unit.corner_not_north"\r
domain = "byt"\r
text = "Byt nesmie mať všetky fasády len zo severného sektora (svetové strany v hodnote)"\r
source = "Osnova – návrhová zásada (Neufert 4th ed. EN, s. 138), OVERIŤ architektom"\r
value = ["N", "NE", "NW"]\r
unit = "-"\r
status = "unverified"\r
kind = "hard"\r
check = "set"\r
\r
[[rule]]\r
id = "window.target_by_facade"\r
domain = "denne_svetlo"\r
text = "Cieľová plocha okien ako podiel podlahovej plochy miestnosti podľa svetovej strany (juh a západ väčšie, sever len potrebné minimum)"\r
source = "Osnova – návrhová zásada; dolná hranica 1/8 podľa Neufert 4th ed. EN, s. 149, OVERIŤ architektom"\r
value = { S = 0.24, SE = 0.22, SW = 0.22, E = 0.18, W = 0.18, NE = 0.15, NW = 0.15, N = 0.135 }\r
unit = "-"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.5\r
check = "table"\r
\r
[[rule]]\r
id = "window.balcony_depth"\r
domain = "byt"\r
text = "Hĺbka balkóna pri obývacej izbe na preslnenej fasáde"\r
source = "Osnova – návrhová zásada, OVERIŤ architektom"\r
value = 1.5\r
unit = "m"\r
status = "unverified"\r
kind = "soft"\r
weight = 0.3\r
check = "min"\r
`,bf=`# Statická doprava a napojenie. Všetky hodnoty DOČASNÉ (status unverified).

[[rule]]
id = "parking.stall"
domain = "doprava"
text = "Rozmer kolmého státia (šírka × hĺbka, ZŤP šírka)"
source = "OVERIŤ: STN 73 6056"
value = { w = 2.5, d = 5.0, ztp_w = 3.5 }
unit = "m"
status = "unverified"
kind = "hard"
check = "size"

[[rule]]
id = "parking.aisle_w"
domain = "doprava"
text = "Šírka jazdného pruhu pri kolmom státí"
source = "OVERIŤ: STN 73 6056"
value = 6.0
unit = "m"
status = "unverified"
kind = "hard"
check = "min"

[[rule]]
id = "parking.ratio_by_unit_area"
domain = "doprava"
text = "Počet státí na byt podľa plochy bytu (do plochy m², počet)"
source = "OVERIŤ: STN 73 6110/Z2"
value = [[60.0, 1.0], [90.0, 1.5], [100000.0, 2.0]]
unit = "státie/byt"
status = "unverified"
kind = "hard"
check = "min"

[[rule]]
id = "parking.ztp_share"
domain = "doprava"
text = "Podiel státí pre osoby so zníženou schopnosťou pohybu"
source = "OVERIŤ: vyhláška 532/2002 Z. z."
value = 0.04
unit = "-"
status = "unverified"
kind = "hard"
check = "min"

[[rule]]
id = "access.width_min"
domain = "doprava"
text = "Najmenšia šírka vjazdu na pozemok"
source = "OVERIŤ: STN 73 6110"
value = 3.5
unit = "m"
status = "unverified"
kind = "hard"
check = "min"

[[rule]]
id = "access.path_w"
domain = "doprava"
text = "Šírka chodníka ku vchodu do domu"
source = "OVERIŤ: STN 73 6110, vyhláška 532/2002 Z. z. príloha"
value = 1.5
unit = "m"
status = "unverified"
kind = "hard"
check = "min"

[[rule]]
id = "access.drive_w"
domain = "doprava"
text = "Šírka príjazdovej cesty k domu"
source = "OVERIŤ: vyhláška 94/2004 Z. z. § 82"
value = 3.5
unit = "m"
status = "unverified"
kind = "hard"
check = "min"

[[rule]]
id = "access.drive_distance_max"
domain = "doprava"
text = "Najväčšia vzdialenosť vchodu od miesta, kam príde auto"
source = "OVERIŤ: vyhláška 94/2004 Z. z. § 82"
value = 30.0
unit = "m"
status = "unverified"
kind = "hard"
check = "max"
`,Mf=`# Odstupy. Všetky hodnoty sú DOČASNÉ (status unverified) – prepísať z originálnych predpisov a ÚPN obce.

[[rule]]
id = "setback.street"
domain = "odstupy"
text = "Odstup budovy od uličnej hranice pozemku"
source = "OVERIŤ: ÚPN obce (uličná čiara), vyhláška 532/2002 Z. z. § 6"
value = 5.0
unit = "m"
status = "unverified"
kind = "hard"
check = "min"

[[rule]]
id = "setback.side"
domain = "odstupy"
text = "Odstup budovy od bočnej hranice pozemku"
source = "OVERIŤ: vyhláška 532/2002 Z. z. § 6"
value = 4.0
unit = "m"
status = "unverified"
kind = "hard"
check = "min"

[[rule]]
id = "setback.rear"
domain = "odstupy"
text = "Odstup budovy od zadnej hranice pozemku"
source = "OVERIŤ: vyhláška 532/2002 Z. z. § 6, ÚPN obce"
value = 5.0
unit = "m"
status = "unverified"
kind = "hard"
check = "min"

[[rule]]
id = "setback.neighbour_min"
domain = "odstupy"
text = "Najmenšia vzdialenosť od susednej budovy"
source = "OVERIŤ: vyhláška 532/2002 Z. z. § 6 ods. 2"
value = 7.0
unit = "m"
status = "unverified"
kind = "hard"
check = "min"
`,kf=`# Katalóg schém bytov v1 (stav draft – skontroluje a schváli architekt).
# Schéma je graf zón, nie pevný pôdorys: mokrý pás so vstupom pri jadre (stúpačky na stene jadra),
# nočná časť k menej slnečnej fasáde, denná k slnečnejšej, medzi nimi chodba (spálne nikdy cez obývačku).

[[scheme]]
id = "1kk_through"
unit_type = "1kk"
positions = ["through"]
bedrooms = 0
status = "draft"
note = "garsónka s kuchynským kútom, obytný priestor cez celú hĺbku"

[[scheme]]
id = "1kk_end"
unit_type = "1kk"
positions = ["end"]
bedrooms = 0
status = "draft"

[[scheme]]
id = "2kk_through"
unit_type = "2kk"
positions = ["through"]
bedrooms = 1
status = "draft"

[[scheme]]
id = "2kk_end"
unit_type = "2kk"
positions = ["end"]
bedrooms = 1
status = "draft"

[[scheme]]
id = "3kk_through"
unit_type = "3kk"
positions = ["through"]
bedrooms = 2
wc_separate = true
status = "draft"

[[scheme]]
id = "3kk_end"
unit_type = "3kk"
positions = ["end"]
bedrooms = 2
wc_separate = true
status = "draft"

[[scheme]]
id = "4kk_through"
unit_type = "4kk"
positions = ["through"]
bedrooms = 3
wc_separate = true
status = "draft"

[[scheme]]
id = "4kk_end"
unit_type = "4kk"
positions = ["end"]
bedrooms = 3
wc_separate = true
status = "draft"

# Nárožné byty (bodový dom, trojbyt): dlhá fasáda + štít; obývačka v nároží s oknami na obe fasády, spálne na menej
# slnečnej z dvoch fasád, mokrý pás so vstupom a stúpačkami pri stene jadra.
[[scheme]]
id = "2kk_corner"
unit_type = "2kk"
positions = ["corner"]
bedrooms = 1
status = "draft"

[[scheme]]
id = "3kk_corner"
unit_type = "3kk"
positions = ["corner"]
bedrooms = 2
wc_separate = true
status = "draft"

[[scheme]]
id = "4kk_corner"
unit_type = "4kk"
positions = ["corner"]
bedrooms = 3
wc_separate = true
status = "draft"

# Jednostranný byt pred jadrom (trojbyt): fasáda len k slnečnej strane, vstup z podesty na protiľahlej stene;
# mokrý pás bokom (kuchynský kút pri fasáde, kúpeľňa, predsieň pri podeste), obývačka pri mokrom páse.
[[scheme]]
id = "1kk_single"
unit_type = "1kk"
positions = ["single"]
bedrooms = 0
wet_band_m = 2.6
status = "draft"

[[scheme]]
id = "2kk_single"
unit_type = "2kk"
positions = ["single"]
bedrooms = 1
wet_band_m = 2.6
status = "draft"
`;function Ef(i,e){let t,n;try{const r=+e,s=Kn(i,Be.__wbindgen_malloc,Be.__wbindgen_realloc),a=kn,o=Be.add_house(s,a,r);return t=o[0],n=o[1],Br(o[0],o[1])}finally{Be.__wbindgen_free(t,n,1)}}function Sf(i,e){let t,n;try{let r,s,a,o;try{r=Kn(i,Be.__wbindgen_malloc,Be.__wbindgen_realloc),s=kn,a=Kn(e,Be.__wbindgen_malloc,Be.__wbindgen_realloc),o=kn}catch(c){throw a&&Be.__wbindgen_free(a,o*1,1),r&&Be.__wbindgen_free(r,s*1,1),c}const l=Be.generate_set(r,s,a,o);return t=l[0],n=l[1],Br(l[0],l[1])}finally{Be.__wbindgen_free(t,n,1)}}function wf(i,e,t,n){let r,s;try{let a,o,l,c,u,h,d,f;try{a=Kn(i,Be.__wbindgen_malloc,Be.__wbindgen_realloc),o=kn,l=Kn(e,Be.__wbindgen_malloc,Be.__wbindgen_realloc),c=kn,u=Kn(t,Be.__wbindgen_malloc,Be.__wbindgen_realloc),h=kn,d=Kn(n,Be.__wbindgen_malloc,Be.__wbindgen_realloc),f=kn}catch(_){throw d&&Be.__wbindgen_free(d,f*1,1),u&&Be.__wbindgen_free(u,h*1,1),l&&Be.__wbindgen_free(l,c*1,1),a&&Be.__wbindgen_free(a,o*1,1),_}const p=Be.load_project_layers(a,o,l,c,u,h,d,f);return r=p[0],s=p[1],Br(p[0],p[1])}finally{Be.__wbindgen_free(r,s,1)}}function Tf(i){let e,t;try{const n=Kn(i,Be.__wbindgen_malloc,Be.__wbindgen_realloc),r=kn,s=Be.merge_parcels(n,r);return e=s[0],t=s[1],Br(s[0],s[1])}finally{Be.__wbindgen_free(e,t,1)}}function Pf(i){let e,t;try{const n=Kn(i,Be.__wbindgen_malloc,Be.__wbindgen_realloc),r=kn,s=Be.set_site(n,r);return e=s[0],t=s[1],Br(s[0],s[1])}finally{Be.__wbindgen_free(e,t,1)}}function Af(i,e,t,n,r){let s,a;try{const o=Be.sun(i,e,t,n,r);return s=o[0],a=o[1],Br(o[0],o[1])}finally{Be.__wbindgen_free(s,a,1)}}function Nf(){return{__proto__:null,"./osnova_wasm_bg.js":{__proto__:null,__wbindgen_init_externref_table:function(){const e=Be.__wbindgen_externrefs;e.set(0,void 0),e.set(1024,void 0),e.set(1025,null),e.set(1026,!0),e.set(1027,!1)}}}}function Br(i,e){return i=i>>>0,Df(ma().subarray(i,i+e))}let ss=null;function ma(){return(ss===null||ss.byteLength===0)&&(ss=new Uint8Array(Be.memory.buffer)),ss}function Kn(i,e,t){if(t===void 0){const o=fs.encode(i),l=e(o.length,1)>>>0;return ma().subarray(l,l+o.length).set(o),kn=o.length,l}let n=i.length,r=e(n,1)>>>0;const s=ma();let a=0;for(;a<n;a++){const o=i.charCodeAt(a);if(o>127)break;s[r+a]=o}if(a!==n){a!==0&&(i=i.slice(a)),r=t(r,n,n=a+i.length*3,1)>>>0;const o=ma().subarray(r+a,r+n),l=fs.encodeInto(i,o);a+=l.written,r=t(r,n,a,1)>>>0}return kn=a,r}let va=new TextDecoder("utf-8",{ignoreBOM:!0});va.decode();const Rf=2146435072;let qa=0;function Df(i){return qa+=i.length,qa>=Rf&&(va=new TextDecoder("utf-8",{ignoreBOM:!0}),va.decode(),qa=i.length),va.decode(i)}const fs=new TextEncoder;"encodeInto"in fs||(fs.encodeInto=function(i,e){const t=fs.encode(i);return e.set(t),{read:i.length,written:t.length}});let kn=0,Be;function Cf(i,e){return Be=i.exports,ss=null,Be.__wbindgen_start(),Be}async function Lf(i,e){if(typeof Response=="function"&&i instanceof Response){if(!i.ok)throw new Error(`failed to fetch Wasm: ${i.status} ${i.statusText} fetching '${i.url}'`);if(typeof WebAssembly.instantiateStreaming=="function")try{return await WebAssembly.instantiateStreaming(i,e)}catch(r){if(t(i.type)&&i.headers.get("Content-Type")!=="application/wasm")console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n",r);else throw r}const n=await i.arrayBuffer();return await WebAssembly.instantiate(n,e)}else{const n=await WebAssembly.instantiate(i,e);return n instanceof WebAssembly.Instance?{instance:n,module:i}:n}function t(n){switch(n){case"basic":case"cors":case"default":return!0}return!1}}let qr;async function Ff(i){return Be!==void 0?Be:(qr===void 0&&(qr=zf(i),qr.catch(()=>{qr=void 0})),qr)}async function zf(i){i!==void 0&&(Object.getPrototypeOf(i)===Object.prototype?{module_or_path:i}=i:console.warn("using deprecated parameters for the initialization function; pass a single object instead")),i===void 0&&(i=new URL(""+new URL("osnova_wasm_bg-CuLEDJpu.wasm",import.meta.url).href,import.meta.url));const e=Nf();(typeof i=="string"||typeof Request=="function"&&i instanceof Request||typeof URL=="function"&&i instanceof URL)&&(i=fetch(i));const{instance:t,module:n}=await Lf(await i,e);return Cf(t)}const wa=["SectionRow","Triplex","PointBlock","Terrace"],Sn=i=>{var e;return(e=i.others)!=null&&e.length?[{params:i.params,building:i.building},...i.others].map(t=>({...i,...t,others:void 0})):[i]},Hi=i=>{const e=Sn(i).reduce((t,n)=>t+(n.params.building_type==="Terrace"?n.params.sections:0),0);return{houses:e,flats:i.metrics.units-e}},If=i=>Math.max(i.building.floors.length,...(i.others??[]).map(e=>e.building.floors.length)),gh=6,Ms=Object.assign({"../../data/sites/test_square.json":lf}),Uf=Object.assign({"../../data/rules/ref/neufert/byvanie.toml":cf,"../../data/rules/ref/neufert/denne_svetlo.toml":uf,"../../data/rules/ref/neufert/doprava.toml":hf,"../../data/rules/ref/neufert/exterier.toml":df,"../../data/rules/ref/neufert/kancelarie.toml":ff,"../../data/rules/ref/neufert/konstrukcie.toml":pf,"../../data/rules/ref/neufert/obcianska_vybavenost.toml":mf,"../../data/rules/ref/neufert/poziar.toml":vf,"../../data/rules/ref/neufert/ubytovanie.toml":_f,"../../data/rules/ref/neufert/zaklady.toml":gf,"../../data/rules/ref/neufert/zasobovanie.toml":xf}),Of=Object.assign({"../../data/rules/sk/bytovy_dom.toml":yf,"../../data/rules/sk/doprava.toml":bf,"../../data/rules/sk/odstupy.toml":Mf}),Bf=Object.assign({"../../data/catalog/units/byty_v1.toml":kf}),Ya=i=>Object.keys(i).sort().map(e=>i[e]);function xh(){return Object.keys(Ms).map(i=>i.split("/").pop().replace(".json","")).sort()}async function Vf(){await Ff()}function Hf(i){const e=Object.keys(Ms).find(t=>t.endsWith(`/${i}.json`));return e?JSON.parse(wf(Ms[e],JSON.stringify(Ya(Uf)),JSON.stringify(Ya(Of)),JSON.stringify(Ya(Bf)))):{ok:!1,error:`pozemok ${i} neexistuje`,warnings:[],site:null,rules:[]}}function Gf(i){return JSON.parse(Sf(JSON.stringify(i),"{}"))}function jf(i,e){return JSON.parse(Ef(JSON.stringify(i),e))}function Xl(i){return JSON.parse(Ms[Object.keys(Ms).find(e=>e.endsWith(`/${i}.json`))])}function Cr(i){const e=JSON.parse(Pf(JSON.stringify(i)));return e.ok&&i.roads&&(e.site.roads=i.roads),e}function Wf(i){return JSON.parse(Tf(JSON.stringify(i)))}function $f(i,e,t,n,r,s=0){const a=t>=4&&t<=10?120:60,o=JSON.parse(Af(i,e,t,n,r-a));if(!o)return null;const l=s*Math.PI/180;return[o[0]*Math.cos(l)-o[1]*Math.sin(l),o[0]*Math.sin(l)+o[1]*Math.cos(l),o[2]]}function ai(i){return Array.isArray(i)?i.map(([e,t])=>({x:e,y:t})):i.exterior}const ql=i=>i.reduce((e,t,n)=>{const r=i[(n+1)%i.length];return e+t[0]*r[1]-r[0]*t[1]},0)/2,Xf=i=>Math.abs(ql(i)),Si=(i,e)=>{const t=i[e],n=i[(e+1)%i.length];return Math.hypot(n[0]-t[0],n[1]-t[1])},wn=(i,e=.1)=>Math.round(i/e)*e,Is=i=>Math.round(i*1e3)/1e3;function Yl(i){let e=i.plot.map(r=>[...r]),t=[...i.edges];if(e.length>1&&e[0][0]===e[e.length-1][0]&&e[0][1]===e[e.length-1][1]&&e.pop(),ql(e)<0){const r=e.length;e.reverse(),t=t.map((s,a)=>i.edges[(2*r-2-a)%r])}let n=null;if(i.access){let r=1/0;const[s,a]=i.access;e.forEach((o,l)=>{const c=e[(l+1)%e.length],u=(c[0]-o[0])**2+(c[1]-o[1])**2||1,h=p=>((p[0]-o[0])*(c[0]-o[0])+(p[1]-o[1])*(c[1]-o[1]))/u,d=p=>{const _=Math.min(1,Math.max(0,h(p)));return Math.hypot(p[0]-o[0]-_*(c[0]-o[0]),p[1]-o[1]-_*(c[1]-o[1]))},f=d(s)+d(a);if(f<r){r=f;const p=[h(s),h(a)].map(_=>Math.min(1,Math.max(0,_)));n={edge:l,t0:Math.min(...p),t1:Math.max(...p)}}})}return{raw:i,plot:e,edges:t,access:n}}function oi(i){let e=null;if(i.access){const t=i.plot[i.access.edge],n=i.plot[(i.access.edge+1)%i.plot.length],r=s=>[Is(t[0]+s*(n[0]-t[0])),Is(t[1]+s*(n[1]-t[1]))];e=[r(i.access.t0),r(i.access.t1)]}return{...i.raw,plot:i.plot.map(([t,n])=>[Is(t),Is(n)]),edges:i.edges,access:e}}const yh=(i,e)=>({...i,plot:e}),bh=(i,e,t)=>yh(i,i.plot.map((n,r)=>r===e?t:n));function qf(i,e,t){const n=i.plot.length,r=i.plot[e],s=i.plot[(e+1)%n],a=Si(i.plot,e)||1,o=[(s[0]-r[0])/a,(s[1]-r[1])/a],l=[o[1]*t,-o[0]*t],c=(d,f)=>{const p=[d[0]-f[0],d[1]-f[1]],_=Math.hypot(...p)||1,v=(p[0]*o[1]-p[1]*o[0])/_;if(Math.abs(v)<.35)return[d[0]+l[0],d[1]+l[1]];const m=t/v;return[d[0]+p[0]/_*m,d[1]+p[1]/_*m]},u=c(r,i.plot[(e-1+n)%n]),h=c(s,i.plot[(e+2)%n]);return yh(i,i.plot.map((d,f)=>f===e?u:f===(e+1)%n?h:d))}function Yf(i,e,t){const n=[...i.plot.slice(0,e+1),t,...i.plot.slice(e+1)],r=[...i.edges.slice(0,e+1),i.edges[e],...i.edges.slice(e+1)];let s=i.access;return s&&s.edge>e?s={...s,edge:s.edge+1}:s&&s.edge===e&&(s={edge:Si(n,e)>=Si(n,e+1)?e:e+1,t0:0,t1:1}),{...i,plot:n,edges:r,access:s}}function Zf(i,e){const t=i.plot.length;if(t<=3)return i;const n=(e-1+t)%t,r=[...i.edges];r[e]==="Street"&&(r[n]="Street");const s=i.plot.filter((l,c)=>c!==e),a=r.filter((l,c)=>c!==e);let o=i.access;if(o){const l=o.edge===e||o.edge===n,c=o.edge===e?n:o.edge;o={...l?{t0:0,t1:1}:o,edge:c>e?c-1:c}}return{...i,plot:s,edges:a,access:o}}function Kf(i,e,t){const n=i.plot[e],r=(e+1)%i.plot.length,s=i.plot[r],a=Si(i.plot,e)||1;return bh(i,r,[n[0]+(s[0]-n[0])*t/a,n[1]+(s[1]-n[1])*t/a])}function Jf(i,e,t){const n=i.edges.map((s,a)=>a===e?t:s);let r=i.access;if(!r||n[r.edge]!=="Street"){const s=n.map((a,o)=>a==="Street"?o:-1).filter(a=>a>=0).sort((a,o)=>Si(i.plot,o)-Si(i.plot,a));r=s.length?{edge:s[0],t0:0,t1:1}:null}return{...i,edges:n,access:r}}const Zl="Vlastný pozemok";function Qf(i,e){const t=e.length,n=ql(e)>=0,r=n?e:[...e].reverse(),s=n?0:t-2,a=r.map((o,l)=>l===s?"Street":t===4&&l===(s+2)%4?"Rear":"Side");return{raw:{...i.raw,name:Zl,neighbours:[],roads:[],terrain_z:null,notes:"nakreslený v Osnove"},plot:r,edges:a,access:{edge:s,t0:0,t1:1}}}function ep(i,e,t){const n=i.raw.neighbours??[];return{...i,raw:{...i.raw,neighbours:t===null?n.filter((r,s)=>s!==e):n.map((r,s)=>s===e?{footprint:r.footprint,height_m:t}:r)}}}const jc=(i,e)=>{const t=Math.min(i[0],e[0]),n=Math.max(i[0],e[0]),r=Math.min(i[1],e[1]),s=Math.max(i[1],e[1]);return[[t,r],[n,r],[n,s],[t,s]]},Kl={SectionRow:{len:[12,26],depth:[9,15],start:[16,11]},Triplex:{len:[16,26],depth:[11,14],start:[21,12]},PointBlock:{len:[16,26],depth:[14,24],start:[20,18]},Terrace:{len:[5,8],depth:[10.5,13],start:[6,11]}},li=i=>i.building_type??"SectionRow",Jl={SectionRow:{count:[1,4],split:20,join:13},Terrace:{count:[3,8],split:8,join:5}},Mh=[2,3],Ql=i=>Jl[li(i)]?i.sections:1,Tr=i=>Ql(i)*i.section_len,as=(i,[e,t])=>Math.min(t,Math.max(e,i));function Yr(i){const e=i.axis_deg*Math.PI/180,t=Math.cos(e),n=Math.sin(e),r=Tr(i)/2,s=i.depth/2;return[[-r,-s],[r,-s],[r,s],[-r,s]].map(([a,o])=>({x:i.center.x+a*t-o*n,y:i.center.y+a*n+o*t}))}function tp(i,e,t){const n=li(i),r=Kl[n],s={...i,center:{...i.center}},a=i.axis_deg*Math.PI/180,o=e[1]==="1"?1:-1;let l,c;if(e[0]==="u"){const u=Jl[n];if(u){const[h,d]=u.count,f=as(Tr(i)+t,[h*r.len[0],d*r.len[1]]);let p=i.sections;for(;p<d&&f/p>u.split;)p++;for(;p>h&&f/p<u.join;)p--;s.sections=p,s.section_len=as(wn(f/p),r.len)}else s.section_len=as(wn(i.section_len+t),r.len);l=Tr(s)-Tr(i),c=[Math.cos(a),Math.sin(a)]}else s.depth=as(wn(i.depth+t),r.depth),l=s.depth-i.depth,c=[-Math.sin(a),Math.cos(a)];return s.center.x+=c[0]*l*o/2,s.center.y+=c[1]*l*o/2,s}function np(i,e){const[t,n]=Kl[e].start,r=e==="Terrace";return{...i,building_type:e,sections:r?4:1,section_len:t,depth:n,floors:r?as(i.floors,Mh):i.floors}}function ip(i,e,t=2.5){const n=e.flatMap((o,l)=>{const c=e[(l+1)%e.length],u=Math.atan2(c[1]-o[1],c[0]-o[0])*180/Math.PI;return[u,u+90]}),r=o=>((i-o)%180+270)%180-90;let s=1/0;for(const o of n)Math.abs(r(o))<Math.abs(s)&&(s=r(o));return((Math.abs(s)<=t?i-s:Math.round(i))%360+360)%360}const ec=i=>i.length===1?rp(i[0]):`${i.map(li).sort().join("+")}-${Math.max(...i.map(e=>e.floors))}`,rp=i=>`${li(i)}-${Ql(i)}-${i.floors}`,Xn=.35,Ta=.2,kh=.1;function ei(i){const[e,t,n]=i.exterior,r=Math.hypot(t.x-e.x,t.y-e.y),s=Math.hypot(n.x-t.x,n.y-t.y);return{o:e,ux:(t.x-e.x)/r,uy:(t.y-e.y)/r,L:r,D:s}}const ks=(i,e)=>({u:(e.x-i.o.x)*i.ux+(e.y-i.o.y)*i.uy,v:-(e.x-i.o.x)*i.uy+(e.y-i.o.y)*i.ux}),_t=(i,e,t)=>({x:i.o.x+e*i.ux-t*i.uy,y:i.o.y+e*i.uy+t*i.ux});function gt(i,e){const t=e.exterior.map(s=>ks(i,s)),n=t.map(s=>s.u),r=t.map(s=>s.v);return{u0:Math.min(...n),u1:Math.max(...n),v0:Math.min(...r),v1:Math.max(...r)}}function Wc(i){const e=[];for(const[t,n]of[...i].sort((r,s)=>r[0]-s[0])){const r=e[e.length-1];r&&t<=r[1]+.001?r[1]=Math.max(r[1],n):e.push([t,n])}return e}function tc(i,e){let t=i;for(const[n,r]of e)t=t.flatMap(([s,a])=>[[s,Math.min(a,n)],[Math.max(s,r),a]]).filter(([s,a])=>a-s>.02);return t}function nc(i,e,t){if(t){const n=ks(e,t),r={u0:Math.abs(n.u-i.u0),u1:Math.abs(n.u-i.u1),v0:Math.abs(n.v-i.v0),v1:Math.abs(n.v-i.v1)};return Object.keys(r).reduce((s,a)=>r[a]<r[s]?a:s)}return i.v0<.01?"v1":i.v1>e.D-.01?"v0":i.u0<.01?"u1":"u0"}const sp=2.1,ap=99;function qi(i,e){const t=ks(i,e.at[0]),n=ks(i,e.at[1]),r=Math.abs(t.u-n.u)>Math.abs(t.v-n.v)?"u":"v",[s,a,o]=r==="u"?[t.u,n.u,t.v]:[t.v,n.v,t.u],l=e.sill??0,c=e.kind==="opening"||e.kind==="passage"?ap:e.height?l+e.height:sp;return{dir:r,c:o,cut:{s0:Math.min(s,a),s1:Math.max(s,a),kind:e.kind,sill:l,head:c,shade:!!e.shade}}}function Eh(i,e,t=ei(i.building.footprint)){const n=new Map,r=(d,f,p,_,v)=>{if(f<.02||f>(d==="u"?t.D:t.L)-.02)return;const m=`${d}${Math.round(f*50)}`,M=n.get(m)??{dir:d,c:f,party:[],part:[]};(v?M.party:M.part).push([Math.min(p,_),Math.max(p,_)]),n.set(m,M)},s=(d,f,p="")=>{p!=="v0"&&r("u",d.v0,d.u0,d.u1,f),p!=="v1"&&r("u",d.v1,d.u0,d.u1,f),p!=="u0"&&r("v",d.u0,d.v0,d.v1,f),p!=="u1"&&r("v",d.u1,d.v0,d.v1,f)},a=[];for(const d of e.units){s(gt(t,d.outline),!0);for(const f of d.rooms)s(gt(t,f.poly),!1);for(const f of d.openings)a.push(qi(t,f))}for(const d of e.cores){const f=gt(t,d.stair);s(f,!0,nc(f,t,d.stair_open)),d.lift&&s(gt(t,d.lift),!0);for(const p of d.storage??[])s(gt(t,p),!1);for(const p of d.openings??[])a.push(qi(t,p))}const o=(d,f,p,_)=>a.filter(v=>v.dir===d&&Math.abs(v.c-f)<.03&&v.cut.s1>p+.02&&v.cut.s0<_-.02).map(v=>v.cut),l=[],c=Xn-.02;for(const d of n.values()){const f=d.dir==="u"?t.L:t.D,p=Wc(d.party),_=tc(Wc(d.part),p);for(const[v,m,M]of[["party",Ta,p],["part",kh,_]])for(const[x,g]of M){const N=Math.max(x-m/2,c),T=Math.min(g+m/2,f-c);T-N>.05&&l.push({dir:d.dir,c:d.c,s0:N,s1:T,t:m,kind:v,cuts:o(d.dir,d.c,N,T)})}}const u=Xn/2,h=(d,f,p,_,v)=>l.push({dir:d,c:p,s0:_,s1:v,t:Xn,kind:"ext",cuts:o(d,f,_,v)});return h("u",0,u,0,t.L),h("u",t.D,t.D-u,0,t.L),h("v",0,u,Xn,t.D-Xn),h("v",t.L,t.L-u,Xn,t.D-Xn),l}const Sh=i=>tc([[i.s0,i.s1]],i.cuts.map(e=>[e.s0,e.s1])),ps=(i,e,t)=>i.dir==="u"?{u0:e,u1:t,v0:i.c-i.t/2,v1:i.c+i.t/2}:{u0:i.c-i.t/2,u1:i.c+i.t/2,v0:e,v1:t};function Es(i,e){let t=!1;for(let n=0,r=e.length-1;n<e.length;r=n++)e[n].y>i.y!=e[r].y>i.y&&i.x<(e[r].x-e[n].x)*(i.y-e[n].y)/(e[r].y-e[n].y)+e[n].x&&(t=!t);return t}function ms(i,e){let t=1/0;for(let n=0,r=e.length-1;n<e.length;r=n++){const s=e[r],a=e[n],o=a.x-s.x,l=a.y-s.y,c=o*o+l*l||1,u=Math.max(0,Math.min(1,((i.x-s.x)*o+(i.y-s.y)*l)/c));t=Math.min(t,Math.hypot(i.x-s.x-u*o,i.y-s.y-u*l))}return t}function wh(i,e){const t=ai(i.plot),n=t.map(u=>u.x),r=t.map(u=>u.y),s=Sn(e),a=[...s.map(u=>u.building.footprint.exterior),...e.lot.stalls.map(u=>u.poly.exterior),...[...e.lot.paths??[],...e.lot.drives??[]].map(u=>u.exterior),...e.lot.aisle.exterior.length>3?[e.lot.aisle.exterior]:[],...s.flatMap(u=>u.building.floors[0].units).flatMap(u=>u.balcony?[u.balcony.exterior]:[])],o=[];let l=7;const c=()=>(l=l*16807%2147483647)%1e3/1e3;for(let u=Math.min(...n)+2;u<Math.max(...n);u+=5.5)for(let h=Math.min(...r)+2;h<Math.max(...r);h+=5.5){const d={x:u+c()*2.6-1.3,y:h+c()*2.6-1.3},f=1.4+c()*.9,p=4.5+c()*3;if(!(!Es(d,t)||ms(d,t)<1.6)&&!a.some((_,v)=>Es(d,_)||ms(d,_)<(v<s.length?f+1.8:f+.4))&&!(e.lot.gardens??[]).some(_=>ms(d,_.exterior)<1)&&!o.some(_=>Math.hypot(_.x-d.x,_.y-d.y)<4)&&!(c()<.25)&&(o.push({...d,r:f,h:p}),o.length>=26))return o}return o}function Th(i,e){const t=[],n=[],r=e/2;return i.forEach((s,a)=>{const o=(p,_)=>{const v=Math.hypot(_[0]-p[0],_[1]-p[1])||1;return[(_[0]-p[0])/v,(_[1]-p[1])/v]},l=a?o(i[a-1],s):o(s,i[1]),c=a+1<i.length?o(s,i[a+1]):l;let u=-(l[1]+c[1]),h=l[0]+c[0];const d=Math.hypot(u,h)||1,f=r/Math.max(.5,Math.sqrt(Math.max(0,(1+l[0]*c[0]+l[1]*c[1])/2)));u=u/d*f,h=h/d*f,t.push({x:s[0]+u,y:s[1]+h}),n.push({x:s[0]-u,y:s[1]-h})}),[...t,...n.reverse()]}function ic(i){var n;if((n=i.roads)!=null&&n.length)return[];const e=En(ai(i.plot)),t=[];return e.forEach((r,s)=>{var f;if(((f=i.edges)==null?void 0:f[s])!=="Street")return;const a=e[(s+1)%e.length],o=Math.hypot(a.x-r.x,a.y-r.y)||1,l=14,c={x:(a.x-r.x)/o,y:(a.y-r.y)/o},u={x:c.y,y:-c.x},h=(p,_)=>({x:r.x+c.x*p+u.x*_,y:r.y+c.y*p+u.y*_}),d=(p,_)=>[h(-l,p),h(o+l,p),h(o+l,_),h(-l,_)];t.push({walk:d(0,1.8),road:d(1.8,7.8),mark:[h(-l,4.8),h(o+l,4.8)]})}),t}function En(i){const e=i[i.length-1];return i.length>1&&i[0].x===e.x&&i[0].y===e.y?i.slice(0,-1):i}const Oo=i=>Math.hypot(i.b.x-i.a.x,i.b.y-i.a.y),Ss=(i,e)=>({x:i.x-e.x,y:i.y-e.y}),Bo=(i,e)=>i.x*e.x+i.y*e.y,Yn=(i,e,t)=>({x:i.x+(e.x-i.x)*t,y:i.y+(e.y-i.y)*t}),yn=(i,e)=>Math.hypot(i.x-e.x,i.y-e.y),vi=(i,e,t)=>{const n=Ss(t,e);return Bo(Ss(i,e),n)/(Bo(n,n)||1)},Di=i=>Math.min(1,Math.max(0,i)),Vo=i=>i.map((e,t)=>[e,i[(t+1)%i.length]]);function op(i,e,t,n){const r=Ss(e,i),s=Ss(n,t),a=Math.abs(r.x*s.y-r.y*s.x)/(Math.hypot(r.x,r.y)*Math.hypot(s.x,s.y)||1),[o,l]=[Di(vi(t,i,e)),Di(vi(n,i,e))].sort((u,h)=>u-h);if(a<.01&&l-o>.02){const u=Yn(i,e,o+(l-o)*.2);return[u,Yn(t,n,Di(vi(u,t,n)))]}return[[i,Yn(t,n,Di(vi(i,t,n)))],[e,Yn(t,n,Di(vi(e,t,n)))],[Yn(i,e,Di(vi(t,i,e))),t],[Yn(i,e,Di(vi(n,i,e))),n]].reduce((u,h)=>yn(...h)<yn(...u)-1e-9?h:u)}const $c=(i,e,t)=>Vo(i).map(([n,r])=>op(n,r,e,t)).reduce((n,r)=>yn(...r)<yn(...n)-1e-6?r:n),lp=(i,e,t,n)=>{const r=(s,a,o)=>(a.x-s.x)*(o.y-s.y)-(a.y-s.y)*(o.x-s.x);return r(i,e,t)*r(i,e,n)<-1e-9&&r(t,n,i)*r(t,n,e)<-1e-9};function Xc(i,e,t,n=[]){const r=[{a:i[0],b:i[1],kind:"house",out:2},{a:i[1],b:i[2],kind:"house",out:2}],s=Vo(e).map(([o,l])=>{const[c,u]=$c(i,o,l),h=vi(u,o,l);return{a:o,b:l,p:c,q:u,l:yn(c,u),square:h>.001&&h<1-.001}}),a=Math.min(...s.map(o=>o.l));for(const o of s)o.l<.05||!o.square&&o.l>a+1e-6||s.some(l=>l!==o&&lp(o.p,o.q,l.a,l.b))||r.some(l=>l.kind==="setback"&&yn(l.b,o.q)<.05)||r.push({a:o.p,b:o.q,kind:"setback",out:0});for(const o of[t,n]){const l=o.filter(h=>h.length>2).flatMap(h=>Vo(h).map(([d,f])=>$c(i,d,f)));if(!l.length)continue;const[c,u]=l.reduce((h,d)=>yn(...d)<yn(...h)?d:h);yn(c,u)>.05&&yn(c,u)<30&&r.push({a:c,b:u,kind:"neighbour",out:0})}return r}function cp(i,e,t){const n=e==="u"?"v":"u",r=[];i.forEach((a,o)=>{const l=i[(o+1)%i.length];a[n]>t!=l[n]>t&&r.push(a[e]+(l[e]-a[e])*(t-a[n])/(l[n]-a[n]))}),r.sort((a,o)=>a-o);let s=null;for(let a=0;a+1<r.length;a+=2)(!s||r[a+1]-r[a]>s[1]-s[0])&&(s=[r[a],r[a+1]]);return s}function qc(i,e){const t=En(e).map(n=>ks(i,n));return["u","v"].flatMap(n=>{const r=t.map(d=>d[n==="u"?"v":"u"]),s=Math.min(...r),a=Math.max(...r),o=Math.min(.3,(a-s)*.2),l=[s+o,a-o].map(d=>({c:d,s:cp(t,n,d)})).filter(d=>d.s);if(!l.length)return[];const{c,s:u}=l.reduce((d,f)=>f.s[1]-f.s[0]>d.s[1]-d.s[0]+.01?f:d),h=d=>n==="u"?_t(i,d,c):_t(i,c,d);return u[1]-u[0]>.3?[{a:h(u[0]),b:h(u[1]),kind:"room",out:0}]:[]})}function up(i,e){return[...Sn(i).filter(t=>e<t.building.floors.length).flatMap(t=>hp(t,e)),...dp(i)]}function hp(i,e){const t=ei(i.building.footprint),n=i.building.floors[Math.min(e,i.building.floors.length-1)],r=[],s=[...n.units.flatMap(a=>a.openings),...n.cores.flatMap(a=>a.openings??[])].map(a=>qi(t,a));for(const[a,o,l,c]of[["u",0,t.L,!1],["v",t.L,t.D,!1],["u",t.D,t.L,!0],["v",0,t.D,!0]]){const u=s.filter(f=>f.dir===a&&Math.abs(f.c-o)<.03).flatMap(f=>[f.cut.s0,f.cut.s1]);if(!u.length)continue;const h=[0,...u,l].sort((f,p)=>f-p).filter((f,p,_)=>!p||f-_[p-1]>.02),d=f=>a==="u"?_t(t,f,o):_t(t,o,f);for(let f=0;f+1<h.length;f++)r.push(c?{a:d(h[f+1]),b:d(h[f]),kind:"facade",out:1}:{a:d(h[f]),b:d(h[f+1]),kind:"facade",out:1})}for(const a of n.units)for(const o of a.rooms)r.push(...qc(t,o.net.exterior));for(const a of n.cores)for(const o of a.storage_net??[])r.push(...qc(t,o.exterior));return r}function dp(i){var n;const e=ei(i.building.footprint),t=[];for(const r of[!1,!0]){const s=(n=i.lot.stalls.find(d=>d.ztp===r))==null?void 0:n.poly.exterior;if(!s)continue;const[a,o,l,c]=s,u=(d,f,p,_)=>({a:Yn(d,f,.3),b:Yn(p,_,.3),kind:"lot",out:0}),h=[u(a,o,c,l),u(a,c,o,l)].sort((d,f)=>Oo(d)-Oo(f));t.push(...r?h.slice(0,1):h)}if(i.lot.driveway&&i.lot.aisle.exterior.length>3){const[r,s]=i.lot.driveway,a=gt(e,i.lot.aisle),o=_t(e,(a.u0+a.u1)/2,(a.v0+a.v1)/2),l=yn(r,s)||1;let c={x:-(s.y-r.y)/l,y:(s.x-r.x)/l};Bo(Ss(o,Yn(r,s,.5)),c)<0&&(c={x:-c.x,y:-c.y});const u=h=>({x:h.x+c.x*1.5,y:h.y+c.y*1.5});t.push({a:u(r),b:u(s),kind:"lot",out:0})}return t}const fp=i=>({plot:En(ai(i.plot)),neighbours:i.neighbours.map(e=>En(ai(e.footprint)))}),Yc=(i,e,t=0)=>i.u0<e.u1-t&&i.u1>e.u0+t&&i.v0<e.v1-t&&i.v1>e.v0+t;class pp{constructor(e,t=.7){Pe(this,"items",[]);Pe(this,"taken",[]);Pe(this,"box");this.room=e;const{r:n,inset:r}=e;this.box={u0:n.u0+r.u0,u1:n.u1-r.u1,v0:n.v0+r.v0,v1:n.v1-r.v1};for(const{side:s,cut:a}of e.cuts){if(a.kind==="window")continue;const o=a.kind==="opening"?t:Math.min(a.s1-a.s0,.9);this.taken.push(this.at(s,a.s0-.05,a.s1-a.s0+.1,o))}}len(e){return e[0]==="v"?this.box.u1-this.box.u0:this.box.v1-this.box.v0}sides(e=!0){const t=n=>e&&this.room.cuts.some(r=>r.side===n&&r.cut.kind!=="door"&&r.cut.kind!=="passage")?100:0;return["v0","v1","u0","u1"].sort((n,r)=>t(n)-t(r)||this.len(r)-this.len(n))}opposite(e){return{v0:"v1",v1:"v0",u0:"u1",u1:"u0"}[e]}at(e,t,n,r){const s=this.box;return e==="v0"?{u0:t,u1:t+n,v0:s.v0,v1:s.v0+r}:e==="v1"?{u0:t,u1:t+n,v0:s.v1-r,v1:s.v1}:e==="u0"?{u0:s.u0,u1:s.u0+r,v0:t,v1:t+n}:{u0:s.u1-r,u1:s.u1,v0:t,v1:t+n}}against(e,t,n,r,s={}){const{prefer:a=.5,tall:o=!1,clear:l=0}=s;for(const c of t){const u=c[0]==="v"?this.box.u0:this.box.v0,h=this.len(c)-n;if(h<-1e-6)continue;const d=Math.max(1,Math.round(h/.1)),f=Array.from({length:d+1},(p,_)=>h*_/d).sort((p,_)=>Math.abs(p-h*a)-Math.abs(_-h*a));for(const p of f){const _=u+p,v=this.at(c,_,n,r),m=l?this.at(c,_,n,r+l):v,M=this.box;if(!(m.u0<M.u0-1e-6||m.u1>M.u1+1e-6||m.v0<M.v0-1e-6||m.v1>M.v1+1e-6)&&!this.taken.some(x=>Yc(x,v,.01))&&!(o&&this.room.cuts.some(x=>x.side===c&&x.cut.kind==="window"&&x.cut.s0<_+n&&x.cut.s1>_)))return this.taken.push(m),this.items.push({kind:e,w:n,d:r,rect:v,map:(x,g)=>c==="v0"?[_+x,v.v0+g]:c==="v1"?[_+x,v.v1-g]:c==="u0"?[v.u0+g,_+x]:[v.u1-g,_+x]}),c}}return null}free(e,t,n,r){const s=this.box;let a=null;for(const c of[!1,!0]){const[u,h]=c?[n,t]:[t,n];for(let d=s.u0+.2;d+u<=s.u1-.2;d+=.2)for(let f=s.v0+.2;f+h<=s.v1-.2;f+=.2){const p={u0:d,u1:d+u,v0:f,v1:f+h};if(this.taken.some(v=>Yc(v,{u0:p.u0-.15,u1:p.u1+.15,v0:p.v0-.15,v1:p.v1+.15})))continue;const _=Math.hypot(d+u/2-r[0],f+h/2-r[1]);(!a||_<a.q)&&(a={r:p,q:_,turn:c})}}if(!a)return!1;const{r:o,turn:l}=a;return this.taken.push(o),this.items.push({kind:e,w:t,d:n,rect:o,map:l?(c,u)=>[o.u0+u,o.v0+c]:(c,u)=>[o.u0+c,o.v0+u]}),!0}}function mp(i,e,t){const n=new pp(e,i==="Kitchen"?.05:.7),r=(n.box.u1-n.box.u0)*(n.box.v1-n.box.v0),s=e.cuts.find(a=>a.cut.kind==="opening");if(i==="Bedroom"){const a=r>11.5||r>9&&Math.min(n.box.u1-n.box.u0,n.box.v1-n.box.v0)>2.3,o=n.against("bed",n.sides(),r>13?1.8:a?1.6:1,2.05,{clear:.6})??n.against("bed",n.sides(!1),.9,2.05),l=n.sides().filter(c=>c!==o);n.against("wardrobe",o?[n.opposite(o),...l]:l,a?2:1.4,.6,{prefer:0,tall:!0})??n.against("wardrobe",n.sides(),1.2,.6,{prefer:1,tall:!0}),a||n.against("desk",n.sides(!1),1.2,.6)}else if(i==="Living"){const a=n.sides().filter(c=>!e.cuts.some(u=>u.side===c&&u.cut.kind!=="door"&&u.cut.kind!=="passage")),o=n.against("sofa",[...a,...n.sides(!1)],r>18?2.4:1.9,.95,{clear:1});o&&n.against("tv",[n.opposite(o)],1.6,.4,{prefer:.5});const l=s?s.side[0]==="v"?[(s.cut.s0+s.cut.s1)/2,s.side==="v0"?n.box.v0:n.box.v1]:[s.side==="u0"?n.box.u0:n.box.u1,(s.cut.s0+s.cut.s1)/2]:[n.box.u0,n.box.v0];n.free("table",r>20?1.6:1.2,1.7,l)||n.free("table2",.8,1.5,l)}else if(i==="Kitchen"){const a=n.sides().filter(l=>!e.cuts.some(c=>c.side===l&&c.cut.kind!=="window")),o=a[0];if(o){for(let l=Math.min(n.len(o),4.2);l>1.1&&!n.against("counter",a,l,.6,{prefer:0});l-=.2);for(const l of a.slice(1))if(n.len(l)>1.3&&r>7){n.against("counter2",[l],Math.min(n.len(l)-.62,2.4),.6,{prefer:.5});break}}}else if(i==="Bath")n.against("tub",n.sides(!1),1.7,.75,{prefer:0})??n.against("shower",n.sides(!1),.9,.9,{prefer:0}),t||n.against("wc",n.sides(!1),.4,.65,{clear:.3}),n.against("sink",n.sides(!1),.6,.45,{clear:.3}),n.against("washer",n.sides(!1),.6,.6,{prefer:1});else if(i==="Wc"){const a=n.sides(!1).reverse();n.against("wc",a,.4,.65),n.against("sink",n.sides(!1),.4,.28)}else i==="Hall"&&r>4?n.against("wardrobe",n.sides(),1.2,.55,{prefer:1,tall:!0}):i==="Storage"&&n.against("wardrobe",n.sides(),Math.min(2.4,Math.max(1,n.len(n.sides()[0])-.4)),.55,{prefer:.5});return n.items}const xt=i=>i.toFixed(2),An=i=>`${xt(i.x)},${xt(-i.y)}`,Mi=i=>`M${i.map(An).join("L")}Z`,mt=(i,e)=>`<path class="${e}" d="${Mi(i)}"/>`,Za=(i,e)=>`<path class="${e}" fill-rule="evenodd" d="${[i.exterior,...i.interiors].map(Mi).join("")}"/>`,Zr=(i,e)=>[_t(i,e.u0,e.v0),_t(i,e.u1,e.v0),_t(i,e.u1,e.v1),_t(i,e.u0,e.v1)],Ht=(i,e,t)=>`<path class="${t}" d="M${An(i)}L${An(e)}"/>`,vp={Living:"Obývacia izba",Bedroom:"Spálňa",Kitchen:"Kuchyňa",Bath:"Kúpeľňa",Wc:"WC",Hall:"Chodba",Storage:"Šatník"},_p=(i,e)=>e&&i==="Storage"?"Komora":vp[i]??i,rc=i=>i.toLocaleString("sk-SK",{maximumFractionDigits:1,minimumFractionDigits:1});function Ph(i,e,t=!0){const n=En(ai(i.plot));let r=(i.roads??[]).map(s=>mt(Th(s.line,s.width),"road")).join("");for(const s of ic(i))r+=mt(s.walk,"walk")+mt(s.road,"road")+Ht(s.mark[0],s.mark[1],"roadmark");for(const s of i.neighbours)r+=mt(ai(s.footprint),"neigh");if(r+=mt(n,"plot"),e){for(const s of e.lot.gardens??[])r+=Za(s,"garden");for(const s of e.lot.paths??[])r+=Za(s,"footpath");for(const s of e.lot.drives??[])r+=Za(s,"drive");e.lot.aisle.exterior.length>3&&(r+=mt(e.lot.aisle.exterior,"aisle"));for(const s of e.lot.stalls)if(r+=mt(s.poly.exterior,s.ztp?"stall ztp":"stall"),s.ztp){const a=s.poly.exterior,o={x:(a[0].x+a[2].x)/2,y:(a[0].y+a[2].y)/2};r+=`<text class="ztpt" x="${xt(o.x)}" y="${xt(-o.y+.45)}">♿</text>`}if(t)for(const s of wh(i,e))r+=`<circle class="tree" cx="${xt(s.x)}" cy="${xt(-s.y)}" r="${xt(s.r)}"/><circle class="treec" cx="${xt(s.x)}" cy="${xt(-s.y)}" r="0.15"/>`}return r}function gp(i,e){const t=(o,l)=>_t(i,...e.map(o,l)),n=(o,l,c,u,h="fur")=>mt([t(o,l),t(c,l),t(c,u),t(o,u)],h),r=(o,l,c)=>{const u=t(o,l);return`<circle class="fur" cx="${xt(u.x)}" cy="${xt(-u.y)}" r="${c}"/>`},{w:s,d:a}=e;switch(e.kind){case"bed":{const o=s>1.3;return n(0,0,s,a)+(o?n(.1,.08,s/2-.06,.5)+n(s/2+.06,.08,s-.1,.5):n(.12,.08,s-.12,.5))+Ht(t(0,.65),t(s,.65),"fur")}case"wardrobe":return n(0,0,s,a)+Ht(t(0,a/2),t(s,a/2),"fur")+[.25,.5,.75].map(o=>Ht(t(s*o-.06,.1),t(s*o+.06,a-.1),"fur")).join("");case"sofa":return n(0,0,s,a)+n(.18,.25,s/2,a)+n(s/2,.25,s-.18,a);case"tv":return n(0,0,s,a)+n(.2,a*.35,s-.2,a*.55);case"desk":return n(0,0,s,a)+r(s/2,a+.25,.2);case"table":case"table2":{const o=e.kind==="table"?Math.max(2,Math.round(s/.65)):1;let l=n(0,.45,s,a-.45);for(let c=0;c<o;c++){const u=s*(c+.5)/o;l+=n(u-.21,0,u+.21,.38)+n(u-.21,a-.38,u+.21,a)}return l}case"counter":{let o=n(0,0,s,a);if(s>1.4&&(o+=n(0,0,.6,a)+Ht(t(0,0),t(.6,a),"fur")),s>2&&(o+=n(s-1,.1,s-.5,.5)+r(s-.75,.3,.05)),s>2.6)for(const[l,c]of[[1.15,.18],[1.45,.18],[1.15,.43],[1.45,.43]])o+=r(l,c,.1);return o}case"counter2":return n(0,0,s,a);case"tub":return n(0,0,s,a)+n(.08,.08,s-.08,a-.08)+r(s-.25,a/2,.04);case"shower":return n(0,0,s,a)+Ht(t(0,0),t(s,a),"fur")+Ht(t(s,0),t(0,a),"fur");case"wc":{const o=t(s/2,.42);return n(.02,0,s-.02,.18)+`<circle class="fur" cx="${xt(o.x)}" cy="${xt(-o.y)}" r="0.2"/>`}case"sink":return n(0,0,s,a)+r(s/2,a/2,Math.min(s,a)*.32);case"washer":return n(0,0,s,a)+r(s/2,a/2,.2)}return""}function Ka(i,e,t){const{dir:n,c:r,cut:s}=qi(i,e),a=s.s1-s.s0,o=(n==="u"?t.v:t.u)>r?1:-1,l=(f,p)=>n==="u"?_t(i,f,r+p*o):_t(i,r+p*o,f),c=l(s.s0,0),u=l(s.s0,a),h=l(s.s1,0),d=n==="u"==o>0?1:0;return`<path class="swing" d="M${An(c)}L${An(u)}A${xt(a)},${xt(a)} 0 0 ${d} ${An(h)}Z"/>`+Ht(c,u,"leaf")}function xp(i){const e=i.slice(1).map((u,h)=>[i[h],u]),t=Math.abs(e.reduce((u,[h,d])=>u+h.x*d.y-d.x*h.y,0))/2,n=i.map(u=>u.x),r=i.map(u=>u.y),[s,a,o,l]=[Math.min(...n),Math.max(...n),Math.min(...r),Math.max(...r)];let c={d:0,x:0,y:0};for(let u=1;u<40;u++)for(let h=1;h<40;h++){const d=s+(a-s)*u/40,f=o+(l-o)*h/40;let p=!1,_=1/0;for(const[v,m]of e){v.y>f!=m.y>f&&d<(m.x-v.x)*(f-v.y)/(m.y-v.y)+v.x&&(p=!p);const M=(m.x-v.x)**2+(m.y-v.y)**2,x=M?Math.max(0,Math.min(1,((d-v.x)*(m.x-v.x)+(f-v.y)*(m.y-v.y))/M)):0;_=Math.min(_,Math.hypot(d-v.x-x*(m.x-v.x),f-v.y-x*(m.y-v.y)))}p&&_>c.d+1e-6&&(c={d:_,x:d,y:f})}return c.d?`<text class="rl sm" x="${xt(c.x)}" y="${xt(-c.y)}">Chodba</text><text class="ra sm" x="${xt(c.x)}" y="${xt(-c.y+.3)}">${rc(t)} m²</text>`:""}function yp(i,e,t){const n=nc(e,i,t),r=t?Ta/2:Xn,s=n[0]==="v",a=s?e.v1-e.v0:e.u1-e.u0,o=s?e.u1-e.u0:e.v1-e.v0,l=(M,x)=>s?_t(i,e.u0+M,n==="v1"?e.v1-x:e.v0+x):_t(i,n==="u1"?e.u1-x:e.u0+x,e.v0+M),c=.1,u=Ta/2,h=.35,d=a-r-(o/2-u),f=Math.max(6,Math.round((d-h)/.28));let p="";for(let M=0;M<=f;M++){const x=h+(d-h)*M/f;p+=Ht(l(u,x),l(o/2-c/2,x),"tread")+Ht(l(o/2+c/2,x),l(o-u,x),"tread")}p+=mt([l(o/2-c/2,h),l(o/2+c/2,h),l(o/2+c/2,d),l(o/2-c/2,d)],"well");const _=o*.27,v=o*.73,m=d+(a-r-d)/2;return p+=`<path class="arrow" d="M${An(l(_,h-.15))}L${An(l(_,m))}L${An(l(v,m))}L${An(l(v,h+.1))}"/>`,p+=`<path class="arrowh" d="${Mi([l(v,h-.12),l(v-.12,h+.18),l(v+.12,h+.18)])}"/>`,p}function Ah(i,e){const t=e.rooms.some(s=>s.kind==="Wc"),n=gt(i,e.outline),r=(s,a,o,l)=>s<.02||s>a-.02?Xn:Math.abs(s-o)<.02||Math.abs(s-l)<.02?Ta/2:kh/2;return e.rooms.map((s,a)=>{const o=gt(i,s.poly),l={r:o,cuts:[],inset:{u0:r(o.u0,i.L,n.u0,n.u1),u1:r(o.u1,i.L,n.u0,n.u1),v0:r(o.v0,i.D,n.v0,n.v1),v1:r(o.v1,i.D,n.v0,n.v1)}};for(const c of e.openings){const{dir:u,c:h,cut:d}=qi(i,c),[f,p]=u==="u"?[o.u0,o.u1]:[o.v0,o.v1];if(!(d.s1<f+.02||d.s0>p-.02||c.room!==a&&c.to!==a))for(const[_,v]of u==="u"?[["v0",o.v0],["v1",o.v1]]:[["u0",o.u0],["u1",o.u1]])Math.abs(v-h)<.03&&l.cuts.push({side:_,cut:d})}return mp(s.kind,l,t)})}function Nh(i,e,t){return Sn(i).map(n=>e<n.building.floors.length||t==="thumb"?bp(n,e,t):`<path class="shadow" d="${Mi(n.building.footprint.exterior)}"/>`+mt(n.building.footprint.exterior,"slab")+mt(n.building.footprint.exterior,"outline rooftop")).join("")}function bp(i,e,t){const n=i.building.floors[Math.min(e,i.building.floors.length-1)],r=ei(i.building.footprint);let s=`<path class="shadow" d="${Mi(i.building.footprint.exterior)}"/>`+mt(i.building.footprint.exterior,"slab");if(t==="thumb"){for(const c of n.units)s+=mt(c.outline.exterior,`unit t${c.unit_type[0]}`);for(const c of n.cores)s+=mt(c.poly.exterior,"corebay");return s+mt(i.building.footprint.exterior,"outline")}for(const c of n.units){for(const u of c.rooms)s+=mt(u.poly.exterior,`room z${u.zone}`);c.balcony&&(s+=mt(c.balcony.exterior,n.index===0?"terrace":"balcony"))}for(const c of n.cores){s+=mt(c.poly.exterior,"hall")+yp(r,gt(r,c.stair),c.stair_open);for(const u of c.storage??[])s+=mt(u.exterior,"store");if(c.lift){const u=gt(r,c.lift),h=.2,d={u0:u.u0+h,u1:u.u1-h,v0:u.v0+h,v1:u.v1-h},f=Zr(r,d);s+=mt(Zr(r,u),"shaft")+mt(f,"cabin")+Ht(f[0],f[2],"fur")+Ht(f[1],f[3],"fur")}}const a=c=>({u:(c.u0+c.u1)/2,v:(c.v0+c.v1)/2});if(t==="full")for(const c of n.units)for(const u of Ah(r,c))for(const h of u)s+=gp(r,h);const o=Eh(i,n,r);let l="";for(const c of o)for(const[u,h]of Sh(c))l+=Mi(Zr(r,ps(c,u,h)));s+=`<path class="wall" d="${l}"/>`;for(const c of o)for(const u of c.cuts){if(c.kind!=="ext")continue;const h=ps(c,u.s0,u.s1);if(u.kind==="window"){s+=mt(Zr(r,h),u.sill>.01?"win":"win french");const d=c.dir==="u"?[_t(r,h.u0,c.c),_t(r,h.u1,c.c)]:[_t(r,c.c,h.v0),_t(r,c.c,h.v1)];s+=Ht(d[0],d[1],"glass")}else s+=mt(Zr(r,h),"threshold")}for(const c of n.units)for(const u of c.openings)u.kind==="door"&&(s+=Ka(r,u,a(gt(r,c.rooms[u.room].poly))));for(const c of n.cores)for(const u of c.openings??[])if(u.kind==="entrance"){s+=Ka(r,u,a(gt(r,c.poly)));const h=u.at[0],d=u.at[1],f={x:(h.x+d.x)/2,y:(h.y+d.y)/2},p=Math.hypot(d.x-h.x,d.y-h.y);let _=(d.y-h.y)/p,v=-(d.x-h.x)/p;const m=i.building.footprint.exterior,M=(m[0].x+m[2].x)/2,x=(m[0].y+m[2].y)/2;(f.x-M)*_+(f.y-x)*v<0&&(_=-_,v=-v);const g={x:f.x+_*.25,y:f.y+v*.25},N=T=>({x:f.x+_*1.1-v*T,y:f.y+v*1.1+_*T});s+=`<path class="entry" d="${Mi([g,N(.45),N(-.45)])}"/>`}else if(u.kind==="lift"){const h=qi(r,u),d=(h.cut.s1-h.cut.s0)/2,f=p=>h.dir==="u"?_t(r,p,h.c):_t(r,h.c,p);s+=Ht(f(h.cut.s0),f(h.cut.s0+d*.9),"leaf")+Ht(f(h.cut.s1),f(h.cut.s1-d*.9),"leaf")}else if(u.kind==="door"){const h=qi(r,u),d=(c.storage??[]).map(f=>gt(r,f)).find(f=>h.dir==="u"?Math.abs(f.v0-h.c)<.02||Math.abs(f.v1-h.c)<.02:Math.abs(f.u0-h.c)<.02||Math.abs(f.u1-h.c)<.02);d&&(s+=Ka(r,u,a(d)))}if(t==="full"){const c=(u,h,d)=>{const f=_t(r,(u.u0+u.u1)/2,(u.v0+u.v1)/2),p=Math.min(u.u1-u.u0,u.v1-u.v0)<1.7;if(p&&h==="Chodba")return"";const _=-f.y;return`<text class="rl${p?" sm":""}" x="${xt(f.x)}" y="${xt(_)}">${h}</text><text class="ra${p?" sm":""}" x="${xt(f.x)}" y="${xt(_+(p?.3:.42))}">${rc(d)} m²</text>`};for(const u of n.units)for(const h of u.rooms)s+=c(gt(r,h.poly),_p(h.kind,u.dwelling!==void 0&&n.index===0),h.area);for(const u of n.cores)u.hall_net&&(s+=xp(u.hall_net.exterior));for(const u of n.cores)for(const h of u.storage_net??[]){const d=gt(r,h);s+=c(d,"Sklad",(d.u1-d.u0)*(d.v1-d.v0))}}return s}const Ja={Street:"Ulica",Side:"Bočná hranica",Rear:"Zadná hranica"},Kr=i=>i.toLocaleString("sk-SK",{minimumFractionDigits:1,maximumFractionDigits:1});class Mp{constructor(e,t){Pe(this,"cam",{x:0,y:0,s:14});Pe(this,"st",null);Pe(this,"drag",null);Pe(this,"pen",null);Pe(this,"cursor",null);Pe(this,"pressed",null);Pe(this,"withDims",!1);Pe(this,"planned",{d:[]});Pe(this,"svg");Pe(this,"world");Pe(this,"base");Pe(this,"house");Pe(this,"over");Pe(this,"pop");Pe(this,"drawn",{});this.host=e,this.on=t,e.innerHTML='<svg tabindex="0" aria-label="Výkres pozemku a domu"><g class="world"><g></g><g></g></g><g class="over"></g></svg><div class="edgepop" hidden></div>',this.svg=e.querySelector("svg"),this.world=this.svg.querySelector(".world"),[this.base,this.house]=[...this.world.children],this.over=this.svg.querySelector(".over"),this.pop=e.querySelector(".edgepop"),new ResizeObserver(()=>this.render()).observe(e),this.svg.addEventListener("pointerdown",n=>this.down(n)),this.svg.addEventListener("pointermove",n=>this.move(n)),this.svg.addEventListener("pointerup",n=>this.up(n)),this.svg.addEventListener("pointercancel",()=>this.abort()),this.svg.addEventListener("dblclick",n=>this.dbl(n)),this.svg.addEventListener("contextmenu",n=>{n.preventDefault(),this.removeAt(n.target)}),this.svg.addEventListener("wheel",n=>{n.preventDefault(),this.zoom(Math.exp(-n.deltaY*.0015),n.offsetX,n.offsetY)},{passive:!1}),window.addEventListener("keydown",n=>{n.target instanceof HTMLElement&&!this.host.contains(n.target)&&n.target.closest("input, select, #designbox, #parcelmap")||(n.key==="Escape"&&(this.pen?this.stopPen():this.abort(),this.closePop()),n.key==="Enter"&&this.pen&&(n.preventDefault(),this.finishPen()))})}get dims(){return this.withDims}set dims(e){this.withDims=e,this.svg.classList.toggle("withdims",e),this.render()}get drawing(){return!!this.pen}cancelPen(){this.pen&&this.stopPen()}release(){this.cancelPen(),this.drag=null,this.svg.classList.remove("dragging"),this.closePop()}get busy(){var e;return!!((e=this.drag)!=null&&e.moved)}set(e){var t;e.edit!==((t=this.st)==null?void 0:t.edit)&&this.closePop(),this.st=e,this.render()}fit(){if(!this.st)return;const e=this.st.edit.plot,t=e.map(u=>u[0]),n=e.map(u=>u[1]),[r,s,a,o]=[Math.min(...t),Math.max(...t),Math.min(...n),Math.max(...n)],l=this.host.clientWidth||600,c=this.host.clientHeight||500;this.cam={x:(r+s)/2,y:(a+o)/2,s:Math.max(1,Math.min((l-110)/(s-r+1),(c-150)/(o-a+1),40))},this.render()}fitHouse(){var a;if(!((a=this.st)!=null&&a.params))return;const e=Yr(this.st.params),t=e.map(o=>o.x),n=e.map(o=>o.y),r=this.host.clientWidth,s=this.host.clientHeight;this.cam={x:this.st.params.center.x,y:this.st.params.center.y,s:Math.min((r-90)/(Math.max(...t)-Math.min(...t)),(s-130)/(Math.max(...n)-Math.min(...n)),90)},this.render()}zoom(e,t=this.host.clientWidth/2,n=this.host.clientHeight/2){const r=this.toWorld(t,n);this.cam.s=Math.min(140,Math.max(1.5,this.cam.s*e));const s=this.toWorld(t,n);this.cam.x+=r[0]-s[0],this.cam.y+=r[1]-s[1],this.closePop(),this.render()}startPen(){this.pen=[],this.closePop(),this.on.drawing(!0),this.on.hint("Potiahni obdĺžnik, alebo klikaj body pozemku. Prvá hrana je ulica, dvojklik alebo Enter pozemok uzavrie, Esc zruší."),this.render()}stopPen(){this.pen=null,this.cursor=null,this.drag=null,this.on.drawing(!1),this.on.hint(""),this.render()}finishPen(e=this.pen){if(!this.st||!e)return;const t=e.filter((r,s)=>s===0||Math.hypot(r[0]-e[s-1][0],r[1]-e[s-1][1])>.3);if(t.length<3){this.on.hint("Pozemok potrebuje aspoň tri body.");return}const n=Qf(this.st.edit,t);this.stopPen(),this.on.begin(),this.on.plot(n,!0,!0),this.fit()}toWorld(e,t){return[(e-this.host.clientWidth/2)/this.cam.s+this.cam.x,-(t-this.host.clientHeight/2)/this.cam.s+this.cam.y]}toPx(e){const[t,n]=Array.isArray(e)?e:[e.x,e.y];return[(t-this.cam.x)*this.cam.s+this.host.clientWidth/2,-(n-this.cam.y)*this.cam.s+this.host.clientHeight/2]}local(e){const t=this.svg.getBoundingClientRect();return[e.clientX-t.left,e.clientY-t.top]}down(e){if(!this.st||e.button===2)return;this.svg.setPointerCapture(e.pointerId);const t=this.local(e),n=this.toWorld(...t),r=e.target.closest("[data-h]");this.pressed=r;let s=e.button===1?"pan":this.pen?"pen":(r==null?void 0:r.dataset.h)??"pan";this.closePop(),s==="pick"&&(this.on.select(Number(r.dataset.i)),s="house"),this.drag={kind:s,i:Number((r==null?void 0:r.dataset.i)??0),from:n,px:t,edit:this.st.edit,params:this.st.params,moved:!1,cam:{x:this.cam.x,y:this.cam.y}}}move(e){const t=this.local(e),n=this.toWorld(...t),r=this.drag;if(this.pen&&!r){this.cursor=this.snapPt(n,e.shiftKey?this.pen[this.pen.length-1]:void 0),this.render();return}if(!r||!this.st)return;if(!r.moved){if(Math.hypot(t[0]-r.px[0],t[1]-r.px[1])<4)return;r.moved=!0,r.params=this.st.params,r.kind==="neigh"&&(r.kind="pan"),["pan","pen"].includes(r.kind)||this.on.begin(),r.kind==="mid"&&(r.edit=Yf(r.edit,r.i,r.from),r.kind="vertex",r.i+=1),this.svg.classList.add("dragging")}const s=n[0]-r.from[0],a=n[1]-r.from[1],o=r.params;switch(r.kind){case"pan":this.cam.x=r.cam.x-(t[0]-r.px[0])/this.cam.s,this.cam.y=r.cam.y+(t[1]-r.px[1])/this.cam.s,this.render();break;case"pen":this.pen.length===0&&(this.cursor=this.snapPt(n),this.render());break;case"vertex":this.on.plot(bh(r.edit,r.i,this.snapPt(n,e.shiftKey?r.edit.plot[(r.i-1+r.edit.plot.length)%r.edit.plot.length]:void 0)),!1);break;case"edge":{const l=r.edit.plot[r.i],c=r.edit.plot[(r.i+1)%r.edit.plot.length],u=Math.hypot(c[0]-l[0],c[1]-l[1])||1;this.on.plot(qf(r.edit,r.i,wn((s*(c[1]-l[1])-a*(c[0]-l[0]))/u)),!1);break}case"house":o&&this.on.house({...o,center:{x:wn(o.center.x+s),y:wn(o.center.y+a)}},!1);break;case"rotate":if(o){const l=c=>Math.atan2(c[1]-o.center.y,c[0]-o.center.x)*180/Math.PI;this.on.house({...o,axis_deg:ip(o.axis_deg+l(n)-l(r.from),r.edit.plot)},!1)}break;case"u0":case"u1":case"v0":case"v1":if(o){const l=o.axis_deg*Math.PI/180,c=r.kind[0]==="u"?[Math.cos(l),Math.sin(l)]:[-Math.sin(l),Math.cos(l)];this.on.house(tp(o,r.kind,(s*c[0]+a*c[1])*(r.kind[1]==="1"?1:-1)),!1)}break}}up(e){const t=this.drag,n=this.toWorld(...this.local(e));if(this.drag=null,this.svg.classList.remove("dragging"),!(!t||!this.st)){if(t.kind==="pen"){if(t.moved&&this.pen.length===0){const a=this.snapPt(t.from),o=this.snapPt(n);Math.abs(a[0]-o[0])>3&&Math.abs(a[1]-o[1])>3&&this.finishPen(jc(a,o));return}const r=this.snapPt(n,e.shiftKey?this.pen[this.pen.length-1]:void 0),s=this.pen[0];s&&this.pen.length>2&&Math.hypot(r[0]-s[0],r[1]-s[1])*this.cam.s<12?this.finishPen():(this.pen.push(r),this.render());return}if(!t.moved){t.kind==="edge"&&this.openPop(t.i,t.px),t.kind==="neigh"&&this.openNeighbour(t.i,t.px);return}["vertex","edge"].includes(t.kind)?this.on.plot(this.st.edit,!0):t.kind!=="pan"&&this.st.params&&this.on.house(this.st.params,!0)}}abort(){var e;(e=this.drag)!=null&&e.moved&&!["pan","pen"].includes(this.drag.kind)&&this.on.cancel(),this.drag=null,this.svg.classList.remove("dragging")}dbl(e){if(this.pen){this.finishPen();return}this.removeAt(this.pressed??e.target)}removeAt(e){const t=e.closest('[data-h="vertex"]');if(!(!t||!this.st)){if(this.st.edit.plot.length<=3){this.on.hint("Pozemok potrebuje aspoň tri body.");return}this.on.begin(),this.on.plot(Zf(this.st.edit,Number(t.dataset.i)),!0)}}snapPt(e,t){let[n,r]=e;return t?(Math.abs(n-t[0])>Math.abs(r-t[1])?r=t[1]:n=t[0],[t&&n===t[0]?n:wn(n),r===t[1]?r:wn(r)]):[wn(n),wn(r)]}closePop(){this.pop.hidden=!0}openPop(e,[t,n]){const r=this.st.edit;this.pop.innerHTML=`<div class="seg">${Object.keys(Ja).map(a=>`<button data-k="${a}" class="${r.edges[e]===a?"on":""}">${Ja[a]}</button>`).join("")}</div>
      <label>Dĺžka <input type="number" step="0.1" min="1" value="${Si(r.plot,e).toFixed(2)}"> m</label>`,this.pop.hidden=!1,this.pop.style.left=`${Math.min(Math.max(8,t-150),this.host.clientWidth-320)}px`,this.pop.style.top=`${Math.min(n+14,this.host.clientHeight-100)}px`,this.pop.querySelectorAll("button").forEach(a=>a.addEventListener("click",()=>{this.closePop(),this.on.begin(),this.on.plot(Jf(r,e,a.dataset.k),!0)}));const s=this.pop.querySelector("input");s.addEventListener("change",()=>{const a=Number(s.value);a>=1&&a<1e3&&(this.closePop(),this.on.begin(),this.on.plot(Kf(r,e,a),!0))})}openNeighbour(e,[t,n]){var l;const r=this.st.edit,s=(l=r.raw.neighbours)==null?void 0:l[e];if(!s)return;this.pop.innerHTML=`<label>Výška susedného domu <input type="number" step="0.1" min="1" max="150" value="${Number(s.height_m)}"> m</label>${s.estimated?"<small>V mape výška chýba, toto je odhad.</small>":""}<button>Vynechať dom</button>`,this.pop.hidden=!1,this.pop.style.left=`${Math.min(Math.max(8,t-150),this.host.clientWidth-320)}px`,this.pop.style.top=`${Math.min(n+14,this.host.clientHeight-120)}px`;const a=c=>{this.closePop(),this.on.begin(),this.on.plot(ep(r,e,c),!0)};this.pop.querySelector("button").addEventListener("click",()=>a(null));const o=this.pop.querySelector("input");o.addEventListener("change",()=>{const c=Number(o.value);c>=1&&c<=150&&a(c)})}render(){const e=this.st;if(!e)return;const t=this.host.clientWidth,n=this.host.clientHeight,{x:r,y:s,s:a}=this.cam;this.svg.setAttribute("viewBox",`0 0 ${t||1} ${n||1}`),this.world.setAttribute("transform",`translate(${t/2-r*a} ${n/2+s*a}) scale(${a})`);const o=a<9?"mid":"full",l=this.drawn;(l.site!==e.site||l.variant!==e.variant)&&(this.base.innerHTML=Ph(e.site,e.variant)+(e.site.envelope??[]).map(c=>`<path class="envelope" d="${Mi(c.exterior)}"/>`).join("")),(l.variant!==e.variant||l.floor!==e.floor||l.detail!==o)&&(this.house.innerHTML=e.variant?Nh(e.variant,e.floor,o):""),this.drawn={site:e.site,variant:e.variant,floor:e.floor,detail:o},this.house.classList.toggle("far",a<24),this.house.classList.toggle("stale",!!e.houseError||!!e.plotError),this.base.classList.toggle("drawing",!!this.pen),this.over.innerHTML=this.pen?this.penLayer():this.handles()}penLayer(){var r;const e=[...this.pen,...this.cursor&&this.pen.length?[this.cursor]:[]].map(s=>this.toPx(s));let t="";if((r=this.drag)!=null&&r.moved&&this.cursor&&!this.pen.length){const s=jc(this.snapPt(this.drag.from),this.cursor);t+=`<path class="penfill" d="M${s.map(a=>this.toPx(a).join(",")).join("L")}Z"/>`+s.map((a,o)=>this.dim(s,o)).join("")+this.areaTag(s)}e.length&&(t+=`<path class="pen" d="M${e.map(s=>s.join(",")).join("L")}"/>`+e.map(s=>`<circle class="vh" cx="${s[0]}" cy="${s[1]}" r="5"/>`).join(""));const n=[...this.pen,...this.cursor?[this.cursor]:[]];for(let s=0;s+1<n.length;s++)t+=this.dim([n[s],n[s+1]],0);return t}dim(e,t,n=""){const r=this.toPx(e[t]),s=this.toPx(e[(t+1)%e.length]),a=Math.hypot(s[0]-r[0],s[1]-r[1]);if(a<34)return"";let o=Math.atan2(s[1]-r[1],s[0]-r[0])*180/Math.PI;const l=-(s[1]-r[1])/a,c=(s[0]-r[0])/a,u=[(r[0]+s[0])/2+l*15,(r[1]+s[1])/2+c*15];return(o>90||o<=-90)&&(o+=180),`<text class="dim ${n}" transform="translate(${u[0].toFixed(1)} ${u[1].toFixed(1)}) rotate(${o.toFixed(1)})">${Kr(Si(e,t))}</text>`}areaTag(e){const t=this.toPx([e.reduce((n,r)=>n+r[0],0)/e.length,e.reduce((n,r)=>n+r[1],0)/e.length]);return`<text class="area" x="${t[0]}" y="${t[1]}">${rc(Xf(e))} m²</text>`}handles(){var o;const e=this.st,t=e.edit.plot,n=t.length,r=t.map(l=>this.toPx(l));let s=(e.edit.raw.neighbours??[]).map((l,c)=>{const u=l.footprint.map(p=>this.toPx(p)),h=u.map(p=>p[0]),d=u.map(p=>p[1]),f=Math.max(...h)-Math.min(...h);return`<path class="nbhit${l.estimated?" est":""}" data-h="neigh" data-i="${c}" d="M${u.map(p=>p.join(",")).join("L")}Z"><title>Susedný dom: klikni pre výšku</title></path>`+(f>34?`<text class="nbh" x="${(Math.max(...h)+Math.min(...h))/2}" y="${(Math.max(...d)+Math.min(...d))/2}">${l.estimated?"≈ ":""}${Kr(l.height_m)} m</text>`:"")}).join("")+`<path class="plotline${e.plotError?" bad":""}" d="M${r.map(l=>l.join(",")).join("L")}Z"/>`;if(t.forEach((l,c)=>{const u=r[c],h=r[(c+1)%n];e.edit.edges[c]==="Street"&&(s+=`<path class="street" d="M${u}L${h}"/>`),s+=`<path class="edgehit" data-h="edge" data-i="${c}" d="M${u}L${h}"><title>${Ja[e.edit.edges[c]]}: ťahaj hranu, klikni pre druh a dĺžku</title></path>`}),e.edit.access){const{edge:l,t0:c,t1:u}=e.edit.access,h=r[l],d=r[(l+1)%n],f=(c+u)/2,p=[h[0]+(d[0]-h[0])*f,h[1]+(d[1]-h[1])*f],_=Math.atan2(d[1]-h[1],d[0]-h[0])*180/Math.PI;Math.hypot(d[0]-h[0],d[1]-h[1])>50&&(s+=`<path class="gate" transform="translate(${p}) rotate(${_})" d="M-7,17L0,6L7,17Z"/>`)}e.homes.forEach((l,c)=>{c!==e.sel&&(s+=`<path class="househit other" data-h="pick" data-i="${c}" d="M${Yr(l).map(u=>this.toPx(u).join(",")).join("L")}Z"><title>Dom ${c+1}: klikni a uprav, ťahaj a posuň</title></path>`)});const a=e.params;if(a){const l=Yr(a),c=l.map(_=>this.toPx(_)),u=a.axis_deg*Math.PI/180;s+=`<path class="househit${e.houseError?" bad":""}${e.homes.length>1?" sel":""}" data-h="house" d="M${c.map(_=>_.join(",")).join("L")}Z"><title>Ťahaj dom</title></path>`;const h=Tr(a)/2,d=a.depth/2,f=(_,v,m=[0,0])=>{const M=this.toPx({x:a.center.x+_*Math.cos(u)-v*Math.sin(u),y:a.center.y+_*Math.sin(u)+v*Math.cos(u)});return[M[0]+m[0]*Math.cos(u)-m[1]*Math.sin(u),M[1]-m[0]*Math.sin(u)-m[1]*Math.cos(u)]};for(const[_,v,m]of[["u0",-h,0],["u1",h,0],["v0",0,-d],["v1",0,d]]){const M=f(v,m),x=-a.axis_deg+(_[0]==="u"?90:0);s+=`<rect class="sh" data-h="${_}" x="-13" y="-4" width="26" height="8" rx="4" transform="translate(${M[0].toFixed(1)} ${M[1].toFixed(1)}) rotate(${x.toFixed(1)})"><title>Natiahni ${_[0]==="u"?"dĺžku":"hĺbku"} domu</title></rect>`}const p=f(h,d,[16,16]);if(s+=`<g class="rh" data-h="rotate" transform="translate(${p[0].toFixed(1)} ${p[1].toFixed(1)})"><circle r="10"/><path d="M-4.5,-1.5A4.8,4.8 0 1 1 -3,3.6M-4.8,-5L-4.5,-1.3L-0.9,-2"/><title>Otoč dom</title></g>`,(o=this.drag)!=null&&o.moved&&this.drag.kind!=="pan"&&["u0","u1","v0","v1","rotate","house"].includes(this.drag.kind)){const _=this.toPx(a.center);s+=`<text class="live" x="${_[0]}" y="${_[1]}">${this.drag.kind==="rotate"?`${Kr((a.axis_deg%180+180)%180)}°`:`${Kr(2*h)} × ${Kr(a.depth)} m`}</text>`}}return t.forEach((l,c)=>{s+=this.dim(t,c,e.edit.edges[c]==="Street"?"st":"");const u=r[c],h=r[(c+1)%n];Math.hypot(h[0]-u[0],h[1]-u[1])>46&&(s+=`<circle class="mh" data-h="mid" data-i="${c}" cx="${(u[0]+h[0])/2}" cy="${(u[1]+h[1])/2}" r="4.5"><title>Potiahni a pridaj bod</title></circle>`)}),t.forEach((l,c)=>{s+=`<circle class="vh" data-h="vertex" data-i="${c}" cx="${r[c][0]}" cy="${r[c][1]}" r="6.5"><title>Ťahaj bod, dvojklik ho zmaže</title></circle>`}),s+(this.withDims?this.dimLayer():"")+this.scaleBar()}dimLayer(){const e=this.st,t=this.cam.s,n=e.variant,r=[];if(e.params){const{plot:a,neighbours:o}=fp(e.site),l=e.homes.filter((c,u)=>u!==e.sel).map(Yr);r.push(...Xc(Yr(e.params),a,o,l),...l.flatMap(c=>Xc(c,[],[])))}n&&!e.houseError&&((this.planned.v!==n||this.planned.floor!==e.floor)&&(this.planned={v:n,floor:e.floor,d:up(n,e.floor)}),r.push(...this.planned.d.filter(a=>a.kind==="lot"?t>=13:t>=(a.kind==="room"?45:24))));let s=0;return r.map(a=>{const[o,l]=[this.toPx(a.a),this.toPx(a.b)],c=Math.hypot(l[0]-o[0],l[1]-o[1]),u=Oo(a).toLocaleString("sk-SK",{minimumFractionDigits:2,maximumFractionDigits:2});if(c<9)return"";const[h,d]=[(l[0]-o[0])/c,(l[1]-o[1])/c],f=a.out*22,[p,_]=[-d,h],[v,m]=[o,l].map(P=>[P[0]+p*f,P[1]+_*f]),M=P=>`M${P[0]-(h-p)*4},${P[1]-(d-_)*4}L${P[0]+(h-p)*4},${P[1]+(d-_)*4}`,x=f?[o,l].map(P=>`M${P[0]+p*6},${P[1]+_*6}L${P[0]+p*(f+5)},${P[1]+_*(f+5)}`).join(""):"";let g=Math.atan2(d,h)*180/Math.PI;const N=g>90.01||g<=-89.99;N&&(g+=180);const T=u.length*6+4,A=c<T,R=A&&a.kind==="facade"?(s=1-s,s?7:-8):N?7:-7;if(A&&a.kind!=="facade")return"";const k=[(v[0]+m[0])/2+p*R,(v[1]+m[1])/2+_*R],y=A&&c<T*.55?"":`<text transform="translate(${k[0].toFixed(1)} ${k[1].toFixed(1)}) rotate(${g.toFixed(1)})">${u}</text>`;return`<g class="kota ${a.kind}"><path d="M${v}L${m}${x}"/><path class="tick" d="${M(v)}${M(m)}"/>${y}</g>`}).join("")}scaleBar(){const e=[1,2,5,10,20,50].find(s=>s*this.cam.s>60)??50,t=e*this.cam.s,n=this.host.clientHeight,r=this.st.site.grid_convergence_deg??0;return`<g class="scale" transform="translate(18 ${n-18})"><path d="M0,-5V0H${t}V-5M${t/2},-3V0"/><text x="${t+6}" y="1">${e} m</text></g>
      <g class="north" transform="translate(30 ${n-62}) rotate(${-r})"><path d="M0,-17L6,10L0,5L-6,10Z"/><text y="-20">S</text></g>`}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const sc="171",Pr={ROTATE:0,DOLLY:1,PAN:2},kr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},kp=0,Zc=1,Ep=2,Rh=1,Dh=2,$n=3,wi=0,Wt=1,Zn=2,Dt=0,Ar=1,Kc=2,Jc=3,Qc=4,Ch=5,bn=100,Sp=101,wp=102,Tp=103,Pp=104,os=200,Ap=201,Np=202,Rp=203,Ho=204,Go=205,jo=206,Dp=207,Wo=208,Cp=209,Lp=210,Fp=211,zp=212,Ip=213,Up=214,$o=0,Xo=1,qo=2,Lr=3,Yo=4,Zo=5,Ko=6,Jo=7,Lh=0,Op=1,Bp=2,ki=0,Fh=1,zh=2,Ih=3,Uh=4,Vp=5,Oh=6,ac=7,Bh=300,Fr=301,zr=302,Qo=303,el=304,Ia=306,Yi=1e3,Gi=1001,tl=1002,$t=1003,Hp=1004,Us=1005,Nn=1006,Qa=1007,ji=1008,Cn=1009,Vh=1010,Hh=1011,ws=1012,oc=1013,Zi=1014,Jn=1015,Ti=1016,lc=1017,cc=1018,Ki=1020,Gh=35902,jh=1021,Wh=1022,dn=1023,$h=1024,Xh=1025,Nr=1026,Ji=1027,qh=1028,uc=1029,Yh=1030,hc=1031,dc=1033,_a=33776,ga=33777,xa=33778,ya=33779,nl=35840,il=35841,rl=35842,sl=35843,al=36196,ol=37492,ll=37496,cl=37808,ul=37809,hl=37810,dl=37811,fl=37812,pl=37813,ml=37814,vl=37815,_l=37816,gl=37817,xl=37818,yl=37819,bl=37820,Ml=37821,ba=36492,kl=36494,El=36495,Zh=36283,Sl=36284,wl=36285,Tl=36286,Gp=3200,jp=3201,fc=0,Wp=1,gi="",un="srgb",Ir="srgb-linear",Pa="linear",st="srgb",rr=7680,eu=519,$p=512,Xp=513,qp=514,Kh=515,Yp=516,Zp=517,Kp=518,Jp=519,tu=35044,nu="300 es",Qn=2e3,Aa=2001;class nr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ma=Math.PI/180,Pl=180/Math.PI;function Vr(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zt[i&255]+zt[i>>8&255]+zt[i>>16&255]+zt[i>>24&255]+"-"+zt[e&255]+zt[e>>8&255]+"-"+zt[e>>16&15|64]+zt[e>>24&255]+"-"+zt[t&63|128]+zt[t>>8&255]+"-"+zt[t>>16&255]+zt[t>>24&255]+zt[n&255]+zt[n>>8&255]+zt[n>>16&255]+zt[n>>24&255]).toLowerCase()}function We(i,e,t){return Math.max(e,Math.min(t,i))}function Qp(i,e){return(i%e+e)%e}function eo(i,e,t){return(1-t)*i+t*e}function Jr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Yt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const em={DEG2RAD:Ma};class ee{constructor(e=0,t=0){ee.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(We(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ge{constructor(e,t,n,r,s,a,o,l,c){Ge.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],p=n[8],_=r[0],v=r[3],m=r[6],M=r[1],x=r[4],g=r[7],N=r[2],T=r[5],A=r[8];return s[0]=a*_+o*M+l*N,s[3]=a*v+o*x+l*T,s[6]=a*m+o*g+l*A,s[1]=c*_+u*M+h*N,s[4]=c*v+u*x+h*T,s[7]=c*m+u*g+h*A,s[2]=d*_+f*M+p*N,s[5]=d*v+f*x+p*T,s[8]=d*m+f*g+p*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*s*u+n*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*s,f=c*s-a*l,p=t*h+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return e[0]=h*_,e[1]=(r*c-u*n)*_,e[2]=(o*n-r*a)*_,e[3]=d*_,e[4]=(u*t-r*l)*_,e[5]=(r*s-o*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(to.makeScale(e,t)),this}rotate(e){return this.premultiply(to.makeRotation(-e)),this}translate(e,t){return this.premultiply(to.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const to=new Ge;function Jh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Na(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function tm(){const i=Na("canvas");return i.style.display="block",i}const iu={};function br(i){i in iu||(iu[i]=!0,console.warn(i))}function nm(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function im(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function rm(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const ru=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),su=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sm(){const i={enabled:!0,workingColorSpace:Ir,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===st&&(r.r=ti(r.r),r.g=ti(r.g),r.b=ti(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===st&&(r.r=Rr(r.r),r.g=Rr(r.g),r.b=Rr(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===gi?Pa:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ir]:{primaries:e,whitePoint:n,transfer:Pa,toXYZ:ru,fromXYZ:su,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:e,whitePoint:n,transfer:st,toXYZ:ru,fromXYZ:su,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),i}const Je=sm();function ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Rr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let sr;class am{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{sr===void 0&&(sr=Na("canvas")),sr.width=e.width,sr.height=e.height;const n=sr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=sr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Na("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=ti(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ti(t[n]/255)*255):t[n]=ti(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let om=0;class Qh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=Vr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(no(r[a].image)):s.push(no(r[a]))}else s=no(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function no(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?am.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let lm=0;class Xt extends nr{constructor(e=Xt.DEFAULT_IMAGE,t=Xt.DEFAULT_MAPPING,n=Gi,r=Gi,s=Nn,a=ji,o=dn,l=Cn,c=Xt.DEFAULT_ANISOTROPY,u=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=Vr(),this.name="",this.source=new Qh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yi:e.x=e.x-Math.floor(e.x);break;case Gi:e.x=e.x<0?0:1;break;case tl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Yi:e.y=e.y-Math.floor(e.y);break;case Gi:e.y=e.y<0?0:1;break;case tl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=Bh;Xt.DEFAULT_ANISOTROPY=1;class lt{constructor(e=0,t=0,n=0,r=1){lt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],p=l[9],_=l[2],v=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(p-v)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(p+v)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,g=(f+1)/2,N=(m+1)/2,T=(u+d)/4,A=(h+_)/4,R=(p+v)/4;return x>g&&x>N?x<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(x),r=T/n,s=A/n):g>N?g<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(g),n=T/r,s=R/r):N<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(N),n=A/s,r=R/s),this.set(n,r,s,t),this}let M=Math.sqrt((v-p)*(v-p)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(v-p)/M,this.y=(h-_)/M,this.z=(d-u)/M,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this.w=We(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this.w=We(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class cm extends nr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);const r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Xt(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Qh(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ln extends cm{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class ed extends Xt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=$t,this.minFilter=$t,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class um extends Xt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=$t,this.minFilter=$t,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qi{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3];const d=s[a+0],f=s[a+1],p=s[a+2],_=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=_;return}if(h!==_||l!==d||c!==f||u!==p){let v=1-o;const m=l*d+c*f+u*p+h*_,M=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){const N=Math.sqrt(x),T=Math.atan2(N,m*M);v=Math.sin(v*T)/N,o=Math.sin(o*T)/N}const g=o*M;if(l=l*v+d*g,c=c*v+f*g,u=u*v+p*g,h=h*v+_*g,v===1-o){const N=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=N,c*=N,u*=N,h*=N}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,a){const o=n[r],l=n[r+1],c=n[r+2],u=n[r+3],h=s[a],d=s[a+1],f=s[a+2],p=s[a+3];return e[t]=o*p+u*h+l*f-c*d,e[t+1]=l*p+u*d+c*h-o*f,e[t+2]=c*p+u*f+o*d-l*h,e[t+3]=u*p-o*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(r/2),h=o(s/2),d=l(n/2),f=l(r/2),p=l(s/2);switch(a){case"XYZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"YZX":this._x=d*u*h+c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h-d*f*p;break;case"XZY":this._x=d*u*h-c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(n>o&&n>h){const f=2*Math.sqrt(1+n-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>h){const f=2*Math.sqrt(1+o-n-h);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-n-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(We(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-r*o,this._w=a*u-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=a*h+this._w*d,this._x=n*h+this._x*d,this._y=r*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,n=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(au.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(au.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),u=2*(o*t-s*r),h=2*(s*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-s*h,this.z=r+l*h+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return io.copy(this).projectOnVector(e),this.sub(io)}reflect(e){return this.sub(io.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(We(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const io=new D,au=new Qi;class er{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=_n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,_n):_n.fromBufferAttribute(s,a),_n.applyMatrix4(e.matrixWorld),this.expandByPoint(_n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Os.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Os.copy(n.boundingBox)),Os.applyMatrix4(e.matrixWorld),this.union(Os)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_n),_n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qr),Bs.subVectors(this.max,Qr),ar.subVectors(e.a,Qr),or.subVectors(e.b,Qr),lr.subVectors(e.c,Qr),ui.subVectors(or,ar),hi.subVectors(lr,or),Ci.subVectors(ar,lr);let t=[0,-ui.z,ui.y,0,-hi.z,hi.y,0,-Ci.z,Ci.y,ui.z,0,-ui.x,hi.z,0,-hi.x,Ci.z,0,-Ci.x,-ui.y,ui.x,0,-hi.y,hi.x,0,-Ci.y,Ci.x,0];return!ro(t,ar,or,lr,Bs)||(t=[1,0,0,0,1,0,0,0,1],!ro(t,ar,or,lr,Bs))?!1:(Vs.crossVectors(ui,hi),t=[Vs.x,Vs.y,Vs.z],ro(t,ar,or,lr,Bs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Vn=[new D,new D,new D,new D,new D,new D,new D,new D],_n=new D,Os=new er,ar=new D,or=new D,lr=new D,ui=new D,hi=new D,Ci=new D,Qr=new D,Bs=new D,Vs=new D,Li=new D;function ro(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Li.fromArray(i,s);const o=r.x*Math.abs(Li.x)+r.y*Math.abs(Li.y)+r.z*Math.abs(Li.z),l=e.dot(Li),c=t.dot(Li),u=n.dot(Li);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const hm=new er,es=new D,so=new D;class pc{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):hm.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;es.subVectors(e,this.center);const t=es.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(es,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(so.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(es.copy(e.center).add(so)),this.expandByPoint(es.copy(e.center).sub(so))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Hn=new D,ao=new D,Hs=new D,di=new D,oo=new D,Gs=new D,lo=new D;class td{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Hn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hn.copy(this.origin).addScaledVector(this.direction,t),Hn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ao.copy(e).add(t).multiplyScalar(.5),Hs.copy(t).sub(e).normalize(),di.copy(this.origin).sub(ao);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Hs),o=di.dot(this.direction),l=-di.dot(Hs),c=di.lengthSq(),u=Math.abs(1-a*a);let h,d,f,p;if(u>0)if(h=a*l-o,d=a*o-l,p=s*u,h>=0)if(d>=-p)if(d<=p){const _=1/u;h*=_,d*=_,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=s,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-a*s+o)),d=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(h=Math.max(0,-(a*s+o)),d=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c);else d=a>0?-s:s,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(ao).addScaledVector(Hs,d),f}intersectSphere(e,t){Hn.subVectors(e.center,this.origin);const n=Hn.dot(this.direction),r=Hn.dot(Hn)-n*n,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Hn)!==null}intersectTriangle(e,t,n,r,s){oo.subVectors(t,e),Gs.subVectors(n,e),lo.crossVectors(oo,Gs);let a=this.direction.dot(lo),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;di.subVectors(this.origin,e);const l=o*this.direction.dot(Gs.crossVectors(di,Gs));if(l<0)return null;const c=o*this.direction.dot(oo.cross(di));if(c<0||l+c>a)return null;const u=-o*di.dot(lo);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ct{constructor(e,t,n,r,s,a,o,l,c,u,h,d,f,p,_,v){ct.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,u,h,d,f,p,_,v)}set(e,t,n,r,s,a,o,l,c,u,h,d,f,p,_,v){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=p,m[11]=_,m[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ct().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/cr.setFromMatrixColumn(e,0).length(),s=1/cr.setFromMatrixColumn(e,1).length(),a=1/cr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const d=a*u,f=a*h,p=o*u,_=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+p*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*u,f=l*h,p=c*u,_=c*h;t[0]=d+_*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-p,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*u,f=l*h,p=c*u,_=c*h;t[0]=d-_*o,t[4]=-a*h,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*u,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*u,f=a*h,p=o*u,_=o*h;t[0]=l*u,t[4]=p*c-f,t[8]=d*c+_,t[1]=l*h,t[5]=_*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,f=a*c,p=o*l,_=o*c;t[0]=l*u,t[4]=_-d*h,t[8]=p*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+p,t[10]=d-_*h}else if(e.order==="XZY"){const d=a*l,f=a*c,p=o*l,_=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+_,t[5]=a*u,t[9]=f*h-p,t[2]=p*h-f,t[6]=o*u,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dm,e,fm)}lookAt(e,t,n){const r=this.elements;return Qt.subVectors(e,t),Qt.lengthSq()===0&&(Qt.z=1),Qt.normalize(),fi.crossVectors(n,Qt),fi.lengthSq()===0&&(Math.abs(n.z)===1?Qt.x+=1e-4:Qt.z+=1e-4,Qt.normalize(),fi.crossVectors(n,Qt)),fi.normalize(),js.crossVectors(Qt,fi),r[0]=fi.x,r[4]=js.x,r[8]=Qt.x,r[1]=fi.y,r[5]=js.y,r[9]=Qt.y,r[2]=fi.z,r[6]=js.z,r[10]=Qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],p=n[2],_=n[6],v=n[10],m=n[14],M=n[3],x=n[7],g=n[11],N=n[15],T=r[0],A=r[4],R=r[8],k=r[12],y=r[1],P=r[5],I=r[9],z=r[13],V=r[2],q=r[6],H=r[10],te=r[14],G=r[3],ne=r[7],ue=r[11],me=r[15];return s[0]=a*T+o*y+l*V+c*G,s[4]=a*A+o*P+l*q+c*ne,s[8]=a*R+o*I+l*H+c*ue,s[12]=a*k+o*z+l*te+c*me,s[1]=u*T+h*y+d*V+f*G,s[5]=u*A+h*P+d*q+f*ne,s[9]=u*R+h*I+d*H+f*ue,s[13]=u*k+h*z+d*te+f*me,s[2]=p*T+_*y+v*V+m*G,s[6]=p*A+_*P+v*q+m*ne,s[10]=p*R+_*I+v*H+m*ue,s[14]=p*k+_*z+v*te+m*me,s[3]=M*T+x*y+g*V+N*G,s[7]=M*A+x*P+g*q+N*ne,s[11]=M*R+x*I+g*H+N*ue,s[15]=M*k+x*z+g*te+N*me,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],p=e[3],_=e[7],v=e[11],m=e[15];return p*(+s*l*h-r*c*h-s*o*d+n*c*d+r*o*f-n*l*f)+_*(+t*l*f-t*c*d+s*a*d-r*a*f+r*c*u-s*l*u)+v*(+t*c*h-t*o*f-s*a*h+n*a*f+s*o*u-n*c*u)+m*(-r*o*u-t*l*h+t*o*d+r*a*h-n*a*d+n*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],p=e[12],_=e[13],v=e[14],m=e[15],M=h*v*c-_*d*c+_*l*f-o*v*f-h*l*m+o*d*m,x=p*d*c-u*v*c-p*l*f+a*v*f+u*l*m-a*d*m,g=u*_*c-p*h*c+p*o*f-a*_*f-u*o*m+a*h*m,N=p*h*l-u*_*l-p*o*d+a*_*d+u*o*v-a*h*v,T=t*M+n*x+r*g+s*N;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return e[0]=M*A,e[1]=(_*d*s-h*v*s-_*r*f+n*v*f+h*r*m-n*d*m)*A,e[2]=(o*v*s-_*l*s+_*r*c-n*v*c-o*r*m+n*l*m)*A,e[3]=(h*l*s-o*d*s-h*r*c+n*d*c+o*r*f-n*l*f)*A,e[4]=x*A,e[5]=(u*v*s-p*d*s+p*r*f-t*v*f-u*r*m+t*d*m)*A,e[6]=(p*l*s-a*v*s-p*r*c+t*v*c+a*r*m-t*l*m)*A,e[7]=(a*d*s-u*l*s+u*r*c-t*d*c-a*r*f+t*l*f)*A,e[8]=g*A,e[9]=(p*h*s-u*_*s-p*n*f+t*_*f+u*n*m-t*h*m)*A,e[10]=(a*_*s-p*o*s+p*n*c-t*_*c-a*n*m+t*o*m)*A,e[11]=(u*o*s-a*h*s-u*n*c+t*h*c+a*n*f-t*o*f)*A,e[12]=N*A,e[13]=(u*_*r-p*h*r+p*n*d-t*_*d-u*n*v+t*h*v)*A,e[14]=(p*o*r-a*_*r-p*n*l+t*_*l+a*n*v-t*o*v)*A,e[15]=(a*h*r-u*o*r+u*n*l-t*h*l-a*n*d+t*o*d)*A,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+n,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,h=o+o,d=s*c,f=s*u,p=s*h,_=a*u,v=a*h,m=o*h,M=l*c,x=l*u,g=l*h,N=n.x,T=n.y,A=n.z;return r[0]=(1-(_+m))*N,r[1]=(f+g)*N,r[2]=(p-x)*N,r[3]=0,r[4]=(f-g)*T,r[5]=(1-(d+m))*T,r[6]=(v+M)*T,r[7]=0,r[8]=(p+x)*A,r[9]=(v-M)*A,r[10]=(1-(d+_))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=cr.set(r[0],r[1],r[2]).length();const a=cr.set(r[4],r[5],r[6]).length(),o=cr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],gn.copy(this);const c=1/s,u=1/a,h=1/o;return gn.elements[0]*=c,gn.elements[1]*=c,gn.elements[2]*=c,gn.elements[4]*=u,gn.elements[5]*=u,gn.elements[6]*=u,gn.elements[8]*=h,gn.elements[9]*=h,gn.elements[10]*=h,t.setFromRotationMatrix(gn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=Qn){const l=this.elements,c=2*s/(t-e),u=2*s/(n-r),h=(t+e)/(t-e),d=(n+r)/(n-r);let f,p;if(o===Qn)f=-(a+s)/(a-s),p=-2*a*s/(a-s);else if(o===Aa)f=-a/(a-s),p=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Qn){const l=this.elements,c=1/(t-e),u=1/(n-r),h=1/(a-s),d=(t+e)*c,f=(n+r)*u;let p,_;if(o===Qn)p=(a+s)*h,_=-2*h;else if(o===Aa)p=s*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const cr=new D,gn=new ct,dm=new D(0,0,0),fm=new D(1,1,1),fi=new D,js=new D,Qt=new D,ou=new ct,lu=new Qi;class Fn{constructor(e=0,t=0,n=0,r=Fn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],h=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-We(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(We(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-We(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(We(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ou.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ou,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return lu.setFromEuler(this),this.setFromQuaternion(lu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Fn.DEFAULT_ORDER="XYZ";class nd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let pm=0;const cu=new D,ur=new Qi,Gn=new ct,Ws=new D,ts=new D,mm=new D,vm=new Qi,uu=new D(1,0,0),hu=new D(0,1,0),du=new D(0,0,1),fu={type:"added"},_m={type:"removed"},hr={type:"childadded",child:null},co={type:"childremoved",child:null};class Ct extends nr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=Vr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ct.DEFAULT_UP.clone();const e=new D,t=new Fn,n=new Qi,r=new D(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ct},normalMatrix:{value:new Ge}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=Ct.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ur.setFromAxisAngle(e,t),this.quaternion.multiply(ur),this}rotateOnWorldAxis(e,t){return ur.setFromAxisAngle(e,t),this.quaternion.premultiply(ur),this}rotateX(e){return this.rotateOnAxis(uu,e)}rotateY(e){return this.rotateOnAxis(hu,e)}rotateZ(e){return this.rotateOnAxis(du,e)}translateOnAxis(e,t){return cu.copy(e).applyQuaternion(this.quaternion),this.position.add(cu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(uu,e)}translateY(e){return this.translateOnAxis(hu,e)}translateZ(e){return this.translateOnAxis(du,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ws.copy(e):Ws.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gn.lookAt(ts,Ws,this.up):Gn.lookAt(Ws,ts,this.up),this.quaternion.setFromRotationMatrix(Gn),r&&(Gn.extractRotation(r.matrixWorld),ur.setFromRotationMatrix(Gn),this.quaternion.premultiply(ur.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fu),hr.child=e,this.dispatchEvent(hr),hr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_m),co.child=e,this.dispatchEvent(co),co.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fu),hr.child=e,this.dispatchEvent(hr),hr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ts,e,mm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ts,vm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=r,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}Ct.DEFAULT_UP=new D(0,1,0);Ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const xn=new D,jn=new D,uo=new D,Wn=new D,dr=new D,fr=new D,pu=new D,ho=new D,fo=new D,po=new D,mo=new lt,vo=new lt,_o=new lt;class Mn{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),xn.subVectors(e,t),r.cross(xn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){xn.subVectors(r,t),jn.subVectors(n,t),uo.subVectors(e,t);const a=xn.dot(xn),o=xn.dot(jn),l=xn.dot(uo),c=jn.dot(jn),u=jn.dot(uo),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;const d=1/h,f=(c*l-o*u)*d,p=(a*u-o*l)*d;return s.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Wn)===null?!1:Wn.x>=0&&Wn.y>=0&&Wn.x+Wn.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,Wn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Wn.x),l.addScaledVector(a,Wn.y),l.addScaledVector(o,Wn.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return mo.setScalar(0),vo.setScalar(0),_o.setScalar(0),mo.fromBufferAttribute(e,t),vo.fromBufferAttribute(e,n),_o.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(mo,s.x),a.addScaledVector(vo,s.y),a.addScaledVector(_o,s.z),a}static isFrontFacing(e,t,n,r){return xn.subVectors(n,t),jn.subVectors(e,t),xn.cross(jn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xn.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),xn.cross(jn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Mn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Mn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return Mn.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return Mn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Mn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let a,o;dr.subVectors(r,n),fr.subVectors(s,n),ho.subVectors(e,n);const l=dr.dot(ho),c=fr.dot(ho);if(l<=0&&c<=0)return t.copy(n);fo.subVectors(e,r);const u=dr.dot(fo),h=fr.dot(fo);if(u>=0&&h<=u)return t.copy(r);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(dr,a);po.subVectors(e,s);const f=dr.dot(po),p=fr.dot(po);if(p>=0&&f<=p)return t.copy(s);const _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(fr,o);const v=u*p-f*h;if(v<=0&&h-u>=0&&f-p>=0)return pu.subVectors(s,r),o=(h-u)/(h-u+(f-p)),t.copy(r).addScaledVector(pu,o);const m=1/(v+_+d);return a=_*m,o=d*m,t.copy(n).addScaledVector(dr,a).addScaledVector(fr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const id={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},$s={h:0,s:0,l:0};function go(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class $e{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=Je.workingColorSpace){return this.r=e,this.g=t,this.b=n,Je.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=Je.workingColorSpace){if(e=Qp(e,1),t=We(t,0,1),n=We(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=go(a,s,e+1/3),this.g=go(a,s,e),this.b=go(a,s,e-1/3)}return Je.toWorkingColorSpace(this,r),this}setStyle(e,t=un){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=un){const n=id[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ti(e.r),this.g=ti(e.g),this.b=ti(e.b),this}copyLinearToSRGB(e){return this.r=Rr(e.r),this.g=Rr(e.g),this.b=Rr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=un){return Je.fromWorkingColorSpace(It.copy(this),e),Math.round(We(It.r*255,0,255))*65536+Math.round(We(It.g*255,0,255))*256+Math.round(We(It.b*255,0,255))}getHexString(e=un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.fromWorkingColorSpace(It.copy(this),t);const n=It.r,r=It.g,s=It.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-n)/h+2;break;case s:l=(n-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Je.workingColorSpace){return Je.fromWorkingColorSpace(It.copy(this),t),e.r=It.r,e.g=It.g,e.b=It.b,e}getStyle(e=un){Je.fromWorkingColorSpace(It.copy(this),e);const t=It.r,n=It.g,r=It.b;return e!==un?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(pi),this.setHSL(pi.h+e,pi.s+t,pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pi),e.getHSL($s);const n=eo(pi.h,$s.h,t),r=eo(pi.s,$s.s,t),s=eo(pi.l,$s.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const It=new $e;$e.NAMES=id;let gm=0;class Hr extends nr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=Vr(),this.name="",this.type="Material",this.blending=Ar,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ho,this.blendDst=Go,this.blendEquation=bn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=Lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=eu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rr,this.stencilZFail=rr,this.stencilZPass=rr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ar&&(n.blending=this.blending),this.side!==wi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ho&&(n.blendSrc=this.blendSrc),this.blendDst!==Go&&(n.blendDst=this.blendDst),this.blendEquation!==bn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Lr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==eu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==rr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==rr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==rr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class mc extends Hr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=Lh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const St=new D,Xs=new ee;class Dn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=tu,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Xs.fromBufferAttribute(this,t),Xs.applyMatrix3(e),this.setXY(t,Xs.x,Xs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix3(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix4(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyNormalMatrix(e),this.setXYZ(t,St.x,St.y,St.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.transformDirection(e),this.setXYZ(t,St.x,St.y,St.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Jr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Yt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Jr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Jr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Jr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Jr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),n=Yt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),n=Yt(n,this.array),r=Yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),n=Yt(n,this.array),r=Yt(r,this.array),s=Yt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==tu&&(e.usage=this.usage),e}}class rd extends Dn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class sd extends Dn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class kt extends Dn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let xm=0;const ln=new ct,xo=new Ct,pr=new D,en=new er,ns=new er,Nt=new D;class sn extends nr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=Vr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Jh(e)?sd:rd)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Ge().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ln.makeRotationFromQuaternion(e),this.applyMatrix4(ln),this}rotateX(e){return ln.makeRotationX(e),this.applyMatrix4(ln),this}rotateY(e){return ln.makeRotationY(e),this.applyMatrix4(ln),this}rotateZ(e){return ln.makeRotationZ(e),this.applyMatrix4(ln),this}translate(e,t,n){return ln.makeTranslation(e,t,n),this.applyMatrix4(ln),this}scale(e,t,n){return ln.makeScale(e,t,n),this.applyMatrix4(ln),this}lookAt(e){return xo.lookAt(e),xo.updateMatrix(),this.applyMatrix4(xo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pr).negate(),this.translate(pr.x,pr.y,pr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new kt(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new er);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];en.setFromBufferAttribute(s),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pc);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const n=this.boundingSphere.center;if(en.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];ns.setFromBufferAttribute(o),this.morphTargetsRelative?(Nt.addVectors(en.min,ns.min),en.expandByPoint(Nt),Nt.addVectors(en.max,ns.max),en.expandByPoint(Nt)):(en.expandByPoint(ns.min),en.expandByPoint(ns.max))}en.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Nt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Nt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Nt.fromBufferAttribute(o,c),l&&(pr.fromBufferAttribute(e,c),Nt.add(pr)),r=Math.max(r,n.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Dn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new D,l[R]=new D;const c=new D,u=new D,h=new D,d=new ee,f=new ee,p=new ee,_=new D,v=new D;function m(R,k,y){c.fromBufferAttribute(n,R),u.fromBufferAttribute(n,k),h.fromBufferAttribute(n,y),d.fromBufferAttribute(s,R),f.fromBufferAttribute(s,k),p.fromBufferAttribute(s,y),u.sub(c),h.sub(c),f.sub(d),p.sub(d);const P=1/(f.x*p.y-p.x*f.y);isFinite(P)&&(_.copy(u).multiplyScalar(p.y).addScaledVector(h,-f.y).multiplyScalar(P),v.copy(h).multiplyScalar(f.x).addScaledVector(u,-p.x).multiplyScalar(P),o[R].add(_),o[k].add(_),o[y].add(_),l[R].add(v),l[k].add(v),l[y].add(v))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let R=0,k=M.length;R<k;++R){const y=M[R],P=y.start,I=y.count;for(let z=P,V=P+I;z<V;z+=3)m(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const x=new D,g=new D,N=new D,T=new D;function A(R){N.fromBufferAttribute(r,R),T.copy(N);const k=o[R];x.copy(k),x.sub(N.multiplyScalar(N.dot(k))).normalize(),g.crossVectors(T,k);const P=g.dot(l[R])<0?-1:1;a.setXYZW(R,x.x,x.y,x.z,P)}for(let R=0,k=M.length;R<k;++R){const y=M[R],P=y.start,I=y.count;for(let z=P,V=P+I;z<V;z+=3)A(e.getX(z+0)),A(e.getX(z+1)),A(e.getX(z+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Dn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const r=new D,s=new D,a=new D,o=new D,l=new D,c=new D,u=new D,h=new D;if(e)for(let d=0,f=e.count;d<f;d+=3){const p=e.getX(d+0),_=e.getX(d+1),v=e.getX(d+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,v),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,v),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(v,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Nt.fromBufferAttribute(e,t),Nt.normalize(),e.setXYZ(t,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u);let f=0,p=0;for(let _=0,v=l.length;_<v;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*u;for(let m=0;m<u;m++)d[p++]=c[f++]}return new Dn(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new sn,n=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,n);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){const d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],h=s[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const mu=new ct,Fi=new td,qs=new pc,vu=new D,Ys=new D,Zs=new D,Ks=new D,yo=new D,Js=new D,_u=new D,Qs=new D;class dt extends Ct{constructor(e=new sn,t=new mc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Js.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],h=s[l];u!==0&&(yo.fromBufferAttribute(h,e),a?Js.addScaledVector(yo,u):Js.addScaledVector(yo.sub(t),u))}t.add(Js)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qs.copy(n.boundingSphere),qs.applyMatrix4(s),Fi.copy(e.ray).recast(e.near),!(qs.containsPoint(Fi.origin)===!1&&(Fi.intersectSphere(qs,vu)===null||Fi.origin.distanceToSquared(vu)>(e.far-e.near)**2))&&(mu.copy(s).invert(),Fi.copy(e.ray).applyMatrix4(mu),!(n.boundingBox!==null&&Fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Fi)))}_computeIntersections(e,t,n){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){const v=d[p],m=a[v.materialIndex],M=Math.max(v.start,f.start),x=Math.min(o.count,Math.min(v.start+v.count,f.start+f.count));for(let g=M,N=x;g<N;g+=3){const T=o.getX(g),A=o.getX(g+1),R=o.getX(g+2);r=ea(this,m,e,n,c,u,h,T,A,R),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const p=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let v=p,m=_;v<m;v+=3){const M=o.getX(v),x=o.getX(v+1),g=o.getX(v+2);r=ea(this,a,e,n,c,u,h,M,x,g),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){const v=d[p],m=a[v.materialIndex],M=Math.max(v.start,f.start),x=Math.min(l.count,Math.min(v.start+v.count,f.start+f.count));for(let g=M,N=x;g<N;g+=3){const T=g,A=g+1,R=g+2;r=ea(this,m,e,n,c,u,h,T,A,R),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let v=p,m=_;v<m;v+=3){const M=v,x=v+1,g=v+2;r=ea(this,a,e,n,c,u,h,M,x,g),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}}function ym(i,e,t,n,r,s,a,o){let l;if(e.side===Wt?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===wi,o),l===null)return null;Qs.copy(o),Qs.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Qs);return c<t.near||c>t.far?null:{distance:c,point:Qs.clone(),object:i}}function ea(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,Ys),i.getVertexPosition(l,Zs),i.getVertexPosition(c,Ks);const u=ym(i,e,t,n,Ys,Zs,Ks,_u);if(u){const h=new D;Mn.getBarycoord(_u,Ys,Zs,Ks,h),r&&(u.uv=Mn.getInterpolatedAttribute(r,o,l,c,h,new ee)),s&&(u.uv1=Mn.getInterpolatedAttribute(s,o,l,c,h,new ee)),a&&(u.normal=Mn.getInterpolatedAttribute(a,o,l,c,h,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new D,materialIndex:0};Mn.getNormal(Ys,Zs,Ks,d.normal),u.face=d,u.barycoord=h}return u}class Gr extends sn{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],h=[];let d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,s,0),p("z","y","x",1,-1,n,t,-e,a,s,1),p("x","z","y",1,1,e,n,t,r,a,2),p("x","z","y",1,-1,e,n,-t,r,a,3),p("x","y","z",1,-1,e,t,n,r,s,4),p("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new kt(c,3)),this.setAttribute("normal",new kt(u,3)),this.setAttribute("uv",new kt(h,2));function p(_,v,m,M,x,g,N,T,A,R,k){const y=g/A,P=N/R,I=g/2,z=N/2,V=T/2,q=A+1,H=R+1;let te=0,G=0;const ne=new D;for(let ue=0;ue<H;ue++){const me=ue*P-z;for(let Le=0;Le<q;Le++){const Ye=Le*y-I;ne[_]=Ye*M,ne[v]=me*x,ne[m]=V,c.push(ne.x,ne.y,ne.z),ne[_]=0,ne[v]=0,ne[m]=T>0?1:-1,u.push(ne.x,ne.y,ne.z),h.push(Le/A),h.push(1-ue/R),te+=1}}for(let ue=0;ue<R;ue++)for(let me=0;me<A;me++){const Le=d+me+q*ue,Ye=d+me+q*(ue+1),X=d+(me+1)+q*(ue+1),re=d+(me+1)+q*ue;l.push(Le,Ye,re),l.push(Ye,X,re),G+=6}o.addGroup(f,G,k),f+=G,d+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ur(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Vt(i){const e={};for(let t=0;t<i.length;t++){const n=Ur(i[t]);for(const r in n)e[r]=n[r]}return e}function bm(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ad(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}const xi={clone:Ur,merge:Vt};var Mm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,km=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ut extends Hr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mm,this.fragmentShader=km,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ur(e.uniforms),this.uniformsGroups=bm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class od extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=Qn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const mi=new D,gu=new ee,xu=new ee;class tn extends od{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Pl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ma*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Pl*2*Math.atan(Math.tan(Ma*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(mi.x,mi.y).multiplyScalar(-e/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mi.x,mi.y).multiplyScalar(-e/mi.z)}getViewSize(e,t){return this.getViewBounds(e,gu,xu),t.subVectors(xu,gu)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ma*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const mr=-90,vr=1;class Em extends Ct{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new tn(mr,vr,e,t);r.layers=this.layers,this.add(r);const s=new tn(mr,vr,e,t);s.layers=this.layers,this.add(s);const a=new tn(mr,vr,e,t);a.layers=this.layers,this.add(a);const o=new tn(mr,vr,e,t);o.layers=this.layers,this.add(o);const l=new tn(mr,vr,e,t);l.layers=this.layers,this.add(l);const c=new tn(mr,vr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Aa)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class ld extends Xt{constructor(e,t,n,r,s,a,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Fr,super(e,t,n,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Sm extends Ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ld(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Nn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Gr(5,5,5),s=new Ut({name:"CubemapFromEquirect",uniforms:Ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wt,blending:Dt});s.uniforms.tEquirect.value=t;const a=new dt(r,s),o=t.minFilter;return t.minFilter===ji&&(t.minFilter=Nn),new Em(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}}class vc{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new $e(e),this.near=t,this.far=n}clone(){return new vc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class cd extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class ud extends Xt{constructor(e=null,t=1,n=1,r,s,a,o,l,c=$t,u=$t,h,d){super(null,a,o,l,c,u,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const bo=new D,wm=new D,Tm=new Ge;class _i{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=bo.subVectors(n,t).cross(wm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(bo),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Tm.getNormalMatrix(e),r=this.coplanarPoint(bo).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const zi=new pc,ta=new D;class _c{constructor(e=new _i,t=new _i,n=new _i,r=new _i,s=new _i,a=new _i){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Qn){const n=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],u=r[5],h=r[6],d=r[7],f=r[8],p=r[9],_=r[10],v=r[11],m=r[12],M=r[13],x=r[14],g=r[15];if(n[0].setComponents(l-s,d-c,v-f,g-m).normalize(),n[1].setComponents(l+s,d+c,v+f,g+m).normalize(),n[2].setComponents(l+a,d+u,v+p,g+M).normalize(),n[3].setComponents(l-a,d-u,v-p,g-M).normalize(),n[4].setComponents(l-o,d-h,v-_,g-x).normalize(),t===Qn)n[5].setComponents(l+o,d+h,v+_,g+x).normalize();else if(t===Aa)n[5].setComponents(o,h,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(e){return zi.center.set(0,0,0),zi.radius=.7071067811865476,zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(ta.x=r.normal.x>0?e.max.x:e.min.x,ta.y=r.normal.y>0?e.max.y:e.min.y,ta.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ta)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ls extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}}class gc extends Xt{constructor(e,t,n,r,s,a,o,l,c,u=Nr){if(u!==Nr&&u!==Ji)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Nr&&(n=Zi),n===void 0&&u===Ji&&(n=Ki),super(null,r,s,a,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:$t,this.minFilter=l!==void 0?l:$t,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class On{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let r=0;const s=n.length;let a;t?a=t:a=e*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);const u=n[r],d=n[r+1]-u,f=(a-u)/d;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new ee:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new D,r=[],s=[],a=[],o=new D,l=new ct;for(let f=0;f<=e;f++){const p=f/e;r[f]=this.getTangentAt(p,new D)}s[0]=new D,a[0]=new D;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),h=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(We(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(We(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],f*p)),a[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class xc extends On{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ee){const n=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const o=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Pm extends xc{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function yc(){let i=0,e=0,t=0,n=0;function r(s,a,o,l){i=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,h){let d=(a-s)/c-(o-s)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+h)+(l-o)/h;d*=u,f*=u,r(a,o,d,f)},calc:function(s){const a=s*s,o=a*s;return i+e*s+t*a+n*o}}}const na=new D,Mo=new yc,ko=new yc,Eo=new yc;class Am extends On{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new D){const n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=r[(o-1)%s]:(na.subVectors(r[0],r[1]).add(r[0]),c=na);const h=r[o%s],d=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(na.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=na),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(h),f),_=Math.pow(h.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f);_<1e-4&&(_=1),p<1e-4&&(p=_),v<1e-4&&(v=_),Mo.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,p,_,v),ko.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,p,_,v),Eo.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,p,_,v)}else this.curveType==="catmullrom"&&(Mo.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),ko.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Eo.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(Mo.calc(l),ko.calc(l),Eo.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new D().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function yu(i,e,t,n,r){const s=(n-e)*.5,a=(r-t)*.5,o=i*i,l=i*o;return(2*t-2*n+s+a)*l+(-3*t+3*n-2*s-a)*o+s*i+t}function Nm(i,e){const t=1-i;return t*t*e}function Rm(i,e){return 2*(1-i)*i*e}function Dm(i,e){return i*i*e}function vs(i,e,t,n){return Nm(i,e)+Rm(i,t)+Dm(i,n)}function Cm(i,e){const t=1-i;return t*t*t*e}function Lm(i,e){const t=1-i;return 3*t*t*i*e}function Fm(i,e){return 3*(1-i)*i*i*e}function zm(i,e){return i*i*i*e}function _s(i,e,t,n,r){return Cm(i,e)+Lm(i,t)+Fm(i,n)+zm(i,r)}class hd extends On{constructor(e=new ee,t=new ee,n=new ee,r=new ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ee){const n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(_s(e,r.x,s.x,a.x,o.x),_s(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Im extends On{constructor(e=new D,t=new D,n=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new D){const n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(_s(e,r.x,s.x,a.x,o.x),_s(e,r.y,s.y,a.y,o.y),_s(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class dd extends On{constructor(e=new ee,t=new ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ee){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Um extends On{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class fd extends On{constructor(e=new ee,t=new ee,n=new ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ee){const n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(vs(e,r.x,s.x,a.x),vs(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Om extends On{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){const n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(vs(e,r.x,s.x,a.x),vs(e,r.y,s.y,a.y),vs(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class pd extends On{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ee){const n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],u=r[a>r.length-2?r.length-1:a+1],h=r[a>r.length-3?r.length-1:a+2];return n.set(yu(o,l.x,c.x,u.x,h.x),yu(o,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new ee().fromArray(r))}return this}}var Al=Object.freeze({__proto__:null,ArcCurve:Pm,CatmullRomCurve3:Am,CubicBezierCurve:hd,CubicBezierCurve3:Im,EllipseCurve:xc,LineCurve:dd,LineCurve3:Um,QuadraticBezierCurve:fd,QuadraticBezierCurve3:Om,SplineCurve:pd});class Bm extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Al[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(new Al[r.type]().fromJSON(r))}return this}}class Nl extends Bm{constructor(e){super(),this.type="Path",this.currentPoint=new ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new dd(this.currentPoint.clone(),new ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){const s=new fd(this.currentPoint.clone(),new ee(e,t),new ee(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){const o=new hd(this.currentPoint.clone(),new ee(e,t),new ee(n,r),new ee(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new pd(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,r,s,a,o,l),this}absellipse(e,t,n,r,s,a,o,l){const c=new xc(e,t,n,r,s,a,o,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class bc extends sn{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);const s=[],a=[],o=[],l=[],c=new D,u=new ee;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){const f=n+h/t*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new kt(a,3)),this.setAttribute("normal",new kt(o,3)),this.setAttribute("uv",new kt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bc(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Mc extends sn{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],d=[],f=[];let p=0;const _=[],v=n/2;let m=0;M(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new kt(h,3)),this.setAttribute("normal",new kt(d,3)),this.setAttribute("uv",new kt(f,2));function M(){const g=new D,N=new D;let T=0;const A=(t-e)/n;for(let R=0;R<=s;R++){const k=[],y=R/s,P=y*(t-e)+e;for(let I=0;I<=r;I++){const z=I/r,V=z*l+o,q=Math.sin(V),H=Math.cos(V);N.x=P*q,N.y=-y*n+v,N.z=P*H,h.push(N.x,N.y,N.z),g.set(q,A,H).normalize(),d.push(g.x,g.y,g.z),f.push(z,1-y),k.push(p++)}_.push(k)}for(let R=0;R<r;R++)for(let k=0;k<s;k++){const y=_[k][R],P=_[k+1][R],I=_[k+1][R+1],z=_[k][R+1];(e>0||k!==0)&&(u.push(y,P,z),T+=3),(t>0||k!==s-1)&&(u.push(P,I,z),T+=3)}c.addGroup(m,T,0),m+=T}function x(g){const N=p,T=new ee,A=new D;let R=0;const k=g===!0?e:t,y=g===!0?1:-1;for(let I=1;I<=r;I++)h.push(0,v*y,0),d.push(0,y,0),f.push(.5,.5),p++;const P=p;for(let I=0;I<=r;I++){const V=I/r*l+o,q=Math.cos(V),H=Math.sin(V);A.x=k*H,A.y=v*y,A.z=k*q,h.push(A.x,A.y,A.z),d.push(0,y,0),T.x=q*.5+.5,T.y=H*.5*y+.5,f.push(T.x,T.y),p++}for(let I=0;I<r;I++){const z=N+I,V=P+I;g===!0?u.push(V,V+1,z):u.push(V+1,V,z),R+=3}c.addGroup(m,R,g===!0?1:2),m+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mc(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class kc extends sn{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};const s=[],a=[];o(r),c(n),u(),this.setAttribute("position",new kt(s,3)),this.setAttribute("normal",new kt(s.slice(),3)),this.setAttribute("uv",new kt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const x=new D,g=new D,N=new D;for(let T=0;T<t.length;T+=3)f(t[T+0],x),f(t[T+1],g),f(t[T+2],N),l(x,g,N,M)}function l(M,x,g,N){const T=N+1,A=[];for(let R=0;R<=T;R++){A[R]=[];const k=M.clone().lerp(g,R/T),y=x.clone().lerp(g,R/T),P=T-R;for(let I=0;I<=P;I++)I===0&&R===T?A[R][I]=k:A[R][I]=k.clone().lerp(y,I/P)}for(let R=0;R<T;R++)for(let k=0;k<2*(T-R)-1;k++){const y=Math.floor(k/2);k%2===0?(d(A[R][y+1]),d(A[R+1][y]),d(A[R][y])):(d(A[R][y+1]),d(A[R+1][y+1]),d(A[R+1][y]))}}function c(M){const x=new D;for(let g=0;g<s.length;g+=3)x.x=s[g+0],x.y=s[g+1],x.z=s[g+2],x.normalize().multiplyScalar(M),s[g+0]=x.x,s[g+1]=x.y,s[g+2]=x.z}function u(){const M=new D;for(let x=0;x<s.length;x+=3){M.x=s[x+0],M.y=s[x+1],M.z=s[x+2];const g=v(M)/2/Math.PI+.5,N=m(M)/Math.PI+.5;a.push(g,1-N)}p(),h()}function h(){for(let M=0;M<a.length;M+=6){const x=a[M+0],g=a[M+2],N=a[M+4],T=Math.max(x,g,N),A=Math.min(x,g,N);T>.9&&A<.1&&(x<.2&&(a[M+0]+=1),g<.2&&(a[M+2]+=1),N<.2&&(a[M+4]+=1))}}function d(M){s.push(M.x,M.y,M.z)}function f(M,x){const g=M*3;x.x=e[g+0],x.y=e[g+1],x.z=e[g+2]}function p(){const M=new D,x=new D,g=new D,N=new D,T=new ee,A=new ee,R=new ee;for(let k=0,y=0;k<s.length;k+=9,y+=6){M.set(s[k+0],s[k+1],s[k+2]),x.set(s[k+3],s[k+4],s[k+5]),g.set(s[k+6],s[k+7],s[k+8]),T.set(a[y+0],a[y+1]),A.set(a[y+2],a[y+3]),R.set(a[y+4],a[y+5]),N.copy(M).add(x).add(g).divideScalar(3);const P=v(N);_(T,y+0,M,P),_(A,y+2,x,P),_(R,y+4,g,P)}}function _(M,x,g,N){N<0&&M.x===1&&(a[x]=M.x-1),g.x===0&&g.z===0&&(a[x]=N/2/Math.PI+.5)}function v(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kc(e.vertices,e.indices,e.radius,e.details)}}class md extends Nl{constructor(e){super(e),this.uuid=Vr(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(new Nl().fromJSON(r))}return this}}const Vm={triangulate:function(i,e,t=2){const n=e&&e.length,r=n?e[0]*t:i.length;let s=vd(i,0,r,t,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,c,u,h,d,f;if(n&&(s=$m(i,e,s,t)),i.length>80*t){o=c=i[0],l=u=i[1];for(let p=t;p<r;p+=t)h=i[p],d=i[p+1],h<o&&(o=h),d<l&&(l=d),h>c&&(c=h),d>u&&(u=d);f=Math.max(c-o,u-l),f=f!==0?32767/f:0}return Ts(s,a,t,o,l,f,0),a}};function vd(i,e,t,n,r){let s,a;if(r===i0(i,e,t,n)>0)for(s=e;s<t;s+=n)a=bu(s,i[s],i[s+1],a);else for(s=t-n;s>=e;s-=n)a=bu(s,i[s],i[s+1],a);return a&&Ua(a,a.next)&&(As(a),a=a.next),a}function tr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ua(t,t.next)||yt(t.prev,t,t.next)===0)){if(As(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ts(i,e,t,n,r,s,a){if(!i)return;!a&&s&&Km(i,n,r,s);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,s?Gm(i,n,r,s):Hm(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),As(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=jm(tr(i),e,t),Ts(i,e,t,n,r,s,2)):a===2&&Wm(i,e,t,n,r,s):Ts(tr(i),e,t,n,r,s,1);break}}}function Hm(i){const e=i.prev,t=i,n=i.next;if(yt(e,t,n)>=0)return!1;const r=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=r<s?r<a?r:a:s<a?s:a,h=o<l?o<c?o:c:l<c?l:c,d=r>s?r>a?r:a:s>a?s:a,f=o>l?o>c?o:c:l>c?l:c;let p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=d&&p.y>=h&&p.y<=f&&Er(r,o,s,l,a,c,p.x,p.y)&&yt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Gm(i,e,t,n){const r=i.prev,s=i,a=i.next;if(yt(r,s,a)>=0)return!1;const o=r.x,l=s.x,c=a.x,u=r.y,h=s.y,d=a.y,f=o<l?o<c?o:c:l<c?l:c,p=u<h?u<d?u:d:h<d?h:d,_=o>l?o>c?o:c:l>c?l:c,v=u>h?u>d?u:d:h>d?h:d,m=Rl(f,p,e,t,n),M=Rl(_,v,e,t,n);let x=i.prevZ,g=i.nextZ;for(;x&&x.z>=m&&g&&g.z<=M;){if(x.x>=f&&x.x<=_&&x.y>=p&&x.y<=v&&x!==r&&x!==a&&Er(o,u,l,h,c,d,x.x,x.y)&&yt(x.prev,x,x.next)>=0||(x=x.prevZ,g.x>=f&&g.x<=_&&g.y>=p&&g.y<=v&&g!==r&&g!==a&&Er(o,u,l,h,c,d,g.x,g.y)&&yt(g.prev,g,g.next)>=0))return!1;g=g.nextZ}for(;x&&x.z>=m;){if(x.x>=f&&x.x<=_&&x.y>=p&&x.y<=v&&x!==r&&x!==a&&Er(o,u,l,h,c,d,x.x,x.y)&&yt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;g&&g.z<=M;){if(g.x>=f&&g.x<=_&&g.y>=p&&g.y<=v&&g!==r&&g!==a&&Er(o,u,l,h,c,d,g.x,g.y)&&yt(g.prev,g,g.next)>=0)return!1;g=g.nextZ}return!0}function jm(i,e,t){let n=i;do{const r=n.prev,s=n.next.next;!Ua(r,s)&&_d(r,n,n.next,s)&&Ps(r,s)&&Ps(s,r)&&(e.push(r.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),As(n),As(n.next),n=i=s),n=n.next}while(n!==i);return tr(n)}function Wm(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&e0(a,o)){let l=gd(a,o);a=tr(a,a.next),l=tr(l,l.next),Ts(a,e,t,n,r,s,0),Ts(l,e,t,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function $m(i,e,t,n){const r=[];let s,a,o,l,c;for(s=0,a=e.length;s<a;s++)o=e[s]*n,l=s<a-1?e[s+1]*n:i.length,c=vd(i,o,l,n,!1),c===c.next&&(c.steiner=!0),r.push(Qm(c));for(r.sort(Xm),s=0;s<r.length;s++)t=qm(r[s],t);return t}function Xm(i,e){return i.x-e.x}function qm(i,e){const t=Ym(i,e);if(!t)return e;const n=gd(t,i);return tr(n,n.next),tr(t,t.next)}function Ym(i,e){let t=e,n=-1/0,r;const s=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){const d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=s&&d>n&&(n=d,r=t.x<t.next.x?t:t.next,d===s))return r}t=t.next}while(t!==e);if(!r)return null;const o=r,l=r.x,c=r.y;let u=1/0,h;t=r;do s>=t.x&&t.x>=l&&s!==t.x&&Er(a<c?s:n,a,l,c,a<c?n:s,a,t.x,t.y)&&(h=Math.abs(a-t.y)/(s-t.x),Ps(t,i)&&(h<u||h===u&&(t.x>r.x||t.x===r.x&&Zm(r,t)))&&(r=t,u=h)),t=t.next;while(t!==o);return r}function Zm(i,e){return yt(i.prev,i,e.prev)<0&&yt(e.next,i,i.next)<0}function Km(i,e,t,n){let r=i;do r.z===0&&(r.z=Rl(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Jm(r)}function Jm(i){let e,t,n,r,s,a,o,l,c=1;do{for(t=i,i=null,s=null,a=0;t;){for(a++,n=t,o=0,e=0;e<c&&(o++,n=n.nextZ,!!n);e++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(r=t,t=t.nextZ,o--):(r=n,n=n.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;t=n}s.nextZ=null,c*=2}while(a>1);return i}function Rl(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Qm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Er(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function e0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!t0(i,e)&&(Ps(i,e)&&Ps(e,i)&&n0(i,e)&&(yt(i.prev,i,e.prev)||yt(i,e.prev,e))||Ua(i,e)&&yt(i.prev,i,i.next)>0&&yt(e.prev,e,e.next)>0)}function yt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ua(i,e){return i.x===e.x&&i.y===e.y}function _d(i,e,t,n){const r=ra(yt(i,e,t)),s=ra(yt(i,e,n)),a=ra(yt(t,n,i)),o=ra(yt(t,n,e));return!!(r!==s&&a!==o||r===0&&ia(i,t,e)||s===0&&ia(i,n,e)||a===0&&ia(t,i,n)||o===0&&ia(t,e,n))}function ia(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ra(i){return i>0?1:i<0?-1:0}function t0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&_d(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ps(i,e){return yt(i.prev,i,i.next)<0?yt(i,e,i.next)>=0&&yt(i,i.prev,e)>=0:yt(i,e,i.prev)<0||yt(i,i.next,e)<0}function n0(i,e){let t=i,n=!1;const r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function gd(i,e){const t=new Dl(i.i,i.x,i.y),n=new Dl(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function bu(i,e,t,n){const r=new Dl(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function As(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Dl(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function i0(i,e,t,n){let r=0;for(let s=e,a=t-n;s<t;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}class gs{static area(e){const t=e.length;let n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return gs.area(e)<0}static triangulateShape(e,t){const n=[],r=[],s=[];Mu(e),ku(n,e);let a=e.length;t.forEach(Mu);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,ku(n,t[l]);const o=Vm.triangulate(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function Mu(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function ku(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Ec extends sn{constructor(e=new md([new ee(.5,.5),new ee(-.5,.5),new ee(-.5,-.5),new ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new kt(r,3)),this.setAttribute("uv",new kt(s,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:r0;let x,g=!1,N,T,A,R;m&&(x=m.getSpacedPoints(u),g=!0,d=!1,N=m.computeFrenetFrames(u,!1),T=new D,A=new D,R=new D),d||(v=0,f=0,p=0,_=0);const k=o.extractPoints(c);let y=k.shape;const P=k.holes;if(!gs.isClockWise(y)){y=y.reverse();for(let Y=0,ae=P.length;Y<ae;Y++){const w=P[Y];gs.isClockWise(w)&&(P[Y]=w.reverse())}}const z=gs.triangulateShape(y,P),V=y;for(let Y=0,ae=P.length;Y<ae;Y++){const w=P[Y];y=y.concat(w)}function q(Y,ae,w){return ae||console.error("THREE.ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(ae,w)}const H=y.length,te=z.length;function G(Y,ae,w){let Se,J,_e;const oe=Y.x-ae.x,Ne=Y.y-ae.y,de=w.x-Y.x,S=w.y-Y.y,b=oe*oe+Ne*Ne,U=oe*S-Ne*de;if(Math.abs(U)>Number.EPSILON){const W=Math.sqrt(b),K=Math.sqrt(de*de+S*S),$=ae.x-Ne/W,ke=ae.y+oe/W,le=w.x-S/K,fe=w.y+de/K,Ve=((le-$)*S-(fe-ke)*de)/(oe*S-Ne*de);Se=$+oe*Ve-Y.x,J=ke+Ne*Ve-Y.y;const Q=Se*Se+J*J;if(Q<=2)return new ee(Se,J);_e=Math.sqrt(Q/2)}else{let W=!1;oe>Number.EPSILON?de>Number.EPSILON&&(W=!0):oe<-Number.EPSILON?de<-Number.EPSILON&&(W=!0):Math.sign(Ne)===Math.sign(S)&&(W=!0),W?(Se=-Ne,J=oe,_e=Math.sqrt(b)):(Se=oe,J=Ne,_e=Math.sqrt(b/2))}return new ee(Se/_e,J/_e)}const ne=[];for(let Y=0,ae=V.length,w=ae-1,Se=Y+1;Y<ae;Y++,w++,Se++)w===ae&&(w=0),Se===ae&&(Se=0),ne[Y]=G(V[Y],V[w],V[Se]);const ue=[];let me,Le=ne.concat();for(let Y=0,ae=P.length;Y<ae;Y++){const w=P[Y];me=[];for(let Se=0,J=w.length,_e=J-1,oe=Se+1;Se<J;Se++,_e++,oe++)_e===J&&(_e=0),oe===J&&(oe=0),me[Se]=G(w[Se],w[_e],w[oe]);ue.push(me),Le=Le.concat(me)}for(let Y=0;Y<v;Y++){const ae=Y/v,w=f*Math.cos(ae*Math.PI/2),Se=p*Math.sin(ae*Math.PI/2)+_;for(let J=0,_e=V.length;J<_e;J++){const oe=q(V[J],ne[J],Se);se(oe.x,oe.y,-w)}for(let J=0,_e=P.length;J<_e;J++){const oe=P[J];me=ue[J];for(let Ne=0,de=oe.length;Ne<de;Ne++){const S=q(oe[Ne],me[Ne],Se);se(S.x,S.y,-w)}}}const Ye=p+_;for(let Y=0;Y<H;Y++){const ae=d?q(y[Y],Le[Y],Ye):y[Y];g?(A.copy(N.normals[0]).multiplyScalar(ae.x),T.copy(N.binormals[0]).multiplyScalar(ae.y),R.copy(x[0]).add(A).add(T),se(R.x,R.y,R.z)):se(ae.x,ae.y,0)}for(let Y=1;Y<=u;Y++)for(let ae=0;ae<H;ae++){const w=d?q(y[ae],Le[ae],Ye):y[ae];g?(A.copy(N.normals[Y]).multiplyScalar(w.x),T.copy(N.binormals[Y]).multiplyScalar(w.y),R.copy(x[Y]).add(A).add(T),se(R.x,R.y,R.z)):se(w.x,w.y,h/u*Y)}for(let Y=v-1;Y>=0;Y--){const ae=Y/v,w=f*Math.cos(ae*Math.PI/2),Se=p*Math.sin(ae*Math.PI/2)+_;for(let J=0,_e=V.length;J<_e;J++){const oe=q(V[J],ne[J],Se);se(oe.x,oe.y,h+w)}for(let J=0,_e=P.length;J<_e;J++){const oe=P[J];me=ue[J];for(let Ne=0,de=oe.length;Ne<de;Ne++){const S=q(oe[Ne],me[Ne],Se);g?se(S.x,S.y+x[u-1].y,x[u-1].x+w):se(S.x,S.y,h+w)}}}X(),re();function X(){const Y=r.length/3;if(d){let ae=0,w=H*ae;for(let Se=0;Se<te;Se++){const J=z[Se];Ee(J[2]+w,J[1]+w,J[0]+w)}ae=u+v*2,w=H*ae;for(let Se=0;Se<te;Se++){const J=z[Se];Ee(J[0]+w,J[1]+w,J[2]+w)}}else{for(let ae=0;ae<te;ae++){const w=z[ae];Ee(w[2],w[1],w[0])}for(let ae=0;ae<te;ae++){const w=z[ae];Ee(w[0]+H*u,w[1]+H*u,w[2]+H*u)}}n.addGroup(Y,r.length/3-Y,0)}function re(){const Y=r.length/3;let ae=0;xe(V,ae),ae+=V.length;for(let w=0,Se=P.length;w<Se;w++){const J=P[w];xe(J,ae),ae+=J.length}n.addGroup(Y,r.length/3-Y,1)}function xe(Y,ae){let w=Y.length;for(;--w>=0;){const Se=w;let J=w-1;J<0&&(J=Y.length-1);for(let _e=0,oe=u+v*2;_e<oe;_e++){const Ne=H*_e,de=H*(_e+1),S=ae+Se+Ne,b=ae+J+Ne,U=ae+J+de,W=ae+Se+de;Ae(S,b,U,W)}}}function se(Y,ae,w){l.push(Y),l.push(ae),l.push(w)}function Ee(Y,ae,w){Te(Y),Te(ae),Te(w);const Se=r.length/3,J=M.generateTopUV(n,r,Se-3,Se-2,Se-1);Xe(J[0]),Xe(J[1]),Xe(J[2])}function Ae(Y,ae,w,Se){Te(Y),Te(ae),Te(Se),Te(ae),Te(w),Te(Se);const J=r.length/3,_e=M.generateSideWallUV(n,r,J-6,J-3,J-2,J-1);Xe(_e[0]),Xe(_e[1]),Xe(_e[3]),Xe(_e[1]),Xe(_e[2]),Xe(_e[3])}function Te(Y){r.push(l[Y*3+0]),r.push(l[Y*3+1]),r.push(l[Y*3+2])}function Xe(Y){s.push(Y.x),s.push(Y.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return s0(t,n,e)}static fromJSON(e,t){const n=[];for(let s=0,a=e.shapes.length;s<a;s++){const o=t[e.shapes[s]];n.push(o)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Al[r.type]().fromJSON(r)),new Ec(n,e.options)}}const r0={generateTopUV:function(i,e,t,n,r){const s=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[r*3],u=e[r*3+1];return[new ee(s,a),new ee(o,l),new ee(c,u)]},generateSideWallUV:function(i,e,t,n,r,s){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[r*3],f=e[r*3+1],p=e[r*3+2],_=e[s*3],v=e[s*3+1],m=e[s*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new ee(a,1-l),new ee(c,1-h),new ee(d,1-p),new ee(_,1-m)]:[new ee(o,1-l),new ee(u,1-h),new ee(f,1-p),new ee(v,1-m)]}};function s0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){const s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Sc extends kc{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Sc(e.radius,e.detail)}}class Oa extends sn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,u=l+1,h=e/o,d=t/l,f=[],p=[],_=[],v=[];for(let m=0;m<u;m++){const M=m*d-a;for(let x=0;x<c;x++){const g=x*h-s;p.push(g,-M,0),_.push(0,0,1),v.push(x/o),v.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){const x=M+c*m,g=M+c*(m+1),N=M+1+c*(m+1),T=M+1+c*m;f.push(x,g,T),f.push(g,N,T)}this.setIndex(f),this.setAttribute("position",new kt(p,3)),this.setAttribute("normal",new kt(_,3)),this.setAttribute("uv",new kt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oa(e.width,e.height,e.widthSegments,e.heightSegments)}}class a0 extends Ut{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Cl extends Hr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fc,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class o0 extends Hr{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fc,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class l0 extends Hr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class c0 extends Hr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class wc extends Ct{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class u0 extends wc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const So=new ct,Eu=new D,Su=new D;class xd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _c,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Eu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Eu),Su.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Su),t.updateMatrixWorld(),So.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(So),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(So)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const wu=new ct,is=new D,wo=new D;class h0 extends xd{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ee(4,2),this._viewportCount=6,this._viewports=[new lt(2,1,1,1),new lt(0,1,1,1),new lt(3,1,1,1),new lt(1,1,1,1),new lt(3,0,1,1),new lt(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),is.setFromMatrixPosition(e.matrixWorld),n.position.copy(is),wo.copy(n.position),wo.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(wo),n.updateMatrixWorld(),r.makeTranslation(-is.x,-is.y,-is.z),wu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wu)}}class d0 extends wc{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new h0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Tc extends od{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class f0 extends xd{constructor(){super(new Tc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class p0 extends wc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new f0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class m0 extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class v0{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Tu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Tu();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Tu(){return performance.now()}class Pu{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=We(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(We(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class _0 extends nr{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function Au(i,e,t,n){const r=g0(n);switch(t){case jh:return i*e;case $h:return i*e;case Xh:return i*e*2;case qh:return i*e/r.components*r.byteLength;case uc:return i*e/r.components*r.byteLength;case Yh:return i*e*2/r.components*r.byteLength;case hc:return i*e*2/r.components*r.byteLength;case Wh:return i*e*3/r.components*r.byteLength;case dn:return i*e*4/r.components*r.byteLength;case dc:return i*e*4/r.components*r.byteLength;case _a:case ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xa:case ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case il:case sl:return Math.max(i,16)*Math.max(e,8)/4;case nl:case rl:return Math.max(i,8)*Math.max(e,8)/2;case al:case ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ll:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ul:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case hl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case dl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case fl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case pl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ml:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case vl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case _l:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case gl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case xl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case yl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case bl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ml:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ba:case kl:case El:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Zh:case Sl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case wl:case Tl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function g0(i){switch(i){case Cn:case Vh:return{byteLength:1,components:1};case ws:case Hh:case Ti:return{byteLength:2,components:1};case lc:case cc:return{byteLength:2,components:4};case Zi:case oc:case Jn:return{byteLength:4,components:1};case Gh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:sc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=sc);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function yd(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function x0(i){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<h.length;f++){const p=h[d],_=h[f];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++d,h[d]=_)}h.length=d+1;for(let f=0,p=h.length;f<p;f++){const _=h[f];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var y0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,b0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,M0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,k0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,E0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,S0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,w0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,T0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,P0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,A0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,N0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,R0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,D0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,C0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,L0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,O0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,B0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,V0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,H0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,G0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,j0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,W0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,$0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,X0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,q0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Y0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Z0="gl_FragColor = linearToOutputTexel( gl_FragColor );",K0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,J0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Q0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ev=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,tv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,iv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,av=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ov=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,uv=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,dv=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,fv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pv=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vv=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_v=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,gv=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,xv=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,yv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,bv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ev=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Av=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fv=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,zv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Iv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Uv=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ov=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Hv=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Gv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$v=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qv=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Yv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,e_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,t_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,n_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,i_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,r_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,s_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,a_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,o_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,l_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,c_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,u_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,h_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,d_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,f_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,p_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,m_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,v_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,__=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,g_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const x_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,y_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,w_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,T_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,P_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,A_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,N_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,D_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,C_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,L_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,F_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,z_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,I_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,U_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,O_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,B_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,V_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,H_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,G_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,j_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,W_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,X_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,q_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Y_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Z_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,K_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,J_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,je={alphahash_fragment:y0,alphahash_pars_fragment:b0,alphamap_fragment:M0,alphamap_pars_fragment:k0,alphatest_fragment:E0,alphatest_pars_fragment:S0,aomap_fragment:w0,aomap_pars_fragment:T0,batching_pars_vertex:P0,batching_vertex:A0,begin_vertex:N0,beginnormal_vertex:R0,bsdfs:D0,iridescence_fragment:C0,bumpmap_pars_fragment:L0,clipping_planes_fragment:F0,clipping_planes_pars_fragment:z0,clipping_planes_pars_vertex:I0,clipping_planes_vertex:U0,color_fragment:O0,color_pars_fragment:B0,color_pars_vertex:V0,color_vertex:H0,common:G0,cube_uv_reflection_fragment:j0,defaultnormal_vertex:W0,displacementmap_pars_vertex:$0,displacementmap_vertex:X0,emissivemap_fragment:q0,emissivemap_pars_fragment:Y0,colorspace_fragment:Z0,colorspace_pars_fragment:K0,envmap_fragment:J0,envmap_common_pars_fragment:Q0,envmap_pars_fragment:ev,envmap_pars_vertex:tv,envmap_physical_pars_fragment:dv,envmap_vertex:nv,fog_vertex:iv,fog_pars_vertex:rv,fog_fragment:sv,fog_pars_fragment:av,gradientmap_pars_fragment:ov,lightmap_pars_fragment:lv,lights_lambert_fragment:cv,lights_lambert_pars_fragment:uv,lights_pars_begin:hv,lights_toon_fragment:fv,lights_toon_pars_fragment:pv,lights_phong_fragment:mv,lights_phong_pars_fragment:vv,lights_physical_fragment:_v,lights_physical_pars_fragment:gv,lights_fragment_begin:xv,lights_fragment_maps:yv,lights_fragment_end:bv,logdepthbuf_fragment:Mv,logdepthbuf_pars_fragment:kv,logdepthbuf_pars_vertex:Ev,logdepthbuf_vertex:Sv,map_fragment:wv,map_pars_fragment:Tv,map_particle_fragment:Pv,map_particle_pars_fragment:Av,metalnessmap_fragment:Nv,metalnessmap_pars_fragment:Rv,morphinstance_vertex:Dv,morphcolor_vertex:Cv,morphnormal_vertex:Lv,morphtarget_pars_vertex:Fv,morphtarget_vertex:zv,normal_fragment_begin:Iv,normal_fragment_maps:Uv,normal_pars_fragment:Ov,normal_pars_vertex:Bv,normal_vertex:Vv,normalmap_pars_fragment:Hv,clearcoat_normal_fragment_begin:Gv,clearcoat_normal_fragment_maps:jv,clearcoat_pars_fragment:Wv,iridescence_pars_fragment:$v,opaque_fragment:Xv,packing:qv,premultiplied_alpha_fragment:Yv,project_vertex:Zv,dithering_fragment:Kv,dithering_pars_fragment:Jv,roughnessmap_fragment:Qv,roughnessmap_pars_fragment:e_,shadowmap_pars_fragment:t_,shadowmap_pars_vertex:n_,shadowmap_vertex:i_,shadowmask_pars_fragment:r_,skinbase_vertex:s_,skinning_pars_vertex:a_,skinning_vertex:o_,skinnormal_vertex:l_,specularmap_fragment:c_,specularmap_pars_fragment:u_,tonemapping_fragment:h_,tonemapping_pars_fragment:d_,transmission_fragment:f_,transmission_pars_fragment:p_,uv_pars_fragment:m_,uv_pars_vertex:v_,uv_vertex:__,worldpos_vertex:g_,background_vert:x_,background_frag:y_,backgroundCube_vert:b_,backgroundCube_frag:M_,cube_vert:k_,cube_frag:E_,depth_vert:S_,depth_frag:w_,distanceRGBA_vert:T_,distanceRGBA_frag:P_,equirect_vert:A_,equirect_frag:N_,linedashed_vert:R_,linedashed_frag:D_,meshbasic_vert:C_,meshbasic_frag:L_,meshlambert_vert:F_,meshlambert_frag:z_,meshmatcap_vert:I_,meshmatcap_frag:U_,meshnormal_vert:O_,meshnormal_frag:B_,meshphong_vert:V_,meshphong_frag:H_,meshphysical_vert:G_,meshphysical_frag:j_,meshtoon_vert:W_,meshtoon_frag:$_,points_vert:X_,points_frag:q_,shadow_vert:Y_,shadow_frag:Z_,sprite_vert:K_,sprite_frag:J_},he={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},Pn={basic:{uniforms:Vt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Vt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new $e(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Vt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Vt([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Vt([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new $e(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Vt([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Vt([he.points,he.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Vt([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Vt([he.common,he.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Vt([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Vt([he.sprite,he.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:Vt([he.common,he.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:Vt([he.lights,he.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Pn.physical={uniforms:Vt([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const sa={r:0,b:0,g:0},Ii=new Fn,Q_=new ct;function eg(i,e,t,n,r,s,a){const o=new $e(0);let l=s===!0?0:1,c,u,h=null,d=0,f=null;function p(x){let g=x.isScene===!0?x.background:null;return g&&g.isTexture&&(g=(x.backgroundBlurriness>0?t:e).get(g)),g}function _(x){let g=!1;const N=p(x);N===null?m(o,l):N&&N.isColor&&(m(N,1),g=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||g)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(x,g){const N=p(g);N&&(N.isCubeTexture||N.mapping===Ia)?(u===void 0&&(u=new dt(new Gr(1,1,1),new Ut({name:"BackgroundCubeMaterial",uniforms:Ur(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Ii.copy(g.backgroundRotation),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),u.material.uniforms.envMap.value=N,u.material.uniforms.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Q_.makeRotationFromEuler(Ii)),u.material.toneMapped=Je.getTransfer(N.colorSpace)!==st,(h!==N||d!==N.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=N,d=N.version,f=i.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):N&&N.isTexture&&(c===void 0&&(c=new dt(new Oa(2,2),new Ut({name:"BackgroundMaterial",uniforms:Ur(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=N,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.toneMapped=Je.getTransfer(N.colorSpace)!==st,N.matrixAutoUpdate===!0&&N.updateMatrix(),c.material.uniforms.uvTransform.value.copy(N.matrix),(h!==N||d!==N.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=N,d=N.version,f=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function m(x,g){x.getRGB(sa,ad(i)),n.buffers.color.setClear(sa.r,sa.g,sa.b,g,a)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(x,g=1){o.set(x),l=g,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,m(o,l)},render:_,addToRenderList:v,dispose:M}}function tg(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null);let s=r,a=!1;function o(y,P,I,z,V){let q=!1;const H=h(z,I,P);s!==H&&(s=H,c(s.object)),q=f(y,z,I,V),q&&p(y,z,I,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,g(y,P,I,z),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function u(y){return i.deleteVertexArray(y)}function h(y,P,I){const z=I.wireframe===!0;let V=n[y.id];V===void 0&&(V={},n[y.id]=V);let q=V[P.id];q===void 0&&(q={},V[P.id]=q);let H=q[z];return H===void 0&&(H=d(l()),q[z]=H),H}function d(y){const P=[],I=[],z=[];for(let V=0;V<t;V++)P[V]=0,I[V]=0,z[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:I,attributeDivisors:z,object:y,attributes:{},index:null}}function f(y,P,I,z){const V=s.attributes,q=P.attributes;let H=0;const te=I.getAttributes();for(const G in te)if(te[G].location>=0){const ue=V[G];let me=q[G];if(me===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(me=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(me=y.instanceColor)),ue===void 0||ue.attribute!==me||me&&ue.data!==me.data)return!0;H++}return s.attributesNum!==H||s.index!==z}function p(y,P,I,z){const V={},q=P.attributes;let H=0;const te=I.getAttributes();for(const G in te)if(te[G].location>=0){let ue=q[G];ue===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(ue=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(ue=y.instanceColor));const me={};me.attribute=ue,ue&&ue.data&&(me.data=ue.data),V[G]=me,H++}s.attributes=V,s.attributesNum=H,s.index=z}function _(){const y=s.newAttributes;for(let P=0,I=y.length;P<I;P++)y[P]=0}function v(y){m(y,0)}function m(y,P){const I=s.newAttributes,z=s.enabledAttributes,V=s.attributeDivisors;I[y]=1,z[y]===0&&(i.enableVertexAttribArray(y),z[y]=1),V[y]!==P&&(i.vertexAttribDivisor(y,P),V[y]=P)}function M(){const y=s.newAttributes,P=s.enabledAttributes;for(let I=0,z=P.length;I<z;I++)P[I]!==y[I]&&(i.disableVertexAttribArray(I),P[I]=0)}function x(y,P,I,z,V,q,H){H===!0?i.vertexAttribIPointer(y,P,I,V,q):i.vertexAttribPointer(y,P,I,z,V,q)}function g(y,P,I,z){_();const V=z.attributes,q=I.getAttributes(),H=P.defaultAttributeValues;for(const te in q){const G=q[te];if(G.location>=0){let ne=V[te];if(ne===void 0&&(te==="instanceMatrix"&&y.instanceMatrix&&(ne=y.instanceMatrix),te==="instanceColor"&&y.instanceColor&&(ne=y.instanceColor)),ne!==void 0){const ue=ne.normalized,me=ne.itemSize,Le=e.get(ne);if(Le===void 0)continue;const Ye=Le.buffer,X=Le.type,re=Le.bytesPerElement,xe=X===i.INT||X===i.UNSIGNED_INT||ne.gpuType===oc;if(ne.isInterleavedBufferAttribute){const se=ne.data,Ee=se.stride,Ae=ne.offset;if(se.isInstancedInterleavedBuffer){for(let Te=0;Te<G.locationSize;Te++)m(G.location+Te,se.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Te=0;Te<G.locationSize;Te++)v(G.location+Te);i.bindBuffer(i.ARRAY_BUFFER,Ye);for(let Te=0;Te<G.locationSize;Te++)x(G.location+Te,me/G.locationSize,X,ue,Ee*re,(Ae+me/G.locationSize*Te)*re,xe)}else{if(ne.isInstancedBufferAttribute){for(let se=0;se<G.locationSize;se++)m(G.location+se,ne.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let se=0;se<G.locationSize;se++)v(G.location+se);i.bindBuffer(i.ARRAY_BUFFER,Ye);for(let se=0;se<G.locationSize;se++)x(G.location+se,me/G.locationSize,X,ue,me*re,me/G.locationSize*se*re,xe)}}else if(H!==void 0){const ue=H[te];if(ue!==void 0)switch(ue.length){case 2:i.vertexAttrib2fv(G.location,ue);break;case 3:i.vertexAttrib3fv(G.location,ue);break;case 4:i.vertexAttrib4fv(G.location,ue);break;default:i.vertexAttrib1fv(G.location,ue)}}}}M()}function N(){R();for(const y in n){const P=n[y];for(const I in P){const z=P[I];for(const V in z)u(z[V].object),delete z[V];delete P[I]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;const P=n[y.id];for(const I in P){const z=P[I];for(const V in z)u(z[V].object),delete z[V];delete P[I]}delete n[y.id]}function A(y){for(const P in n){const I=n[P];if(I[y.id]===void 0)continue;const z=I[y.id];for(const V in z)u(z[V].object),delete z[V];delete I[y.id]}}function R(){k(),a=!0,s!==r&&(s=r,c(s.object))}function k(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:R,resetDefaultState:k,dispose:N,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:v,disableUnusedAttributes:M}}function ng(i,e,t){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function a(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function o(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let p=0;p<h;p++)f+=u[p];t.update(f,n,1)}function l(c,u,h,d){if(h===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)a(c[p],u[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let p=0;for(let _=0;_<h;_++)p+=u[_]*d[_];t.update(p,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function ig(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(A){return!(A!==dn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const R=A===Ti&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Cn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Jn&&!R)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),g=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=p>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:v,maxAttributes:m,maxVertexUniforms:M,maxVaryings:x,maxFragmentUniforms:g,vertexTextures:N,maxSamples:T}}function rg(i){const e=this;let t=null,n=0,r=!1,s=!1;const a=new _i,o=new Ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||r;return r=d,n=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){const p=h.clippingPlanes,_=h.clipIntersection,v=h.clipShadows,m=i.get(h);if(!r||p===null||p.length===0||s&&!v)s?u(null):c();else{const M=s?0:n,x=M*4;let g=m.clippingState||null;l.value=g,g=u(p,d,x,f);for(let N=0;N!==x;++N)g[N]=t[N];m.clippingState=g,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,p){const _=h!==null?h.length:0;let v=null;if(_!==0){if(v=l.value,p!==!0||v===null){const m=f+_*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(v===null||v.length<m)&&(v=new Float32Array(m));for(let x=0,g=f;x!==_;++x,g+=4)a.copy(h[x]).applyMatrix4(M,o),a.normal.toArray(v,g),v[g+3]=a.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,v}}function sg(i){let e=new WeakMap;function t(a,o){return o===Qo?a.mapping=Fr:o===el&&(a.mapping=zr),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Qo||o===el)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Sm(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const Sr=4,Nu=[.125,.215,.35,.446,.526,.582],Bi=20,To=new Tc,Ru=new $e;let Po=null,Ao=0,No=0,Ro=!1;const Oi=(1+Math.sqrt(5))/2,_r=1/Oi,Du=[new D(-Oi,_r,0),new D(Oi,_r,0),new D(-_r,0,Oi),new D(_r,0,Oi),new D(0,Oi,-_r),new D(0,Oi,_r),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class Ll{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Po=this._renderer.getRenderTarget(),Ao=this._renderer.getActiveCubeFace(),No=this._renderer.getActiveMipmapLevel(),Ro=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Po,Ao,No),this._renderer.xr.enabled=Ro,e.scissorTest=!1,aa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Fr||e.mapping===zr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Po=this._renderer.getRenderTarget(),Ao=this._renderer.getActiveCubeFace(),No=this._renderer.getActiveMipmapLevel(),Ro=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Nn,minFilter:Nn,generateMipmaps:!1,type:Ti,format:dn,colorSpace:Ir,depthBuffer:!1},r=Cu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cu(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ag(s)),this._blurMaterial=og(s,e,t)}return r}_compileMaterial(e){const t=new dt(this._lodPlanes[0],e);this._renderer.compile(t,To)}_sceneToCubeUV(e,t,n,r){const o=new tn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Ru),u.toneMapping=ki,u.autoClear=!1;const f=new mc({name:"PMREM.Background",side:Wt,depthWrite:!1,depthTest:!1}),p=new dt(new Gr,f);let _=!1;const v=e.background;v?v.isColor&&(f.color.copy(v),e.background=null,_=!0):(f.color.copy(Ru),_=!0);for(let m=0;m<6;m++){const M=m%3;M===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):M===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));const x=this._cubeSize;aa(r,M*x,m>2?x:0,x,x),u.setRenderTarget(r),_&&u.render(p,o),u.render(e,o)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=v}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===Fr||e.mapping===zr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lu());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new dt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;aa(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,To)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Du[(r-s-1)%Du.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new dt(this._lodPlanes[r],c),d=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Bi-1),_=s/p,v=isFinite(s)?1+Math.floor(u*_):Bi;v>Bi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${Bi}`);const m=[];let M=0;for(let A=0;A<Bi;++A){const R=A/_,k=Math.exp(-R*R/2);m.push(k),A===0?M+=k:A<v&&(M+=2*k)}for(let A=0;A<m.length;A++)m[A]=m[A]/M;d.envMap.value=e.texture,d.samples.value=v,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:x}=this;d.dTheta.value=p,d.mipInt.value=x-n;const g=this._sizeLods[r],N=3*g*(r>x-Sr?r-x+Sr:0),T=4*(this._cubeSize-g);aa(t,N,T,3*g,2*g),l.setRenderTarget(t),l.render(h,To)}}function ag(i){const e=[],t=[],n=[];let r=i;const s=i-Sr+1+Nu.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let l=1/o;a>i-Sr?l=Nu[a-i+Sr-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,p=6,_=3,v=2,m=1,M=new Float32Array(_*p*f),x=new Float32Array(v*p*f),g=new Float32Array(m*p*f);for(let T=0;T<f;T++){const A=T%3*2/3-1,R=T>2?0:-1,k=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];M.set(k,_*p*T),x.set(d,v*p*T);const y=[T,T,T,T,T,T];g.set(y,m*p*T)}const N=new sn;N.setAttribute("position",new Dn(M,_)),N.setAttribute("uv",new Dn(x,v)),N.setAttribute("faceIndex",new Dn(g,m)),e.push(N),r>Sr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Cu(i,e,t){const n=new Ln(i,e,t);return n.texture.mapping=Ia,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function aa(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function og(i,e,t){const n=new Float32Array(Bi),r=new D(0,1,0);return new Ut({name:"SphericalGaussianBlur",defines:{n:Bi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Dt,depthTest:!1,depthWrite:!1})}function Lu(){return new Ut({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Dt,depthTest:!1,depthWrite:!1})}function Fu(){return new Ut({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Dt,depthTest:!1,depthWrite:!1})}function Pc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function lg(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Qo||l===el,u=l===Fr||l===zr;if(c||u){let h=e.get(o);const d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Ll(i)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const f=o.image;return c&&f&&f.height>0||u&&f&&r(f)?(t===null&&(t=new Ll(i)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function r(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function cg(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&br("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function ug(i,e,t,n){const r={},s=new WeakMap;function a(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const p in d.attributes)e.remove(d.attributes[p]);d.removeEventListener("dispose",a),delete r[d.id];const f=s.get(d);f&&(e.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,t.memory.geometries++),d}function l(h){const d=h.attributes;for(const f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(h){const d=[],f=h.index,p=h.attributes.position;let _=0;if(f!==null){const M=f.array;_=f.version;for(let x=0,g=M.length;x<g;x+=3){const N=M[x+0],T=M[x+1],A=M[x+2];d.push(N,T,T,A,A,N)}}else if(p!==void 0){const M=p.array;_=p.version;for(let x=0,g=M.length/3-1;x<g;x+=3){const N=x+0,T=x+1,A=x+2;d.push(N,T,T,A,A,N)}}else return;const v=new(Jh(d)?sd:rd)(d,1);v.version=_;const m=s.get(h);m&&e.remove(m),s.set(h,v)}function u(h){const d=s.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function hg(i,e,t){let n;function r(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,s,d*a),t.update(f,n,1)}function c(d,f,p){p!==0&&(i.drawElementsInstanced(n,f,s,d*a,p),t.update(f,n,p))}function u(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,p);let v=0;for(let m=0;m<p;m++)v+=f[m];t.update(v,n,1)}function h(d,f,p,_){if(p===0)return;const v=e.get("WEBGL_multi_draw");if(v===null)for(let m=0;m<d.length;m++)c(d[m]/a,f[m],_[m]);else{v.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,_,0,p);let m=0;for(let M=0;M<p;M++)m+=f[M]*_[M];t.update(m,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function dg(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function fg(i,e,t){const n=new WeakMap,r=new lt;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(o);if(d===void 0||d.count!==h){let k=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",k)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let x=0;f===!0&&(x=1),p===!0&&(x=2),_===!0&&(x=3);let g=o.attributes.position.count*x,N=1;g>e.maxTextureSize&&(N=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);const T=new Float32Array(g*N*4*h),A=new ed(T,g,N,h);A.type=Jn,A.needsUpdate=!0;const R=x*4;for(let y=0;y<h;y++){const P=v[y],I=m[y],z=M[y],V=g*N*4*y;for(let q=0;q<P.count;q++){const H=q*R;f===!0&&(r.fromBufferAttribute(P,q),T[V+H+0]=r.x,T[V+H+1]=r.y,T[V+H+2]=r.z,T[V+H+3]=0),p===!0&&(r.fromBufferAttribute(I,q),T[V+H+4]=r.x,T[V+H+5]=r.y,T[V+H+6]=r.z,T[V+H+7]=0),_===!0&&(r.fromBufferAttribute(z,q),T[V+H+8]=r.x,T[V+H+9]=r.y,T[V+H+10]=r.z,T[V+H+11]=z.itemSize===4?r.w:1)}}d={count:h,texture:A,size:new ee(g,N)},n.set(o,d),o.addEventListener("dispose",k)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];const p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function pg(i,e,t,n){let r=new WeakMap;function s(l){const c=n.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return h}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}const bd=new Xt,zu=new gc(1,1),Md=new ed,kd=new um,Ed=new ld,Iu=[],Uu=[],Ou=new Float32Array(16),Bu=new Float32Array(9),Vu=new Float32Array(4);function jr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=Iu[r];if(s===void 0&&(s=new Float32Array(r),Iu[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Pt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function At(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ba(i,e){let t=Uu[e];t===void 0&&(t=new Int32Array(e),Uu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function mg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function vg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2fv(this.addr,e),At(t,e)}}function _g(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pt(t,e))return;i.uniform3fv(this.addr,e),At(t,e)}}function gg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4fv(this.addr,e),At(t,e)}}function xg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),At(t,e)}else{if(Pt(t,n))return;Vu.set(n),i.uniformMatrix2fv(this.addr,!1,Vu),At(t,n)}}function yg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),At(t,e)}else{if(Pt(t,n))return;Bu.set(n),i.uniformMatrix3fv(this.addr,!1,Bu),At(t,n)}}function bg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),At(t,e)}else{if(Pt(t,n))return;Ou.set(n),i.uniformMatrix4fv(this.addr,!1,Ou),At(t,n)}}function Mg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function kg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2iv(this.addr,e),At(t,e)}}function Eg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;i.uniform3iv(this.addr,e),At(t,e)}}function Sg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4iv(this.addr,e),At(t,e)}}function wg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Tg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2uiv(this.addr,e),At(t,e)}}function Pg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;i.uniform3uiv(this.addr,e),At(t,e)}}function Ag(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4uiv(this.addr,e),At(t,e)}}function Ng(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(zu.compareFunction=Kh,s=zu):s=bd,t.setTexture2D(e||s,r)}function Rg(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||kd,r)}function Dg(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Ed,r)}function Cg(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Md,r)}function Lg(i){switch(i){case 5126:return mg;case 35664:return vg;case 35665:return _g;case 35666:return gg;case 35674:return xg;case 35675:return yg;case 35676:return bg;case 5124:case 35670:return Mg;case 35667:case 35671:return kg;case 35668:case 35672:return Eg;case 35669:case 35673:return Sg;case 5125:return wg;case 36294:return Tg;case 36295:return Pg;case 36296:return Ag;case 35678:case 36198:case 36298:case 36306:case 35682:return Ng;case 35679:case 36299:case 36307:return Rg;case 35680:case 36300:case 36308:case 36293:return Dg;case 36289:case 36303:case 36311:case 36292:return Cg}}function Fg(i,e){i.uniform1fv(this.addr,e)}function zg(i,e){const t=jr(e,this.size,2);i.uniform2fv(this.addr,t)}function Ig(i,e){const t=jr(e,this.size,3);i.uniform3fv(this.addr,t)}function Ug(i,e){const t=jr(e,this.size,4);i.uniform4fv(this.addr,t)}function Og(i,e){const t=jr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Bg(i,e){const t=jr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Vg(i,e){const t=jr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Hg(i,e){i.uniform1iv(this.addr,e)}function Gg(i,e){i.uniform2iv(this.addr,e)}function jg(i,e){i.uniform3iv(this.addr,e)}function Wg(i,e){i.uniform4iv(this.addr,e)}function $g(i,e){i.uniform1uiv(this.addr,e)}function Xg(i,e){i.uniform2uiv(this.addr,e)}function qg(i,e){i.uniform3uiv(this.addr,e)}function Yg(i,e){i.uniform4uiv(this.addr,e)}function Zg(i,e,t){const n=this.cache,r=e.length,s=Ba(t,r);Pt(n,s)||(i.uniform1iv(this.addr,s),At(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||bd,s[a])}function Kg(i,e,t){const n=this.cache,r=e.length,s=Ba(t,r);Pt(n,s)||(i.uniform1iv(this.addr,s),At(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||kd,s[a])}function Jg(i,e,t){const n=this.cache,r=e.length,s=Ba(t,r);Pt(n,s)||(i.uniform1iv(this.addr,s),At(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Ed,s[a])}function Qg(i,e,t){const n=this.cache,r=e.length,s=Ba(t,r);Pt(n,s)||(i.uniform1iv(this.addr,s),At(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Md,s[a])}function ex(i){switch(i){case 5126:return Fg;case 35664:return zg;case 35665:return Ig;case 35666:return Ug;case 35674:return Og;case 35675:return Bg;case 35676:return Vg;case 5124:case 35670:return Hg;case 35667:case 35671:return Gg;case 35668:case 35672:return jg;case 35669:case 35673:return Wg;case 5125:return $g;case 36294:return Xg;case 36295:return qg;case 36296:return Yg;case 35678:case 36198:case 36298:case 36306:case 35682:return Zg;case 35679:case 36299:case 36307:return Kg;case 35680:case 36300:case 36308:case 36293:return Jg;case 36289:case 36303:case 36311:case 36292:return Qg}}class tx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Lg(t.type)}}class nx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ex(t.type)}}class ix{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],n)}}}const Do=/(\w+)(\])?(\[|\.)?/g;function Hu(i,e){i.seq.push(e),i.map[e.id]=e}function rx(i,e,t){const n=i.name,r=n.length;for(Do.lastIndex=0;;){const s=Do.exec(n),a=Do.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Hu(t,c===void 0?new tx(o,i,e):new nx(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new ix(o),Hu(t,h)),t=h}}}class ka{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);rx(s,a,this)}}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&n.push(a)}return n}}function Gu(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const sx=37297;let ax=0;function ox(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const ju=new Ge;function lx(i){Je._getMatrix(ju,Je.workingColorSpace,i);const e=`mat3( ${ju.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(i)){case Pa:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Wu(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+ox(i.getShaderSource(e),a)}else return r}function cx(i,e){const t=lx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ux(i,e){let t;switch(e){case Fh:t="Linear";break;case zh:t="Reinhard";break;case Ih:t="Cineon";break;case Uh:t="ACESFilmic";break;case Oh:t="AgX";break;case ac:t="Neutral";break;case Vp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const oa=new D;function hx(){Je.getLuminanceCoefficients(oa);const i=oa.x.toFixed(4),e=oa.y.toFixed(4),t=oa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cs).join(`
`)}function fx(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function px(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function cs(i){return i!==""}function $u(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Xu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const mx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fl(i){return i.replace(mx,_x)}const vx=new Map;function _x(i,e){let t=je[e];if(t===void 0){const n=vx.get(e);if(n!==void 0)t=je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Fl(t)}const gx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qu(i){return i.replace(gx,xx)}function xx(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Yu(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function yx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Rh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Dh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===$n&&(e="SHADOWMAP_TYPE_VSM"),e}function bx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Fr:case zr:e="ENVMAP_TYPE_CUBE";break;case Ia:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Mx(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case zr:e="ENVMAP_MODE_REFRACTION";break}return e}function kx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Lh:e="ENVMAP_BLENDING_MULTIPLY";break;case Op:e="ENVMAP_BLENDING_MIX";break;case Bp:e="ENVMAP_BLENDING_ADD";break}return e}function Ex(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Sx(i,e,t,n){const r=i.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=yx(t),c=bx(t),u=Mx(t),h=kx(t),d=Ex(t),f=dx(t),p=fx(s),_=r.createProgram();let v,m,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(cs).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(cs).join(`
`),m.length>0&&(m+=`
`)):(v=[Yu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cs).join(`
`),m=[Yu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ki?"#define TONE_MAPPING":"",t.toneMapping!==ki?je.tonemapping_pars_fragment:"",t.toneMapping!==ki?ux("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,cx("linearToOutputTexel",t.outputColorSpace),hx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(cs).join(`
`)),a=Fl(a),a=$u(a,t),a=Xu(a,t),o=Fl(o),o=$u(o,t),o=Xu(o,t),a=qu(a),o=qu(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=M+v+a,g=M+m+o,N=Gu(r,r.VERTEX_SHADER,x),T=Gu(r,r.FRAGMENT_SHADER,g);r.attachShader(_,N),r.attachShader(_,T),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function A(P){if(i.debug.checkShaderErrors){const I=r.getProgramInfoLog(_).trim(),z=r.getShaderInfoLog(N).trim(),V=r.getShaderInfoLog(T).trim();let q=!0,H=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,N,T);else{const te=Wu(r,N,"vertex"),G=Wu(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+I+`
`+te+`
`+G)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(z===""||V==="")&&(H=!1);H&&(P.diagnostics={runnable:q,programLog:I,vertexShader:{log:z,prefix:v},fragmentShader:{log:V,prefix:m}})}r.deleteShader(N),r.deleteShader(T),R=new ka(r,_),k=px(r,_)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let k;this.getAttributes=function(){return k===void 0&&A(this),k};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(_,sx)),y},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ax++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=N,this.fragmentShader=T,this}let wx=0;class Tx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Px(e),t.set(e,n)),n}}class Px{constructor(e){this.id=wx++,this.code=e,this.usedTimes=0}}function Ax(i,e,t,n,r,s,a){const o=new nd,l=new Tx,c=new Set,u=[],h=r.logarithmicDepthBuffer,d=r.vertexTextures;let f=r.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(k){return c.add(k),k===0?"uv":`uv${k}`}function v(k,y,P,I,z){const V=I.fog,q=z.geometry,H=k.isMeshStandardMaterial?I.environment:null,te=(k.isMeshStandardMaterial?t:e).get(k.envMap||H),G=te&&te.mapping===Ia?te.image.height:null,ne=p[k.type];k.precision!==null&&(f=r.getMaxPrecision(k.precision),f!==k.precision&&console.warn("THREE.WebGLProgram.getParameters:",k.precision,"not supported, using",f,"instead."));const ue=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,me=ue!==void 0?ue.length:0;let Le=0;q.morphAttributes.position!==void 0&&(Le=1),q.morphAttributes.normal!==void 0&&(Le=2),q.morphAttributes.color!==void 0&&(Le=3);let Ye,X,re,xe;if(ne){const rt=Pn[ne];Ye=rt.vertexShader,X=rt.fragmentShader}else Ye=k.vertexShader,X=k.fragmentShader,l.update(k),re=l.getVertexShaderID(k),xe=l.getFragmentShaderID(k);const se=i.getRenderTarget(),Ee=i.state.buffers.depth.getReversed(),Ae=z.isInstancedMesh===!0,Te=z.isBatchedMesh===!0,Xe=!!k.map,Y=!!k.matcap,ae=!!te,w=!!k.aoMap,Se=!!k.lightMap,J=!!k.bumpMap,_e=!!k.normalMap,oe=!!k.displacementMap,Ne=!!k.emissiveMap,de=!!k.metalnessMap,S=!!k.roughnessMap,b=k.anisotropy>0,U=k.clearcoat>0,W=k.dispersion>0,K=k.iridescence>0,$=k.sheen>0,ke=k.transmission>0,le=b&&!!k.anisotropyMap,fe=U&&!!k.clearcoatMap,Ve=U&&!!k.clearcoatNormalMap,Q=U&&!!k.clearcoatRoughnessMap,ye=K&&!!k.iridescenceMap,De=K&&!!k.iridescenceThicknessMap,Fe=$&&!!k.sheenColorMap,be=$&&!!k.sheenRoughnessMap,qe=!!k.specularMap,ze=!!k.specularColorMap,Qe=!!k.specularIntensityMap,C=ke&&!!k.transmissionMap,ce=ke&&!!k.thicknessMap,j=!!k.gradientMap,Z=!!k.alphaMap,ge=k.alphaTest>0,ve=!!k.alphaHash,He=!!k.extensions;let bt=ki;k.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(bt=i.toneMapping);const Ft={shaderID:ne,shaderType:k.type,shaderName:k.name,vertexShader:Ye,fragmentShader:X,defines:k.defines,customVertexShaderID:re,customFragmentShaderID:xe,isRawShaderMaterial:k.isRawShaderMaterial===!0,glslVersion:k.glslVersion,precision:f,batching:Te,batchingColor:Te&&z._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&z.instanceColor!==null,instancingMorph:Ae&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:se===null?i.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Ir,alphaToCoverage:!!k.alphaToCoverage,map:Xe,matcap:Y,envMap:ae,envMapMode:ae&&te.mapping,envMapCubeUVHeight:G,aoMap:w,lightMap:Se,bumpMap:J,normalMap:_e,displacementMap:d&&oe,emissiveMap:Ne,normalMapObjectSpace:_e&&k.normalMapType===Wp,normalMapTangentSpace:_e&&k.normalMapType===fc,metalnessMap:de,roughnessMap:S,anisotropy:b,anisotropyMap:le,clearcoat:U,clearcoatMap:fe,clearcoatNormalMap:Ve,clearcoatRoughnessMap:Q,dispersion:W,iridescence:K,iridescenceMap:ye,iridescenceThicknessMap:De,sheen:$,sheenColorMap:Fe,sheenRoughnessMap:be,specularMap:qe,specularColorMap:ze,specularIntensityMap:Qe,transmission:ke,transmissionMap:C,thicknessMap:ce,gradientMap:j,opaque:k.transparent===!1&&k.blending===Ar&&k.alphaToCoverage===!1,alphaMap:Z,alphaTest:ge,alphaHash:ve,combine:k.combine,mapUv:Xe&&_(k.map.channel),aoMapUv:w&&_(k.aoMap.channel),lightMapUv:Se&&_(k.lightMap.channel),bumpMapUv:J&&_(k.bumpMap.channel),normalMapUv:_e&&_(k.normalMap.channel),displacementMapUv:oe&&_(k.displacementMap.channel),emissiveMapUv:Ne&&_(k.emissiveMap.channel),metalnessMapUv:de&&_(k.metalnessMap.channel),roughnessMapUv:S&&_(k.roughnessMap.channel),anisotropyMapUv:le&&_(k.anisotropyMap.channel),clearcoatMapUv:fe&&_(k.clearcoatMap.channel),clearcoatNormalMapUv:Ve&&_(k.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&_(k.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&_(k.iridescenceMap.channel),iridescenceThicknessMapUv:De&&_(k.iridescenceThicknessMap.channel),sheenColorMapUv:Fe&&_(k.sheenColorMap.channel),sheenRoughnessMapUv:be&&_(k.sheenRoughnessMap.channel),specularMapUv:qe&&_(k.specularMap.channel),specularColorMapUv:ze&&_(k.specularColorMap.channel),specularIntensityMapUv:Qe&&_(k.specularIntensityMap.channel),transmissionMapUv:C&&_(k.transmissionMap.channel),thicknessMapUv:ce&&_(k.thicknessMap.channel),alphaMapUv:Z&&_(k.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(_e||b),vertexColors:k.vertexColors,vertexAlphas:k.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!q.attributes.uv&&(Xe||Z),fog:!!V,useFog:k.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:k.flatShading===!0,sizeAttenuation:k.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Ee,skinning:z.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:Le,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:k.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:bt,decodeVideoTexture:Xe&&k.map.isVideoTexture===!0&&Je.getTransfer(k.map.colorSpace)===st,decodeVideoTextureEmissive:Ne&&k.emissiveMap.isVideoTexture===!0&&Je.getTransfer(k.emissiveMap.colorSpace)===st,premultipliedAlpha:k.premultipliedAlpha,doubleSided:k.side===Zn,flipSided:k.side===Wt,useDepthPacking:k.depthPacking>=0,depthPacking:k.depthPacking||0,index0AttributeName:k.index0AttributeName,extensionClipCullDistance:He&&k.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&k.extensions.multiDraw===!0||Te)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:k.customProgramCacheKey()};return Ft.vertexUv1s=c.has(1),Ft.vertexUv2s=c.has(2),Ft.vertexUv3s=c.has(3),c.clear(),Ft}function m(k){const y=[];if(k.shaderID?y.push(k.shaderID):(y.push(k.customVertexShaderID),y.push(k.customFragmentShaderID)),k.defines!==void 0)for(const P in k.defines)y.push(P),y.push(k.defines[P]);return k.isRawShaderMaterial===!1&&(M(y,k),x(y,k),y.push(i.outputColorSpace)),y.push(k.customProgramCacheKey),y.join()}function M(k,y){k.push(y.precision),k.push(y.outputColorSpace),k.push(y.envMapMode),k.push(y.envMapCubeUVHeight),k.push(y.mapUv),k.push(y.alphaMapUv),k.push(y.lightMapUv),k.push(y.aoMapUv),k.push(y.bumpMapUv),k.push(y.normalMapUv),k.push(y.displacementMapUv),k.push(y.emissiveMapUv),k.push(y.metalnessMapUv),k.push(y.roughnessMapUv),k.push(y.anisotropyMapUv),k.push(y.clearcoatMapUv),k.push(y.clearcoatNormalMapUv),k.push(y.clearcoatRoughnessMapUv),k.push(y.iridescenceMapUv),k.push(y.iridescenceThicknessMapUv),k.push(y.sheenColorMapUv),k.push(y.sheenRoughnessMapUv),k.push(y.specularMapUv),k.push(y.specularColorMapUv),k.push(y.specularIntensityMapUv),k.push(y.transmissionMapUv),k.push(y.thicknessMapUv),k.push(y.combine),k.push(y.fogExp2),k.push(y.sizeAttenuation),k.push(y.morphTargetsCount),k.push(y.morphAttributeCount),k.push(y.numDirLights),k.push(y.numPointLights),k.push(y.numSpotLights),k.push(y.numSpotLightMaps),k.push(y.numHemiLights),k.push(y.numRectAreaLights),k.push(y.numDirLightShadows),k.push(y.numPointLightShadows),k.push(y.numSpotLightShadows),k.push(y.numSpotLightShadowsWithMaps),k.push(y.numLightProbes),k.push(y.shadowMapType),k.push(y.toneMapping),k.push(y.numClippingPlanes),k.push(y.numClipIntersection),k.push(y.depthPacking)}function x(k,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),k.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),k.push(o.mask)}function g(k){const y=p[k.type];let P;if(y){const I=Pn[y];P=xi.clone(I.uniforms)}else P=k.uniforms;return P}function N(k,y){let P;for(let I=0,z=u.length;I<z;I++){const V=u[I];if(V.cacheKey===y){P=V,++P.usedTimes;break}}return P===void 0&&(P=new Sx(i,y,k,s),u.push(P)),P}function T(k){if(--k.usedTimes===0){const y=u.indexOf(k);u[y]=u[u.length-1],u.pop(),k.destroy()}}function A(k){l.remove(k)}function R(){l.dispose()}return{getParameters:v,getProgramCacheKey:m,getUniforms:g,acquireProgram:N,releaseProgram:T,releaseShaderCache:A,programs:u,dispose:R}}function Nx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Rx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Zu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ku(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(h,d,f,p,_,v){let m=i[e];return m===void 0?(m={id:h.id,object:h,geometry:d,material:f,groupOrder:p,renderOrder:h.renderOrder,z:_,group:v},i[e]=m):(m.id=h.id,m.object=h,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=h.renderOrder,m.z=_,m.group=v),e++,m}function o(h,d,f,p,_,v){const m=a(h,d,f,p,_,v);f.transmission>0?n.push(m):f.transparent===!0?r.push(m):t.push(m)}function l(h,d,f,p,_,v){const m=a(h,d,f,p,_,v);f.transmission>0?n.unshift(m):f.transparent===!0?r.unshift(m):t.unshift(m)}function c(h,d){t.length>1&&t.sort(h||Rx),n.length>1&&n.sort(d||Zu),r.length>1&&r.sort(d||Zu)}function u(){for(let h=e,d=i.length;h<d;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:u,sort:c}}function Dx(){let i=new WeakMap;function e(n,r){const s=i.get(n);let a;return s===void 0?(a=new Ku,i.set(n,[a])):r>=s.length?(a=new Ku,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Cx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new $e};break;case"SpotLight":t={position:new D,direction:new D,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function Lx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Fx=0;function zx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ix(i){const e=new Cx,t=Lx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const r=new D,s=new ct,a=new ct;function o(c){let u=0,h=0,d=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let f=0,p=0,_=0,v=0,m=0,M=0,x=0,g=0,N=0,T=0,A=0;c.sort(zx);for(let k=0,y=c.length;k<y;k++){const P=c[k],I=P.color,z=P.intensity,V=P.distance,q=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=I.r*z,h+=I.g*z,d+=I.b*z;else if(P.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(P.sh.coefficients[H],z);A++}else if(P.isDirectionalLight){const H=e.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const te=P.shadow,G=t.get(P);G.shadowIntensity=te.intensity,G.shadowBias=te.bias,G.shadowNormalBias=te.normalBias,G.shadowRadius=te.radius,G.shadowMapSize=te.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=q,n.directionalShadowMatrix[f]=P.shadow.matrix,M++}n.directional[f]=H,f++}else if(P.isSpotLight){const H=e.get(P);H.position.setFromMatrixPosition(P.matrixWorld),H.color.copy(I).multiplyScalar(z),H.distance=V,H.coneCos=Math.cos(P.angle),H.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),H.decay=P.decay,n.spot[_]=H;const te=P.shadow;if(P.map&&(n.spotLightMap[N]=P.map,N++,te.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[_]=te.matrix,P.castShadow){const G=t.get(P);G.shadowIntensity=te.intensity,G.shadowBias=te.bias,G.shadowNormalBias=te.normalBias,G.shadowRadius=te.radius,G.shadowMapSize=te.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=q,g++}_++}else if(P.isRectAreaLight){const H=e.get(P);H.color.copy(I).multiplyScalar(z),H.halfWidth.set(P.width*.5,0,0),H.halfHeight.set(0,P.height*.5,0),n.rectArea[v]=H,v++}else if(P.isPointLight){const H=e.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),H.distance=P.distance,H.decay=P.decay,P.castShadow){const te=P.shadow,G=t.get(P);G.shadowIntensity=te.intensity,G.shadowBias=te.bias,G.shadowNormalBias=te.normalBias,G.shadowRadius=te.radius,G.shadowMapSize=te.mapSize,G.shadowCameraNear=te.camera.near,G.shadowCameraFar=te.camera.far,n.pointShadow[p]=G,n.pointShadowMap[p]=q,n.pointShadowMatrix[p]=P.shadow.matrix,x++}n.point[p]=H,p++}else if(P.isHemisphereLight){const H=e.get(P);H.skyColor.copy(P.color).multiplyScalar(z),H.groundColor.copy(P.groundColor).multiplyScalar(z),n.hemi[m]=H,m++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=he.LTC_FLOAT_1,n.rectAreaLTC2=he.LTC_FLOAT_2):(n.rectAreaLTC1=he.LTC_HALF_1,n.rectAreaLTC2=he.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const R=n.hash;(R.directionalLength!==f||R.pointLength!==p||R.spotLength!==_||R.rectAreaLength!==v||R.hemiLength!==m||R.numDirectionalShadows!==M||R.numPointShadows!==x||R.numSpotShadows!==g||R.numSpotMaps!==N||R.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=v,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=g,n.spotShadowMap.length=g,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=g+N-T,n.spotLightMap.length=N,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,R.directionalLength=f,R.pointLength=p,R.spotLength=_,R.rectAreaLength=v,R.hemiLength=m,R.numDirectionalShadows=M,R.numPointShadows=x,R.numSpotShadows=g,R.numSpotMaps=N,R.numLightProbes=A,n.version=Fx++)}function l(c,u){let h=0,d=0,f=0,p=0,_=0;const v=u.matrixWorldInverse;for(let m=0,M=c.length;m<M;m++){const x=c[m];if(x.isDirectionalLight){const g=n.directional[h];g.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(v),h++}else if(x.isSpotLight){const g=n.spot[f];g.position.setFromMatrixPosition(x.matrixWorld),g.position.applyMatrix4(v),g.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(v),f++}else if(x.isRectAreaLight){const g=n.rectArea[p];g.position.setFromMatrixPosition(x.matrixWorld),g.position.applyMatrix4(v),a.identity(),s.copy(x.matrixWorld),s.premultiply(v),a.extractRotation(s),g.halfWidth.set(x.width*.5,0,0),g.halfHeight.set(0,x.height*.5,0),g.halfWidth.applyMatrix4(a),g.halfHeight.applyMatrix4(a),p++}else if(x.isPointLight){const g=n.point[d];g.position.setFromMatrixPosition(x.matrixWorld),g.position.applyMatrix4(v),d++}else if(x.isHemisphereLight){const g=n.hemi[_];g.direction.setFromMatrixPosition(x.matrixWorld),g.direction.transformDirection(v),_++}}}return{setup:o,setupView:l,state:n}}function Ju(i){const e=new Ix(i),t=[],n=[];function r(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Ux(i){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Ju(i),e.set(r,[o])):s>=a.length?(o=new Ju(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Ox=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Vx(i,e,t){let n=new _c;const r=new ee,s=new ee,a=new lt,o=new l0({depthPacking:jp}),l=new c0,c={},u=t.maxTextureSize,h={[wi]:Wt,[Wt]:wi,[Zn]:Zn},d=new Ut({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:Ox,fragmentShader:Bx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new sn;p.setAttribute("position",new Dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new dt(p,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rh;let m=this.type;this.render=function(T,A,R){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||T.length===0)return;const k=i.getRenderTarget(),y=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Dt),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const z=m!==$n&&this.type===$n,V=m===$n&&this.type!==$n;for(let q=0,H=T.length;q<H;q++){const te=T[q],G=te.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);const ne=G.getFrameExtents();if(r.multiply(ne),s.copy(G.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ne.x),r.x=s.x*ne.x,G.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ne.y),r.y=s.y*ne.y,G.mapSize.y=s.y)),G.map===null||z===!0||V===!0){const me=this.type!==$n?{minFilter:$t,magFilter:$t}:{};G.map!==null&&G.map.dispose(),G.map=new Ln(r.x,r.y,me),G.map.texture.name=te.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();const ue=G.getViewportCount();for(let me=0;me<ue;me++){const Le=G.getViewport(me);a.set(s.x*Le.x,s.y*Le.y,s.x*Le.z,s.y*Le.w),I.viewport(a),G.updateMatrices(te,me),n=G.getFrustum(),g(A,R,G.camera,te,this.type)}G.isPointLightShadow!==!0&&this.type===$n&&M(G,R),G.needsUpdate=!1}m=this.type,v.needsUpdate=!1,i.setRenderTarget(k,y,P)};function M(T,A){const R=e.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ln(r.x,r.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,R,d,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,R,f,_,null)}function x(T,A,R,k){let y=null;const P=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)y=P;else if(y=R.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const I=y.uuid,z=A.uuid;let V=c[I];V===void 0&&(V={},c[I]=V);let q=V[z];q===void 0&&(q=y.clone(),V[z]=q,A.addEventListener("dispose",N)),y=q}if(y.visible=A.visible,y.wireframe=A.wireframe,k===$n?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:h[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,R.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const I=i.properties.get(y);I.light=R}return y}function g(T,A,R,k,y){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===$n)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);const z=e.update(T),V=T.material;if(Array.isArray(V)){const q=z.groups;for(let H=0,te=q.length;H<te;H++){const G=q[H],ne=V[G.materialIndex];if(ne&&ne.visible){const ue=x(T,ne,k,y);T.onBeforeShadow(i,T,A,R,z,ue,G),i.renderBufferDirect(R,null,z,ue,T,G),T.onAfterShadow(i,T,A,R,z,ue,G)}}}else if(V.visible){const q=x(T,V,k,y);T.onBeforeShadow(i,T,A,R,z,q,null),i.renderBufferDirect(R,null,z,q,T,null),T.onAfterShadow(i,T,A,R,z,q,null)}}const I=T.children;for(let z=0,V=I.length;z<V;z++)g(I[z],A,R,k,y)}function N(T){T.target.removeEventListener("dispose",N);for(const R in c){const k=c[R],y=T.target.uuid;y in k&&(k[y].dispose(),delete k[y])}}}const Hx={[$o]:Xo,[qo]:Ko,[Yo]:Jo,[Lr]:Zo,[Xo]:$o,[Ko]:qo,[Jo]:Yo,[Zo]:Lr};function Gx(i,e){function t(){let C=!1;const ce=new lt;let j=null;const Z=new lt(0,0,0,0);return{setMask:function(ge){j!==ge&&!C&&(i.colorMask(ge,ge,ge,ge),j=ge)},setLocked:function(ge){C=ge},setClear:function(ge,ve,He,bt,Ft){Ft===!0&&(ge*=bt,ve*=bt,He*=bt),ce.set(ge,ve,He,bt),Z.equals(ce)===!1&&(i.clearColor(ge,ve,He,bt),Z.copy(ce))},reset:function(){C=!1,j=null,Z.set(-1,0,0,0)}}}function n(){let C=!1,ce=!1,j=null,Z=null,ge=null;return{setReversed:function(ve){if(ce!==ve){const He=e.get("EXT_clip_control");ce?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT);const bt=ge;ge=null,this.setClear(bt)}ce=ve},getReversed:function(){return ce},setTest:function(ve){ve?se(i.DEPTH_TEST):Ee(i.DEPTH_TEST)},setMask:function(ve){j!==ve&&!C&&(i.depthMask(ve),j=ve)},setFunc:function(ve){if(ce&&(ve=Hx[ve]),Z!==ve){switch(ve){case $o:i.depthFunc(i.NEVER);break;case Xo:i.depthFunc(i.ALWAYS);break;case qo:i.depthFunc(i.LESS);break;case Lr:i.depthFunc(i.LEQUAL);break;case Yo:i.depthFunc(i.EQUAL);break;case Zo:i.depthFunc(i.GEQUAL);break;case Ko:i.depthFunc(i.GREATER);break;case Jo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Z=ve}},setLocked:function(ve){C=ve},setClear:function(ve){ge!==ve&&(ce&&(ve=1-ve),i.clearDepth(ve),ge=ve)},reset:function(){C=!1,j=null,Z=null,ge=null,ce=!1}}}function r(){let C=!1,ce=null,j=null,Z=null,ge=null,ve=null,He=null,bt=null,Ft=null;return{setTest:function(rt){C||(rt?se(i.STENCIL_TEST):Ee(i.STENCIL_TEST))},setMask:function(rt){ce!==rt&&!C&&(i.stencilMask(rt),ce=rt)},setFunc:function(rt,mn,Bn){(j!==rt||Z!==mn||ge!==Bn)&&(i.stencilFunc(rt,mn,Bn),j=rt,Z=mn,ge=Bn)},setOp:function(rt,mn,Bn){(ve!==rt||He!==mn||bt!==Bn)&&(i.stencilOp(rt,mn,Bn),ve=rt,He=mn,bt=Bn)},setLocked:function(rt){C=rt},setClear:function(rt){Ft!==rt&&(i.clearStencil(rt),Ft=rt)},reset:function(){C=!1,ce=null,j=null,Z=null,ge=null,ve=null,He=null,bt=null,Ft=null}}}const s=new t,a=new n,o=new r,l=new WeakMap,c=new WeakMap;let u={},h={},d=new WeakMap,f=[],p=null,_=!1,v=null,m=null,M=null,x=null,g=null,N=null,T=null,A=new $e(0,0,0),R=0,k=!1,y=null,P=null,I=null,z=null,V=null;const q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,te=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(G)[1]),H=te>=1):G.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),H=te>=2);let ne=null,ue={};const me=i.getParameter(i.SCISSOR_BOX),Le=i.getParameter(i.VIEWPORT),Ye=new lt().fromArray(me),X=new lt().fromArray(Le);function re(C,ce,j,Z){const ge=new Uint8Array(4),ve=i.createTexture();i.bindTexture(C,ve),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<j;He++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(ce,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(ce+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return ve}const xe={};xe[i.TEXTURE_2D]=re(i.TEXTURE_2D,i.TEXTURE_2D,1),xe[i.TEXTURE_CUBE_MAP]=re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[i.TEXTURE_2D_ARRAY]=re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xe[i.TEXTURE_3D]=re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),se(i.DEPTH_TEST),a.setFunc(Lr),J(!1),_e(Zc),se(i.CULL_FACE),w(Dt);function se(C){u[C]!==!0&&(i.enable(C),u[C]=!0)}function Ee(C){u[C]!==!1&&(i.disable(C),u[C]=!1)}function Ae(C,ce){return h[C]!==ce?(i.bindFramebuffer(C,ce),h[C]=ce,C===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ce),C===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ce),!0):!1}function Te(C,ce){let j=f,Z=!1;if(C){j=d.get(ce),j===void 0&&(j=[],d.set(ce,j));const ge=C.textures;if(j.length!==ge.length||j[0]!==i.COLOR_ATTACHMENT0){for(let ve=0,He=ge.length;ve<He;ve++)j[ve]=i.COLOR_ATTACHMENT0+ve;j.length=ge.length,Z=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,Z=!0);Z&&i.drawBuffers(j)}function Xe(C){return p!==C?(i.useProgram(C),p=C,!0):!1}const Y={[bn]:i.FUNC_ADD,[Sp]:i.FUNC_SUBTRACT,[wp]:i.FUNC_REVERSE_SUBTRACT};Y[Tp]=i.MIN,Y[Pp]=i.MAX;const ae={[os]:i.ZERO,[Ap]:i.ONE,[Np]:i.SRC_COLOR,[Ho]:i.SRC_ALPHA,[Lp]:i.SRC_ALPHA_SATURATE,[Wo]:i.DST_COLOR,[jo]:i.DST_ALPHA,[Rp]:i.ONE_MINUS_SRC_COLOR,[Go]:i.ONE_MINUS_SRC_ALPHA,[Cp]:i.ONE_MINUS_DST_COLOR,[Dp]:i.ONE_MINUS_DST_ALPHA,[Fp]:i.CONSTANT_COLOR,[zp]:i.ONE_MINUS_CONSTANT_COLOR,[Ip]:i.CONSTANT_ALPHA,[Up]:i.ONE_MINUS_CONSTANT_ALPHA};function w(C,ce,j,Z,ge,ve,He,bt,Ft,rt){if(C===Dt){_===!0&&(Ee(i.BLEND),_=!1);return}if(_===!1&&(se(i.BLEND),_=!0),C!==Ch){if(C!==v||rt!==k){if((m!==bn||g!==bn)&&(i.blendEquation(i.FUNC_ADD),m=bn,g=bn),rt)switch(C){case Ar:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kc:i.blendFunc(i.ONE,i.ONE);break;case Jc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}else switch(C){case Ar:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Jc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}M=null,x=null,N=null,T=null,A.set(0,0,0),R=0,v=C,k=rt}return}ge=ge||ce,ve=ve||j,He=He||Z,(ce!==m||ge!==g)&&(i.blendEquationSeparate(Y[ce],Y[ge]),m=ce,g=ge),(j!==M||Z!==x||ve!==N||He!==T)&&(i.blendFuncSeparate(ae[j],ae[Z],ae[ve],ae[He]),M=j,x=Z,N=ve,T=He),(bt.equals(A)===!1||Ft!==R)&&(i.blendColor(bt.r,bt.g,bt.b,Ft),A.copy(bt),R=Ft),v=C,k=!1}function Se(C,ce){C.side===Zn?Ee(i.CULL_FACE):se(i.CULL_FACE);let j=C.side===Wt;ce&&(j=!j),J(j),C.blending===Ar&&C.transparent===!1?w(Dt):w(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),s.setMask(C.colorWrite);const Z=C.stencilWrite;o.setTest(Z),Z&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Ne(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?se(i.SAMPLE_ALPHA_TO_COVERAGE):Ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function J(C){y!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),y=C)}function _e(C){C!==kp?(se(i.CULL_FACE),C!==P&&(C===Zc?i.cullFace(i.BACK):C===Ep?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ee(i.CULL_FACE),P=C}function oe(C){C!==I&&(H&&i.lineWidth(C),I=C)}function Ne(C,ce,j){C?(se(i.POLYGON_OFFSET_FILL),(z!==ce||V!==j)&&(i.polygonOffset(ce,j),z=ce,V=j)):Ee(i.POLYGON_OFFSET_FILL)}function de(C){C?se(i.SCISSOR_TEST):Ee(i.SCISSOR_TEST)}function S(C){C===void 0&&(C=i.TEXTURE0+q-1),ne!==C&&(i.activeTexture(C),ne=C)}function b(C,ce,j){j===void 0&&(ne===null?j=i.TEXTURE0+q-1:j=ne);let Z=ue[j];Z===void 0&&(Z={type:void 0,texture:void 0},ue[j]=Z),(Z.type!==C||Z.texture!==ce)&&(ne!==j&&(i.activeTexture(j),ne=j),i.bindTexture(C,ce||xe[C]),Z.type=C,Z.texture=ce)}function U(){const C=ue[ne];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function W(){try{i.compressedTexImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function K(){try{i.compressedTexImage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function $(){try{i.texSubImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function ke(){try{i.texSubImage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function le(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function fe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Ve(){try{i.texStorage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Q(){try{i.texStorage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function ye(){try{i.texImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function De(){try{i.texImage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Fe(C){Ye.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),Ye.copy(C))}function be(C){X.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),X.copy(C))}function qe(C,ce){let j=c.get(ce);j===void 0&&(j=new WeakMap,c.set(ce,j));let Z=j.get(C);Z===void 0&&(Z=i.getUniformBlockIndex(ce,C.name),j.set(C,Z))}function ze(C,ce){const Z=c.get(ce).get(C);l.get(ce)!==Z&&(i.uniformBlockBinding(ce,Z,C.__bindingPointIndex),l.set(ce,Z))}function Qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ne=null,ue={},h={},d=new WeakMap,f=[],p=null,_=!1,v=null,m=null,M=null,x=null,g=null,N=null,T=null,A=new $e(0,0,0),R=0,k=!1,y=null,P=null,I=null,z=null,V=null,Ye.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:se,disable:Ee,bindFramebuffer:Ae,drawBuffers:Te,useProgram:Xe,setBlending:w,setMaterial:Se,setFlipSided:J,setCullFace:_e,setLineWidth:oe,setPolygonOffset:Ne,setScissorTest:de,activeTexture:S,bindTexture:b,unbindTexture:U,compressedTexImage2D:W,compressedTexImage3D:K,texImage2D:ye,texImage3D:De,updateUBOMapping:qe,uniformBlockBinding:ze,texStorage2D:Ve,texStorage3D:Q,texSubImage2D:$,texSubImage3D:ke,compressedTexSubImage2D:le,compressedTexSubImage3D:fe,scissor:Fe,viewport:be,reset:Qe}}function jx(i,e,t,n,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ee,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(S,b){return f?new OffscreenCanvas(S,b):Na("canvas")}function _(S,b,U){let W=1;const K=de(S);if((K.width>U||K.height>U)&&(W=U/Math.max(K.width,K.height)),W<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){const $=Math.floor(W*K.width),ke=Math.floor(W*K.height);h===void 0&&(h=p($,ke));const le=b?p($,ke):h;return le.width=$,le.height=ke,le.getContext("2d").drawImage(S,0,0,$,ke),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+$+"x"+ke+")."),le}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),S;return S}function v(S){return S.generateMipmaps}function m(S){i.generateMipmap(S)}function M(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(S,b,U,W,K=!1){if(S!==null){if(i[S]!==void 0)return i[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let $=b;if(b===i.RED&&(U===i.FLOAT&&($=i.R32F),U===i.HALF_FLOAT&&($=i.R16F),U===i.UNSIGNED_BYTE&&($=i.R8)),b===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&($=i.R8UI),U===i.UNSIGNED_SHORT&&($=i.R16UI),U===i.UNSIGNED_INT&&($=i.R32UI),U===i.BYTE&&($=i.R8I),U===i.SHORT&&($=i.R16I),U===i.INT&&($=i.R32I)),b===i.RG&&(U===i.FLOAT&&($=i.RG32F),U===i.HALF_FLOAT&&($=i.RG16F),U===i.UNSIGNED_BYTE&&($=i.RG8)),b===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&($=i.RG8UI),U===i.UNSIGNED_SHORT&&($=i.RG16UI),U===i.UNSIGNED_INT&&($=i.RG32UI),U===i.BYTE&&($=i.RG8I),U===i.SHORT&&($=i.RG16I),U===i.INT&&($=i.RG32I)),b===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&($=i.RGB8UI),U===i.UNSIGNED_SHORT&&($=i.RGB16UI),U===i.UNSIGNED_INT&&($=i.RGB32UI),U===i.BYTE&&($=i.RGB8I),U===i.SHORT&&($=i.RGB16I),U===i.INT&&($=i.RGB32I)),b===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&($=i.RGBA8UI),U===i.UNSIGNED_SHORT&&($=i.RGBA16UI),U===i.UNSIGNED_INT&&($=i.RGBA32UI),U===i.BYTE&&($=i.RGBA8I),U===i.SHORT&&($=i.RGBA16I),U===i.INT&&($=i.RGBA32I)),b===i.RGB&&U===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),b===i.RGBA){const ke=K?Pa:Je.getTransfer(W);U===i.FLOAT&&($=i.RGBA32F),U===i.HALF_FLOAT&&($=i.RGBA16F),U===i.UNSIGNED_BYTE&&($=ke===st?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function g(S,b){let U;return S?b===null||b===Zi||b===Ki?U=i.DEPTH24_STENCIL8:b===Jn?U=i.DEPTH32F_STENCIL8:b===ws&&(U=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Zi||b===Ki?U=i.DEPTH_COMPONENT24:b===Jn?U=i.DEPTH_COMPONENT32F:b===ws&&(U=i.DEPTH_COMPONENT16),U}function N(S,b){return v(S)===!0||S.isFramebufferTexture&&S.minFilter!==$t&&S.minFilter!==Nn?Math.log2(Math.max(b.width,b.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?b.mipmaps.length:1}function T(S){const b=S.target;b.removeEventListener("dispose",T),R(b),b.isVideoTexture&&u.delete(b)}function A(S){const b=S.target;b.removeEventListener("dispose",A),y(b)}function R(S){const b=n.get(S);if(b.__webglInit===void 0)return;const U=S.source,W=d.get(U);if(W){const K=W[b.__cacheKey];K.usedTimes--,K.usedTimes===0&&k(S),Object.keys(W).length===0&&d.delete(U)}n.remove(S)}function k(S){const b=n.get(S);i.deleteTexture(b.__webglTexture);const U=S.source,W=d.get(U);delete W[b.__cacheKey],a.memory.textures--}function y(S){const b=n.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),n.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(b.__webglFramebuffer[W]))for(let K=0;K<b.__webglFramebuffer[W].length;K++)i.deleteFramebuffer(b.__webglFramebuffer[W][K]);else i.deleteFramebuffer(b.__webglFramebuffer[W]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[W])}else{if(Array.isArray(b.__webglFramebuffer))for(let W=0;W<b.__webglFramebuffer.length;W++)i.deleteFramebuffer(b.__webglFramebuffer[W]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let W=0;W<b.__webglColorRenderbuffer.length;W++)b.__webglColorRenderbuffer[W]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[W]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const U=S.textures;for(let W=0,K=U.length;W<K;W++){const $=n.get(U[W]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),a.memory.textures--),n.remove(U[W])}n.remove(S)}let P=0;function I(){P=0}function z(){const S=P;return S>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+r.maxTextures),P+=1,S}function V(S){const b=[];return b.push(S.wrapS),b.push(S.wrapT),b.push(S.wrapR||0),b.push(S.magFilter),b.push(S.minFilter),b.push(S.anisotropy),b.push(S.internalFormat),b.push(S.format),b.push(S.type),b.push(S.generateMipmaps),b.push(S.premultiplyAlpha),b.push(S.flipY),b.push(S.unpackAlignment),b.push(S.colorSpace),b.join()}function q(S,b){const U=n.get(S);if(S.isVideoTexture&&oe(S),S.isRenderTargetTexture===!1&&S.version>0&&U.__version!==S.version){const W=S.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(U,S,b);return}}t.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+b)}function H(S,b){const U=n.get(S);if(S.version>0&&U.__version!==S.version){X(U,S,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+b)}function te(S,b){const U=n.get(S);if(S.version>0&&U.__version!==S.version){X(U,S,b);return}t.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+b)}function G(S,b){const U=n.get(S);if(S.version>0&&U.__version!==S.version){re(U,S,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+b)}const ne={[Yi]:i.REPEAT,[Gi]:i.CLAMP_TO_EDGE,[tl]:i.MIRRORED_REPEAT},ue={[$t]:i.NEAREST,[Hp]:i.NEAREST_MIPMAP_NEAREST,[Us]:i.NEAREST_MIPMAP_LINEAR,[Nn]:i.LINEAR,[Qa]:i.LINEAR_MIPMAP_NEAREST,[ji]:i.LINEAR_MIPMAP_LINEAR},me={[$p]:i.NEVER,[Jp]:i.ALWAYS,[Xp]:i.LESS,[Kh]:i.LEQUAL,[qp]:i.EQUAL,[Kp]:i.GEQUAL,[Yp]:i.GREATER,[Zp]:i.NOTEQUAL};function Le(S,b){if(b.type===Jn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Nn||b.magFilter===Qa||b.magFilter===Us||b.magFilter===ji||b.minFilter===Nn||b.minFilter===Qa||b.minFilter===Us||b.minFilter===ji)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(S,i.TEXTURE_WRAP_S,ne[b.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,ne[b.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,ne[b.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,ue[b.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,ue[b.minFilter]),b.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,me[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===$t||b.minFilter!==Us&&b.minFilter!==ji||b.type===Jn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const U=e.get("EXT_texture_filter_anisotropic");i.texParameterf(S,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ye(S,b){let U=!1;S.__webglInit===void 0&&(S.__webglInit=!0,b.addEventListener("dispose",T));const W=b.source;let K=d.get(W);K===void 0&&(K={},d.set(W,K));const $=V(b);if($!==S.__cacheKey){K[$]===void 0&&(K[$]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,U=!0),K[$].usedTimes++;const ke=K[S.__cacheKey];ke!==void 0&&(K[S.__cacheKey].usedTimes--,ke.usedTimes===0&&k(b)),S.__cacheKey=$,S.__webglTexture=K[$].texture}return U}function X(S,b,U){let W=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(W=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(W=i.TEXTURE_3D);const K=Ye(S,b),$=b.source;t.bindTexture(W,S.__webglTexture,i.TEXTURE0+U);const ke=n.get($);if($.version!==ke.__version||K===!0){t.activeTexture(i.TEXTURE0+U);const le=Je.getPrimaries(Je.workingColorSpace),fe=b.colorSpace===gi?null:Je.getPrimaries(b.colorSpace),Ve=b.colorSpace===gi||le===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let Q=_(b.image,!1,r.maxTextureSize);Q=Ne(b,Q);const ye=s.convert(b.format,b.colorSpace),De=s.convert(b.type);let Fe=x(b.internalFormat,ye,De,b.colorSpace,b.isVideoTexture);Le(W,b);let be;const qe=b.mipmaps,ze=b.isVideoTexture!==!0,Qe=ke.__version===void 0||K===!0,C=$.dataReady,ce=N(b,Q);if(b.isDepthTexture)Fe=g(b.format===Ji,b.type),Qe&&(ze?t.texStorage2D(i.TEXTURE_2D,1,Fe,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,Fe,Q.width,Q.height,0,ye,De,null));else if(b.isDataTexture)if(qe.length>0){ze&&Qe&&t.texStorage2D(i.TEXTURE_2D,ce,Fe,qe[0].width,qe[0].height);for(let j=0,Z=qe.length;j<Z;j++)be=qe[j],ze?C&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,be.width,be.height,ye,De,be.data):t.texImage2D(i.TEXTURE_2D,j,Fe,be.width,be.height,0,ye,De,be.data);b.generateMipmaps=!1}else ze?(Qe&&t.texStorage2D(i.TEXTURE_2D,ce,Fe,Q.width,Q.height),C&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Q.width,Q.height,ye,De,Q.data)):t.texImage2D(i.TEXTURE_2D,0,Fe,Q.width,Q.height,0,ye,De,Q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ze&&Qe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ce,Fe,qe[0].width,qe[0].height,Q.depth);for(let j=0,Z=qe.length;j<Z;j++)if(be=qe[j],b.format!==dn)if(ye!==null)if(ze){if(C)if(b.layerUpdates.size>0){const ge=Au(be.width,be.height,b.format,b.type);for(const ve of b.layerUpdates){const He=be.data.subarray(ve*ge/be.data.BYTES_PER_ELEMENT,(ve+1)*ge/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,ve,be.width,be.height,1,ye,He)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,be.width,be.height,Q.depth,ye,be.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,Fe,be.width,be.height,Q.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ze?C&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,be.width,be.height,Q.depth,ye,De,be.data):t.texImage3D(i.TEXTURE_2D_ARRAY,j,Fe,be.width,be.height,Q.depth,0,ye,De,be.data)}else{ze&&Qe&&t.texStorage2D(i.TEXTURE_2D,ce,Fe,qe[0].width,qe[0].height);for(let j=0,Z=qe.length;j<Z;j++)be=qe[j],b.format!==dn?ye!==null?ze?C&&t.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,be.width,be.height,ye,be.data):t.compressedTexImage2D(i.TEXTURE_2D,j,Fe,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ze?C&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,be.width,be.height,ye,De,be.data):t.texImage2D(i.TEXTURE_2D,j,Fe,be.width,be.height,0,ye,De,be.data)}else if(b.isDataArrayTexture)if(ze){if(Qe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ce,Fe,Q.width,Q.height,Q.depth),C)if(b.layerUpdates.size>0){const j=Au(Q.width,Q.height,b.format,b.type);for(const Z of b.layerUpdates){const ge=Q.data.subarray(Z*j/Q.data.BYTES_PER_ELEMENT,(Z+1)*j/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,Q.width,Q.height,1,ye,De,ge)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ye,De,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Fe,Q.width,Q.height,Q.depth,0,ye,De,Q.data);else if(b.isData3DTexture)ze?(Qe&&t.texStorage3D(i.TEXTURE_3D,ce,Fe,Q.width,Q.height,Q.depth),C&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ye,De,Q.data)):t.texImage3D(i.TEXTURE_3D,0,Fe,Q.width,Q.height,Q.depth,0,ye,De,Q.data);else if(b.isFramebufferTexture){if(Qe)if(ze)t.texStorage2D(i.TEXTURE_2D,ce,Fe,Q.width,Q.height);else{let j=Q.width,Z=Q.height;for(let ge=0;ge<ce;ge++)t.texImage2D(i.TEXTURE_2D,ge,Fe,j,Z,0,ye,De,null),j>>=1,Z>>=1}}else if(qe.length>0){if(ze&&Qe){const j=de(qe[0]);t.texStorage2D(i.TEXTURE_2D,ce,Fe,j.width,j.height)}for(let j=0,Z=qe.length;j<Z;j++)be=qe[j],ze?C&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,ye,De,be):t.texImage2D(i.TEXTURE_2D,j,Fe,ye,De,be);b.generateMipmaps=!1}else if(ze){if(Qe){const j=de(Q);t.texStorage2D(i.TEXTURE_2D,ce,Fe,j.width,j.height)}C&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,De,Q)}else t.texImage2D(i.TEXTURE_2D,0,Fe,ye,De,Q);v(b)&&m(W),ke.__version=$.version,b.onUpdate&&b.onUpdate(b)}S.__version=b.version}function re(S,b,U){if(b.image.length!==6)return;const W=Ye(S,b),K=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+U);const $=n.get(K);if(K.version!==$.__version||W===!0){t.activeTexture(i.TEXTURE0+U);const ke=Je.getPrimaries(Je.workingColorSpace),le=b.colorSpace===gi?null:Je.getPrimaries(b.colorSpace),fe=b.colorSpace===gi||ke===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);const Ve=b.isCompressedTexture||b.image[0].isCompressedTexture,Q=b.image[0]&&b.image[0].isDataTexture,ye=[];for(let Z=0;Z<6;Z++)!Ve&&!Q?ye[Z]=_(b.image[Z],!0,r.maxCubemapSize):ye[Z]=Q?b.image[Z].image:b.image[Z],ye[Z]=Ne(b,ye[Z]);const De=ye[0],Fe=s.convert(b.format,b.colorSpace),be=s.convert(b.type),qe=x(b.internalFormat,Fe,be,b.colorSpace),ze=b.isVideoTexture!==!0,Qe=$.__version===void 0||W===!0,C=K.dataReady;let ce=N(b,De);Le(i.TEXTURE_CUBE_MAP,b);let j;if(Ve){ze&&Qe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ce,qe,De.width,De.height);for(let Z=0;Z<6;Z++){j=ye[Z].mipmaps;for(let ge=0;ge<j.length;ge++){const ve=j[ge];b.format!==dn?Fe!==null?ze?C&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ge,0,0,ve.width,ve.height,Fe,ve.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ge,qe,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?C&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ge,0,0,ve.width,ve.height,Fe,be,ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ge,qe,ve.width,ve.height,0,Fe,be,ve.data)}}}else{if(j=b.mipmaps,ze&&Qe){j.length>0&&ce++;const Z=de(ye[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ce,qe,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(Q){ze?C&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,ye[Z].width,ye[Z].height,Fe,be,ye[Z].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,qe,ye[Z].width,ye[Z].height,0,Fe,be,ye[Z].data);for(let ge=0;ge<j.length;ge++){const He=j[ge].image[Z].image;ze?C&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ge+1,0,0,He.width,He.height,Fe,be,He.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ge+1,qe,He.width,He.height,0,Fe,be,He.data)}}else{ze?C&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Fe,be,ye[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,qe,Fe,be,ye[Z]);for(let ge=0;ge<j.length;ge++){const ve=j[ge];ze?C&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ge+1,0,0,Fe,be,ve.image[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ge+1,qe,Fe,be,ve.image[Z])}}}v(b)&&m(i.TEXTURE_CUBE_MAP),$.__version=K.version,b.onUpdate&&b.onUpdate(b)}S.__version=b.version}function xe(S,b,U,W,K,$){const ke=s.convert(U.format,U.colorSpace),le=s.convert(U.type),fe=x(U.internalFormat,ke,le,U.colorSpace),Ve=n.get(b),Q=n.get(U);if(Q.__renderTarget=b,!Ve.__hasExternalTextures){const ye=Math.max(1,b.width>>$),De=Math.max(1,b.height>>$);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,$,fe,ye,De,b.depth,0,ke,le,null):t.texImage2D(K,$,fe,ye,De,0,ke,le,null)}t.bindFramebuffer(i.FRAMEBUFFER,S),_e(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,K,Q.__webglTexture,0,J(b)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,W,K,Q.__webglTexture,$),t.bindFramebuffer(i.FRAMEBUFFER,null)}function se(S,b,U){if(i.bindRenderbuffer(i.RENDERBUFFER,S),b.depthBuffer){const W=b.depthTexture,K=W&&W.isDepthTexture?W.type:null,$=g(b.stencilBuffer,K),ke=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=J(b);_e(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le,$,b.width,b.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,le,$,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,$,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ke,i.RENDERBUFFER,S)}else{const W=b.textures;for(let K=0;K<W.length;K++){const $=W[K],ke=s.convert($.format,$.colorSpace),le=s.convert($.type),fe=x($.internalFormat,ke,le,$.colorSpace),Ve=J(b);U&&_e(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve,fe,b.width,b.height):_e(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ve,fe,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,fe,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ee(S,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,S),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const W=n.get(b.depthTexture);W.__renderTarget=b,(!W.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),q(b.depthTexture,0);const K=W.__webglTexture,$=J(b);if(b.depthTexture.format===Nr)_e(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(b.depthTexture.format===Ji)_e(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Ae(S){const b=n.get(S),U=S.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==S.depthTexture){const W=S.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),W){const K=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,W.removeEventListener("dispose",K)};W.addEventListener("dispose",K),b.__depthDisposeCallback=K}b.__boundDepthTexture=W}if(S.depthTexture&&!b.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");Ee(b.__webglFramebuffer,S)}else if(U){b.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[W]),b.__webglDepthbuffer[W]===void 0)b.__webglDepthbuffer[W]=i.createRenderbuffer(),se(b.__webglDepthbuffer[W],S,!1);else{const K=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=b.__webglDepthbuffer[W];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,$)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),se(b.__webglDepthbuffer,S,!1);else{const W=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,K)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Te(S,b,U){const W=n.get(S);b!==void 0&&xe(W.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&Ae(S)}function Xe(S){const b=S.texture,U=n.get(S),W=n.get(b);S.addEventListener("dispose",A);const K=S.textures,$=S.isWebGLCubeRenderTarget===!0,ke=K.length>1;if(ke||(W.__webglTexture===void 0&&(W.__webglTexture=i.createTexture()),W.__version=b.version,a.memory.textures++),$){U.__webglFramebuffer=[];for(let le=0;le<6;le++)if(b.mipmaps&&b.mipmaps.length>0){U.__webglFramebuffer[le]=[];for(let fe=0;fe<b.mipmaps.length;fe++)U.__webglFramebuffer[le][fe]=i.createFramebuffer()}else U.__webglFramebuffer[le]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){U.__webglFramebuffer=[];for(let le=0;le<b.mipmaps.length;le++)U.__webglFramebuffer[le]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(ke)for(let le=0,fe=K.length;le<fe;le++){const Ve=n.get(K[le]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=i.createTexture(),a.memory.textures++)}if(S.samples>0&&_e(S)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let le=0;le<K.length;le++){const fe=K[le];U.__webglColorRenderbuffer[le]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[le]);const Ve=s.convert(fe.format,fe.colorSpace),Q=s.convert(fe.type),ye=x(fe.internalFormat,Ve,Q,fe.colorSpace,S.isXRRenderTarget===!0),De=J(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,De,ye,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,U.__webglColorRenderbuffer[le])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),se(U.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture),Le(i.TEXTURE_CUBE_MAP,b);for(let le=0;le<6;le++)if(b.mipmaps&&b.mipmaps.length>0)for(let fe=0;fe<b.mipmaps.length;fe++)xe(U.__webglFramebuffer[le][fe],S,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,fe);else xe(U.__webglFramebuffer[le],S,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);v(b)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ke){for(let le=0,fe=K.length;le<fe;le++){const Ve=K[le],Q=n.get(Ve);t.bindTexture(i.TEXTURE_2D,Q.__webglTexture),Le(i.TEXTURE_2D,Ve),xe(U.__webglFramebuffer,S,Ve,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,0),v(Ve)&&m(i.TEXTURE_2D)}t.unbindTexture()}else{let le=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(le=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,W.__webglTexture),Le(le,b),b.mipmaps&&b.mipmaps.length>0)for(let fe=0;fe<b.mipmaps.length;fe++)xe(U.__webglFramebuffer[fe],S,b,i.COLOR_ATTACHMENT0,le,fe);else xe(U.__webglFramebuffer,S,b,i.COLOR_ATTACHMENT0,le,0);v(b)&&m(le),t.unbindTexture()}S.depthBuffer&&Ae(S)}function Y(S){const b=S.textures;for(let U=0,W=b.length;U<W;U++){const K=b[U];if(v(K)){const $=M(S),ke=n.get(K).__webglTexture;t.bindTexture($,ke),m($),t.unbindTexture()}}}const ae=[],w=[];function Se(S){if(S.samples>0){if(_e(S)===!1){const b=S.textures,U=S.width,W=S.height;let K=i.COLOR_BUFFER_BIT;const $=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ke=n.get(S),le=b.length>1;if(le)for(let fe=0;fe<b.length;fe++)t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ke.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let fe=0;fe<b.length;fe++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),le){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ke.__webglColorRenderbuffer[fe]);const Ve=n.get(b[fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ve,0)}i.blitFramebuffer(0,0,U,W,0,0,U,W,K,i.NEAREST),l===!0&&(ae.length=0,w.length=0,ae.push(i.COLOR_ATTACHMENT0+fe),S.depthBuffer&&S.resolveDepthBuffer===!1&&(ae.push($),w.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,w)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ae))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),le)for(let fe=0;fe<b.length;fe++){t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,ke.__webglColorRenderbuffer[fe]);const Ve=n.get(b[fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,Ve,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ke.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&l){const b=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function J(S){return Math.min(r.maxSamples,S.samples)}function _e(S){const b=n.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function oe(S){const b=a.render.frame;u.get(S)!==b&&(u.set(S,b),S.update())}function Ne(S,b){const U=S.colorSpace,W=S.format,K=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||U!==Ir&&U!==gi&&(Je.getTransfer(U)===st?(W!==dn||K!==Cn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),b}function de(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(c.width=S.naturalWidth||S.width,c.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(c.width=S.displayWidth,c.height=S.displayHeight):(c.width=S.width,c.height=S.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=I,this.setTexture2D=q,this.setTexture2DArray=H,this.setTexture3D=te,this.setTextureCube=G,this.rebindTextures=Te,this.setupRenderTarget=Xe,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=_e}function Wx(i,e){function t(n,r=gi){let s;const a=Je.getTransfer(r);if(n===Cn)return i.UNSIGNED_BYTE;if(n===lc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===cc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Gh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vh)return i.BYTE;if(n===Hh)return i.SHORT;if(n===ws)return i.UNSIGNED_SHORT;if(n===oc)return i.INT;if(n===Zi)return i.UNSIGNED_INT;if(n===Jn)return i.FLOAT;if(n===Ti)return i.HALF_FLOAT;if(n===jh)return i.ALPHA;if(n===Wh)return i.RGB;if(n===dn)return i.RGBA;if(n===$h)return i.LUMINANCE;if(n===Xh)return i.LUMINANCE_ALPHA;if(n===Nr)return i.DEPTH_COMPONENT;if(n===Ji)return i.DEPTH_STENCIL;if(n===qh)return i.RED;if(n===uc)return i.RED_INTEGER;if(n===Yh)return i.RG;if(n===hc)return i.RG_INTEGER;if(n===dc)return i.RGBA_INTEGER;if(n===_a||n===ga||n===xa||n===ya)if(a===st)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===_a)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ga)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ya)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===_a)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ga)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ya)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===nl||n===il||n===rl||n===sl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===nl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===il)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===al||n===ol||n===ll)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===al||n===ol)return a===st?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ll)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===cl||n===ul||n===hl||n===dl||n===fl||n===pl||n===ml||n===vl||n===_l||n===gl||n===xl||n===yl||n===bl||n===Ml)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===cl)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ul)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hl)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===dl)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fl)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===pl)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ml)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vl)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_l)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===gl)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xl)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yl)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bl)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ml)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ba||n===kl||n===El)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===ba)return a===st?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===El)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zh||n===Sl||n===wl||n===Tl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===ba)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Sl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ki?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const $x={type:"move"};class Co{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ls,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ls,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ls,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const v=t.getJointPose(_,n),m=this._getHandJoint(c,_);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($x)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new ls;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Xx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Yx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const r=new Xt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Ut({vertexShader:Xx,fragmentShader:qx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dt(new Oa(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Zx extends nr{constructor(e,t){super();const n=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,p=null;const _=new Yx,v=t.getContextAttributes();let m=null,M=null;const x=[],g=[],N=new ee;let T=null;const A=new tn;A.viewport=new lt;const R=new tn;R.viewport=new lt;const k=[A,R],y=new m0;let P=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let re=x[X];return re===void 0&&(re=new Co,x[X]=re),re.getTargetRaySpace()},this.getControllerGrip=function(X){let re=x[X];return re===void 0&&(re=new Co,x[X]=re),re.getGripSpace()},this.getHand=function(X){let re=x[X];return re===void 0&&(re=new Co,x[X]=re),re.getHandSpace()};function z(X){const re=g.indexOf(X.inputSource);if(re===-1)return;const xe=x[re];xe!==void 0&&(xe.update(X.inputSource,X.frame,c||a),xe.dispatchEvent({type:X.type,data:X.inputSource}))}function V(){r.removeEventListener("select",z),r.removeEventListener("selectstart",z),r.removeEventListener("selectend",z),r.removeEventListener("squeeze",z),r.removeEventListener("squeezestart",z),r.removeEventListener("squeezeend",z),r.removeEventListener("end",V),r.removeEventListener("inputsourceschange",q);for(let X=0;X<x.length;X++){const re=g[X];re!==null&&(g[X]=null,x[X].disconnect(re))}P=null,I=null,_.reset(),e.setRenderTarget(m),f=null,d=null,h=null,r=null,M=null,Ye.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",z),r.addEventListener("selectstart",z),r.addEventListener("selectend",z),r.addEventListener("squeeze",z),r.addEventListener("squeezestart",z),r.addEventListener("squeezeend",z),r.addEventListener("end",V),r.addEventListener("inputsourceschange",q),v.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(N),r.renderState.layers===void 0){const re={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,re),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Ln(f.framebufferWidth,f.framebufferHeight,{format:dn,type:Cn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let re=null,xe=null,se=null;v.depth&&(se=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=v.stencil?Ji:Nr,xe=v.stencil?Ki:Zi);const Ee={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:s};h=new XRWebGLBinding(r,t),d=h.createProjectionLayer(Ee),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Ln(d.textureWidth,d.textureHeight,{format:dn,type:Cn,depthTexture:new gc(d.textureWidth,d.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Ye.setContext(r),Ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function q(X){for(let re=0;re<X.removed.length;re++){const xe=X.removed[re],se=g.indexOf(xe);se>=0&&(g[se]=null,x[se].disconnect(xe))}for(let re=0;re<X.added.length;re++){const xe=X.added[re];let se=g.indexOf(xe);if(se===-1){for(let Ae=0;Ae<x.length;Ae++)if(Ae>=g.length){g.push(xe),se=Ae;break}else if(g[Ae]===null){g[Ae]=xe,se=Ae;break}if(se===-1)break}const Ee=x[se];Ee&&Ee.connect(xe)}}const H=new D,te=new D;function G(X,re,xe){H.setFromMatrixPosition(re.matrixWorld),te.setFromMatrixPosition(xe.matrixWorld);const se=H.distanceTo(te),Ee=re.projectionMatrix.elements,Ae=xe.projectionMatrix.elements,Te=Ee[14]/(Ee[10]-1),Xe=Ee[14]/(Ee[10]+1),Y=(Ee[9]+1)/Ee[5],ae=(Ee[9]-1)/Ee[5],w=(Ee[8]-1)/Ee[0],Se=(Ae[8]+1)/Ae[0],J=Te*w,_e=Te*Se,oe=se/(-w+Se),Ne=oe*-w;if(re.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ne),X.translateZ(oe),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Ee[10]===-1)X.projectionMatrix.copy(re.projectionMatrix),X.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{const de=Te+oe,S=Xe+oe,b=J-Ne,U=_e+(se-Ne),W=Y*Xe/S*de,K=ae*Xe/S*de;X.projectionMatrix.makePerspective(b,U,W,K,de,S),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function ne(X,re){re===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(re.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let re=X.near,xe=X.far;_.texture!==null&&(_.depthNear>0&&(re=_.depthNear),_.depthFar>0&&(xe=_.depthFar)),y.near=R.near=A.near=re,y.far=R.far=A.far=xe,(P!==y.near||I!==y.far)&&(r.updateRenderState({depthNear:y.near,depthFar:y.far}),P=y.near,I=y.far),A.layers.mask=X.layers.mask|2,R.layers.mask=X.layers.mask|4,y.layers.mask=A.layers.mask|R.layers.mask;const se=X.parent,Ee=y.cameras;ne(y,se);for(let Ae=0;Ae<Ee.length;Ae++)ne(Ee[Ae],se);Ee.length===2?G(y,A,R):y.projectionMatrix.copy(A.projectionMatrix),ue(X,y,se)};function ue(X,re,xe){xe===null?X.matrix.copy(re.matrixWorld):(X.matrix.copy(xe.matrixWorld),X.matrix.invert(),X.matrix.multiply(re.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(re.projectionMatrix),X.projectionMatrixInverse.copy(re.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Pl*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let me=null;function Le(X,re){if(u=re.getViewerPose(c||a),p=re,u!==null){const xe=u.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let se=!1;xe.length!==y.cameras.length&&(y.cameras.length=0,se=!0);for(let Ae=0;Ae<xe.length;Ae++){const Te=xe[Ae];let Xe=null;if(f!==null)Xe=f.getViewport(Te);else{const ae=h.getViewSubImage(d,Te);Xe=ae.viewport,Ae===0&&(e.setRenderTargetTextures(M,ae.colorTexture,d.ignoreDepthValues?void 0:ae.depthStencilTexture),e.setRenderTarget(M))}let Y=k[Ae];Y===void 0&&(Y=new tn,Y.layers.enable(Ae),Y.viewport=new lt,k[Ae]=Y),Y.matrix.fromArray(Te.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(Te.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),Ae===0&&(y.matrix.copy(Y.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),se===!0&&y.cameras.push(Y)}const Ee=r.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")){const Ae=h.getDepthInformation(xe[0]);Ae&&Ae.isValid&&Ae.texture&&_.init(e,Ae,r.renderState)}}for(let xe=0;xe<x.length;xe++){const se=g[xe],Ee=x[xe];se!==null&&Ee!==void 0&&Ee.update(se,re,c||a)}me&&me(X,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),p=null}const Ye=new yd;Ye.setAnimationLoop(Le),this.setAnimationLoop=function(X){me=X},this.dispose=function(){}}}const Ui=new Fn,Kx=new ct;function Jx(i,e){function t(v,m){v.matrixAutoUpdate===!0&&v.updateMatrix(),m.value.copy(v.matrix)}function n(v,m){m.color.getRGB(v.fogColor.value,ad(i)),m.isFog?(v.fogNear.value=m.near,v.fogFar.value=m.far):m.isFogExp2&&(v.fogDensity.value=m.density)}function r(v,m,M,x,g){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(v,m):m.isMeshToonMaterial?(s(v,m),h(v,m)):m.isMeshPhongMaterial?(s(v,m),u(v,m)):m.isMeshStandardMaterial?(s(v,m),d(v,m),m.isMeshPhysicalMaterial&&f(v,m,g)):m.isMeshMatcapMaterial?(s(v,m),p(v,m)):m.isMeshDepthMaterial?s(v,m):m.isMeshDistanceMaterial?(s(v,m),_(v,m)):m.isMeshNormalMaterial?s(v,m):m.isLineBasicMaterial?(a(v,m),m.isLineDashedMaterial&&o(v,m)):m.isPointsMaterial?l(v,m,M,x):m.isSpriteMaterial?c(v,m):m.isShadowMaterial?(v.color.value.copy(m.color),v.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(v,m){v.opacity.value=m.opacity,m.color&&v.diffuse.value.copy(m.color),m.emissive&&v.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(v.map.value=m.map,t(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.bumpMap&&(v.bumpMap.value=m.bumpMap,t(m.bumpMap,v.bumpMapTransform),v.bumpScale.value=m.bumpScale,m.side===Wt&&(v.bumpScale.value*=-1)),m.normalMap&&(v.normalMap.value=m.normalMap,t(m.normalMap,v.normalMapTransform),v.normalScale.value.copy(m.normalScale),m.side===Wt&&v.normalScale.value.negate()),m.displacementMap&&(v.displacementMap.value=m.displacementMap,t(m.displacementMap,v.displacementMapTransform),v.displacementScale.value=m.displacementScale,v.displacementBias.value=m.displacementBias),m.emissiveMap&&(v.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,v.emissiveMapTransform)),m.specularMap&&(v.specularMap.value=m.specularMap,t(m.specularMap,v.specularMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest);const M=e.get(m),x=M.envMap,g=M.envMapRotation;x&&(v.envMap.value=x,Ui.copy(g),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ui.y*=-1,Ui.z*=-1),v.envMapRotation.value.setFromMatrix4(Kx.makeRotationFromEuler(Ui)),v.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=m.reflectivity,v.ior.value=m.ior,v.refractionRatio.value=m.refractionRatio),m.lightMap&&(v.lightMap.value=m.lightMap,v.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,v.lightMapTransform)),m.aoMap&&(v.aoMap.value=m.aoMap,v.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,v.aoMapTransform))}function a(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,m.map&&(v.map.value=m.map,t(m.map,v.mapTransform))}function o(v,m){v.dashSize.value=m.dashSize,v.totalSize.value=m.dashSize+m.gapSize,v.scale.value=m.scale}function l(v,m,M,x){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.size.value=m.size*M,v.scale.value=x*.5,m.map&&(v.map.value=m.map,t(m.map,v.uvTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function c(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.rotation.value=m.rotation,m.map&&(v.map.value=m.map,t(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function u(v,m){v.specular.value.copy(m.specular),v.shininess.value=Math.max(m.shininess,1e-4)}function h(v,m){m.gradientMap&&(v.gradientMap.value=m.gradientMap)}function d(v,m){v.metalness.value=m.metalness,m.metalnessMap&&(v.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,v.metalnessMapTransform)),v.roughness.value=m.roughness,m.roughnessMap&&(v.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,v.roughnessMapTransform)),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)}function f(v,m,M){v.ior.value=m.ior,m.sheen>0&&(v.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),v.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(v.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,v.sheenColorMapTransform)),m.sheenRoughnessMap&&(v.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,v.sheenRoughnessMapTransform))),m.clearcoat>0&&(v.clearcoat.value=m.clearcoat,v.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(v.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,v.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(v.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Wt&&v.clearcoatNormalScale.value.negate())),m.dispersion>0&&(v.dispersion.value=m.dispersion),m.iridescence>0&&(v.iridescence.value=m.iridescence,v.iridescenceIOR.value=m.iridescenceIOR,v.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(v.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,v.iridescenceMapTransform)),m.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),m.transmission>0&&(v.transmission.value=m.transmission,v.transmissionSamplerMap.value=M.texture,v.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(v.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,v.transmissionMapTransform)),v.thickness.value=m.thickness,m.thicknessMap&&(v.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=m.attenuationDistance,v.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(v.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(v.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=m.specularIntensity,v.specularColor.value.copy(m.specularColor),m.specularColorMap&&(v.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,v.specularColorMapTransform)),m.specularIntensityMap&&(v.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,v.specularIntensityMapTransform))}function p(v,m){m.matcap&&(v.matcap.value=m.matcap)}function _(v,m){const M=e.get(m).light;v.referencePosition.value.setFromMatrixPosition(M.matrixWorld),v.nearDistance.value=M.shadow.camera.near,v.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Qx(i,e,t,n){let r={},s={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,x){const g=x.program;n.uniformBlockBinding(M,g)}function c(M,x){let g=r[M.id];g===void 0&&(p(M),g=u(M),r[M.id]=g,M.addEventListener("dispose",v));const N=x.program;n.updateUBOMapping(M,N);const T=e.render.frame;s[M.id]!==T&&(d(M),s[M.id]=T)}function u(M){const x=h();M.__bindingPointIndex=x;const g=i.createBuffer(),N=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,g),i.bufferData(i.UNIFORM_BUFFER,N,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,g),g}function h(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const x=r[M.id],g=M.uniforms,N=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let T=0,A=g.length;T<A;T++){const R=Array.isArray(g[T])?g[T]:[g[T]];for(let k=0,y=R.length;k<y;k++){const P=R[k];if(f(P,T,k,N)===!0){const I=P.__offset,z=Array.isArray(P.value)?P.value:[P.value];let V=0;for(let q=0;q<z.length;q++){const H=z[q],te=_(H);typeof H=="number"||typeof H=="boolean"?(P.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,I+V,P.__data)):H.isMatrix3?(P.__data[0]=H.elements[0],P.__data[1]=H.elements[1],P.__data[2]=H.elements[2],P.__data[3]=0,P.__data[4]=H.elements[3],P.__data[5]=H.elements[4],P.__data[6]=H.elements[5],P.__data[7]=0,P.__data[8]=H.elements[6],P.__data[9]=H.elements[7],P.__data[10]=H.elements[8],P.__data[11]=0):(H.toArray(P.__data,V),V+=te.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,x,g,N){const T=M.value,A=x+"_"+g;if(N[A]===void 0)return typeof T=="number"||typeof T=="boolean"?N[A]=T:N[A]=T.clone(),!0;{const R=N[A];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return N[A]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function p(M){const x=M.uniforms;let g=0;const N=16;for(let A=0,R=x.length;A<R;A++){const k=Array.isArray(x[A])?x[A]:[x[A]];for(let y=0,P=k.length;y<P;y++){const I=k[y],z=Array.isArray(I.value)?I.value:[I.value];for(let V=0,q=z.length;V<q;V++){const H=z[V],te=_(H),G=g%N,ne=G%te.boundary,ue=G+ne;g+=ne,ue!==0&&N-ue<te.storage&&(g+=N-ue),I.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=g,g+=te.storage}}}const T=g%N;return T>0&&(g+=N-T),M.__size=g,M.__cache={},this}function _(M){const x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=48,x.storage=48):M.isMatrix4?(x.boundary=64,x.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),x}function v(M){const x=M.target;x.removeEventListener("dispose",v);const g=a.indexOf(x.__bindingPointIndex);a.splice(g,1),i.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function m(){for(const M in r)i.deleteBuffer(r[M]);a=[],r={},s={}}return{bind:l,update:c,dispose:m}}class e1{constructor(e={}){const{canvas:t=tm(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const p=new Uint32Array(4),_=new Int32Array(4);let v=null,m=null;const M=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=un,this.toneMapping=ki,this.toneMappingExposure=1;const g=this;let N=!1,T=0,A=0,R=null,k=-1,y=null;const P=new lt,I=new lt;let z=null;const V=new $e(0);let q=0,H=t.width,te=t.height,G=1,ne=null,ue=null;const me=new lt(0,0,H,te),Le=new lt(0,0,H,te);let Ye=!1;const X=new _c;let re=!1,xe=!1;const se=new ct,Ee=new ct,Ae=new D,Te=new lt,Xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Y=!1;function ae(){return R===null?G:1}let w=n;function Se(E,L){return t.getContext(E,L)}try{const E={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${sc}`),t.addEventListener("webglcontextlost",Z,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",ve,!1),w===null){const L="webgl2";if(w=Se(L,E),w===null)throw Se(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let J,_e,oe,Ne,de,S,b,U,W,K,$,ke,le,fe,Ve,Q,ye,De,Fe,be,qe,ze,Qe,C;function ce(){J=new cg(w),J.init(),ze=new Wx(w,J),_e=new ig(w,J,e,ze),oe=new Gx(w,J),_e.reverseDepthBuffer&&d&&oe.buffers.depth.setReversed(!0),Ne=new dg(w),de=new Nx,S=new jx(w,J,oe,de,_e,ze,Ne),b=new sg(g),U=new lg(g),W=new x0(w),Qe=new tg(w,W),K=new ug(w,W,Ne,Qe),$=new pg(w,K,W,Ne),Fe=new fg(w,_e,S),Q=new rg(de),ke=new Ax(g,b,U,J,_e,Qe,Q),le=new Jx(g,de),fe=new Dx,Ve=new Ux(J),De=new eg(g,b,U,oe,$,f,l),ye=new Vx(g,$,_e),C=new Qx(w,Ne,_e,oe),be=new ng(w,J,Ne),qe=new hg(w,J,Ne),Ne.programs=ke.programs,g.capabilities=_e,g.extensions=J,g.properties=de,g.renderLists=fe,g.shadowMap=ye,g.state=oe,g.info=Ne}ce();const j=new Zx(g,w);this.xr=j,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){const E=J.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=J.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(E){E!==void 0&&(G=E,this.setSize(H,te,!1))},this.getSize=function(E){return E.set(H,te)},this.setSize=function(E,L,O=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=E,te=L,t.width=Math.floor(E*G),t.height=Math.floor(L*G),O===!0&&(t.style.width=E+"px",t.style.height=L+"px"),this.setViewport(0,0,E,L)},this.getDrawingBufferSize=function(E){return E.set(H*G,te*G).floor()},this.setDrawingBufferSize=function(E,L,O){H=E,te=L,G=O,t.width=Math.floor(E*O),t.height=Math.floor(L*O),this.setViewport(0,0,E,L)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(me)},this.setViewport=function(E,L,O,B){E.isVector4?me.set(E.x,E.y,E.z,E.w):me.set(E,L,O,B),oe.viewport(P.copy(me).multiplyScalar(G).round())},this.getScissor=function(E){return E.copy(Le)},this.setScissor=function(E,L,O,B){E.isVector4?Le.set(E.x,E.y,E.z,E.w):Le.set(E,L,O,B),oe.scissor(I.copy(Le).multiplyScalar(G).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(E){oe.setScissorTest(Ye=E)},this.setOpaqueSort=function(E){ne=E},this.setTransparentSort=function(E){ue=E},this.getClearColor=function(E){return E.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor.apply(De,arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha.apply(De,arguments)},this.clear=function(E=!0,L=!0,O=!0){let B=0;if(E){let F=!1;if(R!==null){const ie=R.texture.format;F=ie===dc||ie===hc||ie===uc}if(F){const ie=R.texture.type,pe=ie===Cn||ie===Zi||ie===ws||ie===Ki||ie===lc||ie===cc,Me=De.getClearColor(),we=De.getClearAlpha(),Ie=Me.r,Ue=Me.g,Re=Me.b;pe?(p[0]=Ie,p[1]=Ue,p[2]=Re,p[3]=we,w.clearBufferuiv(w.COLOR,0,p)):(_[0]=Ie,_[1]=Ue,_[2]=Re,_[3]=we,w.clearBufferiv(w.COLOR,0,_))}else B|=w.COLOR_BUFFER_BIT}L&&(B|=w.DEPTH_BUFFER_BIT),O&&(B|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Z,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),De.dispose(),fe.dispose(),Ve.dispose(),de.dispose(),b.dispose(),U.dispose(),$.dispose(),Qe.dispose(),C.dispose(),ke.dispose(),j.dispose(),j.removeEventListener("sessionstart",Ic),j.removeEventListener("sessionend",Uc),Ni.stop()};function Z(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function ge(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;const E=Ne.autoReset,L=ye.enabled,O=ye.autoUpdate,B=ye.needsUpdate,F=ye.type;ce(),Ne.autoReset=E,ye.enabled=L,ye.autoUpdate=O,ye.needsUpdate=B,ye.type=F}function ve(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function He(E){const L=E.target;L.removeEventListener("dispose",He),bt(L)}function bt(E){Ft(E),de.remove(E)}function Ft(E){const L=de.get(E).programs;L!==void 0&&(L.forEach(function(O){ke.releaseProgram(O)}),E.isShaderMaterial&&ke.releaseShaderCache(E))}this.renderBufferDirect=function(E,L,O,B,F,ie){L===null&&(L=Xe);const pe=F.isMesh&&F.matrixWorld.determinant()<0,Me=ef(E,L,O,B,F);oe.setMaterial(B,pe);let we=O.index,Ie=1;if(B.wireframe===!0){if(we=K.getWireframeAttribute(O),we===void 0)return;Ie=2}const Ue=O.drawRange,Re=O.attributes.position;let Ke=Ue.start*Ie,nt=(Ue.start+Ue.count)*Ie;ie!==null&&(Ke=Math.max(Ke,ie.start*Ie),nt=Math.min(nt,(ie.start+ie.count)*Ie)),we!==null?(Ke=Math.max(Ke,0),nt=Math.min(nt,we.count)):Re!=null&&(Ke=Math.max(Ke,0),nt=Math.min(nt,Re.count));const Et=nt-Ke;if(Et<0||Et===1/0)return;Qe.setup(F,B,Me,O,we);let Mt,et=be;if(we!==null&&(Mt=W.get(we),et=qe,et.setIndex(Mt)),F.isMesh)B.wireframe===!0?(oe.setLineWidth(B.wireframeLinewidth*ae()),et.setMode(w.LINES)):et.setMode(w.TRIANGLES);else if(F.isLine){let Ce=B.linewidth;Ce===void 0&&(Ce=1),oe.setLineWidth(Ce*ae()),F.isLineSegments?et.setMode(w.LINES):F.isLineLoop?et.setMode(w.LINE_LOOP):et.setMode(w.LINE_STRIP)}else F.isPoints?et.setMode(w.POINTS):F.isSprite&&et.setMode(w.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)et.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))et.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Ce=F._multiDrawStarts,Rt=F._multiDrawCounts,it=F._multiDrawCount,vn=we?W.get(we).bytesPerElement:1,ir=de.get(B).currentProgram.getUniforms();for(let Jt=0;Jt<it;Jt++)ir.setValue(w,"_gl_DrawID",Jt),et.render(Ce[Jt]/vn,Rt[Jt])}else if(F.isInstancedMesh)et.renderInstances(Ke,Et,F.count);else if(O.isInstancedBufferGeometry){const Ce=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,Rt=Math.min(O.instanceCount,Ce);et.renderInstances(Ke,Et,Rt)}else et.render(Ke,Et)};function rt(E,L,O){E.transparent===!0&&E.side===Zn&&E.forceSinglePass===!1?(E.side=Wt,E.needsUpdate=!0,zs(E,L,O),E.side=wi,E.needsUpdate=!0,zs(E,L,O),E.side=Zn):zs(E,L,O)}this.compile=function(E,L,O=null){O===null&&(O=E),m=Ve.get(O),m.init(L),x.push(m),O.traverseVisible(function(F){F.isLight&&F.layers.test(L.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),E!==O&&E.traverseVisible(function(F){F.isLight&&F.layers.test(L.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),m.setupLights();const B=new Set;return E.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const ie=F.material;if(ie)if(Array.isArray(ie))for(let pe=0;pe<ie.length;pe++){const Me=ie[pe];rt(Me,O,F),B.add(Me)}else rt(ie,O,F),B.add(ie)}),x.pop(),m=null,B},this.compileAsync=function(E,L,O=null){const B=this.compile(E,L,O);return new Promise(F=>{function ie(){if(B.forEach(function(pe){de.get(pe).currentProgram.isReady()&&B.delete(pe)}),B.size===0){F(E);return}setTimeout(ie,10)}J.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let mn=null;function Bn(E){mn&&mn(E)}function Ic(){Ni.stop()}function Uc(){Ni.start()}const Ni=new yd;Ni.setAnimationLoop(Bn),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(E){mn=E,j.setAnimationLoop(E),E===null?Ni.stop():Ni.start()},j.addEventListener("sessionstart",Ic),j.addEventListener("sessionend",Uc),this.render=function(E,L){if(L!==void 0&&L.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(L),L=j.getCamera()),E.isScene===!0&&E.onBeforeRender(g,E,L,R),m=Ve.get(E,x.length),m.init(L),x.push(m),Ee.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),X.setFromProjectionMatrix(Ee),xe=this.localClippingEnabled,re=Q.init(this.clippingPlanes,xe),v=fe.get(E,M.length),v.init(),M.push(v),j.enabled===!0&&j.isPresenting===!0){const ie=g.xr.getDepthSensingMesh();ie!==null&&$a(ie,L,-1/0,g.sortObjects)}$a(E,L,0,g.sortObjects),v.finish(),g.sortObjects===!0&&v.sort(ne,ue),Y=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,Y&&De.addToRenderList(v,E),this.info.render.frame++,re===!0&&Q.beginShadows();const O=m.state.shadowsArray;ye.render(O,E,L),re===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();const B=v.opaque,F=v.transmissive;if(m.setupLights(),L.isArrayCamera){const ie=L.cameras;if(F.length>0)for(let pe=0,Me=ie.length;pe<Me;pe++){const we=ie[pe];Bc(B,F,E,we)}Y&&De.render(E);for(let pe=0,Me=ie.length;pe<Me;pe++){const we=ie[pe];Oc(v,E,we,we.viewport)}}else F.length>0&&Bc(B,F,E,L),Y&&De.render(E),Oc(v,E,L);R!==null&&(S.updateMultisampleRenderTarget(R),S.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(g,E,L),Qe.resetDefaultState(),k=-1,y=null,x.pop(),x.length>0?(m=x[x.length-1],re===!0&&Q.setGlobalState(g.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?v=M[M.length-1]:v=null};function $a(E,L,O,B){if(E.visible===!1)return;if(E.layers.test(L.layers)){if(E.isGroup)O=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(L);else if(E.isLight)m.pushLight(E),E.castShadow&&m.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||X.intersectsSprite(E)){B&&Te.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ee);const pe=$.update(E),Me=E.material;Me.visible&&v.push(E,pe,Me,O,Te.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||X.intersectsObject(E))){const pe=$.update(E),Me=E.material;if(B&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Te.copy(E.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Te.copy(pe.boundingSphere.center)),Te.applyMatrix4(E.matrixWorld).applyMatrix4(Ee)),Array.isArray(Me)){const we=pe.groups;for(let Ie=0,Ue=we.length;Ie<Ue;Ie++){const Re=we[Ie],Ke=Me[Re.materialIndex];Ke&&Ke.visible&&v.push(E,pe,Ke,O,Te.z,Re)}}else Me.visible&&v.push(E,pe,Me,O,Te.z,null)}}const ie=E.children;for(let pe=0,Me=ie.length;pe<Me;pe++)$a(ie[pe],L,O,B)}function Oc(E,L,O,B){const F=E.opaque,ie=E.transmissive,pe=E.transparent;m.setupLightsView(O),re===!0&&Q.setGlobalState(g.clippingPlanes,O),B&&oe.viewport(P.copy(B)),F.length>0&&Fs(F,L,O),ie.length>0&&Fs(ie,L,O),pe.length>0&&Fs(pe,L,O),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function Bc(E,L,O,B){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[B.id]===void 0&&(m.state.transmissionRenderTarget[B.id]=new Ln(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?Ti:Cn,minFilter:ji,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Je.workingColorSpace}));const ie=m.state.transmissionRenderTarget[B.id],pe=B.viewport||P;ie.setSize(pe.z,pe.w);const Me=g.getRenderTarget();g.setRenderTarget(ie),g.getClearColor(V),q=g.getClearAlpha(),q<1&&g.setClearColor(16777215,.5),g.clear(),Y&&De.render(O);const we=g.toneMapping;g.toneMapping=ki;const Ie=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),m.setupLightsView(B),re===!0&&Q.setGlobalState(g.clippingPlanes,B),Fs(E,O,B),S.updateMultisampleRenderTarget(ie),S.updateRenderTargetMipmap(ie),J.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let Re=0,Ke=L.length;Re<Ke;Re++){const nt=L[Re],Et=nt.object,Mt=nt.geometry,et=nt.material,Ce=nt.group;if(et.side===Zn&&Et.layers.test(B.layers)){const Rt=et.side;et.side=Wt,et.needsUpdate=!0,Vc(Et,O,B,Mt,et,Ce),et.side=Rt,et.needsUpdate=!0,Ue=!0}}Ue===!0&&(S.updateMultisampleRenderTarget(ie),S.updateRenderTargetMipmap(ie))}g.setRenderTarget(Me),g.setClearColor(V,q),Ie!==void 0&&(B.viewport=Ie),g.toneMapping=we}function Fs(E,L,O){const B=L.isScene===!0?L.overrideMaterial:null;for(let F=0,ie=E.length;F<ie;F++){const pe=E[F],Me=pe.object,we=pe.geometry,Ie=B===null?pe.material:B,Ue=pe.group;Me.layers.test(O.layers)&&Vc(Me,L,O,we,Ie,Ue)}}function Vc(E,L,O,B,F,ie){E.onBeforeRender(g,L,O,B,F,ie),E.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),F.onBeforeRender(g,L,O,B,E,ie),F.transparent===!0&&F.side===Zn&&F.forceSinglePass===!1?(F.side=Wt,F.needsUpdate=!0,g.renderBufferDirect(O,L,B,F,E,ie),F.side=wi,F.needsUpdate=!0,g.renderBufferDirect(O,L,B,F,E,ie),F.side=Zn):g.renderBufferDirect(O,L,B,F,E,ie),E.onAfterRender(g,L,O,B,F,ie)}function zs(E,L,O){L.isScene!==!0&&(L=Xe);const B=de.get(E),F=m.state.lights,ie=m.state.shadowsArray,pe=F.state.version,Me=ke.getParameters(E,F.state,ie,L,O),we=ke.getProgramCacheKey(Me);let Ie=B.programs;B.environment=E.isMeshStandardMaterial?L.environment:null,B.fog=L.fog,B.envMap=(E.isMeshStandardMaterial?U:b).get(E.envMap||B.environment),B.envMapRotation=B.environment!==null&&E.envMap===null?L.environmentRotation:E.envMapRotation,Ie===void 0&&(E.addEventListener("dispose",He),Ie=new Map,B.programs=Ie);let Ue=Ie.get(we);if(Ue!==void 0){if(B.currentProgram===Ue&&B.lightsStateVersion===pe)return Gc(E,Me),Ue}else Me.uniforms=ke.getUniforms(E),E.onBeforeCompile(Me,g),Ue=ke.acquireProgram(Me,we),Ie.set(we,Ue),B.uniforms=Me.uniforms;const Re=B.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Re.clippingPlanes=Q.uniform),Gc(E,Me),B.needsLights=nf(E),B.lightsStateVersion=pe,B.needsLights&&(Re.ambientLightColor.value=F.state.ambient,Re.lightProbe.value=F.state.probe,Re.directionalLights.value=F.state.directional,Re.directionalLightShadows.value=F.state.directionalShadow,Re.spotLights.value=F.state.spot,Re.spotLightShadows.value=F.state.spotShadow,Re.rectAreaLights.value=F.state.rectArea,Re.ltc_1.value=F.state.rectAreaLTC1,Re.ltc_2.value=F.state.rectAreaLTC2,Re.pointLights.value=F.state.point,Re.pointLightShadows.value=F.state.pointShadow,Re.hemisphereLights.value=F.state.hemi,Re.directionalShadowMap.value=F.state.directionalShadowMap,Re.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Re.spotShadowMap.value=F.state.spotShadowMap,Re.spotLightMatrix.value=F.state.spotLightMatrix,Re.spotLightMap.value=F.state.spotLightMap,Re.pointShadowMap.value=F.state.pointShadowMap,Re.pointShadowMatrix.value=F.state.pointShadowMatrix),B.currentProgram=Ue,B.uniformsList=null,Ue}function Hc(E){if(E.uniformsList===null){const L=E.currentProgram.getUniforms();E.uniformsList=ka.seqWithValue(L.seq,E.uniforms)}return E.uniformsList}function Gc(E,L){const O=de.get(E);O.outputColorSpace=L.outputColorSpace,O.batching=L.batching,O.batchingColor=L.batchingColor,O.instancing=L.instancing,O.instancingColor=L.instancingColor,O.instancingMorph=L.instancingMorph,O.skinning=L.skinning,O.morphTargets=L.morphTargets,O.morphNormals=L.morphNormals,O.morphColors=L.morphColors,O.morphTargetsCount=L.morphTargetsCount,O.numClippingPlanes=L.numClippingPlanes,O.numIntersection=L.numClipIntersection,O.vertexAlphas=L.vertexAlphas,O.vertexTangents=L.vertexTangents,O.toneMapping=L.toneMapping}function ef(E,L,O,B,F){L.isScene!==!0&&(L=Xe),S.resetTextureUnits();const ie=L.fog,pe=B.isMeshStandardMaterial?L.environment:null,Me=R===null?g.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Ir,we=(B.isMeshStandardMaterial?U:b).get(B.envMap||pe),Ie=B.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Ue=!!O.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Re=!!O.morphAttributes.position,Ke=!!O.morphAttributes.normal,nt=!!O.morphAttributes.color;let Et=ki;B.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Et=g.toneMapping);const Mt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,et=Mt!==void 0?Mt.length:0,Ce=de.get(B),Rt=m.state.lights;if(re===!0&&(xe===!0||E!==y)){const Bt=E===y&&B.id===k;Q.setState(B,E,Bt)}let it=!1;B.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==Rt.state.version||Ce.outputColorSpace!==Me||F.isBatchedMesh&&Ce.batching===!1||!F.isBatchedMesh&&Ce.batching===!0||F.isBatchedMesh&&Ce.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ce.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ce.instancing===!1||!F.isInstancedMesh&&Ce.instancing===!0||F.isSkinnedMesh&&Ce.skinning===!1||!F.isSkinnedMesh&&Ce.skinning===!0||F.isInstancedMesh&&Ce.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ce.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ce.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ce.instancingMorph===!1&&F.morphTexture!==null||Ce.envMap!==we||B.fog===!0&&Ce.fog!==ie||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==Q.numPlanes||Ce.numIntersection!==Q.numIntersection)||Ce.vertexAlphas!==Ie||Ce.vertexTangents!==Ue||Ce.morphTargets!==Re||Ce.morphNormals!==Ke||Ce.morphColors!==nt||Ce.toneMapping!==Et||Ce.morphTargetsCount!==et)&&(it=!0):(it=!0,Ce.__version=B.version);let vn=Ce.currentProgram;it===!0&&(vn=zs(B,L,F));let ir=!1,Jt=!1,Xr=!1;const pt=vn.getUniforms(),an=Ce.uniforms;if(oe.useProgram(vn.program)&&(ir=!0,Jt=!0,Xr=!0),B.id!==k&&(k=B.id,Jt=!0),ir||y!==E){oe.buffers.depth.getReversed()?(se.copy(E.projectionMatrix),im(se),rm(se),pt.setValue(w,"projectionMatrix",se)):pt.setValue(w,"projectionMatrix",E.projectionMatrix),pt.setValue(w,"viewMatrix",E.matrixWorldInverse);const qt=pt.map.cameraPosition;qt!==void 0&&qt.setValue(w,Ae.setFromMatrixPosition(E.matrixWorld)),_e.logarithmicDepthBuffer&&pt.setValue(w,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&pt.setValue(w,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,Jt=!0,Xr=!0)}if(F.isSkinnedMesh){pt.setOptional(w,F,"bindMatrix"),pt.setOptional(w,F,"bindMatrixInverse");const Bt=F.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),pt.setValue(w,"boneTexture",Bt.boneTexture,S))}F.isBatchedMesh&&(pt.setOptional(w,F,"batchingTexture"),pt.setValue(w,"batchingTexture",F._matricesTexture,S),pt.setOptional(w,F,"batchingIdTexture"),pt.setValue(w,"batchingIdTexture",F._indirectTexture,S),pt.setOptional(w,F,"batchingColorTexture"),F._colorsTexture!==null&&pt.setValue(w,"batchingColorTexture",F._colorsTexture,S));const on=O.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&Fe.update(F,O,vn),(Jt||Ce.receiveShadow!==F.receiveShadow)&&(Ce.receiveShadow=F.receiveShadow,pt.setValue(w,"receiveShadow",F.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(an.envMap.value=we,an.flipEnvMap.value=we.isCubeTexture&&we.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&L.environment!==null&&(an.envMapIntensity.value=L.environmentIntensity),Jt&&(pt.setValue(w,"toneMappingExposure",g.toneMappingExposure),Ce.needsLights&&tf(an,Xr),ie&&B.fog===!0&&le.refreshFogUniforms(an,ie),le.refreshMaterialUniforms(an,B,G,te,m.state.transmissionRenderTarget[E.id]),ka.upload(w,Hc(Ce),an,S)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(ka.upload(w,Hc(Ce),an,S),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&pt.setValue(w,"center",F.center),pt.setValue(w,"modelViewMatrix",F.modelViewMatrix),pt.setValue(w,"normalMatrix",F.normalMatrix),pt.setValue(w,"modelMatrix",F.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){const Bt=B.uniformsGroups;for(let qt=0,Xa=Bt.length;qt<Xa;qt++){const Ri=Bt[qt];C.update(Ri,vn),C.bind(Ri,vn)}}return vn}function tf(E,L){E.ambientLightColor.needsUpdate=L,E.lightProbe.needsUpdate=L,E.directionalLights.needsUpdate=L,E.directionalLightShadows.needsUpdate=L,E.pointLights.needsUpdate=L,E.pointLightShadows.needsUpdate=L,E.spotLights.needsUpdate=L,E.spotLightShadows.needsUpdate=L,E.rectAreaLights.needsUpdate=L,E.hemisphereLights.needsUpdate=L}function nf(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,L,O){de.get(E.texture).__webglTexture=L,de.get(E.depthTexture).__webglTexture=O;const B=de.get(E);B.__hasExternalTextures=!0,B.__autoAllocateDepthBuffer=O===void 0,B.__autoAllocateDepthBuffer||J.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),B.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,L){const O=de.get(E);O.__webglFramebuffer=L,O.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(E,L=0,O=0){R=E,T=L,A=O;let B=!0,F=null,ie=!1,pe=!1;if(E){const we=de.get(E);if(we.__useDefaultFramebuffer!==void 0)oe.bindFramebuffer(w.FRAMEBUFFER,null),B=!1;else if(we.__webglFramebuffer===void 0)S.setupRenderTarget(E);else if(we.__hasExternalTextures)S.rebindTextures(E,de.get(E.texture).__webglTexture,de.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Re=E.depthTexture;if(we.__boundDepthTexture!==Re){if(Re!==null&&de.has(Re)&&(E.width!==Re.image.width||E.height!==Re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");S.setupDepthRenderbuffer(E)}}const Ie=E.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(pe=!0);const Ue=de.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ue[L])?F=Ue[L][O]:F=Ue[L],ie=!0):E.samples>0&&S.useMultisampledRTT(E)===!1?F=de.get(E).__webglMultisampledFramebuffer:Array.isArray(Ue)?F=Ue[O]:F=Ue,P.copy(E.viewport),I.copy(E.scissor),z=E.scissorTest}else P.copy(me).multiplyScalar(G).floor(),I.copy(Le).multiplyScalar(G).floor(),z=Ye;if(oe.bindFramebuffer(w.FRAMEBUFFER,F)&&B&&oe.drawBuffers(E,F),oe.viewport(P),oe.scissor(I),oe.setScissorTest(z),ie){const we=de.get(E.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+L,we.__webglTexture,O)}else if(pe){const we=de.get(E.texture),Ie=L||0;w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,we.__webglTexture,O||0,Ie)}k=-1},this.readRenderTargetPixels=function(E,L,O,B,F,ie,pe){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=de.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&pe!==void 0&&(Me=Me[pe]),Me){oe.bindFramebuffer(w.FRAMEBUFFER,Me);try{const we=E.texture,Ie=we.format,Ue=we.type;if(!_e.textureFormatReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!_e.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=E.width-B&&O>=0&&O<=E.height-F&&w.readPixels(L,O,B,F,ze.convert(Ie),ze.convert(Ue),ie)}finally{const we=R!==null?de.get(R).__webglFramebuffer:null;oe.bindFramebuffer(w.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(E,L,O,B,F,ie,pe){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=de.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&pe!==void 0&&(Me=Me[pe]),Me){const we=E.texture,Ie=we.format,Ue=we.type;if(!_e.textureFormatReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!_e.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(L>=0&&L<=E.width-B&&O>=0&&O<=E.height-F){oe.bindFramebuffer(w.FRAMEBUFFER,Me);const Re=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,Re),w.bufferData(w.PIXEL_PACK_BUFFER,ie.byteLength,w.STREAM_READ),w.readPixels(L,O,B,F,ze.convert(Ie),ze.convert(Ue),0);const Ke=R!==null?de.get(R).__webglFramebuffer:null;oe.bindFramebuffer(w.FRAMEBUFFER,Ke);const nt=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await nm(w,nt,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,Re),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,ie),w.deleteBuffer(Re),w.deleteSync(nt),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,L=null,O=0){E.isTexture!==!0&&(br("WebGLRenderer: copyFramebufferToTexture function signature has changed."),L=arguments[0]||null,E=arguments[1]);const B=Math.pow(2,-O),F=Math.floor(E.image.width*B),ie=Math.floor(E.image.height*B),pe=L!==null?L.x:0,Me=L!==null?L.y:0;S.setTexture2D(E,0),w.copyTexSubImage2D(w.TEXTURE_2D,O,0,0,pe,Me,F,ie),oe.unbindTexture()};const rf=w.createFramebuffer(),sf=w.createFramebuffer();this.copyTextureToTexture=function(E,L,O=null,B=null,F=0,ie=null){E.isTexture!==!0&&(br("WebGLRenderer: copyTextureToTexture function signature has changed."),B=arguments[0]||null,E=arguments[1],L=arguments[2],ie=arguments[3]||0,O=null),ie===null&&(F!==0?(br("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ie=F,F=0):ie=0);let pe,Me,we,Ie,Ue,Re,Ke,nt,Et;const Mt=E.isCompressedTexture?E.mipmaps[ie]:E.image;if(O!==null)pe=O.max.x-O.min.x,Me=O.max.y-O.min.y,we=O.isBox3?O.max.z-O.min.z:1,Ie=O.min.x,Ue=O.min.y,Re=O.isBox3?O.min.z:0;else{const on=Math.pow(2,-F);pe=Math.floor(Mt.width*on),Me=Math.floor(Mt.height*on),E.isDataArrayTexture?we=Mt.depth:E.isData3DTexture?we=Math.floor(Mt.depth*on):we=1,Ie=0,Ue=0,Re=0}B!==null?(Ke=B.x,nt=B.y,Et=B.z):(Ke=0,nt=0,Et=0);const et=ze.convert(L.format),Ce=ze.convert(L.type);let Rt;L.isData3DTexture?(S.setTexture3D(L,0),Rt=w.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(S.setTexture2DArray(L,0),Rt=w.TEXTURE_2D_ARRAY):(S.setTexture2D(L,0),Rt=w.TEXTURE_2D),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,L.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,L.unpackAlignment);const it=w.getParameter(w.UNPACK_ROW_LENGTH),vn=w.getParameter(w.UNPACK_IMAGE_HEIGHT),ir=w.getParameter(w.UNPACK_SKIP_PIXELS),Jt=w.getParameter(w.UNPACK_SKIP_ROWS),Xr=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,Mt.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Mt.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Ie),w.pixelStorei(w.UNPACK_SKIP_ROWS,Ue),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Re);const pt=E.isDataArrayTexture||E.isData3DTexture,an=L.isDataArrayTexture||L.isData3DTexture;if(E.isDepthTexture){const on=de.get(E),Bt=de.get(L),qt=de.get(on.__renderTarget),Xa=de.get(Bt.__renderTarget);oe.bindFramebuffer(w.READ_FRAMEBUFFER,qt.__webglFramebuffer),oe.bindFramebuffer(w.DRAW_FRAMEBUFFER,Xa.__webglFramebuffer);for(let Ri=0;Ri<we;Ri++)pt&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,de.get(E).__webglTexture,F,Re+Ri),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,de.get(L).__webglTexture,ie,Et+Ri)),w.blitFramebuffer(Ie,Ue,pe,Me,Ke,nt,pe,Me,w.DEPTH_BUFFER_BIT,w.NEAREST);oe.bindFramebuffer(w.READ_FRAMEBUFFER,null),oe.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(F!==0||E.isRenderTargetTexture||de.has(E)){const on=de.get(E),Bt=de.get(L);oe.bindFramebuffer(w.READ_FRAMEBUFFER,rf),oe.bindFramebuffer(w.DRAW_FRAMEBUFFER,sf);for(let qt=0;qt<we;qt++)pt?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,on.__webglTexture,F,Re+qt):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,on.__webglTexture,F),an?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Bt.__webglTexture,ie,Et+qt):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Bt.__webglTexture,ie),F!==0?w.blitFramebuffer(Ie,Ue,pe,Me,Ke,nt,pe,Me,w.COLOR_BUFFER_BIT,w.NEAREST):an?w.copyTexSubImage3D(Rt,ie,Ke,nt,Et+qt,Ie,Ue,pe,Me):w.copyTexSubImage2D(Rt,ie,Ke,nt,Ie,Ue,pe,Me);oe.bindFramebuffer(w.READ_FRAMEBUFFER,null),oe.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else an?E.isDataTexture||E.isData3DTexture?w.texSubImage3D(Rt,ie,Ke,nt,Et,pe,Me,we,et,Ce,Mt.data):L.isCompressedArrayTexture?w.compressedTexSubImage3D(Rt,ie,Ke,nt,Et,pe,Me,we,et,Mt.data):w.texSubImage3D(Rt,ie,Ke,nt,Et,pe,Me,we,et,Ce,Mt):E.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,ie,Ke,nt,pe,Me,et,Ce,Mt.data):E.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,ie,Ke,nt,Mt.width,Mt.height,et,Mt.data):w.texSubImage2D(w.TEXTURE_2D,ie,Ke,nt,pe,Me,et,Ce,Mt);w.pixelStorei(w.UNPACK_ROW_LENGTH,it),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,vn),w.pixelStorei(w.UNPACK_SKIP_PIXELS,ir),w.pixelStorei(w.UNPACK_SKIP_ROWS,Jt),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Xr),ie===0&&L.generateMipmaps&&w.generateMipmap(Rt),oe.unbindTexture()},this.copyTextureToTexture3D=function(E,L,O=null,B=null,F=0){return E.isTexture!==!0&&(br("WebGLRenderer: copyTextureToTexture3D function signature has changed."),O=arguments[0]||null,B=arguments[1]||null,E=arguments[2],L=arguments[3],F=arguments[4]||0),br('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,L,O,B,F)},this.initRenderTarget=function(E){de.get(E).__webglFramebuffer===void 0&&S.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?S.setTextureCube(E,0):E.isData3DTexture?S.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?S.setTexture2DArray(E,0):S.setTexture2D(E,0),oe.unbindTexture()},this.resetState=function(){T=0,A=0,R=null,oe.reset(),Qe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}}const Qu=.25,zl=1.35,tt=(i,e=.9,t=0)=>new Cl({color:i,roughness:e,metalness:t}),eh=i=>{const e=tt(i,1);return e.flatShading=!0,e},Sd={board:tt(14936040),grass:tt(11121564),road:tt(8818580),walk:tt(13620179),mark:tt(15922163),neighbour:tt(14935266),wall:tt(15658732),plinth:tt(9212822),inner:tt(15987698),cap:tt(2372155),slab:tt(13947596),roof:tt(12040630),metal:tt(3884363,.5,.3),glass:tt(5005677,.08,.55),timber:tt(11110243,.75),oak:tt(13483170,.7),tile:tt(12832980,.6),screed:tt(13225163),door:tt(16447732,.6),soft:tt(9413547),white:tt(16250869,.6),stair:tt(12567491),asphalt:tt(10857648),stall:tt(12896715),ztp:tt(8825287),leaf:eh(7767404),leaf2:eh(8819835),trunk:tt(8088150),car1:tt(15330284,.35,.2),car2:tt(6255232,.35,.2),car3:tt(10700091,.35,.2),carglass:tt(2964034,.2,.3)};class Ns{constructor(){Pe(this,"buf",new Map)}box(e,t,n,r,s){if(t.u1-t.u0<.004||t.v1-t.v0<.004||r-n<.004)return;const a=this.buf.get(s)??{p:[],n:[]};this.buf.set(s,a);const o=[[t.u0,t.v0],[t.u1,t.v0],[t.u1,t.v1],[t.u0,t.v1]].map(([u,h])=>{const d=_t(e,u,h);return[d.x,-d.y]}),l=(u,h,d,f,p,_)=>{a.p.push(u[0],d,u[1],h[0],d,h[1],h[0],f,h[1],u[0],d,u[1],h[0],f,h[1],u[0],f,u[1]);for(let v=0;v<6;v++)a.n.push(p,0,_)},c=[[e.uy,e.ux],[e.ux,-e.uy],[-e.uy,-e.ux],[-e.ux,e.uy]];for(let u=0;u<4;u++)l(o[u],o[(u+1)%4],n,r,c[u][0],c[u][1]);for(const[u,h]of[[r,1],[n,-1]]){const d=h>0?[0,1,2,0,2,3]:[0,2,1,0,3,2];for(const f of d)a.p.push(o[f][0],u,o[f][1]),a.n.push(0,h,0)}}into(e){for(const[t,{p:n,n:r}]of this.buf){const s=new sn;s.setAttribute("position",new kt(n,3)),s.setAttribute("normal",new kt(r,3)),e.add(Ra(s,t))}}}function Ra(i,e){const t=new dt(i,Sd[e]);return t.castShadow=t.receiveShadow=!0,t.name=e,t}function yi(i,e,t,n,r=!1,s=[]){const a=new md(i.map(c=>new ee(c.x,c.y)));for(const c of s)a.holes.push(new Nl(c.map(u=>new ee(u.x,u.y))));const o=new Ec(a,{depth:t-e,bevelEnabled:!1});o.rotateX(-Math.PI/2),o.translate(0,e,0);const l=Ra(o,n);return l.castShadow=r,l}const ni=i=>{const e=new ls;return e.name=i,e},t1={bed:[.45,"soft"],wardrobe:[1.33,"white"],sofa:[.42,"soft"],tv:[.45,"oak"],desk:[.74,"oak"],table:[.74,"oak"],table2:[.74,"oak"],counter:[.9,"white"],counter2:[.9,"white"],tub:[.55,"white"],shower:[.05,"white"],wc:[.42,"white"],sink:[.85,"white"],washer:[.85,"white"]};function n1(i,e,t,n,r,s,a){const o=t.kind==="ext"?"wall":"inner",l=a?zl:r,c=(f,p,_,v)=>{const m=ps(t,f,p),M=Math.min(v,l);M<=_||(t.kind==="ext"&&s&&_<.3?(i.box(e,m,n+_,n+Math.min(.3,M),"plinth"),M>.3&&i.box(e,m,n+.3,n+M,o)):i.box(e,m,n+_,n+M,o),a&&M===l&&i.box(e,m,n+M,n+M+.012,"cap"))};for(const[f,p]of Sh(t))c(f,p,0,r);const u=t.dir==="u"?e.D:e.L,h=t.c<u/2?-1:1,d=(f,p,_,v)=>{const m=t.c+h*t.t/2,M=m-h*_,x=m-h*v,g=Math.min(M,x),N=Math.max(M,x);return t.dir==="u"?{u0:f,u1:p,v0:g,v1:N}:{u0:g,u1:N,v0:f,v1:p}};for(const f of t.cuts){f.sill>.01&&c(f.s0,f.s1,0,f.sill),f.head<r-.01&&c(f.s0,f.s1,f.head,r);const p=n+f.sill,_=n+Math.min(f.head,l);if(t.kind!=="ext"){f.kind==="lift"&&i.box(e,ps({...t,t:.06},f.s0,f.s1),p,_,"metal"),f.kind==="door"&&!a&&i.box(e,ps({...t,t:.04},f.s0+.02,f.s1-.02),p,_-.02,"door");continue}if(_-p<.1)continue;const v=.06,m=.16,M=.23,x=f.s1-f.s0;if(f.kind==="entrance"){i.box(e,d(f.s0,f.s1,.2,.25),p,_,"timber"),a||i.box(e,d(f.s0-.3,f.s1+.3,-1.1,0),n+f.head+.12,n+f.head+.24,"metal");continue}i.box(e,d(f.s0+v,f.s1-v,.19,.205),p+v,_-(a?0:v),"glass");const g=Math.max(1,Math.round(x/1.1));for(let N=0;N<=g;N++){const T=f.s0+(x-v)*N/g;i.box(e,d(T,T+v,m,M),p,_,"metal")}if(i.box(e,d(f.s0,f.s1,m,M),p,p+v,"metal"),a||i.box(e,d(f.s0,f.s1,m,M),_-v,_,"metal"),f.sill>.01&&i.box(e,d(f.s0-.03,f.s1+.03,-.04,m),p-.03,p,"metal"),f.shade&&!a){const N=Math.min(.9,x*.38),T=Math.max(4,Math.round(N/.085));for(let A=0;A<T;A++)i.box(e,d(f.s0-.05+N*A/T,f.s0-.05+N*A/T+.05,-.07,-.02),p-.04,_+.05,"timber");for(const A of[p+.1,_-.15])i.box(e,d(f.s0-.05,f.s0-.05+N-.03,-.045,-.02),A,A+.05,"timber")}}}function i1(i,e,t,n,r){i.box(e,t,n-.2,n-.02,"slab");const s=t.v1<=.02?"v1":t.v0>=e.D-.02?"v0":t.u1<=.02?"u1":"u0",a=.03,o=1.05;for(const l of["u0","u1","v0","v1"].filter(c=>c!==s)){const c=l==="u0"?{...t,u1:t.u0+a}:l==="u1"?{...t,u0:t.u1-a}:l==="v0"?{...t,v1:t.v0+a}:{...t,v0:t.v1-a};i.box(e,c,n+o-.04,n+o,"metal"),i.box(e,c,n+.05,n+.08,"metal");const u=l[0]==="v",h=u?c.u1-c.u0:c.v1-c.v0,d=Math.round(h/.13);for(let f=0;f<=d;f++){const p=(h-.014)*f/d;i.box(e,u?{u0:c.u0+p,u1:c.u0+p+.014,v0:c.v0+.008,v1:c.v1-.008}:{v0:c.v0+p,v1:c.v0+p+.014,u0:c.u0+.008,u1:c.u1-.008},n+.08,n+o-.04,"metal")}}}function r1(i,e,t,n,r,s,a){const o=nc(t,e,a),l=a?.1:.35,c=o[0]==="v",u=c?t.v1-t.v0:t.u1-t.u0,h=c?t.u1-t.u0:t.v1-t.v0,d=.1,f=h/2-d,p=.35,_=u-l-f,v=Math.max(6,Math.round(r/2/.17)),m=(x,g,N,T)=>{const[A,R]=o==="v1"?[t.v1-T,t.v1-N]:o==="v0"?[t.v0+N,t.v0+T]:o==="u1"?[t.u1-T,t.u1-N]:[t.u0+N,t.u0+T];return c?{u0:t.u0+x,u1:t.u0+g,v0:A,v1:R}:{u0:A,u1:R,v0:t.v0+x,v1:t.v0+g}},M=(x,g,N,T,A)=>{A<s&&i.box(e,m(x,g,N,T),n+Math.max(0,A-.3),n+A,"stair")};for(let x=0;x<v;x++){const g=p+(_-p)*x/v,N=p+(_-p)*(x+1)/v;M(d,h/2-.05,g,N,r/2*((x+1)/v)),M(h/2+.05,h-d,g,N,r-r/2*((x+1)/v)+r/2/v)}M(d,h-d,_,u-l,r/2)}function s1(i,e){e!==null&&e>=i.building.floors.length&&(e=null);const t=ni("building"),n=ei(i.building.footprint),r=i.params.storey_h,s={u0:0,u1:n.L,v0:0,v1:n.D},a={u0:.02,u1:n.L-.02,v0:.02,v1:n.D-.02};for(const o of i.building.floors){if(e!==null&&o.index>e)break;const l=new Ns,c=ni(`floor-${o.index}`),u=o.index===e,h=o.z;c.userData={z:h};const d=o.index>0?o.cores.map(f=>({...gt(n,f.stair),e:f.stair_open?.1:.3})):[];if(!d.length)l.box(n,a,h-(o.index?Qu:.02),h,"slab");else{const f=[a.u0,a.u1,...d.flatMap(p=>[p.u0+.1,p.u1-.1])].sort((p,_)=>p-_);for(let p=0;p+1<f.length;p++){const _=(f[p]+f[p+1])/2,v=d.filter(m=>m.u0<_&&m.u1>_).map(m=>[m.v0+m.e,m.v1-m.e]);for(const[m,M]of tc([[a.v0,a.v1]],v))l.box(n,{u0:f[p],u1:f[p+1],v0:m,v1:M},h-Qu,h,"slab")}}for(const f of Eh(i,o,n))(f.kind==="ext"||u)&&n1(l,n,f,h,r,o.index===0,u);for(const f of o.units){if(f.balcony){const p=gt(n,f.balcony);o.index===0?l.box(n,p,.02,.07,"timber"):i1(l,n,p,h,u)}if(u){for(const p of f.rooms)l.box(n,gt(n,p.poly),h,h+.015,p.zone==="Wet"?"tile":"oak");for(const p of Ah(n,f))for(const _ of p){const[v,m]=t1[_.kind]??[.5,"soft"],M=(x,g,N,T,A,R,k)=>{const y=_.map(x,g),P=_.map(N,T);l.box(n,{u0:Math.min(y[0],P[0]),u1:Math.max(y[0],P[0]),v0:Math.min(y[1],P[1]),v1:Math.max(y[1],P[1])},h+A,h+R,k)};if(_.kind.startsWith("table")){M(0,.45,_.w,_.d-.45,v-.05,v,m),M(_.w/2-.08,_.d/2-.25,_.w/2+.08,_.d/2+.25,.015,v-.05,m);const x=Math.max(1,Math.round(_.w/.65));for(let g=0;g<x;g++){const N=_.w*(g+.5)/x;M(N-.2,0,N+.2,.4,.4,.45,"soft"),M(N-.2,_.d-.4,N+.2,_.d,.4,.45,"soft")}}else M(0,0,_.w,_.d,.015,v,m),_.kind==="bed"&&(M(0,0,_.w,.06,v,.95,"oak"),M(.08,.1,_.w-.08,.5,v,v+.1,"white")),_.kind==="sofa"&&M(0,0,_.w,.2,v,.8,"soft"),_.kind==="counter"&&_.w>2&&M(0,0,.6,_.d,v,zl-.01,"white")}}}if(u){for(const f of o.cores)if(l.box(n,gt(n,f.poly),h,h+.012,"screed"),f.lift){const p=gt(n,f.lift);l.box(n,{u0:p.u0+.2,u1:p.u1-.2,v0:p.v0+.2,v1:p.v1-.2},h+.012,h+1.2,"metal")}}for(const f of o.cores)(u||o.index<i.building.floors.length-1)&&r1(l,n,gt(n,f.stair),h,r,u?zl:r,f.stair_open);l.into(c),t.add(c)}if(e===null){const o=new Ns,l=i.building.floors.length*r,c=.35,u=.55,h=ni("roof");o.box(n,a,l,l+.12,"roof");for(const d of[{...s,v1:c},{...s,v0:n.D-c},{u0:0,u1:c,v0:c,v1:n.D-c},{u0:n.L-c,u1:n.L,v0:c,v1:n.D-c}])o.box(n,d,l,l+u,"wall"),o.box(n,d,l+u,l+u+.04,"metal");for(const d of i.building.floors[0].cores)d.lift&&o.box(n,gt(n,d.lift),l+.12,l+1.1,"wall");o.into(h),t.add(h)}return t}function a1(i,e){const t=ni("site"),n=En(ai(i.plot)),r=n.reduce((l,c)=>l+c.x,0)/n.length,s=n.reduce((l,c)=>l+c.y,0)/n.length,a=new dt(new bc(500,64),Sd.board);a.rotation.x=-Math.PI/2,a.position.set(r,-.03,-s),a.receiveShadow=!0,t.add(a);const o=yi(n,-.02,0,"grass");o.name="plot",t.add(o);for(const l of i.roads??[])t.add(yi(Th(l.line,l.width),-.025,-.01,"road"));for(const l of ic(i)){t.add(yi(l.walk,-.02,.04,"walk"),yi(l.road,-.02,0,"road"));const[c,u]=l.mark,h=Math.hypot(u.x-c.x,u.y-c.y),d={o:c,ux:(u.x-c.x)/h,uy:(u.y-c.y)/h,L:h,D:1},f=new Ns;for(let p=1;p+2<h;p+=5)f.box(d,{u0:p,u1:p+2,v0:-.06,v1:.06},0,.006,"mark");f.into(t)}for(const l of i.neighbours)t.add(yi(En(ai(l.footprint)),0,l.height_m,"neighbour",!0));if(e){const l=ni("trees");wh(i,e).forEach((c,u)=>{const h=Ra(new Mc(.1,.14,c.h*.45,6),"trunk"),d=u%2?"leaf":"leaf2";h.position.set(c.x,c.h*.22,-c.y),l.add(h);for(const[f,p,_,v]of[[0,.62,0,.8],[.42,.52,.28,.55],[-.42,.56,-.22,.58],[.1,.82,-.12,.52],[-.12,.5,.42,.5]]){const m=Ra(new Sc(c.r*v,1),d);m.position.set(c.x+f*c.r,c.h*p,-c.y+_*c.r),m.scale.y=.9,l.add(m)}}),t.add(l)}return t}function o1(i){const e=ni("gardens"),t=new Ns,n=Sn(i).map(a=>a.building.footprint),r=.2,s=1.1;for(const a of i.lot.gardens??[]){const o=ei(a),l=c=>{const u=_t(o,(c.u0+c.u1)/2,(c.v0+c.v1)/2);return n.some(h=>{const d=gt(ei(h),{exterior:[u]}),f=ei(h);return d.u0>-.3&&d.u0<f.L+.3&&d.v0>-.3&&d.v0<f.D+.3})};for(const c of[{u0:0,u1:o.L,v0:0,v1:r},{u0:0,u1:o.L,v0:o.D-r,v1:o.D},{u0:0,u1:r,v0:0,v1:o.D},{u0:o.L-r,u1:o.L,v0:0,v1:o.D}])l(c)||t.box(o,c,0,s,"leaf")}return t.into(e),e}function l1(i){const e=ni("parking"),t=new Ns;i.lot.aisle.exterior.length>3&&e.add(yi(En(i.lot.aisle.exterior),-.015,.02,"asphalt"));for(const[n,r]of[[i.lot.paths,"walk"],[i.lot.drives,"asphalt"]])for(const s of n??[])e.add(yi(En(s.exterior),-.015,.02,r,!1,s.interiors.map(En)));return i.lot.stalls.forEach((n,r)=>{let s=ei(n.poly);if(e.add(yi(En(n.poly.exterior),-.015,.025,n.ztp?"ztp":"stall")),t.box(s,{u0:0,u1:s.D<s.L?s.L:.08,v0:0,v1:s.D<s.L?.08:s.D},.025,.03,"mark"),r*7%5===1||n.ztp)return;if(s.D<s.L){const u=n.poly.exterior[1],h=n.poly.exterior[2];s={o:u,ux:(h.x-u.x)/s.D,uy:(h.y-u.y)/s.D,L:s.D,D:s.L}}const a=s.L/2,o=s.D/2,l=["car1","car2","car1","car3"][r%4],c=(u,h,d)=>({u0:a-u/2,u1:a+u/2,v0:o+h,v1:o+d});t.box(s,c(1.78,-2.1,2.1),.3,.78,l),t.box(s,c(1.5,-1.4,.75),.78,1.32,"carglass"),t.box(s,c(1.46,-1.2,.5),1.32,1.4,l);for(const u of[-1.35,1.35])t.box(s,c(1.7,u-.32,u+.32),.025,.4,"carglass")}),t.into(e),e}function c1(i,e,t=null){const n=ni("model");if(n.add(a1(e,i)),i){const r=Sn(i).map(a=>s1(a,t)),s=r.length>1?ni("building"):r[0];r.length>1&&r.forEach((a,o)=>{a.name=`house-${o+1}`,s.add(a)}),n.add(s,l1(i),o1(i))}return n}function u1(i){i.traverse(e=>{var t;(t=e.geometry)==null||t.dispose()})}const zn=Math.PI/180,Ei={a:6377397155e-3,e2:.006674372230614},wd={a:6378137,e2:.0066943799901413},Dr=[485.021,169.465,483.839],gr=[7.786342,4.397554,4.102655].map(i=>i/3600*zn),Lo=Math.sqrt(Ei.e2),Rs=49.5*zn,Td=(24+50/60)*zn,Da=(30+17/60+17.30311/3600)*zn,Va=78.5*zn,h1=Ei.a*Math.sqrt(1-Ei.e2)/(1-Ei.e2*Math.sin(Rs)**2),ii=Math.sqrt(1+Ei.e2*Math.cos(Rs)**4/(1-Ei.e2)),d1=Math.asin(Math.sin(Rs)/ii),Ac=i=>((1+Lo*Math.sin(i))/(1-Lo*Math.sin(i)))**(Lo/2),Pd=Math.tan(Math.PI/4+d1/2)*Ac(Rs)**ii/Math.tan(Math.PI/4+Rs/2)**ii,xs=Math.sin(Va),Ad=.9999*h1/Math.tan(Va);function f1(i,e){const t=2*(Math.atan(Pd*Math.tan(i/2+Math.PI/4)**ii/Ac(i)**ii)-Math.PI/4),n=ii*(Td-e),r=Math.asin(Math.cos(Da)*Math.sin(t)+Math.sin(Da)*Math.cos(t)*Math.cos(n)),s=xs*Math.asin(Math.cos(t)*Math.sin(n)/Math.cos(r)),a=Ad*Math.tan(Math.PI/4+Va/2)**xs/Math.tan(r/2+Math.PI/4)**xs;return[-a*Math.sin(s),-a*Math.cos(s)]}function Il([i,e]){const t=Math.hypot(i,e),n=Math.atan2(-i,-e)/xs,r=2*(Math.atan((Ad/t)**(1/xs)*Math.tan(Math.PI/4+Va/2))-Math.PI/4),s=Math.asin(Math.cos(Da)*Math.sin(r)-Math.sin(Da)*Math.cos(r)*Math.cos(n)),a=Math.asin(Math.cos(r)*Math.sin(n)/Math.cos(s));let o=s;for(let l=0;l<10;l++)o=2*(Math.atan(Pd**(-1/ii)*Math.tan(s/2+Math.PI/4)**(1/ii)*Ac(o))-Math.PI/4);return[o,Td-a/ii]}const Nd=(i,e,t)=>{const n=i.a/Math.sqrt(1-i.e2*Math.sin(e)**2);return[n*Math.cos(e)*Math.cos(t),n*Math.cos(e)*Math.sin(t),n*(1-i.e2)*Math.sin(e)]},Rd=(i,[e,t,n])=>{const r=Math.hypot(e,t);let s=Math.atan2(n,r*(1-i.e2));for(let a=0;a<6;a++)s=Math.atan2(n+i.e2*(i.a/Math.sqrt(1-i.e2*Math.sin(s)**2))*Math.sin(s),r);return[s,Math.atan2(t,e)]},Dd=([i,e,t],n)=>[i-n*gr[2]*e+n*gr[1]*t,n*gr[2]*i+e-n*gr[0]*t,-n*gr[1]*i+n*gr[0]*e+t];function Cd(i,e){const t=Nd(wd,i*zn,e*zn);return f1(...Rd(Ei,Dd([t[0]-Dr[0],t[1]-Dr[1],t[2]-Dr[2]],-1)))}function Ld(i){const e=Dd(Nd(Ei,...Il(i)),1),[t,n]=Rd(wd,[e[0]+Dr[0],e[1]+Dr[1],e[2]+Dr[2]]);return[t/zn,n/zn]}function p1([i,e]){const t=Il([i,e]),n=Il([i,e+100]);return Math.atan2((n[1]-t[1])*Math.cos(t[0]),n[0]-t[0])/zn}const Fd=60,m1=6,Wi=i=>({x:i[0],y:i[1]}),rs=i=>Math.round(i*100)/100;function Nc(i,e){const t=i.flat(),n=t.map(s=>s[0]),r=t.map(s=>s[1]);return[Math.min(...n)-e,Math.min(...r)-e,Math.max(...n)+e,Math.max(...r)+e]}const v1=i=>{const[e,t]=Nc(i,0);return[Math.floor(e),Math.floor(t)]},Ul=(i,[e,t])=>i.map(n=>[n[0]-e,n[1]-t]);function _1(i,e){let t={d:1/0,at:i};for(const{line:n}of e)for(let r=0;r+1<n.length;r++){const[s,a]=[n[r],n[r+1]],o=a[0]-s[0],l=a[1]-s[1],c=Math.max(0,Math.min(1,((i[0]-s[0])*o+(i[1]-s[1])*l)/(o*o+l*l||1))),u=[s[0]+c*o,s[1]+c*l],h=Math.hypot(u[0]-i[0],u[1]-i[1]);h<t.d&&(t={d:h,at:u})}return t}function g1(i,e){const t=i.length,n=e.filter(d=>d.access),r=i.map(Wi),s=i.map((d,f)=>{const p=i[(f+1)%t],_=Math.hypot(p[0]-d[0],p[1]-d[1])||1,v=[(p[1]-d[1])/_,-(p[0]-d[0])/_],m=[(d[0]+p[0])/2,(d[1]+p[1])/2],M=_1(m,n),x=[(M.at[0]-m[0])/(M.d||1),(M.at[1]-m[1])/(M.d||1)],g=[.05,.25,.5,.75].every(N=>!Es({x:m[0]+N*(M.at[0]-m[0]),y:m[1]+N*(M.at[1]-m[1])},r));return{len:_,nrm:v,d:x[0]*v[0]+x[1]*v[1]>.7&&g?M.d:1/0}}),a=Math.min(...s.map(d=>d.d)),o=a<=40,l=s.map(d=>o&&d.d<=a+8),c=d=>s.reduce((f,p,_)=>d(_)&&(f<0||p.len>s[f].len)?_:f,-1),u=c(o?d=>l[d]:()=>!0),h=s[u].nrm;return{main:u,found:o,edges:s.map((d,f)=>f===u||l[f]?"Street":d.nrm[0]*h[0]+d.nrm[1]*h[1]<-.7?"Rear":"Side")}}function Ol(i,e){const[t,n,r,s]=Nc([i],0),a=i.map(Wi),o=e.map(Wi);let l=0,c=0;for(let u=0;u<14;u++)for(let h=0;h<14;h++){const d={x:t+(u+.5)/14*(r-t),y:n+(h+.5)/14*(s-n)};Es(d,a)&&(l++,Es(d,o)&&c++)}return l?c/l:0}const x1=(i,e)=>Math.min(...i.map(t=>ms(Wi(t),e.map(Wi))),...e.map(t=>ms(Wi(t),i.map(Wi)))),y1=(i,e)=>i.filter(t=>!e.some(n=>Ol(t,n)>.5&&Ol(n,t)>.5)).length;function b1(i,e,t,n,r,s){const a=r.map(p=>({...p,line:Ul(p.line,e)})),{edges:o,main:l,found:c}=g1(t,a);let u=0;const h=[];for(const p of n){const _=Ul(p.ring,e);if(Ol(_,t)>.5){u++;continue}x1(_,t)>Fd||h.push({footprint:_.map(v=>[rs(v[0]),rs(v[1])]),height_m:p.height??m1,...p.height?{}:{estimated:!0}})}const d=[e[0]+t.reduce((p,_)=>p+_[0],0)/t.length,e[1]+t.reduce((p,_)=>p+_[1],0)/t.length],f=Ld(d);return{removed:u,guessed:h.filter(p=>p.estimated).length,street:c,raw:{name:i,origin_5514:e,lat_lon:[Math.round(f[0]*1e5)/1e5,Math.round(f[1]*1e5)/1e5],grid_convergence_deg:rs(p1(d)),plot:t,edges:o,access:[t[l],t[(l+1)%t.length]],neighbours:h,roads:a.map(p=>({line:p.line.map(_=>[rs(_[0]),rs(_[1])]),width:p.width})),limits:Object.fromEntries(Object.keys(s).map(p=>[p,null])),terrain_z:null,notes:"Hranice z katastrálnej mapy (nie zameranie), budovy ZBGIS © ÚGKK SR (CC BY 4.0), cesty © prispievatelia OpenStreetMap."}}}const Bl="https://zbgis.skgeodesy.sk/zbgis/rest/services",M1="https://kataster.skgeodesy.sk/eskn/rest/services/VRM/parcels_c_view/MapServer",Fo=(i,e,t,n,r)=>`${i}/export?bbox=${e.map(s=>s.toFixed(2)).join(",")}&bboxSR=5514&imageSR=5514&size=${t},${n}&f=image&${r}`,th={map:(i,e,t)=>Fo(`${Bl}/ZBGIS/MapServer`,i,e,t,"format=png"),photo:(i,e,t)=>Fo(`${Bl}/Ortofoto/MapServer`,i,e,t,"format=jpg"),parcels:(i,e,t)=>Fo(M1,i,e,t,"format=png32&transparent=true")};async function Ha(i,e){const t=await fetch(i,{...e,signal:AbortSignal.timeout(2e4)});if(!t.ok)throw new Error(`HTTP ${t.status}`);const n=await t.json();if(n!=null&&n.error)throw new Error(String(n.error.message??"chyba služby"));return n}const zd=i=>i.reduce((e,t,n)=>{const r=i[(n+1)%i.length];return e+t[0]*r[1]-r[0]*t[1]},0),Vl=i=>Array.isArray(i)&&i.length>3&&i.every(e=>Array.isArray(e)&&Number.isFinite(e[0])&&Number.isFinite(e[1])),Hl=i=>i.map(e=>[e[0],e[1]]),Id=i=>Array.isArray(i)?i.filter(Vl).filter(e=>zd(e)<0).map(Hl):[];function k1(i){return(i.features??[]).flatMap(e=>{var n,r;const t=Number((n=e.attributes)==null?void 0:n.HGT);return Id((r=e.geometry)==null?void 0:r.rings).map(s=>{var a;return{ring:s,height:((a=e.attributes)==null?void 0:a.HGT)!=null&&t>0&&t<200?t:null}})})}const E1={motorway:11,trunk:9,primary:7.5,secondary:7,tertiary:6,unclassified:5,residential:5.5,living_street:5,service:3.5,pedestrian:4,track:3};function S1(i){var e;if(i.remark&&!((e=i.elements)!=null&&e.length))throw new Error("cesty sa nenačítali");return(i.elements??[]).flatMap(t=>{var o;const n=String(((o=t.tags)==null?void 0:o.highway)??"").replace(/_link$/,""),r=E1[n],s=(t.geometry??[]).filter(l=>Number.isFinite(l==null?void 0:l.lat)&&Number.isFinite(l==null?void 0:l.lon)).map(l=>Cd(l.lat,l.lon));if(!r||s.length<2)return[];const a=parseFloat(t.tags.width);return[{line:s,width:a>=2&&a<=30?a:r,access:!["motorway","trunk","pedestrian"].includes(n)}]})}function w1(i){var n,r,s,a,o,l;const e=(n=i.features)==null?void 0:n[0],t=Id((r=e==null?void 0:e.geometry)==null?void 0:r.rings)[0]??(Vl((a=(s=e==null?void 0:e.geometry)==null?void 0:s.rings)==null?void 0:a[0])?Hl(e.geometry.rings[0]):null);return t?{id:Number((o=e.attributes)==null?void 0:o.ID),number:String(((l=e.attributes)==null?void 0:l.PARCEL_NUMBER)??"?"),ring:t,holes:e.geometry.rings.filter(Vl).filter(c=>zd(c)>2).map(Hl)}:null}async function T1([i,e]){const t=new URLSearchParams({geometry:`${i.toFixed(2)},${e.toFixed(2)}`,geometryType:"esriGeometryPoint",inSR:"5514",outSR:"5514",spatialRel:"esriSpatialRelIntersects",outFields:"ID,PARCEL_NUMBER",returnGeometry:"true",f:"json"});return w1(await Ha(`/kataster/query?${t}`))}async function P1(i){const e=new URLSearchParams({geometry:i.map(t=>t.toFixed(2)).join(","),geometryType:"esriGeometryEnvelope",inSR:"5514",outSR:"5514",spatialRel:"esriSpatialRelIntersects",outFields:"HGT",returnGeometry:"true",f:"json"});return k1(await Ha(`${Bl}/ZBGIS/MapServer/41/query?${e}`))}async function A1([i,e,t,n]){const r=[[i,e],[t,e],[t,n],[i,n]].map(Ld),s=r.map(l=>l[0]),a=r.map(l=>l[1]),o=[Math.min(...s),Math.min(...a),Math.max(...s),Math.max(...a)].map(l=>l.toFixed(6)).join(",");return S1(await Ha("https://overpass-api.de/api/interpreter",{method:"POST",body:new URLSearchParams({data:`[out:json][timeout:15];way[highway](${o});out tags geom;`})}))}async function N1(i){const e=new URLSearchParams({format:"json",limit:"5",countrycodes:"sk","accept-language":"sk",q:i}),t=await Ha(`https://nominatim.openstreetmap.org/search?${e}`);return(Array.isArray(t)?t:[]).filter(n=>Number.isFinite(+n.lat)&&Number.isFinite(+n.lon)).map(n=>({name:String(n.display_name),at:Cd(+n.lat,+n.lon)}))}const la=.45,R1=i=>Math.abs(i.reduce((e,t,n)=>{const r=i[(n+1)%i.length];return e+t[0]*r[1]-r[0]*t[1]},0)/2),D1=i=>Math.round(i).toLocaleString("sk-SK");class C1{constructor(e,t){Pe(this,"cam",{x:-4e5,y:-1235e3,s:.0018});Pe(this,"base","map");Pe(this,"mode","trace");Pe(this,"picked",[]);Pe(this,"pen",[]);Pe(this,"closed",!1);Pe(this,"busy",!1);Pe(this,"opened",!1);Pe(this,"drag",null);Pe(this,"timer",0);Pe(this,"ticket",0);Pe(this,"session",0);Pe(this,"shown",{base:null,parcels:null});Pe(this,"view");Pe(this,"images");Pe(this,"svg");this.host=e,this.use=t,e.innerHTML=`<div class="mapbar">
        <form><input type="search" placeholder="Obec alebo adresa" aria-label="Obec alebo adresa"><button>Hľadať</button></form>
        <div class="seg base"><button data-b="map" class="on">Mapa</button><button data-b="photo">Letecká snímka</button></div>
        <div class="seg mode" hidden><button data-m="pick">Vybrať klikom</button><button data-m="trace">Obkresliť</button></div>
        <span class="grow"></span><button class="cancel">Zrušiť</button></div>
      <ul class="places" hidden></ul>
      <div class="mapview" tabindex="0" aria-label="Katastrálna mapa"><div class="images"></div><svg></svg>
        <div class="tools tr"><button class="in" aria-label="Priblížiť">+</button><button class="out" aria-label="Oddialiť">−</button></div>
        <p class="attr">Kataster a ZBGIS © ÚGKK SR (CC BY 4.0), letecká snímka © GKÚ, NLC, vyhľadávanie a cesty © prispievatelia OpenStreetMap</p></div>
      <div class="mapfoot"><span class="msg" role="status"></span><button class="clear">Začať odznova</button><button class="use on">Použiť pozemok</button></div>`;const n=a=>e.querySelector(a);this.view=n(".mapview"),this.images=n(".images"),this.svg=n(".mapview svg"),n("form").addEventListener("submit",a=>{a.preventDefault(),this.search(n("input").value.trim())}),e.querySelectorAll(".base button").forEach(a=>a.addEventListener("click",()=>{this.base=a.dataset.b,this.mark(),this.load()})),e.querySelectorAll(".mode button").forEach(a=>a.addEventListener("click",()=>{this.mode=a.dataset.m,this.clear()})),n(".cancel").addEventListener("click",()=>this.close()),n(".clear").addEventListener("click",()=>this.clear()),n(".use").addEventListener("click",()=>void this.finish()),n(".in").addEventListener("click",()=>this.zoom(1.6)),n(".out").addEventListener("click",()=>this.zoom(1/1.6));const r=this.view,s=a=>{const o=r.getBoundingClientRect();return[a.clientX-o.left,a.clientY-o.top]};r.addEventListener("wheel",a=>{a.preventDefault(),this.zoom(Math.exp(-a.deltaY*.0015),...s(a))},{passive:!1}),r.addEventListener("pointerdown",a=>{a.button||a.target.closest("button")||(r.setPointerCapture(a.pointerId),this.drag={px:s(a),cam:[this.cam.x,this.cam.y],moved:!1})}),r.addEventListener("pointermove",a=>{const o=this.drag,l=s(a);!o||!o.moved&&Math.hypot(l[0]-o.px[0],l[1]-o.px[1])<5||(o.moved=!0,this.cam.x=o.cam[0]-(l[0]-o.px[0])/this.cam.s,this.cam.y=o.cam[1]+(l[1]-o.px[1])/this.cam.s,this.moved())}),r.addEventListener("pointerup",a=>{const o=this.drag;this.drag=null,o&&!o.moved&&this.click(s(a))}),r.addEventListener("pointercancel",()=>{this.drag=null}),e.addEventListener("keydown",a=>{a.key==="Escape"&&this.close(),a.key==="Backspace"&&!(a.target instanceof HTMLInputElement)&&this.pen.length&&(a.preventDefault(),this.closed?this.closed=!1:this.pen.pop(),this.draw())}),new ResizeObserver(()=>{this.opened&&this.moved()}).observe(r)}open(){this.opened=!0,this.host.hidden=!1,this.clear(),this.moved(),this.host.querySelector("input").focus()}close(){this.opened=!1,this.host.hidden=!0,this.ticket++,this.session++,this.lock(!1)}size(){return[this.view.clientWidth||800,this.view.clientHeight||500]}toMap([e,t]){const[n,r]=this.size();return[(e-n/2)/this.cam.s+this.cam.x,-(t-r/2)/this.cam.s+this.cam.y]}toPx([e,t]){const[n,r]=this.size();return[(e-this.cam.x)*this.cam.s+n/2,-(t-this.cam.y)*this.cam.s+r/2]}zoom(e,t=this.size()[0]/2,n=this.size()[1]/2){const r=this.toMap([t,n]);this.cam.s=Math.min(12,Math.max(.0012,this.cam.s*e));const s=this.toMap([t,n]);this.cam.x+=r[0]-s[0],this.cam.y+=r[1]-s[1],this.moved()}moved(){this.draw(),clearTimeout(this.timer),this.timer=window.setTimeout(()=>this.load(),250)}load(){if(!this.opened)return;const[e,t]=this.size().map(Math.round),n=this.toMap([0,t]),r=this.toMap([e,0]),s=[n[0],n[1],r[0],r[1]],a=++this.ticket,o=(l,c)=>{if(!c){this.shown[l]=null,this.place();return}const u=new Image;u.alt="",u.onload=()=>{a===this.ticket&&(this.shown[l]={img:u,box:s},this.place())},u.onerror=()=>{a===this.ticket&&this.say(l==="base"?"Podkladová mapa sa nenačítala. Skús mapu posunúť.":"Katastrálna mapa sa nenačítala. Skús mapu posunúť.",!0)},u.src=c};o("base",th[this.base](s,e,t)),o("parcels",this.cam.s>=la?th.parcels(s,e,t):null)}place(){const e=["base","parcels"].flatMap(t=>this.shown[t]??[]);for(const{img:t,box:n}of e){const r=this.toPx([n[0],n[3]]);Object.assign(t.style,{left:`${r[0]}px`,top:`${r[1]}px`,width:`${(n[2]-n[0])*this.cam.s}px`,height:`${(n[3]-n[1])*this.cam.s}px`})}(this.images.childNodes.length!==e.length||e.some((t,n)=>this.images.childNodes[n]!==t.img))&&this.images.replaceChildren(...e.map(t=>t.img))}async click(e){if(this.busy)return;if(this.cam.s<la){this.say("Priblíž mapu, kým neuvidíš hranice parciel.");return}const t=this.toMap(e);if(this.mode==="trace"){if(this.closed)return;const s=this.pen[0]&&this.toPx(this.pen[0]);s&&this.pen.length>2&&Math.hypot(s[0]-e[0],s[1]-e[1])<12?this.closed=!0:this.pen.push(t),this.draw();return}this.lock(!0,"Hľadám parcelu…");let n="";const r=this.session;try{const s=await T1(t);if(r!==this.session)return;s?this.picked.some(a=>a.id===s.id)?this.picked=this.picked.filter(a=>a.id!==s.id):this.picked.push(s):n="Tu nie je žiadna parcela registra C."}catch{n="Kataster neodpovedá. Skús to znova alebo pozemok obkresli."}r===this.session&&(this.lock(!1),this.draw(),n&&this.say(n,!0))}async search(e){const t=this.host.querySelector(".places");if(t.hidden=!0,!(e.length<2)){this.say("Hľadám miesto…");try{const n=await N1(e);if(!n.length){this.say("Miesto sa nenašlo. Skús obec a ulicu.",!0);return}const r=s=>{t.hidden=!0,this.cam={x:s.at[0],y:s.at[1],s:1.6},this.moved(),this.view.focus()};if(n.length===1){r(n[0]);return}t.replaceChildren(...n.map(s=>{const a=document.createElement("li"),o=document.createElement("button");return o.textContent=s.name,o.addEventListener("click",()=>r(s)),a.append(o),a})),t.hidden=!1,this.say("Vyber miesto zo zoznamu.")}catch{this.say("Vyhľadávanie neodpovedá. Mapu môžeš posúvať ručne.",!0)}}}rings(){return this.mode==="pick"?this.picked.map(e=>e.ring):this.pen.length>2?[this.pen]:[]}async finish(){const e=this.rings();if(!e.length||this.busy)return;const t=this.mode==="pick"?`${this.picked.length>1?"Parcely":"Parcela"} ${this.picked.map(s=>s.number).join(" + ")}`:"Obkreslená parcela",n=this.session;this.lock(!0,"Načítavam okolité domy a cesty…");const r=await this.use({rings:e,name:t,holes:this.mode==="pick"?this.picked.flatMap(s=>s.holes):[]},()=>n===this.session).catch(s=>`Pozemok sa nedal použiť: ${s}`);n===this.session&&(this.lock(!1),r?(this.draw(),this.say(r,!0)):this.close())}clear(){this.session++,this.lock(!1),this.picked=[],this.pen=[],this.closed=!1,this.mark(),this.draw()}lock(e,t=""){this.busy=e,this.view.classList.toggle("wait",e),t&&this.say(t),this.buttons()}buttons(){this.host.querySelector(".use").disabled=this.busy||!this.rings().length,this.host.querySelector(".clear").disabled=this.busy||!(this.picked.length||this.pen.length)}mark(){this.host.querySelectorAll(".base button").forEach(e=>e.classList.toggle("on",e.dataset.b===this.base)),this.host.querySelectorAll(".mode button").forEach(e=>e.classList.toggle("on",e.dataset.m===this.mode))}say(e,t=!1){const n=this.host.querySelector(".msg");n.textContent=e,n.classList.toggle("bad",t)}draw(){this.place();const[e,t]=this.size(),n=(s,a)=>s.length?`M${s.map(o=>this.toPx(o).map(l=>l.toFixed(1)).join(",")).join("L")}${a}`:"";this.svg.setAttribute("viewBox",`0 0 ${e} ${t}`),this.svg.innerHTML=this.mode==="pick"?this.picked.map(s=>`<path class="sel" d="${n(s.ring,"Z")}"/>`).join(""):`<path class="${this.closed?"sel":"pen"}" d="${n(this.pen,this.closed?"Z":"")}"/>`+this.pen.map((s,a)=>{const o=this.toPx(s);return`<circle class="vh${a?"":" first"}" cx="${o[0]}" cy="${o[1]}" r="${a?4:6}"/>`}).join(""),this.buttons();const r=D1(this.rings().reduce((s,a)=>s+R1(a),0));this.busy||(this.mode==="pick"?this.say(this.picked.length?`${this.picked.map(s=>s.number).join(" + ")}, spolu ${r} m². Klikni na ďalšiu susednú parcelu, alebo pozemok použi.`:this.cam.s<la?"Nájdi obec alebo priblíž mapu na hranice parciel.":"Klikni na parcelu."):this.say(this.closed?`Pozemok má ${r} m².`:this.pen.length>2?`${this.pen.length} rohov, ${r} m². Klikni na prvý roh, alebo pozemok použi. Backspace zmaže posledný roh.`:this.cam.s<la?"Nájdi obec alebo priblíž mapu na hranice parciel.":"Klikaj po rohoch pozemku."))}}const zo="osnova.saved",ca="osnova.draft",L1="osnova.draft.damaged",F1="Rozrobený návrh z iného okna",Gt=i=>{throw new Error(i)},$i=(i,e)=>i&&typeof i=="object"&&!Array.isArray(i)?i:Gt(e),hn=(i,e,t=1e7)=>typeof i=="number"&&Number.isFinite(i)&&Math.abs(i)<=t?i:Gt(e),Xi=(i,e,t=200)=>typeof i=="string"?i.slice(0,t):Gt(e),qn=(i,e,t,n)=>Array.isArray(i)&&i.length<=t?i.map(n):Gt(e),xr=i=>e=>Array.isArray(e)&&e.length===2?[hn(e[0],i),hn(e[1],i)]:Gt(i),z1=8e3,I1=2e4;function U1(i){let e=0,t=0;const n=$i(i,"pozemok"),r=qn(n.plot,"hranica pozemku",60,xr("hranica pozemku"));r.length<3&&Gt("hranica pozemku");const s=qn(n.edges,"hrany pozemku",60,l=>["Street","Side","Rear"].includes(l)?l:Gt("hrany pozemku"));s.length!==r.length&&Gt("hrany pozemku");const a=n.access==null?null:qn(n.access,"vjazd",2,xr("vjazd"));a&&a.length!==2&&Gt("vjazd");const o={};for(const[l,c]of Object.entries($i(n.limits??{},"regulatívy")))/^[a-z_0-9]{1,40}$/.test(l)&&(o[l]=c===null?null:hn(c,"regulatívy"));return{name:Xi(n.name,"názov"),origin_5514:xr("poloha")(n.origin_5514),lat_lon:xr("poloha")(n.lat_lon),...n.grid_convergence_deg==null?{}:{grid_convergence_deg:hn(n.grid_convergence_deg,"poloha",360)},plot:r,edges:s,access:a,limits:o,terrain_z:n.terrain_z==null?null:hn(n.terrain_z,"výška terénu"),neighbours:qn(n.neighbours??[],"okolité domy",3e3,l=>{const c=$i(l,"okolité domy"),u=qn(c.footprint,"okolité domy",400,xr("okolité domy"));return(e+=u.length)>z1&&Gt("priveľa okolitých domov"),{footprint:u,height_m:hn(c.height_m,"okolité domy",1e3),...c.estimated===!0?{estimated:!0}:{}}}),...n.roads==null?{}:{roads:qn(n.roads,"cesty",3e3,l=>{const c=$i(l,"cesty"),u=qn(c.line,"cesty",2e3,xr("cesty"));return(t+=u.length)>I1&&Gt("priveľa ciest"),{line:u,width:hn(c.width,"cesty",100)}})},...n.notes==null?{}:{notes:Xi(n.notes,"poznámka",2e3)}}}function nh(i){if(i==null)return null;const e=$i(i,"dom"),t=$i(e.center,"dom"),n=s=>hn(e[s],"dom"),r=e.building_type??"SectionRow";return{building_type:wa.find(s=>s===r)??Gt("typ domu"),center:{x:hn(t.x,"dom"),y:hn(t.y,"dom")},axis_deg:n("axis_deg"),sections:n("sections"),section_len:n("section_len"),depth:n("depth"),floors:n("floors"),storey_h:n("storey_h"),mix:qn(e.mix,"byty",10,s=>Array.isArray(s)&&s.length===2?[Xi(s[0],"byty",20),hn(s[1],"byty")]:Gt("byty"))}}function us(i){const e=$i(i,"návrh"),t=nh(e.params),n=qn(e.others??[],"domy",gh-1,r=>nh(r)??Gt("domy"));return n.length&&!t&&Gt("domy"),{name:Xi(e.name,"názov").trim()||"Návrh",saved:hn(e.saved,"dátum",1e15),site:Xi(e.site,"pozemok"),raw:U1(e.raw),params:t,...n.length?{others:n}:{},...e.many===!0?{many:!0}:{},own:e.own===!0,family:e.family==null?null:Xi(e.family,"dom"),mix:Xi(e.mix,"byty")}}class wr{constructor(e){Pe(this,"mine",null);Pe(this,"stamp",0);this.at=e}read(e){try{return JSON.parse(this.at().getItem(e)??"null")}catch{return null}}write(e,t){try{return this.at().setItem(e,JSON.stringify(t)),!0}catch{return!1}}all(){return this.raw().flatMap(e=>{try{return[us(e)]}catch{return[]}}).sort((e,t)=>t.saved-e.saved)}raw(){const e=this.read(zo);return Array.isArray(e)?e:[]}without(e){return this.raw().filter(t=>(t==null?void 0:t.name)!==e)}unreadable(){return this.raw().length-this.all().length}static ok(e){try{return us(JSON.parse(JSON.stringify(e))),!0}catch{return!1}}save(e){return wr.ok(e)&&this.write(zo,[...this.without(e.name),e])}remove(e){return this.write(zo,this.without(e))}static key(e){return JSON.stringify({...e,saved:0})}draft(){const e=this.read(ca);if(!e)return null;try{const t=us(e);return this.mine=wr.key(t),this.stamp=t.saved,t}catch{return this.setAside(),null}}setAside(){const e=this.read(ca);e&&this.write(L1,e),this.stamp=(e==null?void 0:e.saved)??0}keep(e){const t=wr.key(e);if(t===this.mine)return!0;if(!wr.ok(e))return!1;const n=this.read(ca);if(n&&n.saved!==this.stamp)try{this.save({...us(n),name:F1})}catch{this.setAside()}return this.write(ca,e)?(this.mine=t,this.stamp=e.saved,!0):!1}}const O1=i=>new Date(i).toLocaleString("sk-SK",{day:"numeric",month:"numeric",hour:"numeric",minute:"2-digit"});class B1{constructor(e,t,n,r){Pe(this,"name");Pe(this,"go");Pe(this,"list");Pe(this,"file");this.host=e,this.button=t,this.store=n,this.on=r,e.innerHTML=`<form><input aria-label="Názov návrhu" maxlength="80" required><button>Uložiť</button></form><ul></ul><p class="note lost"></p>
      <div class="files"><button type="button" class="out">Uložiť do súboru</button><button type="button" class="in">Otvoriť zo súboru</button><input type="file" accept=".json,application/json" hidden></div>
      <p class="note">Rozrobený návrh sa pamätá sám. Uložené návrhy sú len v tomto prehliadači, na iný počítač ich prenesieš súborom.</p>`,this.name=e.querySelector("form input"),this.go=e.querySelector("form button"),this.list=e.querySelector("ul"),this.file=e.querySelector("input[type=file]"),t.addEventListener("click",()=>e.hidden?this.show():this.close()),window.addEventListener("pointerdown",s=>{!e.hidden&&!e.contains(s.target)&&!t.contains(s.target)&&this.close()},!0),window.addEventListener("keydown",s=>{s.key==="Escape"&&!e.hidden&&(this.close(),t.focus())}),this.name.addEventListener("input",()=>this.label()),e.querySelector("form").addEventListener("submit",s=>{s.preventDefault(),this.save()}),e.querySelector(".out").addEventListener("click",()=>this.download()),e.querySelector(".in").addEventListener("click",()=>this.file.click()),this.file.addEventListener("change",()=>void this.upload())}show(){this.host.hidden=!1,this.host.style.right="0";const e=this.host.getBoundingClientRect();e.left<8&&(this.host.style.right=`${e.left-8}px`),this.name.value=this.on.suggest(),this.draw(),this.name.focus(),this.name.select()}close(){this.host.hidden=!0,this.button.setAttribute("aria-expanded","false")}label(){this.go.textContent=this.store.all().some(e=>e.name===this.name.value.trim())?"Prepísať":"Uložiť"}draw(){this.button.setAttribute("aria-expanded","true"),this.label();const e=this.store.unreadable();this.host.querySelector(".lost").textContent=e?`Nedá sa prečítať: ${e}. Údaje ostali v prehliadači.`:"",this.list.replaceChildren(...this.store.all().map(t=>{const n=document.createElement("li"),r=document.createElement("button"),s=document.createElement("button"),a=document.createElement("small");return r.textContent=t.name,r.className="open",a.textContent=O1(t.saved),r.append(a),r.addEventListener("click",()=>this.open(t)),s.textContent="Zmazať",s.addEventListener("click",()=>{s.classList.contains("sure")?(this.store.remove(t.name),this.draw()):(s.classList.add("sure"),s.textContent="Naozaj zmazať")}),s.addEventListener("blur",()=>{s.classList.remove("sure"),s.textContent="Zmazať"}),n.append(r,s),n}))}current(){const e=this.on.now(),t=this.name.value.trim()||this.on.suggest();return e?{...e,name:t,saved:Date.now()}:(this.on.hint("Tento návrh sa nedá uložiť, pozemok má chybu.",!0),null)}save(){const e=this.current();if(e){if(!this.store.save(e)){this.on.hint("Návrh sa neuložil, prehliadač ho neprijal alebo je príliš veľký. Skús ho uložiť do súboru.",!0);return}this.draw(),this.on.hint(`Návrh „${e.name}“ je uložený.`)}}open(e){const t=this.on.open(e);if(t){this.on.hint(t,!0);return}this.close(),this.on.hint(`Otvorený návrh „${e.name}“. Predchádzajúci návrh vrátiš tlačidlom Späť.`)}download(){const e=this.current();if(!e)return;const t=document.createElement("a");t.href=URL.createObjectURL(new Blob([JSON.stringify(e)],{type:"application/json"})),t.download=`${e.name.replace(/[^\p{L}\p{N} _-]+/gu,"-")}.osnova.json`,t.click(),URL.revokeObjectURL(t.href)}async upload(){var t;const e=(t=this.file.files)==null?void 0:t[0];if(this.file.value="",!!e)try{if(e.size>5e6)throw new Error("súbor je priveľký");this.open(us(JSON.parse(await e.text())))}catch(n){this.on.hint(n instanceof SyntaxError?"Toto nie je súbor s návrhom z Osnovy.":`Súbor sa nedá otvoriť: ${n instanceof Error?n.message:n}.`,!0)}}}const ys={SectionRow:"Rad sekcií",Triplex:"Trojbyt",PointBlock:"Bodový dom",Terrace:"Radové domy"},fn=i=>document.getElementById(i),nn=i=>i.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),vt=(i,e=0)=>Number.isFinite(i)?i.toLocaleString("sk-SK",{maximumFractionDigits:e,minimumFractionDigits:e}):"–",ih=i=>vt(i,Math.abs(i-Math.round(i))<.005?0:2),V1=i=>`${i} ${i===1?"byt":i>=2&&i<=4?"byty":"bytov"}`,H1=i=>`${i} ${i===1?"rodinný dom":i>=2&&i<=4?"rodinné domy":"rodinných domov"}`,Ca=i=>{const e=Hi(i);return[e.houses?H1(e.houses):"",e.flats||!e.houses?V1(e.flats):""].filter(Boolean).join(" a ")},G1={Ok:["ok","vyhovuje"],Conditional:["cond","vyhovuje, hodnotu pravidla treba overiť"],Fail:["fail","nevyhovuje"]};function j1(i){const e=new Set,t=i.checks.filter(n=>n.outcome==="Fail"&&!e.has(n.rule_id+n.subject)&&e.add(n.rule_id+n.subject));return t.length?`<ul class="issues">${t.map(n=>`<li>${nn(n.subject[0].toUpperCase()+n.subject.slice(1))}${Number.isFinite(n.limit)&&n.limit?`<small>${ih(n.measured)}, limit ${ih(n.limit)}</small>`:""}</li>`).join("")}</ul>`:'<p class="good">Všetky kontrolované pravidlá vychádzajú.</p>'}function W1(i,e,t){if(!i){fn("status").innerHTML=`<div class="big"><b>–</b></div><ul class="issues"><li>${nn(e||"Na pozemku sa zatiaľ nezmestil žiadny dom.")}</li></ul>`;return}const n=i.metrics.mix.map(([s,a])=>`${a}× ${s.replace("kk","+kk")}`).join(", "),r=Hi(i).houses>0&&Hi(i).flats>0;fn("status").innerHTML=`<div class="big"><b>${i.metrics.units}</b><span>${r?`domácností: ${Ca(i)}`:Ca(i).replace(/^\d+ /,"")} (${nn(n)})</span></div>
    ${e?`<ul class="issues"><li>${nn(e)}</li></ul>`:j1(i)}
    ${t?'<p class="note">Hodnoty pravidiel ešte nie sú overené v platných predpisoch.</p>':""}`}function $1(i,e){if(!i){fn("metrics").innerHTML="";return}const t=i.metrics,n=e.limits,r=(u,h,d=1)=>u==null?"":` <small>z ${vt(u*d,h)}</small>`,s=(u,h)=>h!=null&&u>h+1e-6,a=Math.max(...Sn(i).map(u=>u.building.height)),o=Sn(i).length,l=i.lot.gardens??[],c=[...o>1?[["Budovy",String(o),!1]]:[],["Pozemok",`${vt(t.plot_area)} m²`,!1],[Hi(i).houses?Hi(i).flats?"Čistá plocha domov a bytov":"Čistá plocha domov":"Čistá plocha bytov",`${vt(t.net_area)} m²`,!1],["Hrubá podlažná plocha",`${vt(t.gfa)} m²`,!1],["Zastavanosť",`${vt(t.coverage*100,1)} %${r(n.max_coverage,0,100)}`,s(t.coverage,n.max_coverage)],["Index podlažných plôch",`${vt(t.floor_ratio,2)}${r(n.max_floor_ratio,2)}`,s(t.floor_ratio,n.max_floor_ratio)],["Zeleň",`${vt(t.green_ratio*100,1)} %${n.min_green!=null?` <small>min. ${vt(n.min_green*100)}</small>`:""}`,n.min_green!=null&&t.green_ratio<n.min_green-1e-6],["Parkovanie",`${t.stalls} <small>z ${t.stalls_required}</small>`,t.stalls<t.stalls_required],...l.length?[["Záhrada na dom",`${vt(l.reduce((u,h)=>u+sh(h),0)/l.length)} m²${l.length<Hi(i).houses?` <small>má ich ${l.length} z ${Hi(i).houses}</small>`:""}`,!1]]:[],...o>1||l.length?[["Chodníky a príjazdy",`${vt([...i.lot.paths??[],...i.lot.drives??[]].reduce((u,h)=>u+sh(h),0))} m²`,!1]]:[],["Výška",`${vt(a,1)} m${r(n.max_height_m,1)}`,s(a,n.max_height_m)]];fn("metrics").innerHTML=`<h2>${o>1?"Bilancie celého pozemku":"Bilancie"}</h2><dl>${c.map(([u,h,d])=>`<dt>${u}</dt><dd class="${d?"bad":""}">${h}</dd>`).join("")}</dl>`}const rh=i=>Math.abs(i.reduce((e,t,n)=>{const r=i[(n+1)%i.length];return e+t.x*r.y-r.x*t.y},0))/2,sh=i=>rh(i.exterior)-i.interiors.reduce((e,t)=>e+rh(t),0);function X1(i,e,t,n){const r=i[e],s=i.length>1;if(!r){fn("housebox").innerHTML="";return}const a=li(r),o=(c,u,h)=>`<div class="row"><span>${u}</span><span class="step"><button data-s="${c}" data-d="-1" aria-label="${u} menej">−</button><output>${h}</output><button data-s="${c}" data-d="1" aria-label="${u} viac">+</button></span></div>`,l=a==="Terrace";fn("housebox").innerHTML=`<h2>${s?`Dom ${e+1} z ${i.length}`:"Dom"}</h2>${s?`<div class="row"><div class="seg pick" role="group" aria-label="Vybraný dom">${i.map((c,u)=>`<button data-i="${u}" class="${u===e?"on":""}" aria-pressed="${u===e}" aria-label="Dom ${u+1}">${u+1}</button>`).join("")}</div></div>`:""}<div class="row"><div class="seg">${Object.keys(Kl).map(c=>`<button data-t="${c}" class="${c===a?"on":""}">${ys[c]}</button>`).join("")}</div></div>
    ${o("floors","Podlažia",r.floors)}${a==="SectionRow"?o("sections","Sekcie",r.sections):l?o("sections","Domy v rade",r.sections):""}${l?`<div class="row"><span>Šírka domu</span><span>${vt(r.section_len,1)} m</span></div>`:""}<div class="row"><span>Rozmer</span><span>${vt(Tr(r),1)} × ${vt(r.depth,1)} m</span></div>${s&&t!==null&&!l?`<div class="row"><span>Byty v dome</span><span>${t}</span></div>`:""}
    <div class="row acts"><button data-a="add"${i.length>=gh?" disabled":""}>Pridať dom</button>${s?'<button data-a="remove">Odstrániť dom</button>':""}</div>`,fn("housebox").querySelectorAll("button").forEach(c=>c.addEventListener("click",()=>{if(c.dataset.t)n.change("type",c.dataset.t);else if(c.dataset.i)n.select(Number(c.dataset.i));else if(c.dataset.a)n[c.dataset.a]();else{const u=c.dataset.s;n.change(u,r[u]+Number(c.dataset.d))}}))}const ah=[["max_floors","Najviac podlaží",1,1],["max_coverage","Zastavanosť do (%)",100,1],["max_floor_ratio","Index podl. plôch do",1,.05],["min_green","Zeleň aspoň (%)",100,1],["max_height_m","Výška do (m)",1,.5]];function Ud(i,e){fn("limits").innerHTML=`<h2>Regulatívy územného plánu</h2>${ah.map(([t,n,r,s])=>`<label class="row">${n}<input type="number" min="0" step="${s}" data-k="${t}" placeholder="bez limitu" value="${i[t]==null?"":Math.round(i[t]*r*100)/100}"></label>`).join("")}`,fn("limits").querySelectorAll("input").forEach(t=>t.addEventListener("change",()=>{const n=ah.find(s=>s[0]===t.dataset.k),r=t.value===""||Number(t.value)<=0?null:Number(t.value)/n[2];e(n[0],r!=null&&n[0]==="max_floors"?Math.max(1,Math.round(r)):r)}))}function q1(i){const e=fn("details"),t=[...e.querySelectorAll("details")].map(s=>s.open);if(!i){e.innerHTML="";return}const n=i.score,r=[["Súlad s pravidlami",n.compliance],["Výťažnosť",n.yield_],["Kvalita bytov",n.quality],["Ekonomika",n.economy],["Neufertove odporúčania",n.advice]];e.innerHTML=`<details><summary>Hodnotenie ${vt(n.total*100)} zo 100</summary><dl>${r.filter(s=>s[1]!=null).map(([s,a])=>`<dt>${s}</dt><dd>${vt(a*100)}</dd>`).join("")}</dl></details>${Y1(i.checks)}${Z1(i.advice)}`,e.querySelectorAll("details").forEach((s,a)=>{s.open=!!t[a]})}function Y1(i){const e={Fail:0,Conditional:1,Ok:2};return`<details><summary>Všetky kontroly (${i.length})</summary><ul class="checks">${[...i].sort((t,n)=>e[t.outcome]-e[n.outcome]).map(t=>{const[n,r]=G1[t.outcome];return`<li class="${n}">${nn(t.subject)}: ${r} <span class="val">${Number.isFinite(t.limit)?`${vt(t.measured,2)}, limit ${vt(t.limit,2)}`:""}</span><div class="cite">${nn(t.citation)}</div></li>`}).join("")}</ul></details>`}function Z1(i){return!i||i.length===0?"":`<details><summary>Neufert – odporúčania, splnené ${i.filter(t=>t.outcome!=="Fail").length} z ${i.length}</summary><p class="note">Nie sú predpis a návrh neblokujú.</p><ul class="checks">${[...i].sort((t,n)=>+(t.outcome!=="Fail")-+(n.outcome!=="Fail")).map(t=>{const[n,r]=t.outcome==="Fail"?["adv-miss","odporúčanie nesplnené"]:["adv-ok","podľa odporúčania"];return`<li class="${n}">${nn(t.subject)}: ${r} <span class="val">${Number.isFinite(t.limit)?`${vt(t.measured,2)}, odporúčané ${vt(t.limit,2)}`:""}</span><div class="cite">${nn(t.citation)}</div></li>`}).join("")}</ul></details>`}function K1(i){var t;if((t=i.others)!=null&&t.length){const n=Sn(i),r=n.map(l=>l.building.floors.length),s=Math.min(...r),a=Math.max(...r);return`${Object.keys(ys).map(l=>[l,n.filter(c=>li(c.params)===l).length]).filter(l=>l[1]).map(([l,c])=>`${c}× ${ys[l]}`).join(" + ")}, ${s===a?a:`${s}–${a}`} NP`}const e=li(i.params);return`${ys[e]}${Ql(i.params)>1?` ${i.params.sections}×`:""}, ${i.params.floors} NP`}function J1(i,e){const t=ai(i.plot),n=t.map(o=>o.x),r=t.map(o=>-o.y),s=Math.min(...n)-1,a=Math.min(...r)-1;return`<svg class="world" viewBox="${s} ${a} ${Math.max(...n)+1-s} ${Math.max(...r)+1-a}" aria-hidden="true">${Ph({...i,edges:[],neighbours:[]},e,!1)}${Nh(e,1,"thumb")}</svg>`}function Q1(i,e,t,n,r,s,a){const o=u=>{var h;return((h=s.find(d=>d.id===u))==null?void 0:h.text)??u};fn("stripinfo").innerHTML=nn(r)+e.map(u=>` <span title="${nn(u[2].map(o).join("; "))}">${nn(u[1])}.</span>`).join("");const l=fn("options"),c=l.scrollLeft;l.innerHTML=i.map((u,h)=>{const d=u.metrics.stalls_required-u.metrics.stalls;return`<button class="opt${u.id===n?" sel":""}" data-i="${h}">${J1(t,u)}<span class="pts" title="Hodnotenie zo 100">${vt(u.score.total*100)}</span><b>${Ca(u)}, ${vt(u.metrics.net_area)} m²</b><span>${nn(K1(u))}</span>${d>0?`<small class="bad">chýba ${d} státí</small>`:u.flags.length?`<small class="bad">${nn(u.flags[0].split(":")[0])}</small>`:`<small>${u.metrics.stalls} státí, vychádza</small>`}</button>`}).join(""),l.scrollLeft=c,l.querySelectorAll("button").forEach(u=>u.addEventListener("click",()=>a(i[Number(u.dataset.i)])))}const oh={type:"change"},Rc={type:"start"},Od={type:"end"},ua=new td,lh=new _i,ey=Math.cos(70*em.DEG2RAD),Tt=new D,Zt=2*Math.PI,ot={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Io=1e-6;class ty extends _0{constructor(e,t=null){super(e,t),this.state=ot.NONE,this.enabled=!0,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Pr.ROTATE,MIDDLE:Pr.DOLLY,RIGHT:Pr.PAN},this.touches={ONE:kr.ROTATE,TWO:kr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new Qi,this._lastTargetPosition=new D,this._quat=new Qi().setFromUnitVectors(e.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Pu,this._sphericalDelta=new Pu,this._scale=1,this._panOffset=new D,this._rotateStart=new ee,this._rotateEnd=new ee,this._rotateDelta=new ee,this._panStart=new ee,this._panEnd=new ee,this._panDelta=new ee,this._dollyStart=new ee,this._dollyEnd=new ee,this._dollyDelta=new ee,this._dollyDirection=new D,this._mouse=new ee,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=iy.bind(this),this._onPointerDown=ny.bind(this),this._onPointerUp=ry.bind(this),this._onContextMenu=hy.bind(this),this._onMouseWheel=oy.bind(this),this._onKeyDown=ly.bind(this),this._onTouchStart=cy.bind(this),this._onTouchMove=uy.bind(this),this._onMouseDown=sy.bind(this),this._onMouseMove=ay.bind(this),this._interceptControlDown=dy.bind(this),this._interceptControlUp=fy.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(oh),this.update(),this.state=ot.NONE}update(e=null){const t=this.object.position;Tt.copy(t).sub(this.target),Tt.applyQuaternion(this._quat),this._spherical.setFromVector3(Tt),this.autoRotate&&this.state===ot.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Zt:n>Math.PI&&(n-=Zt),r<-Math.PI?r+=Zt:r>Math.PI&&(r-=Zt),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(Tt.setFromSpherical(this._spherical),Tt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Tt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Tt.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const o=new D(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new D(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Tt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(ua.origin.copy(this.object.position),ua.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ua.direction))<ey?this.object.lookAt(this.target):(lh.setFromNormalAndCoplanarPoint(this.object.up,this.target),ua.intersectPlane(lh,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Io||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Io||this._lastTargetPosition.distanceToSquared(this.target)>Io?(this.dispatchEvent(oh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Zt/60*this.autoRotateSpeed*e:Zt/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Tt.setFromMatrixColumn(t,0),Tt.multiplyScalar(-e),this._panOffset.add(Tt)}_panUp(e,t){this.screenSpacePanning===!0?Tt.setFromMatrixColumn(t,1):(Tt.setFromMatrixColumn(t,0),Tt.crossVectors(this.object.up,Tt)),Tt.multiplyScalar(e),this._panOffset.add(Tt)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;Tt.copy(r).sub(this.target);let s=Tt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),r=e-n.left,s=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Zt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Zt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Zt*this.rotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Zt*this.rotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Zt*this.rotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Zt*this.rotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),r=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Zt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Zt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ee,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function ny(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function iy(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function ry(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Od),this.state=ot.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function sy(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Pr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ot.DOLLY;break;case Pr.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ot.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ot.ROTATE}break;case Pr.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ot.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ot.PAN}break;default:this.state=ot.NONE}this.state!==ot.NONE&&this.dispatchEvent(Rc)}function ay(i){switch(this.state){case ot.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ot.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ot.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function oy(i){this.enabled===!1||this.enableZoom===!1||this.state!==ot.NONE||(i.preventDefault(),this.dispatchEvent(Rc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Od))}function ly(i){this.enabled!==!1&&this._handleKeyDown(i)}function cy(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case kr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=ot.TOUCH_ROTATE;break;case kr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=ot.TOUCH_PAN;break;default:this.state=ot.NONE}break;case 2:switch(this.touches.TWO){case kr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ot.TOUCH_DOLLY_PAN;break;case kr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ot.TOUCH_DOLLY_ROTATE;break;default:this.state=ot.NONE}break;default:this.state=ot.NONE}this.state!==ot.NONE&&this.dispatchEvent(Rc)}function uy(i){switch(this._trackPointer(i),this.state){case ot.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ot.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ot.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ot.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ot.NONE}}function hy(i){this.enabled!==!1&&i.preventDefault()}function dy(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function fy(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class py extends cd{constructor(){super();const e=new Gr;e.deleteAttribute("uv");const t=new Cl({side:Wt}),n=new Cl,r=new d0(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);const s=new dt(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const a=new dt(e,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);const o=new dt(e,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);const l=new dt(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new dt(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const u=new dt(e,n);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);const h=new dt(e,n);h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),this.add(h);const d=new dt(e,yr(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);const f=new dt(e,yr(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const p=new dt(e,yr(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);const _=new dt(e,yr(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);const v=new dt(e,yr(20));v.position.set(3.235,11.486,-12.541),v.scale.set(2.5,2,.1),this.add(v);const m=new dt(e,yr(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function yr(i){const e=new mc;return e.color.setScalar(i),e}const Ea={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Wr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const my=new Tc(-1,1,1,-1,0,1);class vy extends sn{constructor(){super(),this.setAttribute("position",new kt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new kt([0,2,0,0,2,0],2))}}const _y=new vy;class Dc{constructor(e){this._mesh=new dt(_y,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,my)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class gy extends Wr{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Ut?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=xi.clone(e.uniforms),this.material=new Ut({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Dc(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class ch extends Wr{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class xy extends Wr{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class yy{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new ee);this._width=n.width,this._height=n.height,t=new Ln(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ti}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new gy(Ea),this.copyPass.material.blending=Dt,this.clock=new v0}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let r=0,s=this.passes.length;r<s;r++){const a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ch!==void 0&&(a instanceof ch?n=!0:a instanceof xy&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ee);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class by extends Wr{constructor(e,t,n=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new $e}render(e,t,n){const r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}}const ha={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ee},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new ct},cameraProjectionMatrixInverse:{value:new ct},cameraWorldMatrix:{value:new ct},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new D(-1,-1,-1)},sceneBoxMax:{value:new D(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;		
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif
		
		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {  
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {   
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}
		
		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif
			
			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {
				
				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w); 
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));
				
				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));
				
				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);	

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}		

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);		
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},da={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Uo={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function My(i=5){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=ky(e),n=t.length,r=new Uint8Array(n*4);for(let a=0;a<n;++a){const o=t[a],l=2*Math.PI*o/n,c=new D(Math.cos(l),Math.sin(l),0).normalize();r[a*4]=(c.x*.5+.5)*255,r[a*4+1]=(c.y*.5+.5)*255,r[a*4+2]=127,r[a*4+3]=255}const s=new ud(r,e,e);return s.wrapS=Yi,s.wrapT=Yi,s.needsUpdate=!0,s}function ky(i){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0);let r=Math.floor(e/2),s=e-1;for(let a=1;a<=t;){if(r===-1&&s===e?(s=e-2,r=0):(s===e&&(s=0),r<0&&(r=e-1)),n[r*e+s]!==0){s-=2,r++;continue}else n[r*e+s]=a++;s++,r--}return n}const fa={defines:{SAMPLES:16,SAMPLE_VECTORS:Bd(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ee},cameraProjectionMatrixInverse:{value:new ct},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;
		
		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}
		
		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1    
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1    
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);
			
			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;
		
			denoised += w * neighborColor;
			totalWeight += w;
		}
		
		void main() {
			float depth = getDepth(vUv.xy);	
			vec3 viewNormal = getViewNormal(vUv);	
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);
		
			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}
		
			if (totalWeight > 0.) { 
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function Bd(i,e,t){const n=Ey(i,e,t);let r="vec3[SAMPLES](";for(let s=0;s<i;s++){const a=n[s];r+=`vec3(${a.x}, ${a.y}, ${a.z})${s<i-1?",":")"}`}return r}function Ey(i,e,t){const n=[];for(let r=0;r<i;r++){const s=2*Math.PI*e*r/i,a=Math.pow(r/(i-1),t);n.push(new D(Math.cos(s),Math.sin(s),a))}return n}class Sy{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(e,t,n){return e[0]*t+e[1]*n}dot3(e,t,n,r){return e[0]*t+e[1]*n+e[2]*r}dot4(e,t,n,r,s){return e[0]*t+e[1]*n+e[2]*r+e[3]*s}noise(e,t){let n,r,s;const a=.5*(Math.sqrt(3)-1),o=(e+t)*a,l=Math.floor(e+o),c=Math.floor(t+o),u=(3-Math.sqrt(3))/6,h=(l+c)*u,d=l-h,f=c-h,p=e-d,_=t-f;let v,m;p>_?(v=1,m=0):(v=0,m=1);const M=p-v+u,x=_-m+u,g=p-1+2*u,N=_-1+2*u,T=l&255,A=c&255,R=this.perm[T+this.perm[A]]%12,k=this.perm[T+v+this.perm[A+m]]%12,y=this.perm[T+1+this.perm[A+1]]%12;let P=.5-p*p-_*_;P<0?n=0:(P*=P,n=P*P*this.dot(this.grad3[R],p,_));let I=.5-M*M-x*x;I<0?r=0:(I*=I,r=I*I*this.dot(this.grad3[k],M,x));let z=.5-g*g-N*N;return z<0?s=0:(z*=z,s=z*z*this.dot(this.grad3[y],g,N)),70*(n+r+s)}noise3d(e,t,n){let r,s,a,o;const c=(e+t+n)*.3333333333333333,u=Math.floor(e+c),h=Math.floor(t+c),d=Math.floor(n+c),f=1/6,p=(u+h+d)*f,_=u-p,v=h-p,m=d-p,M=e-_,x=t-v,g=n-m;let N,T,A,R,k,y;M>=x?x>=g?(N=1,T=0,A=0,R=1,k=1,y=0):M>=g?(N=1,T=0,A=0,R=1,k=0,y=1):(N=0,T=0,A=1,R=1,k=0,y=1):x<g?(N=0,T=0,A=1,R=0,k=1,y=1):M<g?(N=0,T=1,A=0,R=0,k=1,y=1):(N=0,T=1,A=0,R=1,k=1,y=0);const P=M-N+f,I=x-T+f,z=g-A+f,V=M-R+2*f,q=x-k+2*f,H=g-y+2*f,te=M-1+3*f,G=x-1+3*f,ne=g-1+3*f,ue=u&255,me=h&255,Le=d&255,Ye=this.perm[ue+this.perm[me+this.perm[Le]]]%12,X=this.perm[ue+N+this.perm[me+T+this.perm[Le+A]]]%12,re=this.perm[ue+R+this.perm[me+k+this.perm[Le+y]]]%12,xe=this.perm[ue+1+this.perm[me+1+this.perm[Le+1]]]%12;let se=.6-M*M-x*x-g*g;se<0?r=0:(se*=se,r=se*se*this.dot3(this.grad3[Ye],M,x,g));let Ee=.6-P*P-I*I-z*z;Ee<0?s=0:(Ee*=Ee,s=Ee*Ee*this.dot3(this.grad3[X],P,I,z));let Ae=.6-V*V-q*q-H*H;Ae<0?a=0:(Ae*=Ae,a=Ae*Ae*this.dot3(this.grad3[re],V,q,H));let Te=.6-te*te-G*G-ne*ne;return Te<0?o=0:(Te*=Te,o=Te*Te*this.dot3(this.grad3[xe],te,G,ne)),32*(r+s+a+o)}noise4d(e,t,n,r){const s=this.grad4,a=this.simplex,o=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20;let u,h,d,f,p;const _=(e+t+n+r)*l,v=Math.floor(e+_),m=Math.floor(t+_),M=Math.floor(n+_),x=Math.floor(r+_),g=(v+m+M+x)*c,N=v-g,T=m-g,A=M-g,R=x-g,k=e-N,y=t-T,P=n-A,I=r-R,z=k>y?32:0,V=k>P?16:0,q=y>P?8:0,H=k>I?4:0,te=y>I?2:0,G=P>I?1:0,ne=z+V+q+H+te+G,ue=a[ne][0]>=3?1:0,me=a[ne][1]>=3?1:0,Le=a[ne][2]>=3?1:0,Ye=a[ne][3]>=3?1:0,X=a[ne][0]>=2?1:0,re=a[ne][1]>=2?1:0,xe=a[ne][2]>=2?1:0,se=a[ne][3]>=2?1:0,Ee=a[ne][0]>=1?1:0,Ae=a[ne][1]>=1?1:0,Te=a[ne][2]>=1?1:0,Xe=a[ne][3]>=1?1:0,Y=k-ue+c,ae=y-me+c,w=P-Le+c,Se=I-Ye+c,J=k-X+2*c,_e=y-re+2*c,oe=P-xe+2*c,Ne=I-se+2*c,de=k-Ee+3*c,S=y-Ae+3*c,b=P-Te+3*c,U=I-Xe+3*c,W=k-1+4*c,K=y-1+4*c,$=P-1+4*c,ke=I-1+4*c,le=v&255,fe=m&255,Ve=M&255,Q=x&255,ye=o[le+o[fe+o[Ve+o[Q]]]]%32,De=o[le+ue+o[fe+me+o[Ve+Le+o[Q+Ye]]]]%32,Fe=o[le+X+o[fe+re+o[Ve+xe+o[Q+se]]]]%32,be=o[le+Ee+o[fe+Ae+o[Ve+Te+o[Q+Xe]]]]%32,qe=o[le+1+o[fe+1+o[Ve+1+o[Q+1]]]]%32;let ze=.6-k*k-y*y-P*P-I*I;ze<0?u=0:(ze*=ze,u=ze*ze*this.dot4(s[ye],k,y,P,I));let Qe=.6-Y*Y-ae*ae-w*w-Se*Se;Qe<0?h=0:(Qe*=Qe,h=Qe*Qe*this.dot4(s[De],Y,ae,w,Se));let C=.6-J*J-_e*_e-oe*oe-Ne*Ne;C<0?d=0:(C*=C,d=C*C*this.dot4(s[Fe],J,_e,oe,Ne));let ce=.6-de*de-S*S-b*b-U*U;ce<0?f=0:(ce*=ce,f=ce*ce*this.dot4(s[be],de,S,b,U));let j=.6-W*W-K*K-$*$-ke*ke;return j<0?p=0:(j*=j,p=j*j*this.dot4(s[qe],W,K,$,ke)),27*(u+h+d+f+p)}}class Tn extends Wr{constructor(e,t,n,r,s,a,o){super(),this.width=n!==void 0?n:512,this.height=r!==void 0?r:512,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=My(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new Ln(this.width,this.height,{type:Ti}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Ut({defines:Object.assign({},ha.defines),uniforms:xi.clone(ha.uniforms),vertexShader:ha.vertexShader,fragmentShader:ha.fragmentShader,blending:Dt,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new o0,this.normalMaterial.blending=Dt,this.pdMaterial=new Ut({defines:Object.assign({},fa.defines),uniforms:xi.clone(fa.uniforms),vertexShader:fa.vertexShader,fragmentShader:fa.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Ut({defines:Object.assign({},da.defines),uniforms:xi.clone(da.uniforms),vertexShader:da.vertexShader,fragmentShader:da.fragmentShader,blending:Dt}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Ut({uniforms:xi.clone(Ea.uniforms),vertexShader:Ea.vertexShader,fragmentShader:Ea.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Wo,blendDst:os,blendEquation:bn,blendSrcAlpha:jo,blendDstAlpha:os,blendEquationAlpha:bn}),this.blendMaterial=new Ut({uniforms:xi.clone(Uo.uniforms),vertexShader:Uo.vertexShader,fragmentShader:Uo.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Ch,blendSrc:Wo,blendDst:os,blendEquation:bn,blendSrcAlpha:jo,blendDstAlpha:os,blendEquationAlpha:bn}),this.fsQuad=new Dc(null),this.originalClearColor=new $e,this.setGBuffer(s?s.depthTexture:void 0,s?s.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new gc,this.depthTexture.format=Ji,this.depthTexture.type=Ki,this.normalRenderTarget=new Ln(this.width,this.height,{minFilter:$t,magFilter:$t,type:Ti,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const n=this.normalTexture?1:0,r=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=r,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=r,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Bd(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case Tn.OUTPUT.Off:break;case Tn.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Dt,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Tn.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Dt,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Tn.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Dt,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Tn.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case Tn.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Dt,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Tn.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Dt,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(e,t,n,r,s){e.getClearColor(this.originalClearColor);const a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r!=null&&(e.setClearColor(r),e.setClearAlpha(s||0),e.clear()),this.fsQuad.material=t,this.fsQuad.render(e),e.autoClear=o,e.setClearColor(this.originalClearColor),e.setClearAlpha(a)}renderOverride(e,t,n,r,s){e.getClearColor(this.originalClearColor);const a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r=t.clearColor||r,s=t.clearAlpha||s,r!=null&&(e.setClearColor(r),e.setClearAlpha(s||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this.originalClearColor),e.setClearAlpha(a)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(n){t.set(n,n.visible),(n.isPoints||n.isLine)&&(n.visible=!1)})}restoreVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(n){const r=t.get(n);n.visible=r}),t.clear()}generateNoise(e=64){const t=new Sy,n=e*e*4,r=new Uint8Array(n);for(let a=0;a<e;a++)for(let o=0;o<e;o++){const l=a,c=o;r[(a*e+o)*4]=(t.noise(l,c)*.5+.5)*255,r[(a*e+o)*4+1]=(t.noise(l+e,c)*.5+.5)*255,r[(a*e+o)*4+2]=(t.noise(l,c+e)*.5+.5)*255,r[(a*e+o)*4+3]=(t.noise(l+e,c+e)*.5+.5)*255}const s=new ud(r,e,e,dn,Cn);return s.wrapS=Yi,s.wrapT=Yi,s.needsUpdate=!0,s}}Tn.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const wy={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Ty extends Wr{constructor(){super();const e=wy;this.uniforms=xi.clone(e.uniforms),this.material=new a0({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Dc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Je.getTransfer(this._outputColorSpace)===st&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Fh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===zh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ih?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Uh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Oh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ac&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Py{constructor(e){Pe(this,"scene",new cd);Pe(this,"camera");Pe(this,"renderer");Pe(this,"controls");Pe(this,"composer");Pe(this,"sun",new p0(16774112,3));Pe(this,"hemi",new u0(14674677,7037264,.4));Pe(this,"house",new D);Pe(this,"model",null);Pe(this,"focus",new D);Pe(this,"radius",40);Pe(this,"day",new $e(15331056));Pe(this,"night",new $e(2766400));Pe(this,"dirty",2);this.host=e,this.renderer=new e1({antialias:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Dh,this.renderer.toneMapping=ac,this.renderer.toneMappingExposure=.9,e.appendChild(this.renderer.domElement),this.camera=new tn(40,1,.3,2e3),this.controls=new ty(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.maxPolarAngle=Math.PI/2-.02,this.scene.background=this.day.clone(),this.scene.fog=new vc(this.day.clone(),120,420),this.controls.addEventListener("change",()=>this.touch());const t=new Ll(this.renderer);this.scene.environment=t.fromScene(new py,.04).texture,this.scene.environmentIntensity=.45,this.sun.castShadow=!0,this.sun.shadow.mapSize.set(4096,4096),this.sun.shadow.bias=-3e-4,this.sun.shadow.normalBias=.03,this.scene.add(this.sun,this.sun.target,this.hemi),this.composer=new yy(this.renderer),this.composer.addPass(new by(this.scene,this.camera));const n=new Tn(this.scene,this.camera,1,1);n.updateGtaoMaterial({radius:.6,distanceExponent:1.5,thickness:1,scale:1.2}),this.composer.addPass(n),this.composer.addPass(new Ty),new ResizeObserver(()=>this.resize()).observe(e),this.resize();const r=()=>{this.controls.update(),this.dirty>0&&this.host.clientWidth&&(this.dirty--,this.composer.render()),requestAnimationFrame(r)};r()}touch(){this.dirty=2}resize(){this.touch();const e=this.host.clientWidth||1,t=this.host.clientHeight||1;this.renderer.setSize(e,t),this.composer.setSize(e,t),this.camera.aspect=e/t,this.camera.updateProjectionMatrix()}setModel(e,t){if(this.model&&(this.scene.remove(this.model),u1(this.model)),this.touch(),this.model=e,this.scene.add(e),new er().setFromObject(e.getObjectByName("building")??e.getObjectByName("plot")??e).getCenter(this.house),t){const n=new er().setFromObject(e.getObjectByName("plot")??e);n.getCenter(this.focus),this.radius=Math.max(n.getSize(new D).length()*.6,20);const r=this.sun.shadow.camera;r.left=r.bottom=-this.radius*1.6,r.right=r.top=this.radius*1.6,r.near=1,r.far=this.radius*8,r.updateProjectionMatrix()}}setSun(e){const t=e?new D(e[0],e[2],-e[1]):new D(0,1,0);this.sun.position.copy(this.focus).addScaledVector(t,this.radius*3),this.sun.target.position.copy(this.focus);const n=Math.max(t.y,0),r=e?Math.min(n*4,1):0;this.sun.intensity=e?.8+3.4*r:0,this.sun.color.set(16769732).lerp(new $e(16775923),r),this.hemi.intensity=e?.9+.5*r:.25,this.scene.environmentIntensity=e?.4:.12;const s=this.night.clone().lerp(this.day,e?.55+.45*r:0);this.scene.background.copy(s),this.scene.fog.color.copy(s),this.renderer.toneMappingExposure=.95,this.touch()}setView(e,t){const n=this.focus.clone().lerp(this.house,.6),r=this.radius/Math.min(1,this.camera.aspect);if(this.controls.target.set(n.x,2,n.z),e==="axo"&&this.camera.position.set(n.x-r*.62,r*.72,n.z+r*.82),e==="walk"){if(t){const s=new D(t.x-this.house.x,0,-t.y-this.house.z),a=Math.max(s.length(),this.house.y*3.6+16);this.camera.position.copy(this.house).addScaledVector(s.normalize(),a).setY(1.7)}else this.camera.position.set(n.x-r*.35,1.7,n.z+r*.62);this.controls.target.set(this.house.x,this.house.y*.85,this.house.z)}this.controls.update(),this.touch()}}const Ga={"2+kk a 3+kk":[["2kk",.5],["3kk",.5]],"2+kk":[["2kk",1]],"1+kk, 2+kk, 3+kk":[["1kk",.25],["2kk",.45],["3kk",.3]],"3+kk a 4+kk":[["3kk",.6],["4kk",.4]]},Oe=i=>document.getElementById(i);let Lt,at,ht=[],wt=0,Ot=!1;const Vd=()=>ht[wt]??null,Hd=i=>Sn(i).map(e=>e.params);let Ze=null,In=!1,Un=null,ft="",bi="",Vi=0,cn=null,Gl="axo",rn=[],Pi=[],Ds=!1,jl=0;const Mr=new Set,jt=[],Rn=[];let ri=null;const ja=()=>({site:si,edit:at,homes:ht,sel:wt,many:Ot,own:In,family:Un,mix:Ai});let si="",Ai=Object.keys(Ga)[0];const Gd=()=>Ga[Ai],Cc=new Worker(new URL(""+new URL("live_worker-bQUhApnv.js",import.meta.url).href,import.meta.url),{type:"module"});Cc.onerror=i=>{Ds=!1,Kt(`Výpočet možností sa zastavil: ${i.message}`,!0)};Cc.onmessage=i=>{const e=i.data;e.seq===jl&&(Ds=!e.done,e.error&&Kt(e.error,!0),e.variants&&(rn=e.variants,Pi=e.notes??[]),!In&&!ut.busy?uh(e.done):!In&&ft&&uh(!1),zc())};function Ls(){const i=wa.filter(e=>!Mr.has(e));jl++,Ds=!0,Cc.postMessage({seq:jl,raw:oi(at),mix:Gd(),types:i,many:Ot})}function uh(i){var s;const e=Un??(!i&&Ze?hs(Ze):null),t=Ot&&!!Un&&!!Ze&&!ft,n=rn.find(a=>hs(a)===e)??(!t&&(i||!Ze||ft)?rn[0]:void 0);if(!n){i&&!rn.length&&(Ze=null,ht=[],ft=((s=Pi[0])==null?void 0:s[1])??"",pn());return}(!Ze||!!ft||hs(n)!==hs(Ze)||n.score.total>Ze.score.total+(i?1e-6:.02)||n.flags.length<Ze.flags.length)&&n.id!==(Ze==null?void 0:Ze.id)&&jd(n)}const hs=i=>ec(Hd(i));function jd(i){Ze=i,ht=Hd(i),wt=Math.min(wt,ht.length-1),ft="",pn()}function La(i){var n,r;ht=i,wt=Math.min(wt,i.length-1);const e=Gf(i);if(e.ok)return Ze=e.variant,ft="",!0;const t=(n=e.blocked)==null?void 0:n.rules.map(s=>{var a;return(a=Lt.rules.find(o=>o.id===s))==null?void 0:a.text}).find(Boolean);return ft=((r=e.blocked)==null?void 0:r.reason)||t||e.error,!1}function Cs(i,e,t=!1){at=i,t&&(In=!1,Un=null,ht=[],wt=0,Ze=null,rn=[],Pi=[],ft="",bs=!0);const n=Cr(oi(at));if(!n.ok){if(bi=n.error,e){$r(ri),Kt(`Zmena sa nedala použiť: ${n.error}.`,!0);return}pn();return}bi="",Lt.site=n.site,ht.length&&La(ht.map(r=>({...r,mix:Gd()}))),Ls(),e&&Wa(),pn()}const Fa=(i,e)=>Lc(ht.map((t,n)=>n===wt?i:t),e);function Lc(i,e){In=!0;const t=La(i);if(e&&!t&&!(Wd&&!ds)){if(Kt(`Tam dom stáť nemôže: ${ft}`,!0),!ds){$r(ri);return}i=ds,La(i)}else t&&!e&&(ds=i);e&&(Un=ec(i),Wa()),pn()}let ds=null,Wd=!1;function ci(){ri=ja(),ds=null,Wd=ht.length>1&&!!ft}function Wa(){ri&&(jt.push(ri),jt.length>200&&jt.shift(),Rn.length=0,ri=null)}function $r(i){if(!i)return;const e=i.edit!==at||i.mix!==Ai||i.many!==Ot;i.many!==Ot&&(rn=[],Pi=[]);const t=!at||i.edit.raw.name!==at.raw.name||String(i.edit.raw.origin_5514)!==String(at.raw.origin_5514);ri=null,{site:si,edit:at,homes:ht,sel:wt,many:Ot,own:In,family:Un}=i,Fc(),Ai=Oe("mix").value=i.mix,bi="";const n=Cr(oi(at));n.ok&&(Lt.site=n.site),ht.length?La(ht):(Ze=null,ft=""),t&&(bs=!0,rn=[],Pi=[],cn=null,Vi=0),e&&(Ls(),Ud(at.raw.limits,Xd)),pn(),t&&ut.fit()}function $d(i){Or=null,ri=null,ut.release(),at&&(jt.push(ja()),jt.length>200&&jt.shift(),Rn.length=0),$r(i)}function pa(i,e){if(ut.drawing){ut.cancelPen(),pn();return}if(ut.busy)return;const t=i.pop();t&&(e.push(ja()),$r(t))}function Xd(i,e){ci(),Cs({...at,raw:{...at.raw,limits:{...at.raw.limits,[i]:e}}},!0)}function Fc(){document.querySelectorAll("#many button").forEach(i=>{const e=!!i.dataset.m===Ot;i.classList.toggle("on",e),i.setAttribute("aria-pressed",String(e))})}function Ay(i){i===Ot||ut.busy||(ci(),Ot=i,In=!1,Un=null,ht=[],wt=0,Ze=null,ft="",rn=[],Pi=[],Wa(),Fc(),Ls(),pn())}function qd(i){i!==wt&&ht[i]&&(wt=i,pn())}function Ny(){if(!ht.length||ft){Kt("Najprv nechaj terajší dom stáť na voľnom mieste.",!0);return}const i=jf(ht,wt);if(!i.ok){Kt(`Ďalší dom sa nedá pridať: ${i.error}.`,!0);return}ci(),wt=i.houses.length-1;const e=Ot;Ot=!0,Lc(i.houses,!0),e||(rn=[],Pi=[],Fc(),Ls(),zc())}function Ry(){if(ht.length<2)return;ci();const i=ht.filter((e,t)=>t!==wt);wt=Math.min(wt,i.length-1),Lc(i,!0)}function Dy(i,e){var n;const t=Vd();if(t)if(ci(),i==="type")Fa(np(t,e),!0);else{const[r,s]=i==="sections"?((n=Jl[li(t)])==null?void 0:n.count)??[1,1]:li(t)==="Terrace"?Mh:[1,12];Fa({...t,[i]:Math.max(r,Math.min(s,Number(e)))},!0)}}const ut=new Mp(Oe("svg"),{plot:(i,e,t)=>e?Cs(i,!0,t):hh(()=>Cs(i,!1)),house:(i,e)=>e?Fa(i,!0):hh(()=>Fa(i,!1)),select:qd,begin:ci,cancel:()=>{Or=null,$r(ri)},hint:i=>Kt(i),drawing:i=>{Oe("undo").disabled=!i&&!jt.length,Oe("board").classList.toggle("pen",i),Oe("draw").classList.toggle("on",i)}});let Or=null;function hh(i){Or||requestAnimationFrame(Yd),Or=i}function Yd(){const i=Or;Or=null,i==null||i()}Oe("svg").addEventListener("pointerup",Yd,!0);const za=new Py(Oe("view"));let dh=[],Wl=0,bs=!0;function Cy(){Wl=0;const i=ft?null:Ze,e=[i,Lt.site,cn];e.every((t,n)=>t===dh[n])||(dh=e,za.setModel(c1(i,Lt.site,cn),bs),Zd(),bs&&(za.setView(Gl,Kd()),bs=!Ze))}function Zd(){const i=Ly(),[e,t]=Lt.site.lat_lon;za.setSun($f(e,t,i.month,i.day,i.minutes,Lt.site.grid_convergence_deg??0))}function Kd(){const i=Lt.site.roads??[],e=oi(at).access;if(i.length&&e){const a=[(e[0][0]+e[1][0])/2,(e[0][1]+e[1][1])/2];let o={d:1/0,x:0,y:0};for(const{line:l}of i)for(let c=0;c+1<l.length;c++)for(let u=0;u<=1;u+=.05){const h=l[c][0]+u*(l[c+1][0]-l[c][0]),d=l[c][1]+u*(l[c+1][1]-l[c][1]),f=Math.hypot(h-a[0],d-a[1]);f<o.d&&(o={d:f,x:h,y:d})}return o}const t=ic(Lt.site).map(a=>({x:a,l:Math.hypot(a.mark[1].x-a.mark[0].x,a.mark[1].y-a.mark[0].y)})).sort((a,o)=>o.l-a.l)[0];if(!t)return;const[,,n,r]=t.x.road,s=.68;return{x:r.x+(n.x-r.x)*s,y:r.y+(n.y-r.y)*s}}const fh=[31,28,31,30,31,30,31,31,30,31,30,31];function Ly(){let i=Number(Oe("date").value),e=0;for(;i>fh[e];)i-=fh[e++];const t=Number(Oe("time").value);return Oe("o-date").textContent=`${i}. ${e+1}.`,Oe("o-time").textContent=`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`,{month:e+1,day:i,minutes:t}}function Fy(){const i=Ze?If(Ze):0;Vi=Math.min(Vi,Math.max(0,i-1)),cn!==null&&cn>=i&&(cn=null);const e=(n,r)=>{n.innerHTML=r.map(([s,a])=>`<button class="${a?"on":""}">${s}</button>`).join(""),[...n.children].forEach((s,a)=>s.addEventListener("click",r[a][2]))},t=Array.from({length:i},(n,r)=>r);e(document.querySelector("#board .floors"),t.map(n=>[`${n+1}. NP`,n===Vi,()=>{Vi=n,cn!==null&&(cn=n),pn()}])),e(Oe("cuts"),i?[["Celý dom",cn===null,()=>{cn=null,pn()}],...t.map(n=>[`Rez ${n+1}. NP`,n===cn,()=>{cn=n,Vi=n,pn()}])]:[])}function pn(){var t;const i=ft&&!ut.busy?null:Ze;ut.set({edit:at,site:Lt.site,variant:i,params:Vd(),homes:ht,sel:wt,floor:Vi,houseError:ft,plotError:bi}),W1(i,bi||(ft&&!ht.length?`${ft}.`:ft&&!ut.busy?`Dom tu stáť nemôže: ${ft}. Posuň ho alebo vyber možnosť dole.`:ft),!!(Ze!=null&&Ze.conditional)),$1(i,Lt.site),X1(ht,wt,i?((t=Sn(i)[wt])==null?void 0:t.building.floors.reduce((n,r)=>n+r.units.length,0))??null:null,{change:Dy,select:qd,add:Ny,remove:Ry}),ut.busy||(q1(i),Fy(),zc());const e=at.raw.name!==Xl(si).name;Oe("ownplot").textContent=e?at.raw.name:Zl,Oe("ownplot").hidden=!e,Oe("site").value=e?"":si,Oe("undo").disabled=!jt.length&&!ut.drawing,Oe("redo").disabled=!Rn.length,Oe("save").disabled=!Ze||!!ft,!Wl&&!bi&&!(ft&&ut.busy)&&(Wl=window.setTimeout(Cy,ut.busy?90:0)),!ut.busy&&!bi&&(clearTimeout($l),$l=window.setTimeout(Qd,400))}const Sa=new wr(()=>localStorage);let $l=0;const Jd=()=>!at||bi?null:{site:si,raw:oi(at),params:ht[0]??null,...ht.length>1?{others:ht.slice(1)}:{},...Ot?{many:Ot}:{},own:In,family:Un,mix:Ai};function Qd(){clearTimeout($l);const i=Jd();!i||ut.busy||Sa.keep({...i,name:"Rozrobený návrh",saved:Date.now()})||ph||(ph=!0,Kt("Rozrobený návrh sa v tomto prehliadači nedá pamätať. Ulož ho cez Návrhy do súboru.",!0,9e3))}let ph=!1;function mh(i){const e=Yl(i.raw),t=Cr(oi(e));if(!t.ok)return at&&Cr(oi(at)),`Návrh sa nedá otvoriť: ${t.error}.`;const n=at?ja():null,r=[...jt],s=[...Rn],a=i.params?[i.params,...i.others??[]]:[];try{return $d({site:xh().includes(i.site)?i.site:si,edit:e,homes:a,sel:0,many:!!i.many||a.length>1,own:i.own&&!!a.length,family:i.family??(a.length?ec(a):null),mix:Object.hasOwn(Ga,i.mix)?i.mix:Ai}),null}catch(o){return jt.splice(0,jt.length,...r),Rn.splice(0,Rn.length,...s),n&&$r(n),`Návrh sa nedá otvoriť: ${o instanceof Error?o.message:o}.`}}function zc(){const i=Ds?"Hľadám ďalšie možnosti…":rn.length?Ot?`${rn.length} zostáv, najlepšie z každej kombinácie domov sú vpredu.`:`${rn.length} možností, najlepšia z každého typu je vpredu.`:Ot?"Viac domov sa na tento pozemok nezmestilo. Zväčši ho alebo prepni na jeden dom.":"Na tento pozemok sa nezmestil žiadny dom. Zväčši ho alebo uprav regulatívy.";Q1(rn,Ds?[]:Pi,Lt.site,(Ze==null?void 0:Ze.id)??null,i,Lt.rules,e=>{ci(),In=!1,Un=hs(e),Wa(),jd(e)})}let vh=0;function Kt(i,e=!1,t=e?5e3:0){const n=Oe("hint");clearTimeout(vh),n.textContent=i,n.hidden=!i,n.classList.toggle("bad",e),t&&(vh=window.setTimeout(()=>{n.hidden=!0},t))}function _h(i){i&&$d({site:i,edit:Yl(Xl(i)),homes:[],sel:0,many:Ot,own:!1,family:null,mix:Ai})}async function zy(i,e){const t=v1(i.rings),n=Wf(i.rings.map(d=>Ul(d,t)));if(!n.ok)return`Pozemok sa nedal zostaviť: ${n.error}.`;const r=Nc(i.rings,Fd+10),[s,a]=await Promise.allSettled([P1(r),A1(r)]);if(!e())return null;const o=b1(i.name,t,n.ring,s.status==="fulfilled"?s.value:[],a.status==="fulfilled"?a.value:[],at.raw.limits),l=Yl(o.raw),c=Cr(oi(l));if(!c.ok)return Cr(oi(at)),`Pozemok sa nedá použiť: ${c.error}.`;ut.release(),ci(),Cs(l,!0,!0),Ud(at.raw.limits,Xd),ut.fit();const u=[s.status==="rejected"&&"okolité domy",a.status==="rejected"&&"cesty"].filter(Boolean).join(" a "),h=[u&&`Nenačítali sa ${u}, skús parcelu vybrať znova.`,!u&&!o.street&&"Pri pozemku nie je cesta, ulicu nastav klikom na hranu.",o.removed&&`Domy na pozemku (${o.removed}) beriem ako odstránené.`,o.guessed&&`Bez výšky v mape: ${o.guessed}, odhad 6 m opravíš klikom na dom.`,(n.enclosed||y1(i.holes,i.rings))&&"Vnútri pozemku je nevybraná parcela, počíta sa k nemu.","Regulatívy územného plánu doplň vpravo."].filter(Boolean).join(" ");return Kt(h,!!u,14e3),null}function Iy(){if(!Ze)return;const i=document.createElement("a");i.href=URL.createObjectURL(new Blob([JSON.stringify({variant:Ze,site:Lt.site},null,1)],{type:"application/json"})),i.download=`${Ze.id}.json`,i.click(),URL.revokeObjectURL(i.href)}Vf().then(()=>{const i=xh(),e=Oe("site");e.innerHTML=i.map(o=>`<option value="${o}">${Xl(o).name}</option>`).join("")+`<option id="ownplot" value="" hidden>${Zl}</option>`,e.value=i.find(o=>o!=="test_square")??i[0],e.addEventListener("change",()=>_h(e.value)),Oe("mix").innerHTML=Object.keys(Ga).map(o=>`<option>${o}</option>`).join(""),Oe("mix").addEventListener("change",()=>{ci(),Ai=Oe("mix").value,Cs({...at},!0)}),Oe("types").innerHTML=wa.map(o=>`<button data-t="${o}" aria-pressed="true">${ys[o]}</button>`).join(""),Oe("types").querySelectorAll("button").forEach(o=>o.addEventListener("click",()=>{const l=o.dataset.t;if(Mr.has(l))Mr.delete(l);else if(Mr.size<wa.length-1)Mr.add(l);else{Kt("Aspoň jeden typ domu musí zostať zapnutý.",!0);return}o.setAttribute("aria-pressed",String(!Mr.has(l))),In||(Un=null),Ls()})),document.querySelectorAll("#many button").forEach(o=>o.addEventListener("click",()=>Ay(!!o.dataset.m))),Oe("draw").addEventListener("click",()=>{Oe("stage").dataset.l==="model"&&r("both"),ut.startPen()});const t=new C1(Oe("parcelmap"),zy);Oe("real").addEventListener("click",()=>t.open()),Oe("undo").addEventListener("click",()=>pa(jt,Rn)),Oe("redo").addEventListener("click",()=>pa(Rn,jt)),Oe("save").addEventListener("click",Iy),Oe("zin").addEventListener("click",()=>ut.zoom(1.3)),Oe("zout").addEventListener("click",()=>ut.zoom(1/1.3)),Oe("zhouse").addEventListener("click",()=>ut.fitHouse()),Oe("zplot").addEventListener("click",()=>ut.fit());const n=o=>{ut.dims=o,Oe("dims").classList.toggle("on",o),Oe("dims").setAttribute("aria-pressed",String(o))};Oe("dims").addEventListener("click",()=>{n(!ut.dims);try{localStorage.setItem("osnova.dims",ut.dims?"1":"")}catch{}});try{n(!!localStorage.getItem("osnova.dims"))}catch{}window.addEventListener("keydown",o=>{if(!(o.ctrlKey||o.metaKey)||o.target instanceof HTMLInputElement)return;const l=o.key.toLowerCase();l==="z"&&!o.shiftKey&&(o.preventDefault(),pa(jt,Rn)),(l==="y"||l==="z"&&o.shiftKey)&&(o.preventDefault(),pa(Rn,jt))});const r=o=>{Oe("stage").dataset.l=o,document.querySelectorAll("#layout button").forEach(l=>l.classList.toggle("on",l.dataset.l===o))};document.querySelectorAll("#layout button").forEach(o=>o.addEventListener("click",()=>r(o.dataset.l))),r("both"),document.querySelectorAll("#views button").forEach(o=>o.addEventListener("click",()=>{Gl=o.dataset.view,document.querySelectorAll("#views button").forEach(l=>l.classList.toggle("on",l===o)),za.setView(Gl,Kd())}));for(const o of["date","time"])Oe(o).addEventListener("input",Zd);if(new B1(Oe("designbox"),Oe("designs"),Sa,{now:Jd,suggest:()=>`${at.raw.name}${Ze&&!ft?`, ${Ca(Ze)}`:""}`,open:mh,hint:(o,l)=>Kt(o,l,l?6e3:4e3)}),window.addEventListener("pagehide",Qd),si=e.value,Lt=Hf(si),!Lt.ok){Kt(Lt.error??"Pozemok sa nedal načítať.",!0);return}const s=Sa.draft(),a=s&&mh(s);a&&(Sa.setAside(),Kt("Rozrobený návrh z minula sa nedal otvoriť, začínaš s predvoleným pozemkom.",!0,9e3)),(!s||a)&&_h(si)}).catch(i=>Kt(`Aplikácia sa nespustila: ${i}`,!0));
