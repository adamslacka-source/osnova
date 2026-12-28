var Td=Object.defineProperty;var Pd=(i,e,t)=>e in i?Td(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var Qe=(i,e,t)=>Pd(i,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const Ad=`{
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
`,Nd=`# Referenčná vrstva: Neufert, Architects' Data, 4th ed. (EN) – BÝVANIE (PDF s. 148–179, tlačené s. 135–166).\r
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
`,Rd=`# Neufert 4th ed. EN – referenčná vrstva: denné svetlo, preslnenie, tienenie, odstupy (DIN 5034, MBO).\r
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
`,Dd=`# Neufert 4th ed. EN - referenčná vrstva: doprava (cesty, parkovanie, rampy, bicykle, MHD)\r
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
`,Cd=`# Neufert 4th ed. EN – referenčná vrstva: exteriér (terén, oporné múry, chodníky, vonkajšie schody,\r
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
`,Ld=`# Neufert 4th ed.: kancelárie a výškové budovy. Referenčná vrstva, všetky hodnoty DOČASNÉ (status unverified).\r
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
`,Fd=`# Neufert 4th ed. EN -> referencna vrstva: KONSTRUKCIE (okna, dvere, schodiska, eskalatory, vytahy)\r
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
`,Id=`# Neufert 4th ed.: škôlky, ihriská, školy, predajne. Referenčná vrstva, všetky hodnoty DOČASNÉ (status unverified).\r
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
`,Ud=`# Neufert 4th ed. EN – referenčná vrstva: požiarna ochrana (DE: MBO, DIN 4102, DIN 14090).\r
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
`,zd=`# Referenčná vrstva: Neufert, Architects' Data, 4th ed. (EN) – UBYTOVANIE: študentské, seniorské bývanie, hotely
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
`,Od=`# Neufert 4th ed. EN -> referencna vrstva: ZAKLADY (pristupnost, clovek, moduly a rastre)\r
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
`,Bd=`# Neufert 4th ed. EN - referenčná vrstva: zásobovanie a odpad\r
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
`,Vd=`# Bytový dom: trakt, únik, miestnosti, oslnenie, stúpačky. Všetky hodnoty DOČASNÉ (status unverified).\r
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
`,Hd=`# Statická doprava a napojenie. Všetky hodnoty DOČASNÉ (status unverified).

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
`,Gd=`# Odstupy. Všetky hodnoty sú DOČASNÉ (status unverified) – prepísať z originálnych predpisov a ÚPN obce.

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
`,jd=`# Katalóg schém bytov v1 (stav draft – skontroluje a schváli architekt).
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
`;function Wd(i,e){let t,n;try{let r,s,a,o;try{r=pi(i,$e.__wbindgen_malloc,$e.__wbindgen_realloc),s=Ln,a=pi(e,$e.__wbindgen_malloc,$e.__wbindgen_realloc),o=Ln}catch(l){throw a&&$e.__wbindgen_free(a,o*1,1),r&&$e.__wbindgen_free(r,s*1,1),l}const c=$e.generate(r,s,a,o);return t=c[0],n=c[1],Xs(c[0],c[1])}finally{$e.__wbindgen_free(t,n,1)}}function Xd(i,e,t,n){let r,s;try{let a,o,c,l,u,d,h,f;try{a=pi(i,$e.__wbindgen_malloc,$e.__wbindgen_realloc),o=Ln,c=pi(e,$e.__wbindgen_malloc,$e.__wbindgen_realloc),l=Ln,u=pi(t,$e.__wbindgen_malloc,$e.__wbindgen_realloc),d=Ln,h=pi(n,$e.__wbindgen_malloc,$e.__wbindgen_realloc),f=Ln}catch(_){throw h&&$e.__wbindgen_free(h,f*1,1),u&&$e.__wbindgen_free(u,d*1,1),c&&$e.__wbindgen_free(c,l*1,1),a&&$e.__wbindgen_free(a,o*1,1),_}const v=$e.load_project_layers(a,o,c,l,u,d,h,f);return r=v[0],s=v[1],Xs(v[0],v[1])}finally{$e.__wbindgen_free(r,s,1)}}function $d(i){let e,t;try{const n=pi(i,$e.__wbindgen_malloc,$e.__wbindgen_realloc),r=Ln,s=$e.set_site(n,r);return e=s[0],t=s[1],Xs(s[0],s[1])}finally{$e.__wbindgen_free(e,t,1)}}function qd(i,e,t,n,r){let s,a;try{const o=$e.sun(i,e,t,n,r);return s=o[0],a=o[1],Xs(o[0],o[1])}finally{$e.__wbindgen_free(s,a,1)}}function Yd(){return{__proto__:null,"./osnova_wasm_bg.js":{__proto__:null,__wbindgen_init_externref_table:function(){const e=$e.__wbindgen_externrefs;e.set(0,void 0),e.set(1024,void 0),e.set(1025,null),e.set(1026,!0),e.set(1027,!1)}}}}function Xs(i,e){return i=i>>>0,Kd(ws().subarray(i,i+e))}let Sr=null;function ws(){return(Sr===null||Sr.byteLength===0)&&(Sr=new Uint8Array($e.memory.buffer)),Sr}function pi(i,e,t){if(t===void 0){const o=Ar.encode(i),c=e(o.length,1)>>>0;return ws().subarray(c,c+o.length).set(o),Ln=o.length,c}let n=i.length,r=e(n,1)>>>0;const s=ws();let a=0;for(;a<n;a++){const o=i.charCodeAt(a);if(o>127)break;s[r+a]=o}if(a!==n){a!==0&&(i=i.slice(a)),r=t(r,n,n=a+i.length*3,1)>>>0;const o=ws().subarray(r+a,r+n),c=Ar.encodeInto(i,o);a+=c.written,r=t(r,n,a,1)>>>0}return Ln=a,r}let Ts=new TextDecoder("utf-8",{ignoreBOM:!0});Ts.decode();const Zd=2146435072;let ia=0;function Kd(i){return ia+=i.length,ia>=Zd&&(Ts=new TextDecoder("utf-8",{ignoreBOM:!0}),Ts.decode(),ia=i.length),Ts.decode(i)}const Ar=new TextEncoder;"encodeInto"in Ar||(Ar.encodeInto=function(i,e){const t=Ar.encode(i);return e.set(t),{read:i.length,written:t.length}});let Ln=0,$e;function Jd(i,e){return $e=i.exports,Sr=null,$e.__wbindgen_start(),$e}async function Qd(i,e){if(typeof Response=="function"&&i instanceof Response){if(!i.ok)throw new Error(`failed to fetch Wasm: ${i.status} ${i.statusText} fetching '${i.url}'`);if(typeof WebAssembly.instantiateStreaming=="function")try{return await WebAssembly.instantiateStreaming(i,e)}catch(r){if(t(i.type)&&i.headers.get("Content-Type")!=="application/wasm")console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n",r);else throw r}const n=await i.arrayBuffer();return await WebAssembly.instantiate(n,e)}else{const n=await WebAssembly.instantiate(i,e);return n instanceof WebAssembly.Instance?{instance:n,module:i}:n}function t(n){switch(n){case"basic":case"cors":case"default":return!0}return!1}}let _r;async function eh(i){return $e!==void 0?$e:(_r===void 0&&(_r=th(i),_r.catch(()=>{_r=void 0})),_r)}async function th(i){i!==void 0&&(Object.getPrototypeOf(i)===Object.prototype?{module_or_path:i}=i:console.warn("using deprecated parameters for the initialization function; pass a single object instead")),i===void 0&&(i=new URL(""+new URL("osnova_wasm_bg-ChYw2iV3.wasm",import.meta.url).href,import.meta.url));const e=Yd();(typeof i=="string"||typeof Request=="function"&&i instanceof Request||typeof URL=="function"&&i instanceof URL)&&(i=fetch(i));const{instance:t,module:n}=await Qd(await i,e);return Jd(t)}const Ga=["SectionRow","Triplex","PointBlock"],Ir=Object.assign({"../../data/sites/test_square.json":Ad}),nh=Object.assign({"../../data/rules/ref/neufert/byvanie.toml":Nd,"../../data/rules/ref/neufert/denne_svetlo.toml":Rd,"../../data/rules/ref/neufert/doprava.toml":Dd,"../../data/rules/ref/neufert/exterier.toml":Cd,"../../data/rules/ref/neufert/kancelarie.toml":Ld,"../../data/rules/ref/neufert/konstrukcie.toml":Fd,"../../data/rules/ref/neufert/obcianska_vybavenost.toml":Id,"../../data/rules/ref/neufert/poziar.toml":Ud,"../../data/rules/ref/neufert/ubytovanie.toml":zd,"../../data/rules/ref/neufert/zaklady.toml":Od,"../../data/rules/ref/neufert/zasobovanie.toml":Bd}),ih=Object.assign({"../../data/rules/sk/bytovy_dom.toml":Vd,"../../data/rules/sk/doprava.toml":Hd,"../../data/rules/sk/odstupy.toml":Gd}),rh=Object.assign({"../../data/catalog/units/byty_v1.toml":jd}),ra=i=>Object.keys(i).sort().map(e=>i[e]);function sh(){return Object.keys(Ir).map(i=>i.split("/").pop().replace(".json","")).sort()}async function ah(){await eh()}function oh(i){const e=Object.keys(Ir).find(t=>t.endsWith(`/${i}.json`));return e?JSON.parse(Xd(Ir[e],JSON.stringify(ra(nh)),JSON.stringify(ra(ih)),JSON.stringify(ra(rh)))):{ok:!1,error:`pozemok ${i} neexistuje`,warnings:[],site:null,rules:[]}}function lh(i){return JSON.parse(Wd(JSON.stringify(i),"{}"))}function ru(i){return JSON.parse(Ir[Object.keys(Ir).find(e=>e.endsWith(`/${i}.json`))])}function Go(i){return JSON.parse($d(JSON.stringify(i)))}function ch(i,e,t,n,r,s=0){const a=t>=4&&t<=10?120:60,o=JSON.parse(qd(i,e,t,n,r-a));if(!o)return null;const c=s*Math.PI/180;return[o[0]*Math.cos(c)-o[1]*Math.sin(c),o[0]*Math.sin(c)+o[1]*Math.cos(c),o[2]]}function yi(i){return Array.isArray(i)?i.map(([e,t])=>({x:e,y:t})):i.exterior}const jo=i=>i.reduce((e,t,n)=>{const r=i[(n+1)%i.length];return e+t[0]*r[1]-r[0]*t[1]},0)/2,uh=i=>Math.abs(jo(i)),Jn=(i,e)=>{const t=i[e],n=i[(e+1)%i.length];return Math.hypot(n[0]-t[0],n[1]-t[1])},pn=(i,e=.1)=>Math.round(i/e)*e,qr=i=>Math.round(i*1e3)/1e3;function dh(i){let e=i.plot.map(r=>[...r]),t=[...i.edges];if(e.length>1&&e[0][0]===e[e.length-1][0]&&e[0][1]===e[e.length-1][1]&&e.pop(),jo(e)<0){const r=e.length;e.reverse(),t=t.map((s,a)=>i.edges[(2*r-2-a)%r])}let n=null;if(i.access){let r=1/0;const[s,a]=i.access;e.forEach((o,c)=>{const l=e[(c+1)%e.length],u=(l[0]-o[0])**2+(l[1]-o[1])**2||1,d=v=>((v[0]-o[0])*(l[0]-o[0])+(v[1]-o[1])*(l[1]-o[1]))/u,h=v=>{const _=Math.min(1,Math.max(0,d(v)));return Math.hypot(v[0]-o[0]-_*(l[0]-o[0]),v[1]-o[1]-_*(l[1]-o[1]))},f=h(s)+h(a);if(f<r){r=f;const v=[d(s),d(a)].map(_=>Math.min(1,Math.max(0,_)));n={edge:c,t0:Math.min(...v),t1:Math.max(...v)}}})}return{raw:i,plot:e,edges:t,access:n}}function $s(i){let e=null;if(i.access){const t=i.plot[i.access.edge],n=i.plot[(i.access.edge+1)%i.plot.length],r=s=>[qr(t[0]+s*(n[0]-t[0])),qr(t[1]+s*(n[1]-t[1]))];e=[r(i.access.t0),r(i.access.t1)]}return{...i.raw,plot:i.plot.map(([t,n])=>[qr(t),qr(n)]),edges:i.edges,access:e}}const su=(i,e)=>({...i,plot:e}),au=(i,e,t)=>su(i,i.plot.map((n,r)=>r===e?t:n));function hh(i,e,t){const n=i.plot.length,r=i.plot[e],s=i.plot[(e+1)%n],a=Jn(i.plot,e)||1,o=[(s[0]-r[0])/a,(s[1]-r[1])/a],c=[o[1]*t,-o[0]*t],l=(h,f)=>{const v=[h[0]-f[0],h[1]-f[1]],_=Math.hypot(...v)||1,m=(v[0]*o[1]-v[1]*o[0])/_;if(Math.abs(m)<.35)return[h[0]+c[0],h[1]+c[1]];const p=t/m;return[h[0]+v[0]/_*p,h[1]+v[1]/_*p]},u=l(r,i.plot[(e-1+n)%n]),d=l(s,i.plot[(e+2)%n]);return su(i,i.plot.map((h,f)=>f===e?u:f===(e+1)%n?d:h))}function fh(i,e,t){const n=[...i.plot.slice(0,e+1),t,...i.plot.slice(e+1)],r=[...i.edges.slice(0,e+1),i.edges[e],...i.edges.slice(e+1)];let s=i.access;return s&&s.edge>e?s={...s,edge:s.edge+1}:s&&s.edge===e&&(s={edge:Jn(n,e)>=Jn(n,e+1)?e:e+1,t0:0,t1:1}),{...i,plot:n,edges:r,access:s}}function ph(i,e){const t=i.plot.length;if(t<=3)return i;const n=(e-1+t)%t,r=[...i.edges];r[e]==="Street"&&(r[n]="Street");const s=i.plot.filter((c,l)=>l!==e),a=r.filter((c,l)=>l!==e);let o=i.access;if(o){const c=o.edge===e||o.edge===n,l=o.edge===e?n:o.edge;o={...c?{t0:0,t1:1}:o,edge:l>e?l-1:l}}return{...i,plot:s,edges:a,access:o}}function mh(i,e,t){const n=i.plot[e],r=(e+1)%i.plot.length,s=i.plot[r],a=Jn(i.plot,e)||1;return au(i,r,[n[0]+(s[0]-n[0])*t/a,n[1]+(s[1]-n[1])*t/a])}function vh(i,e,t){const n=i.edges.map((s,a)=>a===e?t:s);let r=i.access;if(!r||n[r.edge]!=="Street"){const s=n.map((a,o)=>a==="Street"?o:-1).filter(a=>a>=0).sort((a,o)=>Jn(i.plot,o)-Jn(i.plot,a));r=s.length?{edge:s[0],t0:0,t1:1}:null}return{...i,edges:n,access:r}}const Wo="Vlastný pozemok";function _h(i,e){const t=e.length,n=jo(e)>=0,r=n?e:[...e].reverse(),s=n?0:t-2,a=r.map((o,c)=>c===s?"Street":t===4&&c===(s+2)%4?"Rear":"Side");return{raw:{...i.raw,name:Wo,neighbours:[],terrain_z:null,notes:"nakreslený v Osnove"},plot:r,edges:a,access:{edge:s,t0:0,t1:1}}}const Fl=(i,e)=>{const t=Math.min(i[0],e[0]),n=Math.max(i[0],e[0]),r=Math.min(i[1],e[1]),s=Math.max(i[1],e[1]);return[[t,r],[n,r],[n,s],[t,s]]},Xo={SectionRow:{len:[12,26],depth:[9,15],start:[16,11]},Triplex:{len:[16,26],depth:[11,14],start:[21,12]},PointBlock:{len:[16,26],depth:[14,24],start:[20,18]}},ir=i=>i.building_type??"SectionRow",Nr=i=>(ir(i)==="SectionRow"?i.sections:1)*i.section_len,Yr=(i,[e,t])=>Math.min(t,Math.max(e,i));function Il(i){const e=i.axis_deg*Math.PI/180,t=Math.cos(e),n=Math.sin(e),r=Nr(i)/2,s=i.depth/2;return[[-r,-s],[r,-s],[r,s],[-r,s]].map(([a,o])=>({x:i.center.x+a*t-o*n,y:i.center.y+a*n+o*t}))}function gh(i,e,t){const n=ir(i),r=Xo[n],s={...i,center:{...i.center}},a=i.axis_deg*Math.PI/180,o=e[1]==="1"?1:-1;let c,l;if(e[0]==="u"){if(n==="SectionRow"){const u=Yr(Nr(i)+t,[r.len[0],4*r.len[1]]);let d=i.sections;for(;d<4&&u/d>20;)d++;for(;d>1&&u/d<13;)d--;s.sections=d,s.section_len=Yr(pn(u/d),r.len)}else s.section_len=Yr(pn(i.section_len+t),r.len);c=Nr(s)-Nr(i),l=[Math.cos(a),Math.sin(a)]}else s.depth=Yr(pn(i.depth+t),r.depth),c=s.depth-i.depth,l=[-Math.sin(a),Math.cos(a)];return s.center.x+=l[0]*c*o/2,s.center.y+=l[1]*c*o/2,s}function xh(i,e){const[t,n]=Xo[e].start;return{...i,building_type:e,sections:1,section_len:t,depth:n}}function yh(i,e,t=2.5){const n=e.flatMap((o,c)=>{const l=e[(c+1)%e.length],u=Math.atan2(l[1]-o[1],l[0]-o[0])*180/Math.PI;return[u,u+90]}),r=o=>((i-o)%180+270)%180-90;let s=1/0;for(const o of n)Math.abs(r(o))<Math.abs(s)&&(s=r(o));return((Math.abs(s)<=t?i-s:Math.round(i))%360+360)%360}const $i=i=>`${ir(i)}-${ir(i)==="SectionRow"?i.sections:1}-${i.floors}`,Ul=(i,e,t=0)=>i.u0<e.u1-t&&i.u1>e.u0+t&&i.v0<e.v1-t&&i.v1>e.v0+t;class bh{constructor(e,t=.7){Qe(this,"items",[]);Qe(this,"taken",[]);Qe(this,"box");this.room=e;const{r:n,inset:r}=e;this.box={u0:n.u0+r.u0,u1:n.u1-r.u1,v0:n.v0+r.v0,v1:n.v1-r.v1};for(const{side:s,cut:a}of e.cuts){if(a.kind==="window")continue;const o=a.kind==="opening"?t:Math.min(a.s1-a.s0,.9);this.taken.push(this.at(s,a.s0-.05,a.s1-a.s0+.1,o))}}len(e){return e[0]==="v"?this.box.u1-this.box.u0:this.box.v1-this.box.v0}sides(e=!0){const t=n=>e&&this.room.cuts.some(r=>r.side===n&&r.cut.kind!=="door"&&r.cut.kind!=="passage")?100:0;return["v0","v1","u0","u1"].sort((n,r)=>t(n)-t(r)||this.len(r)-this.len(n))}opposite(e){return{v0:"v1",v1:"v0",u0:"u1",u1:"u0"}[e]}at(e,t,n,r){const s=this.box;return e==="v0"?{u0:t,u1:t+n,v0:s.v0,v1:s.v0+r}:e==="v1"?{u0:t,u1:t+n,v0:s.v1-r,v1:s.v1}:e==="u0"?{u0:s.u0,u1:s.u0+r,v0:t,v1:t+n}:{u0:s.u1-r,u1:s.u1,v0:t,v1:t+n}}against(e,t,n,r,s={}){const{prefer:a=.5,tall:o=!1,clear:c=0}=s;for(const l of t){const u=l[0]==="v"?this.box.u0:this.box.v0,d=this.len(l)-n;if(d<-1e-6)continue;const h=Math.max(1,Math.round(d/.1)),f=Array.from({length:h+1},(v,_)=>d*_/h).sort((v,_)=>Math.abs(v-d*a)-Math.abs(_-d*a));for(const v of f){const _=u+v,m=this.at(l,_,n,r),p=c?this.at(l,_,n,r+c):m,k=this.box;if(!(p.u0<k.u0-1e-6||p.u1>k.u1+1e-6||p.v0<k.v0-1e-6||p.v1>k.v1+1e-6)&&!this.taken.some(y=>Ul(y,m,.01))&&!(o&&this.room.cuts.some(y=>y.side===l&&y.cut.kind==="window"&&y.cut.s0<_+n&&y.cut.s1>_)))return this.taken.push(p),this.items.push({kind:e,w:n,d:r,rect:m,map:(y,g)=>l==="v0"?[_+y,m.v0+g]:l==="v1"?[_+y,m.v1-g]:l==="u0"?[m.u0+g,_+y]:[m.u1-g,_+y]}),l}}return null}free(e,t,n,r){const s=this.box;let a=null;for(const l of[!1,!0]){const[u,d]=l?[n,t]:[t,n];for(let h=s.u0+.2;h+u<=s.u1-.2;h+=.2)for(let f=s.v0+.2;f+d<=s.v1-.2;f+=.2){const v={u0:h,u1:h+u,v0:f,v1:f+d};if(this.taken.some(m=>Ul(m,{u0:v.u0-.15,u1:v.u1+.15,v0:v.v0-.15,v1:v.v1+.15})))continue;const _=Math.hypot(h+u/2-r[0],f+d/2-r[1]);(!a||_<a.q)&&(a={r:v,q:_,turn:l})}}if(!a)return!1;const{r:o,turn:c}=a;return this.taken.push(o),this.items.push({kind:e,w:t,d:n,rect:o,map:c?(l,u)=>[o.u0+u,o.v0+l]:(l,u)=>[o.u0+l,o.v0+u]}),!0}}function Mh(i,e,t){const n=new bh(e,i==="Kitchen"?.05:.7),r=(n.box.u1-n.box.u0)*(n.box.v1-n.box.v0),s=e.cuts.find(a=>a.cut.kind==="opening");if(i==="Bedroom"){const a=r>11.5||r>9&&Math.min(n.box.u1-n.box.u0,n.box.v1-n.box.v0)>2.3,o=n.against("bed",n.sides(),r>13?1.8:a?1.6:1,2.05,{clear:.6})??n.against("bed",n.sides(!1),.9,2.05),c=n.sides().filter(l=>l!==o);n.against("wardrobe",o?[n.opposite(o),...c]:c,a?2:1.4,.6,{prefer:0,tall:!0})??n.against("wardrobe",n.sides(),1.2,.6,{prefer:1,tall:!0}),a||n.against("desk",n.sides(!1),1.2,.6)}else if(i==="Living"){const a=n.sides().filter(l=>!e.cuts.some(u=>u.side===l&&u.cut.kind!=="door"&&u.cut.kind!=="passage")),o=n.against("sofa",[...a,...n.sides(!1)],r>18?2.4:1.9,.95,{clear:1});o&&n.against("tv",[n.opposite(o)],1.6,.4,{prefer:.5});const c=s?s.side[0]==="v"?[(s.cut.s0+s.cut.s1)/2,s.side==="v0"?n.box.v0:n.box.v1]:[s.side==="u0"?n.box.u0:n.box.u1,(s.cut.s0+s.cut.s1)/2]:[n.box.u0,n.box.v0];n.free("table",r>20?1.6:1.2,1.7,c)||n.free("table2",.8,1.5,c)}else if(i==="Kitchen"){const a=n.sides().filter(c=>!e.cuts.some(l=>l.side===c&&l.cut.kind!=="window")),o=a[0];if(o){for(let c=Math.min(n.len(o),4.2);c>1.1&&!n.against("counter",a,c,.6,{prefer:0});c-=.2);for(const c of a.slice(1))if(n.len(c)>1.3&&r>7){n.against("counter2",[c],Math.min(n.len(c)-.62,2.4),.6,{prefer:.5});break}}}else if(i==="Bath")n.against("tub",n.sides(!1),1.7,.75,{prefer:0})??n.against("shower",n.sides(!1),.9,.9,{prefer:0}),t||n.against("wc",n.sides(!1),.4,.65,{clear:.3}),n.against("sink",n.sides(!1),.6,.45,{clear:.3}),n.against("washer",n.sides(!1),.6,.6,{prefer:1});else if(i==="Wc"){const a=n.sides(!1).reverse();n.against("wc",a,.4,.65),n.against("sink",n.sides(!1),.4,.28)}else i==="Hall"&&r>4?n.against("wardrobe",n.sides(),1.2,.55,{prefer:1,tall:!0}):i==="Storage"&&n.against("wardrobe",n.sides(),Math.min(2.4,Math.max(1,n.len(n.sides()[0])-.4)),.55,{prefer:.5});return n.items}const mn=.35,$o=.2,ou=.1;function qs(i){const[e,t,n]=i.exterior,r=Math.hypot(t.x-e.x,t.y-e.y),s=Math.hypot(n.x-t.x,n.y-t.y);return{o:e,ux:(t.x-e.x)/r,uy:(t.y-e.y)/r,L:r,D:s}}const ja=(i,e)=>({u:(e.x-i.o.x)*i.ux+(e.y-i.o.y)*i.uy,v:-(e.x-i.o.x)*i.uy+(e.y-i.o.y)*i.ux}),Pt=(i,e,t)=>({x:i.o.x+e*i.ux-t*i.uy,y:i.o.y+e*i.uy+t*i.ux});function vt(i,e){const t=e.exterior.map(s=>ja(i,s)),n=t.map(s=>s.u),r=t.map(s=>s.v);return{u0:Math.min(...n),u1:Math.max(...n),v0:Math.min(...r),v1:Math.max(...r)}}function zl(i){const e=[];for(const[t,n]of[...i].sort((r,s)=>r[0]-s[0])){const r=e[e.length-1];r&&t<=r[1]+.001?r[1]=Math.max(r[1],n):e.push([t,n])}return e}function qo(i,e){let t=i;for(const[n,r]of e)t=t.flatMap(([s,a])=>[[s,Math.min(a,n)],[Math.max(s,r),a]]).filter(([s,a])=>a-s>.02);return t}function Yo(i,e){return i.v0<.01?"v1":i.v1>e.D-.01?"v0":i.u0<.01?"u1":"u0"}const Eh=2.1,kh=99;function rr(i,e){const t=ja(i,e.at[0]),n=ja(i,e.at[1]),r=Math.abs(t.u-n.u)>Math.abs(t.v-n.v)?"u":"v",[s,a,o]=r==="u"?[t.u,n.u,t.v]:[t.v,n.v,t.u],c=e.sill??0,l=e.kind==="opening"||e.kind==="passage"?kh:e.height?c+e.height:Eh;return{dir:r,c:o,cut:{s0:Math.min(s,a),s1:Math.max(s,a),kind:e.kind,sill:c,head:l,shade:!!e.shade}}}function lu(i,e,t=qs(i.building.footprint)){const n=new Map,r=(h,f,v,_,m)=>{if(f<.02||f>(h==="u"?t.D:t.L)-.02)return;const p=`${h}${Math.round(f*50)}`,k=n.get(p)??{dir:h,c:f,party:[],part:[]};(m?k.party:k.part).push([Math.min(v,_),Math.max(v,_)]),n.set(p,k)},s=(h,f,v="")=>{v!=="v0"&&r("u",h.v0,h.u0,h.u1,f),v!=="v1"&&r("u",h.v1,h.u0,h.u1,f),v!=="u0"&&r("v",h.u0,h.v0,h.v1,f),v!=="u1"&&r("v",h.u1,h.v0,h.v1,f)},a=[];for(const h of e.units){s(vt(t,h.outline),!0);for(const f of h.rooms)s(vt(t,f.poly),!1);for(const f of h.openings)a.push(rr(t,f))}for(const h of e.cores){const f=vt(t,h.stair);s(f,!0,Yo(f,t)),h.lift&&s(vt(t,h.lift),!0);for(const v of h.storage??[])s(vt(t,v),!1);for(const v of h.openings??[])a.push(rr(t,v))}const o=(h,f,v,_)=>a.filter(m=>m.dir===h&&Math.abs(m.c-f)<.03&&m.cut.s1>v+.02&&m.cut.s0<_-.02).map(m=>m.cut),c=[],l=mn-.02;for(const h of n.values()){const f=h.dir==="u"?t.L:t.D,v=zl(h.party),_=qo(zl(h.part),v);for(const[m,p,k]of[["party",$o,v],["part",ou,_]])for(const[y,g]of k){const A=Math.max(y-p/2,l),T=Math.min(g+p/2,f-l);T-A>.05&&c.push({dir:h.dir,c:h.c,s0:A,s1:T,t:p,kind:m,cuts:o(h.dir,h.c,A,T)})}}const u=mn/2,d=(h,f,v,_,m)=>c.push({dir:h,c:v,s0:_,s1:m,t:mn,kind:"ext",cuts:o(h,f,_,m)});return d("u",0,u,0,t.L),d("u",t.D,t.D-u,0,t.L),d("v",0,u,mn,t.D-mn),d("v",t.L,t.L-u,mn,t.D-mn),c}const cu=i=>qo([[i.s0,i.s1]],i.cuts.map(e=>[e.s0,e.s1])),Rr=(i,e,t)=>i.dir==="u"?{u0:e,u1:t,v0:i.c-i.t/2,v1:i.c+i.t/2}:{u0:i.c-i.t/2,u1:i.c+i.t/2,v0:e,v1:t};function Ol(i,e){let t=!1;for(let n=0,r=e.length-1;n<e.length;r=n++)e[n].y>i.y!=e[r].y>i.y&&i.x<(e[r].x-e[n].x)*(i.y-e[n].y)/(e[r].y-e[n].y)+e[n].x&&(t=!t);return t}function Bl(i,e){let t=1/0;for(let n=0,r=e.length-1;n<e.length;r=n++){const s=e[r],a=e[n],o=a.x-s.x,c=a.y-s.y,l=o*o+c*c||1,u=Math.max(0,Math.min(1,((i.x-s.x)*o+(i.y-s.y)*c)/l));t=Math.min(t,Math.hypot(i.x-s.x-u*o,i.y-s.y-u*c))}return t}function uu(i,e){const t=yi(i.plot),n=t.map(l=>l.x),r=t.map(l=>l.y),s=[e.building.footprint.exterior,...e.lot.stalls.map(l=>l.poly.exterior),...e.lot.aisle.exterior.length>3?[e.lot.aisle.exterior]:[],...e.building.floors[0].units.flatMap(l=>l.balcony?[l.balcony.exterior]:[])],a=[];let o=7;const c=()=>(o=o*16807%2147483647)%1e3/1e3;for(let l=Math.min(...n)+2;l<Math.max(...n);l+=5.5)for(let u=Math.min(...r)+2;u<Math.max(...r);u+=5.5){const d={x:l+c()*2.6-1.3,y:u+c()*2.6-1.3},h=1.4+c()*.9,f=4.5+c()*3;if(!(!Ol(d,t)||Bl(d,t)<1.6)&&!s.some((v,_)=>Ol(d,v)||Bl(d,v)<(_?h+.4:h+1.8))&&!a.some(v=>Math.hypot(v.x-d.x,v.y-d.y)<4)&&!(c()<.25)&&(a.push({...d,r:h,h:f}),a.length>=26))return a}return a}function Zo(i){const e=sr(yi(i.plot)),t=[];return e.forEach((n,r)=>{var h;if(((h=i.edges)==null?void 0:h[r])!=="Street")return;const s=e[(r+1)%e.length],a=Math.hypot(s.x-n.x,s.y-n.y)||1,o=14,c={x:(s.x-n.x)/a,y:(s.y-n.y)/a},l={x:c.y,y:-c.x},u=(f,v)=>({x:n.x+c.x*f+l.x*v,y:n.y+c.y*f+l.y*v}),d=(f,v)=>[u(-o,f),u(a+o,f),u(a+o,v),u(-o,v)];t.push({walk:d(0,1.8),road:d(1.8,7.8),mark:[u(-o,4.8),u(a+o,4.8)]})}),t}function sr(i){const e=i[i.length-1];return i.length>1&&i[0].x===e.x&&i[0].y===e.y?i.slice(0,-1):i}const dt=i=>i.toFixed(2),gn=i=>`${dt(i.x)},${dt(-i.y)}`,Ji=i=>`M${i.map(gn).join("L")}Z`,xt=(i,e)=>`<path class="${e}" d="${Ji(i)}"/>`,gr=(i,e)=>[Pt(i,e.u0,e.v0),Pt(i,e.u1,e.v0),Pt(i,e.u1,e.v1),Pt(i,e.u0,e.v1)],Ot=(i,e,t)=>`<path class="${t}" d="M${gn(i)}L${gn(e)}"/>`,Sh={Living:"Obývacia izba",Bedroom:"Spálňa",Kitchen:"Kuchyňa",Bath:"Kúpeľňa",Wc:"WC",Hall:"Chodba",Storage:"Šatník"},Ko=i=>i.toLocaleString("sk-SK",{maximumFractionDigits:1,minimumFractionDigits:1});function du(i,e,t=!0){const n=sr(yi(i.plot));let r="";for(const s of Zo(i))r+=xt(s.walk,"walk")+xt(s.road,"road")+Ot(s.mark[0],s.mark[1],"roadmark");for(const s of i.neighbours)r+=xt(yi(s.footprint),"neigh");if(r+=xt(n,"plot"),e){e.lot.aisle.exterior.length>3&&(r+=xt(e.lot.aisle.exterior,"aisle"));for(const s of e.lot.stalls)if(r+=xt(s.poly.exterior,s.ztp?"stall ztp":"stall"),s.ztp){const a=s.poly.exterior,o={x:(a[0].x+a[2].x)/2,y:(a[0].y+a[2].y)/2};r+=`<text class="ztpt" x="${dt(o.x)}" y="${dt(-o.y+.45)}">♿</text>`}if(t)for(const s of uu(i,e))r+=`<circle class="tree" cx="${dt(s.x)}" cy="${dt(-s.y)}" r="${dt(s.r)}"/><circle class="treec" cx="${dt(s.x)}" cy="${dt(-s.y)}" r="0.15"/>`}return r}function wh(i,e){const t=(o,c)=>Pt(i,...e.map(o,c)),n=(o,c,l,u,d="fur")=>xt([t(o,c),t(l,c),t(l,u),t(o,u)],d),r=(o,c,l)=>{const u=t(o,c);return`<circle class="fur" cx="${dt(u.x)}" cy="${dt(-u.y)}" r="${l}"/>`},{w:s,d:a}=e;switch(e.kind){case"bed":{const o=s>1.3;return n(0,0,s,a)+(o?n(.1,.08,s/2-.06,.5)+n(s/2+.06,.08,s-.1,.5):n(.12,.08,s-.12,.5))+Ot(t(0,.65),t(s,.65),"fur")}case"wardrobe":return n(0,0,s,a)+Ot(t(0,a/2),t(s,a/2),"fur")+[.25,.5,.75].map(o=>Ot(t(s*o-.06,.1),t(s*o+.06,a-.1),"fur")).join("");case"sofa":return n(0,0,s,a)+n(.18,.25,s/2,a)+n(s/2,.25,s-.18,a);case"tv":return n(0,0,s,a)+n(.2,a*.35,s-.2,a*.55);case"desk":return n(0,0,s,a)+r(s/2,a+.25,.2);case"table":case"table2":{const o=e.kind==="table"?Math.max(2,Math.round(s/.65)):1;let c=n(0,.45,s,a-.45);for(let l=0;l<o;l++){const u=s*(l+.5)/o;c+=n(u-.21,0,u+.21,.38)+n(u-.21,a-.38,u+.21,a)}return c}case"counter":{let o=n(0,0,s,a);if(s>1.4&&(o+=n(0,0,.6,a)+Ot(t(0,0),t(.6,a),"fur")),s>2&&(o+=n(s-1,.1,s-.5,.5)+r(s-.75,.3,.05)),s>2.6)for(const[c,l]of[[1.15,.18],[1.45,.18],[1.15,.43],[1.45,.43]])o+=r(c,l,.1);return o}case"counter2":return n(0,0,s,a);case"tub":return n(0,0,s,a)+n(.08,.08,s-.08,a-.08)+r(s-.25,a/2,.04);case"shower":return n(0,0,s,a)+Ot(t(0,0),t(s,a),"fur")+Ot(t(s,0),t(0,a),"fur");case"wc":{const o=t(s/2,.42);return n(.02,0,s-.02,.18)+`<circle class="fur" cx="${dt(o.x)}" cy="${dt(-o.y)}" r="0.2"/>`}case"sink":return n(0,0,s,a)+r(s/2,a/2,Math.min(s,a)*.32);case"washer":return n(0,0,s,a)+r(s/2,a/2,.2)}return""}function sa(i,e,t){const{dir:n,c:r,cut:s}=rr(i,e),a=s.s1-s.s0,o=(n==="u"?t.v:t.u)>r?1:-1,c=(f,v)=>n==="u"?Pt(i,f,r+v*o):Pt(i,r+v*o,f),l=c(s.s0,0),u=c(s.s0,a),d=c(s.s1,0),h=n==="u"==o>0?1:0;return`<path class="swing" d="M${gn(l)}L${gn(u)}A${dt(a)},${dt(a)} 0 0 ${h} ${gn(d)}Z"/>`+Ot(l,u,"leaf")}function Th(i){const e=i.slice(1).map((u,d)=>[i[d],u]),t=Math.abs(e.reduce((u,[d,h])=>u+d.x*h.y-h.x*d.y,0))/2,n=i.map(u=>u.x),r=i.map(u=>u.y),[s,a,o,c]=[Math.min(...n),Math.max(...n),Math.min(...r),Math.max(...r)];let l={d:0,x:0,y:0};for(let u=1;u<40;u++)for(let d=1;d<40;d++){const h=s+(a-s)*u/40,f=o+(c-o)*d/40;let v=!1,_=1/0;for(const[m,p]of e){m.y>f!=p.y>f&&h<(p.x-m.x)*(f-m.y)/(p.y-m.y)+m.x&&(v=!v);const k=(p.x-m.x)**2+(p.y-m.y)**2,y=k?Math.max(0,Math.min(1,((h-m.x)*(p.x-m.x)+(f-m.y)*(p.y-m.y))/k)):0;_=Math.min(_,Math.hypot(h-m.x-y*(p.x-m.x),f-m.y-y*(p.y-m.y)))}v&&_>l.d+1e-6&&(l={d:_,x:h,y:f})}return l.d?`<text class="rl sm" x="${dt(l.x)}" y="${dt(-l.y)}">Chodba</text><text class="ra sm" x="${dt(l.x)}" y="${dt(-l.y+.3)}">${Ko(t)} m²</text>`:""}function Ph(i,e){const t=Yo(e,i),n=t[0]==="v",r=n?e.v1-e.v0:e.u1-e.u0,s=n?e.u1-e.u0:e.v1-e.v0,a=(m,p)=>n?Pt(i,e.u0+m,t==="v1"?e.v1-p:e.v0+p):Pt(i,t==="u1"?e.u1-p:e.u0+p,e.v0+m),o=.1,c=$o/2,l=.35,u=r-mn-(s/2-c),d=Math.max(6,Math.round((u-l)/.28));let h="";for(let m=0;m<=d;m++){const p=l+(u-l)*m/d;h+=Ot(a(c,p),a(s/2-o/2,p),"tread")+Ot(a(s/2+o/2,p),a(s-c,p),"tread")}h+=xt([a(s/2-o/2,l),a(s/2+o/2,l),a(s/2+o/2,u),a(s/2-o/2,u)],"well");const f=s*.27,v=s*.73,_=u+(r-mn-u)/2;return h+=`<path class="arrow" d="M${gn(a(f,l-.15))}L${gn(a(f,_))}L${gn(a(v,_))}L${gn(a(v,l+.1))}"/>`,h+=`<path class="arrowh" d="${Ji([a(v,l-.12),a(v-.12,l+.18),a(v+.12,l+.18)])}"/>`,h}function hu(i,e){const t=e.rooms.some(s=>s.kind==="Wc"),n=vt(i,e.outline),r=(s,a,o,c)=>s<.02||s>a-.02?mn:Math.abs(s-o)<.02||Math.abs(s-c)<.02?$o/2:ou/2;return e.rooms.map((s,a)=>{const o=vt(i,s.poly),c={r:o,cuts:[],inset:{u0:r(o.u0,i.L,n.u0,n.u1),u1:r(o.u1,i.L,n.u0,n.u1),v0:r(o.v0,i.D,n.v0,n.v1),v1:r(o.v1,i.D,n.v0,n.v1)}};for(const l of e.openings){const{dir:u,c:d,cut:h}=rr(i,l),[f,v]=u==="u"?[o.u0,o.u1]:[o.v0,o.v1];if(!(h.s1<f+.02||h.s0>v-.02||l.room!==a&&l.to!==a))for(const[_,m]of u==="u"?[["v0",o.v0],["v1",o.v1]]:[["u0",o.u0],["u1",o.u1]])Math.abs(m-d)<.03&&c.cuts.push({side:_,cut:h})}return Mh(s.kind,c,t)})}function fu(i,e,t){const n=i.building.floors[Math.min(e,i.building.floors.length-1)],r=qs(i.building.footprint);let s=`<path class="shadow" d="${Ji(i.building.footprint.exterior)}"/>`+xt(i.building.footprint.exterior,"slab");if(t==="thumb"){for(const l of n.units)s+=xt(l.outline.exterior,`unit t${l.unit_type[0]}`);for(const l of n.cores)s+=xt(l.poly.exterior,"corebay");return s+xt(i.building.footprint.exterior,"outline")}for(const l of n.units){for(const u of l.rooms)s+=xt(u.poly.exterior,`room z${u.zone}`);l.balcony&&(s+=xt(l.balcony.exterior,n.index===0?"terrace":"balcony"))}for(const l of n.cores){s+=xt(l.poly.exterior,"hall")+Ph(r,vt(r,l.stair));for(const u of l.storage??[])s+=xt(u.exterior,"store");if(l.lift){const u=vt(r,l.lift),d=.2,h={u0:u.u0+d,u1:u.u1-d,v0:u.v0+d,v1:u.v1-d},f=gr(r,h);s+=xt(gr(r,u),"shaft")+xt(f,"cabin")+Ot(f[0],f[2],"fur")+Ot(f[1],f[3],"fur")}}const a=l=>({u:(l.u0+l.u1)/2,v:(l.v0+l.v1)/2});if(t==="full")for(const l of n.units)for(const u of hu(r,l))for(const d of u)s+=wh(r,d);const o=lu(i,n,r);let c="";for(const l of o)for(const[u,d]of cu(l))c+=Ji(gr(r,Rr(l,u,d)));s+=`<path class="wall" d="${c}"/>`;for(const l of o)for(const u of l.cuts){if(l.kind!=="ext")continue;const d=Rr(l,u.s0,u.s1);if(u.kind==="window"){s+=xt(gr(r,d),u.sill>.01?"win":"win french");const h=l.dir==="u"?[Pt(r,d.u0,l.c),Pt(r,d.u1,l.c)]:[Pt(r,l.c,d.v0),Pt(r,l.c,d.v1)];s+=Ot(h[0],h[1],"glass")}else s+=xt(gr(r,d),"threshold")}for(const l of n.units)for(const u of l.openings)u.kind==="door"&&(s+=sa(r,u,a(vt(r,l.rooms[u.room].poly))));for(const l of n.cores)for(const u of l.openings??[])if(u.kind==="entrance"){s+=sa(r,u,a(vt(r,l.poly)));const d=u.at[0],h=u.at[1],f={x:(d.x+h.x)/2,y:(d.y+h.y)/2},v=Math.hypot(h.x-d.x,h.y-d.y);let _=(h.y-d.y)/v,m=-(h.x-d.x)/v;const p=i.building.footprint.exterior,k=(p[0].x+p[2].x)/2,y=(p[0].y+p[2].y)/2;(f.x-k)*_+(f.y-y)*m<0&&(_=-_,m=-m);const g={x:f.x+_*.25,y:f.y+m*.25},A=T=>({x:f.x+_*1.1-m*T,y:f.y+m*1.1+_*T});s+=`<path class="entry" d="${Ji([g,A(.45),A(-.45)])}"/>`}else if(u.kind==="lift"){const d=rr(r,u),h=(d.cut.s1-d.cut.s0)/2,f=v=>d.dir==="u"?Pt(r,v,d.c):Pt(r,d.c,v);s+=Ot(f(d.cut.s0),f(d.cut.s0+h*.9),"leaf")+Ot(f(d.cut.s1),f(d.cut.s1-h*.9),"leaf")}else if(u.kind==="door"){const d=rr(r,u),h=(l.storage??[]).map(f=>vt(r,f)).find(f=>d.dir==="u"?Math.abs(f.v0-d.c)<.02||Math.abs(f.v1-d.c)<.02:Math.abs(f.u0-d.c)<.02||Math.abs(f.u1-d.c)<.02);h&&(s+=sa(r,u,a(h)))}if(t==="full"){const l=(u,d,h)=>{const f=Pt(r,(u.u0+u.u1)/2,(u.v0+u.v1)/2),v=Math.min(u.u1-u.u0,u.v1-u.v0)<1.7;if(v&&d==="Chodba")return"";const _=-f.y;return`<text class="rl${v?" sm":""}" x="${dt(f.x)}" y="${dt(_)}">${d}</text><text class="ra${v?" sm":""}" x="${dt(f.x)}" y="${dt(_+(v?.3:.42))}">${Ko(h)} m²</text>`};for(const u of n.units)for(const d of u.rooms)s+=l(vt(r,d.poly),Sh[d.kind]??d.kind,d.area);for(const u of n.cores)u.hall_net&&(s+=Th(u.hall_net.exterior));for(const u of n.cores)for(const d of u.storage_net??[]){const h=vt(r,d);s+=l(h,"Sklad",(h.u1-h.u0)*(h.v1-h.v0))}}return s}const aa={Street:"Ulica",Side:"Bočná hranica",Rear:"Zadná hranica"},Zr=i=>i.toLocaleString("sk-SK",{minimumFractionDigits:1,maximumFractionDigits:1});class Ah{constructor(e,t){Qe(this,"cam",{x:0,y:0,s:14});Qe(this,"st",null);Qe(this,"drag",null);Qe(this,"pen",null);Qe(this,"cursor",null);Qe(this,"pressed",null);Qe(this,"svg");Qe(this,"world");Qe(this,"base");Qe(this,"house");Qe(this,"over");Qe(this,"pop");Qe(this,"drawn",{});this.host=e,this.on=t,e.innerHTML='<svg tabindex="0" aria-label="Výkres pozemku a domu"><g class="world"><g></g><g></g></g><g class="over"></g></svg><div class="edgepop" hidden></div>',this.svg=e.querySelector("svg"),this.world=this.svg.querySelector(".world"),[this.base,this.house]=[...this.world.children],this.over=this.svg.querySelector(".over"),this.pop=e.querySelector(".edgepop"),new ResizeObserver(()=>this.render()).observe(e),this.svg.addEventListener("pointerdown",n=>this.down(n)),this.svg.addEventListener("pointermove",n=>this.move(n)),this.svg.addEventListener("pointerup",n=>this.up(n)),this.svg.addEventListener("pointercancel",()=>this.abort()),this.svg.addEventListener("dblclick",n=>this.dbl(n)),this.svg.addEventListener("contextmenu",n=>{n.preventDefault(),this.removeAt(n.target)}),this.svg.addEventListener("wheel",n=>{n.preventDefault(),this.zoom(Math.exp(-n.deltaY*.0015),n.offsetX,n.offsetY)},{passive:!1}),window.addEventListener("keydown",n=>{n.key==="Escape"&&(this.pen?this.stopPen():this.abort(),this.closePop()),n.key==="Enter"&&this.pen&&this.finishPen()})}get busy(){var e;return!!((e=this.drag)!=null&&e.moved)}set(e){var t;e.edit!==((t=this.st)==null?void 0:t.edit)&&this.closePop(),this.st=e,this.render()}fit(){if(!this.st)return;const e=this.st.edit.plot,t=e.map(u=>u[0]),n=e.map(u=>u[1]),[r,s,a,o]=[Math.min(...t),Math.max(...t),Math.min(...n),Math.max(...n)],c=this.host.clientWidth||600,l=this.host.clientHeight||500;this.cam={x:(r+s)/2,y:(a+o)/2,s:Math.max(1,Math.min((c-110)/(s-r+1),(l-150)/(o-a+1),40))},this.render()}fitHouse(){var a;if(!((a=this.st)!=null&&a.params))return;const e=Il(this.st.params),t=e.map(o=>o.x),n=e.map(o=>o.y),r=this.host.clientWidth,s=this.host.clientHeight;this.cam={x:this.st.params.center.x,y:this.st.params.center.y,s:Math.min((r-90)/(Math.max(...t)-Math.min(...t)),(s-130)/(Math.max(...n)-Math.min(...n)),90)},this.render()}zoom(e,t=this.host.clientWidth/2,n=this.host.clientHeight/2){const r=this.toWorld(t,n);this.cam.s=Math.min(140,Math.max(1.5,this.cam.s*e));const s=this.toWorld(t,n);this.cam.x+=r[0]-s[0],this.cam.y+=r[1]-s[1],this.closePop(),this.render()}startPen(){this.pen=[],this.closePop(),this.on.drawing(!0),this.on.hint("Potiahni obdĺžnik, alebo klikaj body pozemku. Prvá hrana je ulica, dvojklik alebo Enter pozemok uzavrie, Esc zruší."),this.render()}stopPen(){this.pen=null,this.cursor=null,this.drag=null,this.on.drawing(!1),this.on.hint(""),this.render()}finishPen(e=this.pen){if(!this.st||!e)return;const t=e.filter((r,s)=>s===0||Math.hypot(r[0]-e[s-1][0],r[1]-e[s-1][1])>.3);if(t.length<3){this.on.hint("Pozemok potrebuje aspoň tri body.");return}const n=_h(this.st.edit,t);this.stopPen(),this.on.begin(),this.on.plot(n,!0,!0),this.fit()}toWorld(e,t){return[(e-this.host.clientWidth/2)/this.cam.s+this.cam.x,-(t-this.host.clientHeight/2)/this.cam.s+this.cam.y]}toPx(e){const[t,n]=Array.isArray(e)?e:[e.x,e.y];return[(t-this.cam.x)*this.cam.s+this.host.clientWidth/2,-(n-this.cam.y)*this.cam.s+this.host.clientHeight/2]}local(e){const t=this.svg.getBoundingClientRect();return[e.clientX-t.left,e.clientY-t.top]}down(e){if(!this.st||e.button===2)return;this.svg.setPointerCapture(e.pointerId);const t=this.local(e),n=this.toWorld(...t),r=e.target.closest("[data-h]");this.pressed=r;const s=e.button===1?"pan":this.pen?"pen":(r==null?void 0:r.dataset.h)??"pan";this.closePop(),this.drag={kind:s,i:Number((r==null?void 0:r.dataset.i)??0),from:n,px:t,edit:this.st.edit,params:this.st.params,moved:!1,cam:{x:this.cam.x,y:this.cam.y}}}move(e){const t=this.local(e),n=this.toWorld(...t),r=this.drag;if(this.pen&&!r){this.cursor=this.snapPt(n,e.shiftKey?this.pen[this.pen.length-1]:void 0),this.render();return}if(!r||!this.st)return;if(!r.moved){if(Math.hypot(t[0]-r.px[0],t[1]-r.px[1])<4)return;r.moved=!0,["pan","pen"].includes(r.kind)||this.on.begin(),r.kind==="mid"&&(r.edit=fh(r.edit,r.i,r.from),r.kind="vertex",r.i+=1),this.svg.classList.add("dragging")}const s=n[0]-r.from[0],a=n[1]-r.from[1],o=r.params;switch(r.kind){case"pan":this.cam.x=r.cam.x-(t[0]-r.px[0])/this.cam.s,this.cam.y=r.cam.y+(t[1]-r.px[1])/this.cam.s,this.render();break;case"pen":this.pen.length===0&&(this.cursor=this.snapPt(n),this.render());break;case"vertex":this.on.plot(au(r.edit,r.i,this.snapPt(n,e.shiftKey?r.edit.plot[(r.i-1+r.edit.plot.length)%r.edit.plot.length]:void 0)),!1);break;case"edge":{const c=r.edit.plot[r.i],l=r.edit.plot[(r.i+1)%r.edit.plot.length],u=Math.hypot(l[0]-c[0],l[1]-c[1])||1;this.on.plot(hh(r.edit,r.i,pn((s*(l[1]-c[1])-a*(l[0]-c[0]))/u)),!1);break}case"house":o&&this.on.house({...o,center:{x:pn(o.center.x+s),y:pn(o.center.y+a)}},!1);break;case"rotate":if(o){const c=l=>Math.atan2(l[1]-o.center.y,l[0]-o.center.x)*180/Math.PI;this.on.house({...o,axis_deg:yh(o.axis_deg+c(n)-c(r.from),r.edit.plot)},!1)}break;case"u0":case"u1":case"v0":case"v1":if(o){const c=o.axis_deg*Math.PI/180,l=r.kind[0]==="u"?[Math.cos(c),Math.sin(c)]:[-Math.sin(c),Math.cos(c)];this.on.house(gh(o,r.kind,(s*l[0]+a*l[1])*(r.kind[1]==="1"?1:-1)),!1)}break}}up(e){const t=this.drag,n=this.toWorld(...this.local(e));if(this.drag=null,this.svg.classList.remove("dragging"),!(!t||!this.st)){if(t.kind==="pen"){if(t.moved&&this.pen.length===0){const a=this.snapPt(t.from),o=this.snapPt(n);Math.abs(a[0]-o[0])>3&&Math.abs(a[1]-o[1])>3&&this.finishPen(Fl(a,o));return}const r=this.snapPt(n,e.shiftKey?this.pen[this.pen.length-1]:void 0),s=this.pen[0];s&&this.pen.length>2&&Math.hypot(r[0]-s[0],r[1]-s[1])*this.cam.s<12?this.finishPen():(this.pen.push(r),this.render());return}if(!t.moved){t.kind==="edge"&&this.openPop(t.i,t.px);return}["vertex","edge"].includes(t.kind)?this.on.plot(this.st.edit,!0):t.kind!=="pan"&&this.st.params&&this.on.house(this.st.params,!0)}}abort(){var e;(e=this.drag)!=null&&e.moved&&!["pan","pen"].includes(this.drag.kind)&&this.on.cancel(),this.drag=null,this.svg.classList.remove("dragging")}dbl(e){if(this.pen){this.finishPen();return}this.removeAt(this.pressed??e.target)}removeAt(e){const t=e.closest('[data-h="vertex"]');if(!(!t||!this.st)){if(this.st.edit.plot.length<=3){this.on.hint("Pozemok potrebuje aspoň tri body.");return}this.on.begin(),this.on.plot(ph(this.st.edit,Number(t.dataset.i)),!0)}}snapPt(e,t){let[n,r]=e;return t?(Math.abs(n-t[0])>Math.abs(r-t[1])?r=t[1]:n=t[0],[t&&n===t[0]?n:pn(n),r===t[1]?r:pn(r)]):[pn(n),pn(r)]}closePop(){this.pop.hidden=!0}openPop(e,[t,n]){const r=this.st.edit;this.pop.innerHTML=`<div class="seg">${Object.keys(aa).map(a=>`<button data-k="${a}" class="${r.edges[e]===a?"on":""}">${aa[a]}</button>`).join("")}</div>
      <label>Dĺžka <input type="number" step="0.1" min="1" value="${Jn(r.plot,e).toFixed(2)}"> m</label>`,this.pop.hidden=!1,this.pop.style.left=`${Math.min(Math.max(8,t-150),this.host.clientWidth-320)}px`,this.pop.style.top=`${Math.min(n+14,this.host.clientHeight-100)}px`,this.pop.querySelectorAll("button").forEach(a=>a.addEventListener("click",()=>{this.closePop(),this.on.begin(),this.on.plot(vh(r,e,a.dataset.k),!0)}));const s=this.pop.querySelector("input");s.addEventListener("change",()=>{const a=Number(s.value);a>=1&&a<1e3&&(this.closePop(),this.on.begin(),this.on.plot(mh(r,e,a),!0))})}render(){const e=this.st;if(!e)return;const t=this.host.clientWidth,n=this.host.clientHeight,{x:r,y:s,s:a}=this.cam;this.svg.setAttribute("viewBox",`0 0 ${t||1} ${n||1}`),this.world.setAttribute("transform",`translate(${t/2-r*a} ${n/2+s*a}) scale(${a})`);const o=a<9?"mid":"full",c=this.drawn;(c.site!==e.site||c.variant!==e.variant)&&(this.base.innerHTML=du(e.site,e.variant)+(e.site.envelope??[]).map(l=>`<path class="envelope" d="${Ji(l.exterior)}"/>`).join("")),(c.variant!==e.variant||c.floor!==e.floor||c.detail!==o)&&(this.house.innerHTML=e.variant?fu(e.variant,e.floor,o):""),this.drawn={site:e.site,variant:e.variant,floor:e.floor,detail:o},this.house.classList.toggle("far",a<24),this.house.classList.toggle("stale",!!e.houseError||!!e.plotError),this.base.classList.toggle("drawing",!!this.pen),this.over.innerHTML=this.pen?this.penLayer():this.handles()}penLayer(){var r;const e=[...this.pen,...this.cursor&&this.pen.length?[this.cursor]:[]].map(s=>this.toPx(s));let t="";if((r=this.drag)!=null&&r.moved&&this.cursor&&!this.pen.length){const s=Fl(this.snapPt(this.drag.from),this.cursor);t+=`<path class="penfill" d="M${s.map(a=>this.toPx(a).join(",")).join("L")}Z"/>`+s.map((a,o)=>this.dim(s,o)).join("")+this.areaTag(s)}e.length&&(t+=`<path class="pen" d="M${e.map(s=>s.join(",")).join("L")}"/>`+e.map(s=>`<circle class="vh" cx="${s[0]}" cy="${s[1]}" r="5"/>`).join(""));const n=[...this.pen,...this.cursor?[this.cursor]:[]];for(let s=0;s+1<n.length;s++)t+=this.dim([n[s],n[s+1]],0);return t}dim(e,t,n=""){const r=this.toPx(e[t]),s=this.toPx(e[(t+1)%e.length]),a=Math.hypot(s[0]-r[0],s[1]-r[1]);if(a<34)return"";let o=Math.atan2(s[1]-r[1],s[0]-r[0])*180/Math.PI;const c=-(s[1]-r[1])/a,l=(s[0]-r[0])/a,u=[(r[0]+s[0])/2+c*15,(r[1]+s[1])/2+l*15];return(o>90||o<=-90)&&(o+=180),`<text class="dim ${n}" transform="translate(${u[0].toFixed(1)} ${u[1].toFixed(1)}) rotate(${o.toFixed(1)})">${Zr(Jn(e,t))}</text>`}areaTag(e){const t=this.toPx([e.reduce((n,r)=>n+r[0],0)/e.length,e.reduce((n,r)=>n+r[1],0)/e.length]);return`<text class="area" x="${t[0]}" y="${t[1]}">${Ko(uh(e))} m²</text>`}handles(){var o;const e=this.st,t=e.edit.plot,n=t.length,r=t.map(c=>this.toPx(c));let s=`<path class="plotline${e.plotError?" bad":""}" d="M${r.map(c=>c.join(",")).join("L")}Z"/>`;if(t.forEach((c,l)=>{const u=r[l],d=r[(l+1)%n];e.edit.edges[l]==="Street"&&(s+=`<path class="street" d="M${u}L${d}"/>`),s+=`<path class="edgehit" data-h="edge" data-i="${l}" d="M${u}L${d}"><title>${aa[e.edit.edges[l]]}: ťahaj hranu, klikni pre druh a dĺžku</title></path>`}),e.edit.access){const{edge:c,t0:l,t1:u}=e.edit.access,d=r[c],h=r[(c+1)%n],f=(l+u)/2,v=[d[0]+(h[0]-d[0])*f,d[1]+(h[1]-d[1])*f],_=Math.atan2(h[1]-d[1],h[0]-d[0])*180/Math.PI;Math.hypot(h[0]-d[0],h[1]-d[1])>50&&(s+=`<path class="gate" transform="translate(${v}) rotate(${_})" d="M-7,17L0,6L7,17Z"/>`)}const a=e.params;if(a){const c=Il(a),l=c.map(_=>this.toPx(_)),u=a.axis_deg*Math.PI/180;s+=`<path class="househit${e.houseError?" bad":""}" data-h="house" d="M${l.map(_=>_.join(",")).join("L")}Z"><title>Ťahaj dom</title></path>`;const d=Nr(a)/2,h=a.depth/2,f=(_,m,p=[0,0])=>{const k=this.toPx({x:a.center.x+_*Math.cos(u)-m*Math.sin(u),y:a.center.y+_*Math.sin(u)+m*Math.cos(u)});return[k[0]+p[0]*Math.cos(u)-p[1]*Math.sin(u),k[1]-p[0]*Math.sin(u)-p[1]*Math.cos(u)]};for(const[_,m,p]of[["u0",-d,0],["u1",d,0],["v0",0,-h],["v1",0,h]]){const k=f(m,p),y=-a.axis_deg+(_[0]==="u"?90:0);s+=`<rect class="sh" data-h="${_}" x="-13" y="-4" width="26" height="8" rx="4" transform="translate(${k[0].toFixed(1)} ${k[1].toFixed(1)}) rotate(${y.toFixed(1)})"><title>Natiahni ${_[0]==="u"?"dĺžku":"hĺbku"} domu</title></rect>`}const v=f(d,h,[16,16]);if(s+=`<g class="rh" data-h="rotate" transform="translate(${v[0].toFixed(1)} ${v[1].toFixed(1)})"><circle r="10"/><path d="M-4.5,-1.5A4.8,4.8 0 1 1 -3,3.6M-4.8,-5L-4.5,-1.3L-0.9,-2"/><title>Otoč dom</title></g>`,(o=this.drag)!=null&&o.moved&&this.drag.kind!=="pan"&&["u0","u1","v0","v1","rotate","house"].includes(this.drag.kind)){const _=this.toPx(a.center);s+=`<text class="live" x="${_[0]}" y="${_[1]}">${this.drag.kind==="rotate"?`${Zr((a.axis_deg%180+180)%180)}°`:`${Zr(2*d)} × ${Zr(a.depth)} m`}</text>`}}return t.forEach((c,l)=>{s+=this.dim(t,l,e.edit.edges[l]==="Street"?"st":"");const u=r[l],d=r[(l+1)%n];Math.hypot(d[0]-u[0],d[1]-u[1])>46&&(s+=`<circle class="mh" data-h="mid" data-i="${l}" cx="${(u[0]+d[0])/2}" cy="${(u[1]+d[1])/2}" r="4.5"><title>Potiahni a pridaj bod</title></circle>`)}),t.forEach((c,l)=>{s+=`<circle class="vh" data-h="vertex" data-i="${l}" cx="${r[l][0]}" cy="${r[l][1]}" r="6.5"><title>Ťahaj bod, dvojklik ho zmaže</title></circle>`}),s+this.scaleBar()}scaleBar(){const e=[1,2,5,10,20,50].find(s=>s*this.cam.s>60)??50,t=e*this.cam.s,n=this.host.clientHeight,r=this.st.site.grid_convergence_deg??0;return`<g class="scale" transform="translate(18 ${n-18})"><path d="M0,-5V0H${t}V-5M${t/2},-3V0"/><text x="${t+6}" y="1">${e} m</text></g>
      <g class="north" transform="translate(30 ${n-62}) rotate(${-r})"><path d="M0,-17L6,10L0,5L-6,10Z"/><text y="-20">S</text></g>`}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Jo="171",Qi={ROTATE:0,DOLLY:1,PAN:2},qi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Nh=0,Vl=1,Rh=2,pu=1,mu=2,Dn=3,Qn=0,Bt=1,Cn=2,Tt=0,er=1,Hl=2,Gl=3,jl=4,vu=5,hn=100,Dh=101,Ch=102,Lh=103,Fh=104,wr=200,Ih=201,Uh=202,zh=203,Wa=204,Xa=205,$a=206,Oh=207,qa=208,Bh=209,Vh=210,Hh=211,Gh=212,jh=213,Wh=214,Ya=0,Za=1,Ka=2,ar=3,Ja=4,Qa=5,eo=6,to=7,_u=0,Xh=1,$h=2,Kn=0,gu=1,xu=2,yu=3,bu=4,qh=5,Mu=6,Qo=7,Eu=300,or=301,lr=302,no=303,io=304,Ys=306,bi=1e3,mi=1001,ro=1002,Vt=1003,Yh=1004,Kr=1005,xn=1006,oa=1007,vi=1008,Mn=1009,ku=1010,Su=1011,Ur=1012,el=1013,Mi=1014,Fn=1015,ei=1016,tl=1017,nl=1018,Ei=1020,wu=35902,Tu=1021,Pu=1022,sn=1023,Au=1024,Nu=1025,tr=1026,ki=1027,Ru=1028,il=1029,Du=1030,rl=1031,sl=1033,Ps=33776,As=33777,Ns=33778,Rs=33779,so=35840,ao=35841,oo=35842,lo=35843,co=36196,uo=37492,ho=37496,fo=37808,po=37809,mo=37810,vo=37811,_o=37812,go=37813,xo=37814,yo=37815,bo=37816,Mo=37817,Eo=37818,ko=37819,So=37820,wo=37821,Ds=36492,To=36494,Po=36495,Cu=36283,Ao=36284,No=36285,Ro=36286,Zh=3200,Kh=3201,al=0,Jh=1,Yn="",rn="srgb",cr="srgb-linear",Us="linear",st="srgb",Ni=7680,Wl=519,Qh=512,ef=513,tf=514,Lu=515,nf=516,rf=517,sf=518,af=519,Xl=35044,$l="300 es",In=2e3,zs=2001;class Pi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Ct=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cs=Math.PI/180,Do=180/Math.PI;function dr(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ct[i&255]+Ct[i>>8&255]+Ct[i>>16&255]+Ct[i>>24&255]+"-"+Ct[e&255]+Ct[e>>8&255]+"-"+Ct[e>>16&15|64]+Ct[e>>24&255]+"-"+Ct[t&63|128]+Ct[t>>8&255]+"-"+Ct[t>>16&255]+Ct[t>>24&255]+Ct[n&255]+Ct[n>>8&255]+Ct[n>>16&255]+Ct[n>>24&255]).toLowerCase()}function He(i,e,t){return Math.max(e,Math.min(t,i))}function of(i,e){return(i%e+e)%e}function la(i,e,t){return(1-t)*i+t*e}function xr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function jt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const lf={DEG2RAD:Cs};class te{constructor(e=0,t=0){te.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Be{constructor(e,t,n,r,s,a,o,c,l){Be.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l)}set(e,t,n,r,s,a,o,c,l){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],d=n[7],h=n[2],f=n[5],v=n[8],_=r[0],m=r[3],p=r[6],k=r[1],y=r[4],g=r[7],A=r[2],T=r[5],N=r[8];return s[0]=a*_+o*k+c*A,s[3]=a*m+o*y+c*T,s[6]=a*p+o*g+c*N,s[1]=l*_+u*k+d*A,s[4]=l*m+u*y+d*T,s[7]=l*p+u*g+d*N,s[2]=h*_+f*k+v*A,s[5]=h*m+f*y+v*T,s[8]=h*p+f*g+v*N,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*s*u+n*o*c+r*s*l-r*a*c}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=u*a-o*l,h=o*c-u*s,f=l*s-a*c,v=t*d+n*h+r*f;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/v;return e[0]=d*_,e[1]=(r*l-u*n)*_,e[2]=(o*n-r*a)*_,e[3]=h*_,e[4]=(u*t-r*c)*_,e[5]=(r*s-o*t)*_,e[6]=f*_,e[7]=(n*c-l*t)*_,e[8]=(a*t-n*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ca.makeScale(e,t)),this}rotate(e){return this.premultiply(ca.makeRotation(-e)),this}translate(e,t){return this.premultiply(ca.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ca=new Be;function Fu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Os(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cf(){const i=Os("canvas");return i.style.display="block",i}const ql={};function Wi(i){i in ql||(ql[i]=!0,console.warn(i))}function uf(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function df(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function hf(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Yl=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zl=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ff(){const i={enabled:!0,workingColorSpace:cr,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===st&&(r.r=zn(r.r),r.g=zn(r.g),r.b=zn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===st&&(r.r=nr(r.r),r.g=nr(r.g),r.b=nr(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Yn?Us:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[cr]:{primaries:e,whitePoint:n,transfer:Us,toXYZ:Yl,fromXYZ:Zl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:e,whitePoint:n,transfer:st,toXYZ:Yl,fromXYZ:Zl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}const Ze=ff();function zn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function nr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ri;class pf{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ri===void 0&&(Ri=Os("canvas")),Ri.width=e.width,Ri.height=e.height;const n=Ri.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ri}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Os("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=zn(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(zn(t[n]/255)*255):t[n]=zn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let mf=0;class Iu{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=dr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(ua(r[a].image)):s.push(ua(r[a]))}else s=ua(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function ua(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let vf=0;class Ht extends Pi{constructor(e=Ht.DEFAULT_IMAGE,t=Ht.DEFAULT_MAPPING,n=mi,r=mi,s=xn,a=vi,o=sn,c=Mn,l=Ht.DEFAULT_ANISOTROPY,u=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vf++}),this.uuid=dr(),this.name="",this.source=new Iu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Eu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bi:e.x=e.x-Math.floor(e.x);break;case mi:e.x=e.x<0?0:1;break;case ro:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case bi:e.y=e.y-Math.floor(e.y);break;case mi:e.y=e.y<0?0:1;break;case ro:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=Eu;Ht.DEFAULT_ANISOTROPY=1;class ot{constructor(e=0,t=0,n=0,r=1){ot.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const c=e.elements,l=c[0],u=c[4],d=c[8],h=c[1],f=c[5],v=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-_)<.01&&Math.abs(v-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+_)<.1&&Math.abs(v+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(l+1)/2,g=(f+1)/2,A=(p+1)/2,T=(u+h)/4,N=(d+_)/4,R=(v+m)/4;return y>g&&y>A?y<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(y),r=T/n,s=N/n):g>A?g<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(g),n=T/r,s=R/r):A<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),n=N/s,r=R/s),this.set(n,r,s,t),this}let k=Math.sqrt((m-v)*(m-v)+(d-_)*(d-_)+(h-u)*(h-u));return Math.abs(k)<.001&&(k=1),this.x=(m-v)/k,this.y=(d-_)/k,this.z=(h-u)/k,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this.w=He(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this.w=He(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _f extends Pi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t);const r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Ht(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Iu(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class En extends _f{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Uu extends Ht{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class gf extends Ht{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Si{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let c=n[r+0],l=n[r+1],u=n[r+2],d=n[r+3];const h=s[a+0],f=s[a+1],v=s[a+2],_=s[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d;return}if(o===1){e[t+0]=h,e[t+1]=f,e[t+2]=v,e[t+3]=_;return}if(d!==_||c!==h||l!==f||u!==v){let m=1-o;const p=c*h+l*f+u*v+d*_,k=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const A=Math.sqrt(y),T=Math.atan2(A,p*k);m=Math.sin(m*T)/A,o=Math.sin(o*T)/A}const g=o*k;if(c=c*m+h*g,l=l*m+f*g,u=u*m+v*g,d=d*m+_*g,m===1-o){const A=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=A,l*=A,u*=A,d*=A}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,a){const o=n[r],c=n[r+1],l=n[r+2],u=n[r+3],d=s[a],h=s[a+1],f=s[a+2],v=s[a+3];return e[t]=o*v+u*d+c*f-l*h,e[t+1]=c*v+u*h+l*d-o*f,e[t+2]=l*v+u*f+o*h-c*d,e[t+3]=u*v-o*d-c*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(r/2),d=o(s/2),h=c(n/2),f=c(r/2),v=c(s/2);switch(a){case"XYZ":this._x=h*u*d+l*f*v,this._y=l*f*d-h*u*v,this._z=l*u*v+h*f*d,this._w=l*u*d-h*f*v;break;case"YXZ":this._x=h*u*d+l*f*v,this._y=l*f*d-h*u*v,this._z=l*u*v-h*f*d,this._w=l*u*d+h*f*v;break;case"ZXY":this._x=h*u*d-l*f*v,this._y=l*f*d+h*u*v,this._z=l*u*v+h*f*d,this._w=l*u*d-h*f*v;break;case"ZYX":this._x=h*u*d-l*f*v,this._y=l*f*d+h*u*v,this._z=l*u*v-h*f*d,this._w=l*u*d+h*f*v;break;case"YZX":this._x=h*u*d+l*f*v,this._y=l*f*d+h*u*v,this._z=l*u*v-h*f*d,this._w=l*u*d-h*f*v;break;case"XZY":this._x=h*u*d-l*f*v,this._y=l*f*d-h*u*v,this._z=l*u*v+h*f*d,this._w=l*u*d+h*f*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-c)*f,this._y=(s-l)*f,this._z=(a-r)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(u-c)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+l)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(s-l)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(c+u)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(a-r)/f,this._x=(s+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(He(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+r*l-s*c,this._y=r*u+a*c+s*o-n*l,this._z=s*u+a*l+n*c-r*o,this._w=a*u-n*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;const c=1-o*o;if(c<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,o),d=Math.sin((1-t)*u)/l,h=Math.sin(t*u)/l;return this._w=a*d+this._w*h,this._x=n*d+this._x*h,this._y=r*d+this._y*h,this._z=s*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,n=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Kl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Kl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*n),u=2*(o*t-s*r),d=2*(s*n-a*t);return this.x=t+c*l+a*d-o*u,this.y=n+c*u+o*l-s*d,this.z=r+c*d+s*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-n*c,this.z=n*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return da.copy(this).projectOnVector(e),this.sub(da)}reflect(e){return this.sub(da.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const da=new D,Kl=new Si;class wi{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,cn):cn.fromBufferAttribute(s,a),cn.applyMatrix4(e.matrixWorld),this.expandByPoint(cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Jr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Jr.copy(n.boundingBox)),Jr.applyMatrix4(e.matrixWorld),this.union(Jr)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,cn),cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(yr),Qr.subVectors(this.max,yr),Di.subVectors(e.a,yr),Ci.subVectors(e.b,yr),Li.subVectors(e.c,yr),Hn.subVectors(Ci,Di),Gn.subVectors(Li,Ci),si.subVectors(Di,Li);let t=[0,-Hn.z,Hn.y,0,-Gn.z,Gn.y,0,-si.z,si.y,Hn.z,0,-Hn.x,Gn.z,0,-Gn.x,si.z,0,-si.x,-Hn.y,Hn.x,0,-Gn.y,Gn.x,0,-si.y,si.x,0];return!ha(t,Di,Ci,Li,Qr)||(t=[1,0,0,0,1,0,0,0,1],!ha(t,Di,Ci,Li,Qr))?!1:(es.crossVectors(Hn,Gn),t=[es.x,es.y,es.z],ha(t,Di,Ci,Li,Qr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Tn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Tn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Tn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Tn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Tn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Tn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Tn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Tn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Tn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Tn=[new D,new D,new D,new D,new D,new D,new D,new D],cn=new D,Jr=new wi,Di=new D,Ci=new D,Li=new D,Hn=new D,Gn=new D,si=new D,yr=new D,Qr=new D,es=new D,ai=new D;function ha(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){ai.fromArray(i,s);const o=r.x*Math.abs(ai.x)+r.y*Math.abs(ai.y)+r.z*Math.abs(ai.z),c=e.dot(ai),l=t.dot(ai),u=n.dot(ai);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}const xf=new wi,br=new D,fa=new D;class ol{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):xf.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;br.subVectors(e,this.center);const t=br.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(br,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(br.copy(e.center).add(fa)),this.expandByPoint(br.copy(e.center).sub(fa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Pn=new D,pa=new D,ts=new D,jn=new D,ma=new D,ns=new D,va=new D;class zu{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Pn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pn.copy(this.origin).addScaledVector(this.direction,t),Pn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){pa.copy(e).add(t).multiplyScalar(.5),ts.copy(t).sub(e).normalize(),jn.copy(this.origin).sub(pa);const s=e.distanceTo(t)*.5,a=-this.direction.dot(ts),o=jn.dot(this.direction),c=-jn.dot(ts),l=jn.lengthSq(),u=Math.abs(1-a*a);let d,h,f,v;if(u>0)if(d=a*c-o,h=a*o-c,v=s*u,d>=0)if(h>=-v)if(h<=v){const _=1/u;d*=_,h*=_,f=d*(d+a*h+2*o)+h*(a*d+h+2*c)+l}else h=s,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;else h=-s,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;else h<=-v?(d=Math.max(0,-(-a*s+o)),h=d>0?-s:Math.min(Math.max(-s,-c),s),f=-d*d+h*(h+2*c)+l):h<=v?(d=0,h=Math.min(Math.max(-s,-c),s),f=h*(h+2*c)+l):(d=Math.max(0,-(a*s+o)),h=d>0?s:Math.min(Math.max(-s,-c),s),f=-d*d+h*(h+2*c)+l);else h=a>0?-s:s,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(pa).addScaledVector(ts,h),f}intersectSphere(e,t){Pn.subVectors(e.center,this.origin);const n=Pn.dot(this.direction),r=Pn.dot(Pn)-n*n,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,c;const l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),u>=0?(s=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),n>c||o>r)||((o>n||n!==n)&&(n=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Pn)!==null}intersectTriangle(e,t,n,r,s){ma.subVectors(t,e),ns.subVectors(n,e),va.crossVectors(ma,ns);let a=this.direction.dot(va),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;jn.subVectors(this.origin,e);const c=o*this.direction.dot(ns.crossVectors(jn,ns));if(c<0)return null;const l=o*this.direction.dot(ma.cross(jn));if(l<0||c+l>a)return null;const u=-o*jn.dot(va);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class lt{constructor(e,t,n,r,s,a,o,c,l,u,d,h,f,v,_,m){lt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l,u,d,h,f,v,_,m)}set(e,t,n,r,s,a,o,c,l,u,d,h,f,v,_,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=v,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new lt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/Fi.setFromMatrixColumn(e,0).length(),s=1/Fi.setFromMatrixColumn(e,1).length(),a=1/Fi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const h=a*u,f=a*d,v=o*u,_=o*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=f+v*l,t[5]=h-_*l,t[9]=-o*c,t[2]=_-h*l,t[6]=v+f*l,t[10]=a*c}else if(e.order==="YXZ"){const h=c*u,f=c*d,v=l*u,_=l*d;t[0]=h+_*o,t[4]=v*o-f,t[8]=a*l,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-v,t[6]=_+h*o,t[10]=a*c}else if(e.order==="ZXY"){const h=c*u,f=c*d,v=l*u,_=l*d;t[0]=h-_*o,t[4]=-a*d,t[8]=v+f*o,t[1]=f+v*o,t[5]=a*u,t[9]=_-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const h=a*u,f=a*d,v=o*u,_=o*d;t[0]=c*u,t[4]=v*l-f,t[8]=h*l+_,t[1]=c*d,t[5]=_*l+h,t[9]=f*l-v,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const h=a*c,f=a*l,v=o*c,_=o*l;t[0]=c*u,t[4]=_-h*d,t[8]=v*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=f*d+v,t[10]=h-_*d}else if(e.order==="XZY"){const h=a*c,f=a*l,v=o*c,_=o*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=h*d+_,t[5]=a*u,t[9]=f*d-v,t[2]=v*d-f,t[6]=o*u,t[10]=_*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yf,e,bf)}lookAt(e,t,n){const r=this.elements;return qt.subVectors(e,t),qt.lengthSq()===0&&(qt.z=1),qt.normalize(),Wn.crossVectors(n,qt),Wn.lengthSq()===0&&(Math.abs(n.z)===1?qt.x+=1e-4:qt.z+=1e-4,qt.normalize(),Wn.crossVectors(n,qt)),Wn.normalize(),is.crossVectors(qt,Wn),r[0]=Wn.x,r[4]=is.x,r[8]=qt.x,r[1]=Wn.y,r[5]=is.y,r[9]=qt.y,r[2]=Wn.z,r[6]=is.z,r[10]=qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],d=n[5],h=n[9],f=n[13],v=n[2],_=n[6],m=n[10],p=n[14],k=n[3],y=n[7],g=n[11],A=n[15],T=r[0],N=r[4],R=r[8],M=r[12],x=r[1],P=r[5],U=r[9],I=r[13],V=r[2],q=r[6],H=r[10],ee=r[14],G=r[3],ne=r[7],ue=r[11],me=r[15];return s[0]=a*T+o*x+c*V+l*G,s[4]=a*N+o*P+c*q+l*ne,s[8]=a*R+o*U+c*H+l*ue,s[12]=a*M+o*I+c*ee+l*me,s[1]=u*T+d*x+h*V+f*G,s[5]=u*N+d*P+h*q+f*ne,s[9]=u*R+d*U+h*H+f*ue,s[13]=u*M+d*I+h*ee+f*me,s[2]=v*T+_*x+m*V+p*G,s[6]=v*N+_*P+m*q+p*ne,s[10]=v*R+_*U+m*H+p*ue,s[14]=v*M+_*I+m*ee+p*me,s[3]=k*T+y*x+g*V+A*G,s[7]=k*N+y*P+g*q+A*ne,s[11]=k*R+y*U+g*H+A*ue,s[15]=k*M+y*I+g*ee+A*me,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],d=e[6],h=e[10],f=e[14],v=e[3],_=e[7],m=e[11],p=e[15];return v*(+s*c*d-r*l*d-s*o*h+n*l*h+r*o*f-n*c*f)+_*(+t*c*f-t*l*h+s*a*h-r*a*f+r*l*u-s*c*u)+m*(+t*l*d-t*o*f-s*a*d+n*a*f+s*o*u-n*l*u)+p*(-r*o*u-t*c*d+t*o*h+r*a*d-n*a*h+n*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=e[9],h=e[10],f=e[11],v=e[12],_=e[13],m=e[14],p=e[15],k=d*m*l-_*h*l+_*c*f-o*m*f-d*c*p+o*h*p,y=v*h*l-u*m*l-v*c*f+a*m*f+u*c*p-a*h*p,g=u*_*l-v*d*l+v*o*f-a*_*f-u*o*p+a*d*p,A=v*d*c-u*_*c-v*o*h+a*_*h+u*o*m-a*d*m,T=t*k+n*y+r*g+s*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const N=1/T;return e[0]=k*N,e[1]=(_*h*s-d*m*s-_*r*f+n*m*f+d*r*p-n*h*p)*N,e[2]=(o*m*s-_*c*s+_*r*l-n*m*l-o*r*p+n*c*p)*N,e[3]=(d*c*s-o*h*s-d*r*l+n*h*l+o*r*f-n*c*f)*N,e[4]=y*N,e[5]=(u*m*s-v*h*s+v*r*f-t*m*f-u*r*p+t*h*p)*N,e[6]=(v*c*s-a*m*s-v*r*l+t*m*l+a*r*p-t*c*p)*N,e[7]=(a*h*s-u*c*s+u*r*l-t*h*l-a*r*f+t*c*f)*N,e[8]=g*N,e[9]=(v*d*s-u*_*s-v*n*f+t*_*f+u*n*p-t*d*p)*N,e[10]=(a*_*s-v*o*s+v*n*l-t*_*l-a*n*p+t*o*p)*N,e[11]=(u*o*s-a*d*s-u*n*l+t*d*l+a*n*f-t*o*f)*N,e[12]=A*N,e[13]=(u*_*r-v*d*r+v*n*h-t*_*h-u*n*m+t*d*m)*N,e[14]=(v*o*r-a*_*r-v*n*c+t*_*c+a*n*m-t*o*m)*N,e[15]=(a*d*r-u*o*r+u*n*c-t*d*c-a*n*h+t*o*h)*N,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,u=s*o;return this.set(l*a+n,l*o-r*c,l*c+r*o,0,l*o+r*c,u*o+n,u*c-r*a,0,l*c-r*o,u*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,u=a+a,d=o+o,h=s*l,f=s*u,v=s*d,_=a*u,m=a*d,p=o*d,k=c*l,y=c*u,g=c*d,A=n.x,T=n.y,N=n.z;return r[0]=(1-(_+p))*A,r[1]=(f+g)*A,r[2]=(v-y)*A,r[3]=0,r[4]=(f-g)*T,r[5]=(1-(h+p))*T,r[6]=(m+k)*T,r[7]=0,r[8]=(v+y)*N,r[9]=(m-k)*N,r[10]=(1-(h+_))*N,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=Fi.set(r[0],r[1],r[2]).length();const a=Fi.set(r[4],r[5],r[6]).length(),o=Fi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],un.copy(this);const l=1/s,u=1/a,d=1/o;return un.elements[0]*=l,un.elements[1]*=l,un.elements[2]*=l,un.elements[4]*=u,un.elements[5]*=u,un.elements[6]*=u,un.elements[8]*=d,un.elements[9]*=d,un.elements[10]*=d,t.setFromRotationMatrix(un),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=In){const c=this.elements,l=2*s/(t-e),u=2*s/(n-r),d=(t+e)/(t-e),h=(n+r)/(n-r);let f,v;if(o===In)f=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===zs)f=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=In){const c=this.elements,l=1/(t-e),u=1/(n-r),d=1/(a-s),h=(t+e)*l,f=(n+r)*u;let v,_;if(o===In)v=(a+s)*d,_=-2*d;else if(o===zs)v=s*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Fi=new D,un=new lt,yf=new D(0,0,0),bf=new D(1,1,1),Wn=new D,is=new D,qt=new D,Jl=new lt,Ql=new Si;class kn{constructor(e=0,t=0,n=0,r=kn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],u=r[9],d=r[2],h=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-He(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(He(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-He(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(He(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Jl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ql.setFromEuler(this),this.setFromQuaternion(Ql,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}kn.DEFAULT_ORDER="XYZ";class Ou{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Mf=0;const ec=new D,Ii=new Si,An=new lt,rs=new D,Mr=new D,Ef=new D,kf=new Si,tc=new D(1,0,0),nc=new D(0,1,0),ic=new D(0,0,1),rc={type:"added"},Sf={type:"removed"},Ui={type:"childadded",child:null},_a={type:"childremoved",child:null};class Rt extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Rt.DEFAULT_UP.clone();const e=new D,t=new kn,n=new Si,r=new D(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new lt},normalMatrix:{value:new Be}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=Rt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ou,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ii.setFromAxisAngle(e,t),this.quaternion.multiply(Ii),this}rotateOnWorldAxis(e,t){return Ii.setFromAxisAngle(e,t),this.quaternion.premultiply(Ii),this}rotateX(e){return this.rotateOnAxis(tc,e)}rotateY(e){return this.rotateOnAxis(nc,e)}rotateZ(e){return this.rotateOnAxis(ic,e)}translateOnAxis(e,t){return ec.copy(e).applyQuaternion(this.quaternion),this.position.add(ec.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(tc,e)}translateY(e){return this.translateOnAxis(nc,e)}translateZ(e){return this.translateOnAxis(ic,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(An.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?rs.copy(e):rs.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?An.lookAt(Mr,rs,this.up):An.lookAt(rs,Mr,this.up),this.quaternion.setFromRotationMatrix(An),r&&(An.extractRotation(r.matrixWorld),Ii.setFromRotationMatrix(An),this.quaternion.premultiply(Ii.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rc),Ui.child=e,this.dispatchEvent(Ui),Ui.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sf),_a.child=e,this.dispatchEvent(_a),_a.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),An.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),An.multiply(e.parent.matrixWorld)),e.applyMatrix4(An),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rc),Ui.child=e,this.dispatchEvent(Ui),Ui.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,e,Ef),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,kf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const d=c[l];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),v.length>0&&(n.nodes=v)}return n.object=r,n;function a(o){const c=[];for(const l in o){const u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}Rt.DEFAULT_UP=new D(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const dn=new D,Nn=new D,ga=new D,Rn=new D,zi=new D,Oi=new D,sc=new D,xa=new D,ya=new D,ba=new D,Ma=new ot,Ea=new ot,ka=new ot;class fn{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),dn.subVectors(e,t),r.cross(dn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){dn.subVectors(r,t),Nn.subVectors(n,t),ga.subVectors(e,t);const a=dn.dot(dn),o=dn.dot(Nn),c=dn.dot(ga),l=Nn.dot(Nn),u=Nn.dot(ga),d=a*l-o*o;if(d===0)return s.set(0,0,0),null;const h=1/d,f=(l*c-o*u)*h,v=(a*u-o*c)*h;return s.set(1-f-v,v,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Rn)===null?!1:Rn.x>=0&&Rn.y>=0&&Rn.x+Rn.y<=1}static getInterpolation(e,t,n,r,s,a,o,c){return this.getBarycoord(e,t,n,r,Rn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Rn.x),c.addScaledVector(a,Rn.y),c.addScaledVector(o,Rn.z),c)}static getInterpolatedAttribute(e,t,n,r,s,a){return Ma.setScalar(0),Ea.setScalar(0),ka.setScalar(0),Ma.fromBufferAttribute(e,t),Ea.fromBufferAttribute(e,n),ka.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Ma,s.x),a.addScaledVector(Ea,s.y),a.addScaledVector(ka,s.z),a}static isFrontFacing(e,t,n,r){return dn.subVectors(n,t),Nn.subVectors(e,t),dn.cross(Nn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return dn.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),dn.cross(Nn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return fn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return fn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return fn.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return fn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return fn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let a,o;zi.subVectors(r,n),Oi.subVectors(s,n),xa.subVectors(e,n);const c=zi.dot(xa),l=Oi.dot(xa);if(c<=0&&l<=0)return t.copy(n);ya.subVectors(e,r);const u=zi.dot(ya),d=Oi.dot(ya);if(u>=0&&d<=u)return t.copy(r);const h=c*d-u*l;if(h<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(n).addScaledVector(zi,a);ba.subVectors(e,s);const f=zi.dot(ba),v=Oi.dot(ba);if(v>=0&&f<=v)return t.copy(s);const _=f*l-c*v;if(_<=0&&l>=0&&v<=0)return o=l/(l-v),t.copy(n).addScaledVector(Oi,o);const m=u*v-f*d;if(m<=0&&d-u>=0&&f-v>=0)return sc.subVectors(s,r),o=(d-u)/(d-u+(f-v)),t.copy(r).addScaledVector(sc,o);const p=1/(m+_+h);return a=_*p,o=h*p,t.copy(n).addScaledVector(zi,a).addScaledVector(Oi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Bu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},ss={h:0,s:0,l:0};function Sa(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ge{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ze.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=Ze.workingColorSpace){if(e=of(e,1),t=He(t,0,1),n=He(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Sa(a,s,e+1/3),this.g=Sa(a,s,e),this.b=Sa(a,s,e-1/3)}return Ze.toWorkingColorSpace(this,r),this}setStyle(e,t=rn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){const n=Bu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zn(e.r),this.g=zn(e.g),this.b=zn(e.b),this}copyLinearToSRGB(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return Ze.fromWorkingColorSpace(Lt.copy(this),e),Math.round(He(Lt.r*255,0,255))*65536+Math.round(He(Lt.g*255,0,255))*256+Math.round(He(Lt.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.fromWorkingColorSpace(Lt.copy(this),t);const n=Lt.r,r=Lt.g,s=Lt.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let c,l;const u=(o+a)/2;if(o===a)c=0,l=0;else{const d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case n:c=(r-s)/d+(r<s?6:0);break;case r:c=(s-n)/d+2;break;case s:c=(n-r)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Ze.workingColorSpace){return Ze.fromWorkingColorSpace(Lt.copy(this),t),e.r=Lt.r,e.g=Lt.g,e.b=Lt.b,e}getStyle(e=rn){Ze.fromWorkingColorSpace(Lt.copy(this),e);const t=Lt.r,n=Lt.g,r=Lt.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Xn),this.setHSL(Xn.h+e,Xn.s+t,Xn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Xn),e.getHSL(ss);const n=la(Xn.h,ss.h,t),r=la(Xn.s,ss.s,t),s=la(Xn.l,ss.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Lt=new Ge;Ge.NAMES=Bu;let wf=0;class hr extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=dr(),this.name="",this.type="Material",this.blending=er,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wa,this.blendDst=Xa,this.blendEquation=hn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ni,this.stencilZFail=Ni,this.stencilZPass=Ni,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==er&&(n.blending=this.blending),this.side!==Qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wa&&(n.blendSrc=this.blendSrc),this.blendDst!==Xa&&(n.blendDst=this.blendDst),this.blendEquation!==hn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ar&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ni&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ni&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ni&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const c=s[o];delete c.metadata,a.push(c)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ll extends hr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=_u,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const gt=new D,as=new te;class yn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Xl,this.updateRanges=[],this.gpuType=Fn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)as.fromBufferAttribute(this,t),as.applyMatrix3(e),this.setXY(t,as.x,as.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix3(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix4(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyNormalMatrix(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.transformDirection(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=xr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=jt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=xr(t,this.array)),t}setX(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=xr(t,this.array)),t}setY(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=xr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=xr(t,this.array)),t}setW(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array),r=jt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array),r=jt(r,this.array),s=jt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Xl&&(e.usage=this.usage),e}}class Vu extends yn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Hu extends yn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class mt extends yn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Tf=0;const tn=new lt,wa=new Rt,Bi=new D,Yt=new wi,Er=new wi,St=new D;class Jt extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fu(e)?Hu:Vu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Be().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return tn.makeRotationFromQuaternion(e),this.applyMatrix4(tn),this}rotateX(e){return tn.makeRotationX(e),this.applyMatrix4(tn),this}rotateY(e){return tn.makeRotationY(e),this.applyMatrix4(tn),this}rotateZ(e){return tn.makeRotationZ(e),this.applyMatrix4(tn),this}translate(e,t,n){return tn.makeTranslation(e,t,n),this.applyMatrix4(tn),this}scale(e,t,n){return tn.makeScale(e,t,n),this.applyMatrix4(tn),this}lookAt(e){return wa.lookAt(e),wa.updateMatrix(),this.applyMatrix4(wa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bi).negate(),this.translate(Bi.x,Bi.y,Bi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new mt(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];Yt.setFromBufferAttribute(s),this.morphTargetsRelative?(St.addVectors(this.boundingBox.min,Yt.min),this.boundingBox.expandByPoint(St),St.addVectors(this.boundingBox.max,Yt.max),this.boundingBox.expandByPoint(St)):(this.boundingBox.expandByPoint(Yt.min),this.boundingBox.expandByPoint(Yt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ol);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const n=this.boundingSphere.center;if(Yt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Er.setFromBufferAttribute(o),this.morphTargetsRelative?(St.addVectors(Yt.min,Er.min),Yt.expandByPoint(St),St.addVectors(Yt.max,Er.max),Yt.expandByPoint(St)):(Yt.expandByPoint(Er.min),Yt.expandByPoint(Er.max))}Yt.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)St.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(St));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)St.fromBufferAttribute(o,l),c&&(Bi.fromBufferAttribute(e,l),St.add(Bi)),r=Math.max(r,n.distanceToSquared(St))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let R=0;R<n.count;R++)o[R]=new D,c[R]=new D;const l=new D,u=new D,d=new D,h=new te,f=new te,v=new te,_=new D,m=new D;function p(R,M,x){l.fromBufferAttribute(n,R),u.fromBufferAttribute(n,M),d.fromBufferAttribute(n,x),h.fromBufferAttribute(s,R),f.fromBufferAttribute(s,M),v.fromBufferAttribute(s,x),u.sub(l),d.sub(l),f.sub(h),v.sub(h);const P=1/(f.x*v.y-v.x*f.y);isFinite(P)&&(_.copy(u).multiplyScalar(v.y).addScaledVector(d,-f.y).multiplyScalar(P),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-v.x).multiplyScalar(P),o[R].add(_),o[M].add(_),o[x].add(_),c[R].add(m),c[M].add(m),c[x].add(m))}let k=this.groups;k.length===0&&(k=[{start:0,count:e.count}]);for(let R=0,M=k.length;R<M;++R){const x=k[R],P=x.start,U=x.count;for(let I=P,V=P+U;I<V;I+=3)p(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const y=new D,g=new D,A=new D,T=new D;function N(R){A.fromBufferAttribute(r,R),T.copy(A);const M=o[R];y.copy(M),y.sub(A.multiplyScalar(A.dot(M))).normalize(),g.crossVectors(T,M);const P=g.dot(c[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,P)}for(let R=0,M=k.length;R<M;++R){const x=k[R],P=x.start,U=x.count;for(let I=P,V=P+U;I<V;I+=3)N(e.getX(I+0)),N(e.getX(I+1)),N(e.getX(I+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new yn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);const r=new D,s=new D,a=new D,o=new D,c=new D,l=new D,u=new D,d=new D;if(e)for(let h=0,f=e.count;h<f;h+=3){const v=e.getX(h+0),_=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,v),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),o.fromBufferAttribute(n,v),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),o.add(u),c.add(u),l.add(u),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)St.fromBufferAttribute(e,t),St.normalize(),e.setXYZ(t,St.x,St.y,St.z)}toNonIndexed(){function e(o,c){const l=o.array,u=o.itemSize,d=o.normalized,h=new l.constructor(c.length*u);let f=0,v=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*u;for(let p=0;p<u;p++)h[v++]=l[f++]}return new yn(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Jt,n=this.index.array,r=this.attributes;for(const o in r){const c=r[o],l=e(c,n);t.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let u=0,d=l.length;u<d;u++){const h=l[u],f=e(h,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){const f=l[d];u.push(f.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const r=e.attributes;for(const l in r){const u=r[l];this.setAttribute(l,u.clone(t))}const s=e.morphAttributes;for(const l in s){const u=[],d=s[l];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,u=a.length;l<u;l++){const d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ac=new lt,oi=new zu,os=new ol,oc=new D,ls=new D,cs=new D,us=new D,Ta=new D,ds=new D,lc=new D,hs=new D;class ct extends Rt{constructor(e=new Jt,t=new ll){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){ds.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=o[c],d=s[c];u!==0&&(Ta.fromBufferAttribute(d,e),a?ds.addScaledVector(Ta,u):ds.addScaledVector(Ta.sub(t),u))}t.add(ds)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),os.copy(n.boundingSphere),os.applyMatrix4(s),oi.copy(e.ray).recast(e.near),!(os.containsPoint(oi.origin)===!1&&(oi.intersectSphere(os,oc)===null||oi.origin.distanceToSquared(oc)>(e.far-e.near)**2))&&(ac.copy(s).invert(),oi.copy(e.ray).applyMatrix4(ac),!(n.boundingBox!==null&&oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,oi)))}_computeIntersections(e,t,n){let r;const s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,_=h.length;v<_;v++){const m=h[v],p=a[m.materialIndex],k=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let g=k,A=y;g<A;g+=3){const T=o.getX(g),N=o.getX(g+1),R=o.getX(g+2);r=fs(this,p,e,n,l,u,d,T,N,R),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const v=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=v,p=_;m<p;m+=3){const k=o.getX(m),y=o.getX(m+1),g=o.getX(m+2);r=fs(this,a,e,n,l,u,d,k,y,g),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let v=0,_=h.length;v<_;v++){const m=h[v],p=a[m.materialIndex],k=Math.max(m.start,f.start),y=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let g=k,A=y;g<A;g+=3){const T=g,N=g+1,R=g+2;r=fs(this,p,e,n,l,u,d,T,N,R),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const v=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=v,p=_;m<p;m+=3){const k=m,y=m+1,g=m+2;r=fs(this,a,e,n,l,u,d,k,y,g),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function Pf(i,e,t,n,r,s,a,o){let c;if(e.side===Bt?c=n.intersectTriangle(a,s,r,!0,o):c=n.intersectTriangle(r,s,a,e.side===Qn,o),c===null)return null;hs.copy(o),hs.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(hs);return l<t.near||l>t.far?null:{distance:l,point:hs.clone(),object:i}}function fs(i,e,t,n,r,s,a,o,c,l){i.getVertexPosition(o,ls),i.getVertexPosition(c,cs),i.getVertexPosition(l,us);const u=Pf(i,e,t,n,ls,cs,us,lc);if(u){const d=new D;fn.getBarycoord(lc,ls,cs,us,d),r&&(u.uv=fn.getInterpolatedAttribute(r,o,c,l,d,new te)),s&&(u.uv1=fn.getInterpolatedAttribute(s,o,c,l,d,new te)),a&&(u.normal=fn.getInterpolatedAttribute(a,o,c,l,d,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:c,c:l,normal:new D,materialIndex:0};fn.getNormal(ls,cs,us,h.normal),u.face=h,u.barycoord=d}return u}class fr extends Jt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const c=[],l=[],u=[],d=[];let h=0,f=0;v("z","y","x",-1,-1,n,t,e,a,s,0),v("z","y","x",1,-1,n,t,-e,a,s,1),v("x","z","y",1,1,e,n,t,r,a,2),v("x","z","y",1,-1,e,n,-t,r,a,3),v("x","y","z",1,-1,e,t,n,r,s,4),v("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new mt(l,3)),this.setAttribute("normal",new mt(u,3)),this.setAttribute("uv",new mt(d,2));function v(_,m,p,k,y,g,A,T,N,R,M){const x=g/N,P=A/R,U=g/2,I=A/2,V=T/2,q=N+1,H=R+1;let ee=0,G=0;const ne=new D;for(let ue=0;ue<H;ue++){const me=ue*P-I;for(let Ce=0;Ce<q;Ce++){const Xe=Ce*x-U;ne[_]=Xe*k,ne[m]=me*y,ne[p]=V,l.push(ne.x,ne.y,ne.z),ne[_]=0,ne[m]=0,ne[p]=T>0?1:-1,u.push(ne.x,ne.y,ne.z),d.push(Ce/N),d.push(1-ue/R),ee+=1}}for(let ue=0;ue<R;ue++)for(let me=0;me<N;me++){const Ce=h+me+q*ue,Xe=h+me+q*(ue+1),$=h+(me+1)+q*(ue+1),re=h+(me+1)+q*ue;c.push(Ce,Xe,re),c.push(Xe,$,re),G+=6}o.addGroup(f,G,M),f+=G,h+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ur(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function zt(i){const e={};for(let t=0;t<i.length;t++){const n=ur(i[t]);for(const r in n)e[r]=n[r]}return e}function Af(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Gu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}const Zn={clone:ur,merge:zt};var Nf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ft extends hr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nf,this.fragmentShader=Rf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ur(e.uniforms),this.uniformsGroups=Af(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class ju extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=In}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const $n=new D,cc=new te,uc=new te;class Zt extends ju{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Do*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Cs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Do*2*Math.atan(Math.tan(Cs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){$n.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($n.x,$n.y).multiplyScalar(-e/$n.z),$n.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($n.x,$n.y).multiplyScalar(-e/$n.z)}getViewSize(e,t){return this.getViewBounds(e,cc,uc),t.subVectors(uc,cc)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Cs*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*n/l,r*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Vi=-90,Hi=1;class Df extends Rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Zt(Vi,Hi,e,t);r.layers=this.layers,this.add(r);const s=new Zt(Vi,Hi,e,t);s.layers=this.layers,this.add(s);const a=new Zt(Vi,Hi,e,t);a.layers=this.layers,this.add(a);const o=new Zt(Vi,Hi,e,t);o.layers=this.layers,this.add(o);const c=new Zt(Vi,Hi,e,t);c.layers=this.layers,this.add(c);const l=new Zt(Vi,Hi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,c]=t;for(const l of t)this.remove(l);if(e===In)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===zs)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,c,l,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class Wu extends Ht{constructor(e,t,n,r,s,a,o,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:or,super(e,t,n,r,s,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Cf extends En{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Wu(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:xn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new fr(5,5,5),s=new Ft({name:"CubemapFromEquirect",uniforms:ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bt,blending:Tt});s.uniforms.tEquirect.value=t;const a=new ct(r,s),o=t.minFilter;return t.minFilter===vi&&(t.minFilter=xn),new Df(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}}class cl{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ge(e),this.near=t,this.far=n}clone(){return new cl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Xu extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class $u extends Ht{constructor(e=null,t=1,n=1,r,s,a,o,c,l=Vt,u=Vt,d,h){super(null,a,o,c,l,u,r,s,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Pa=new D,Lf=new D,Ff=new Be;class qn{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Pa.subVectors(n,t).cross(Lf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Pa),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Ff.getNormalMatrix(e),r=this.coplanarPoint(Pa).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const li=new ol,ps=new D;class ul{constructor(e=new qn,t=new qn,n=new qn,r=new qn,s=new qn,a=new qn){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=In){const n=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],c=r[3],l=r[4],u=r[5],d=r[6],h=r[7],f=r[8],v=r[9],_=r[10],m=r[11],p=r[12],k=r[13],y=r[14],g=r[15];if(n[0].setComponents(c-s,h-l,m-f,g-p).normalize(),n[1].setComponents(c+s,h+l,m+f,g+p).normalize(),n[2].setComponents(c+a,h+u,m+v,g+k).normalize(),n[3].setComponents(c-a,h-u,m-v,g-k).normalize(),n[4].setComponents(c-o,h-d,m-_,g-y).normalize(),t===In)n[5].setComponents(c+o,h+d,m+_,g+y).normalize();else if(t===zs)n[5].setComponents(o,d,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),li.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),li.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(li)}intersectsSprite(e){return li.center.set(0,0,0),li.radius=.7071067811865476,li.applyMatrix4(e.matrixWorld),this.intersectsSphere(li)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(ps.x=r.normal.x>0?e.max.x:e.min.x,ps.y=r.normal.y>0?e.max.y:e.min.y,ps.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ps)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Tr extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}}class dl extends Ht{constructor(e,t,n,r,s,a,o,c,l,u=tr){if(u!==tr&&u!==ki)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===tr&&(n=Mi),n===void 0&&u===ki&&(n=Ei),super(null,r,s,a,o,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Vt,this.minFilter=c!==void 0?c:Vt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Sn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let r=0;const s=n.length;let a;t?a=t:a=e*n[s-1];let o=0,c=s-1,l;for(;o<=c;)if(r=Math.floor(o+(c-o)/2),l=n[r]-a,l<0)o=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===a)return r/(s-1);const u=n[r],h=n[r+1]-u,f=(a-u)/h;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),c=t||(a.isVector2?new te:new D);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new D,r=[],s=[],a=[],o=new D,c=new lt;for(let f=0;f<=e;f++){const v=f/e;r[f]=this.getTangentAt(v,new D)}s[0]=new D,a[0]=new D;let l=Number.MAX_VALUE;const u=Math.abs(r[0].x),d=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),h<=l&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();const v=Math.acos(He(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(o,v))}a[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(He(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let v=1;v<=e;v++)s[v].applyMatrix4(c.makeRotationAxis(r[v],f*v)),a[v].crossVectors(r[v],s[v])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class hl extends Sn{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new te){const n=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const o=this.aStartAngle+e*s;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=c-this.aX,f=l-this.aY;c=h*u-f*d+this.aX,l=h*d+f*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class If extends hl{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function fl(){let i=0,e=0,t=0,n=0;function r(s,a,o,c){i=s,e=o,t=-3*s+3*a-2*o-c,n=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){r(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,u,d){let h=(a-s)/l-(o-s)/(l+u)+(o-a)/u,f=(o-a)/u-(c-a)/(u+d)+(c-o)/d;h*=u,f*=u,r(a,o,h,f)},calc:function(s){const a=s*s,o=a*s;return i+e*s+t*a+n*o}}}const ms=new D,Aa=new fl,Na=new fl,Ra=new fl;class Uf extends Sn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new D){const n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let l,u;this.closed||o>0?l=r[(o-1)%s]:(ms.subVectors(r[0],r[1]).add(r[0]),l=ms);const d=r[o%s],h=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(ms.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=ms),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let v=Math.pow(l.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);_<1e-4&&(_=1),v<1e-4&&(v=_),m<1e-4&&(m=_),Aa.initNonuniformCatmullRom(l.x,d.x,h.x,u.x,v,_,m),Na.initNonuniformCatmullRom(l.y,d.y,h.y,u.y,v,_,m),Ra.initNonuniformCatmullRom(l.z,d.z,h.z,u.z,v,_,m)}else this.curveType==="catmullrom"&&(Aa.initCatmullRom(l.x,d.x,h.x,u.x,this.tension),Na.initCatmullRom(l.y,d.y,h.y,u.y,this.tension),Ra.initCatmullRom(l.z,d.z,h.z,u.z,this.tension));return n.set(Aa.calc(c),Na.calc(c),Ra.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new D().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function dc(i,e,t,n,r){const s=(n-e)*.5,a=(r-t)*.5,o=i*i,c=i*o;return(2*t-2*n+s+a)*c+(-3*t+3*n-2*s-a)*o+s*i+t}function zf(i,e){const t=1-i;return t*t*e}function Of(i,e){return 2*(1-i)*i*e}function Bf(i,e){return i*i*e}function Dr(i,e,t,n){return zf(i,e)+Of(i,t)+Bf(i,n)}function Vf(i,e){const t=1-i;return t*t*t*e}function Hf(i,e){const t=1-i;return 3*t*t*i*e}function Gf(i,e){return 3*(1-i)*i*i*e}function jf(i,e){return i*i*i*e}function Cr(i,e,t,n,r){return Vf(i,e)+Hf(i,t)+Gf(i,n)+jf(i,r)}class qu extends Sn{constructor(e=new te,t=new te,n=new te,r=new te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new te){const n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Cr(e,r.x,s.x,a.x,o.x),Cr(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Wf extends Sn{constructor(e=new D,t=new D,n=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new D){const n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Cr(e,r.x,s.x,a.x,o.x),Cr(e,r.y,s.y,a.y,o.y),Cr(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Yu extends Sn{constructor(e=new te,t=new te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new te){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Xf extends Sn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Zu extends Sn{constructor(e=new te,t=new te,n=new te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new te){const n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Dr(e,r.x,s.x,a.x),Dr(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class $f extends Sn{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){const n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Dr(e,r.x,s.x,a.x),Dr(e,r.y,s.y,a.y),Dr(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ku extends Sn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new te){const n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,c=r[a===0?a:a-1],l=r[a],u=r[a>r.length-2?r.length-1:a+1],d=r[a>r.length-3?r.length-1:a+2];return n.set(dc(o,c.x,l.x,u.x,d.x),dc(o,c.y,l.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new te().fromArray(r))}return this}}var Co=Object.freeze({__proto__:null,ArcCurve:If,CatmullRomCurve3:Uf,CubicBezierCurve:qu,CubicBezierCurve3:Wf,EllipseCurve:hl,LineCurve:Yu,LineCurve3:Xf,QuadraticBezierCurve:Zu,QuadraticBezierCurve3:$f,SplineCurve:Ku});class qf extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Co[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const a=r[s]-n,o=this.curves[s],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(new Co[r.type]().fromJSON(r))}return this}}class hc extends qf{constructor(e){super(),this.type="Path",this.currentPoint=new te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Yu(this.currentPoint.clone(),new te(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){const s=new Zu(this.currentPoint.clone(),new te(e,t),new te(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){const o=new qu(this.currentPoint.clone(),new te(e,t),new te(n,r),new te(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Ku(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,r,s,a,o,c),this}absellipse(e,t,n,r,s,a,o,c){const l=new hl(e,t,n,r,s,a,o,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class pl extends Jt{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);const s=[],a=[],o=[],c=[],l=new D,u=new te;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){const f=n+d/t*r;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,c.push(u.x,u.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new mt(a,3)),this.setAttribute("normal",new mt(o,3)),this.setAttribute("uv",new mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pl(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class ml extends Jt{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const u=[],d=[],h=[],f=[];let v=0;const _=[],m=n/2;let p=0;k(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new mt(d,3)),this.setAttribute("normal",new mt(h,3)),this.setAttribute("uv",new mt(f,2));function k(){const g=new D,A=new D;let T=0;const N=(t-e)/n;for(let R=0;R<=s;R++){const M=[],x=R/s,P=x*(t-e)+e;for(let U=0;U<=r;U++){const I=U/r,V=I*c+o,q=Math.sin(V),H=Math.cos(V);A.x=P*q,A.y=-x*n+m,A.z=P*H,d.push(A.x,A.y,A.z),g.set(q,N,H).normalize(),h.push(g.x,g.y,g.z),f.push(I,1-x),M.push(v++)}_.push(M)}for(let R=0;R<r;R++)for(let M=0;M<s;M++){const x=_[M][R],P=_[M+1][R],U=_[M+1][R+1],I=_[M][R+1];(e>0||M!==0)&&(u.push(x,P,I),T+=3),(t>0||M!==s-1)&&(u.push(P,U,I),T+=3)}l.addGroup(p,T,0),p+=T}function y(g){const A=v,T=new te,N=new D;let R=0;const M=g===!0?e:t,x=g===!0?1:-1;for(let U=1;U<=r;U++)d.push(0,m*x,0),h.push(0,x,0),f.push(.5,.5),v++;const P=v;for(let U=0;U<=r;U++){const V=U/r*c+o,q=Math.cos(V),H=Math.sin(V);N.x=M*H,N.y=m*x,N.z=M*q,d.push(N.x,N.y,N.z),h.push(0,x,0),T.x=q*.5+.5,T.y=H*.5*x+.5,f.push(T.x,T.y),v++}for(let U=0;U<r;U++){const I=A+U,V=P+U;g===!0?u.push(V,V+1,I):u.push(V+1,V,I),R+=3}l.addGroup(p,R,g===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ml(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class vl extends Jt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};const s=[],a=[];o(r),l(n),u(),this.setAttribute("position",new mt(s,3)),this.setAttribute("normal",new mt(s.slice(),3)),this.setAttribute("uv",new mt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(k){const y=new D,g=new D,A=new D;for(let T=0;T<t.length;T+=3)f(t[T+0],y),f(t[T+1],g),f(t[T+2],A),c(y,g,A,k)}function c(k,y,g,A){const T=A+1,N=[];for(let R=0;R<=T;R++){N[R]=[];const M=k.clone().lerp(g,R/T),x=y.clone().lerp(g,R/T),P=T-R;for(let U=0;U<=P;U++)U===0&&R===T?N[R][U]=M:N[R][U]=M.clone().lerp(x,U/P)}for(let R=0;R<T;R++)for(let M=0;M<2*(T-R)-1;M++){const x=Math.floor(M/2);M%2===0?(h(N[R][x+1]),h(N[R+1][x]),h(N[R][x])):(h(N[R][x+1]),h(N[R+1][x+1]),h(N[R+1][x]))}}function l(k){const y=new D;for(let g=0;g<s.length;g+=3)y.x=s[g+0],y.y=s[g+1],y.z=s[g+2],y.normalize().multiplyScalar(k),s[g+0]=y.x,s[g+1]=y.y,s[g+2]=y.z}function u(){const k=new D;for(let y=0;y<s.length;y+=3){k.x=s[y+0],k.y=s[y+1],k.z=s[y+2];const g=m(k)/2/Math.PI+.5,A=p(k)/Math.PI+.5;a.push(g,1-A)}v(),d()}function d(){for(let k=0;k<a.length;k+=6){const y=a[k+0],g=a[k+2],A=a[k+4],T=Math.max(y,g,A),N=Math.min(y,g,A);T>.9&&N<.1&&(y<.2&&(a[k+0]+=1),g<.2&&(a[k+2]+=1),A<.2&&(a[k+4]+=1))}}function h(k){s.push(k.x,k.y,k.z)}function f(k,y){const g=k*3;y.x=e[g+0],y.y=e[g+1],y.z=e[g+2]}function v(){const k=new D,y=new D,g=new D,A=new D,T=new te,N=new te,R=new te;for(let M=0,x=0;M<s.length;M+=9,x+=6){k.set(s[M+0],s[M+1],s[M+2]),y.set(s[M+3],s[M+4],s[M+5]),g.set(s[M+6],s[M+7],s[M+8]),T.set(a[x+0],a[x+1]),N.set(a[x+2],a[x+3]),R.set(a[x+4],a[x+5]),A.copy(k).add(y).add(g).divideScalar(3);const P=m(A);_(T,x+0,k,P),_(N,x+2,y,P),_(R,x+4,g,P)}}function _(k,y,g,A){A<0&&k.x===1&&(a[y]=k.x-1),g.x===0&&g.z===0&&(a[y]=A/2/Math.PI+.5)}function m(k){return Math.atan2(k.z,-k.x)}function p(k){return Math.atan2(-k.y,Math.sqrt(k.x*k.x+k.z*k.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vl(e.vertices,e.indices,e.radius,e.details)}}class Ju extends hc{constructor(e){super(e),this.uuid=dr(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(new hc().fromJSON(r))}return this}}const Yf={triangulate:function(i,e,t=2){const n=e&&e.length,r=n?e[0]*t:i.length;let s=Qu(i,0,r,t,!0);const a=[];if(!s||s.next===s.prev)return a;let o,c,l,u,d,h,f;if(n&&(s=ep(i,e,s,t)),i.length>80*t){o=l=i[0],c=u=i[1];for(let v=t;v<r;v+=t)d=i[v],h=i[v+1],d<o&&(o=d),h<c&&(c=h),d>l&&(l=d),h>u&&(u=h);f=Math.max(l-o,u-c),f=f!==0?32767/f:0}return zr(s,a,t,o,c,f,0),a}};function Qu(i,e,t,n,r){let s,a;if(r===dp(i,e,t,n)>0)for(s=e;s<t;s+=n)a=fc(s,i[s],i[s+1],a);else for(s=t-n;s>=e;s-=n)a=fc(s,i[s],i[s+1],a);return a&&Zs(a,a.next)&&(Br(a),a=a.next),a}function Ti(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Zs(t,t.next)||ht(t.prev,t,t.next)===0)){if(Br(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function zr(i,e,t,n,r,s,a){if(!i)return;!a&&s&&sp(i,n,r,s);let o=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,s?Kf(i,n,r,s):Zf(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),Br(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Jf(Ti(i),e,t),zr(i,e,t,n,r,s,2)):a===2&&Qf(i,e,t,n,r,s):zr(Ti(i),e,t,n,r,s,1);break}}}function Zf(i){const e=i.prev,t=i,n=i.next;if(ht(e,t,n)>=0)return!1;const r=e.x,s=t.x,a=n.x,o=e.y,c=t.y,l=n.y,u=r<s?r<a?r:a:s<a?s:a,d=o<c?o<l?o:l:c<l?c:l,h=r>s?r>a?r:a:s>a?s:a,f=o>c?o>l?o:l:c>l?c:l;let v=n.next;for(;v!==e;){if(v.x>=u&&v.x<=h&&v.y>=d&&v.y<=f&&Yi(r,o,s,c,a,l,v.x,v.y)&&ht(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function Kf(i,e,t,n){const r=i.prev,s=i,a=i.next;if(ht(r,s,a)>=0)return!1;const o=r.x,c=s.x,l=a.x,u=r.y,d=s.y,h=a.y,f=o<c?o<l?o:l:c<l?c:l,v=u<d?u<h?u:h:d<h?d:h,_=o>c?o>l?o:l:c>l?c:l,m=u>d?u>h?u:h:d>h?d:h,p=Lo(f,v,e,t,n),k=Lo(_,m,e,t,n);let y=i.prevZ,g=i.nextZ;for(;y&&y.z>=p&&g&&g.z<=k;){if(y.x>=f&&y.x<=_&&y.y>=v&&y.y<=m&&y!==r&&y!==a&&Yi(o,u,c,d,l,h,y.x,y.y)&&ht(y.prev,y,y.next)>=0||(y=y.prevZ,g.x>=f&&g.x<=_&&g.y>=v&&g.y<=m&&g!==r&&g!==a&&Yi(o,u,c,d,l,h,g.x,g.y)&&ht(g.prev,g,g.next)>=0))return!1;g=g.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=_&&y.y>=v&&y.y<=m&&y!==r&&y!==a&&Yi(o,u,c,d,l,h,y.x,y.y)&&ht(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;g&&g.z<=k;){if(g.x>=f&&g.x<=_&&g.y>=v&&g.y<=m&&g!==r&&g!==a&&Yi(o,u,c,d,l,h,g.x,g.y)&&ht(g.prev,g,g.next)>=0)return!1;g=g.nextZ}return!0}function Jf(i,e,t){let n=i;do{const r=n.prev,s=n.next.next;!Zs(r,s)&&ed(r,n,n.next,s)&&Or(r,s)&&Or(s,r)&&(e.push(r.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),Br(n),Br(n.next),n=i=s),n=n.next}while(n!==i);return Ti(n)}function Qf(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&lp(a,o)){let c=td(a,o);a=Ti(a,a.next),c=Ti(c,c.next),zr(a,e,t,n,r,s,0),zr(c,e,t,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function ep(i,e,t,n){const r=[];let s,a,o,c,l;for(s=0,a=e.length;s<a;s++)o=e[s]*n,c=s<a-1?e[s+1]*n:i.length,l=Qu(i,o,c,n,!1),l===l.next&&(l.steiner=!0),r.push(op(l));for(r.sort(tp),s=0;s<r.length;s++)t=np(r[s],t);return t}function tp(i,e){return i.x-e.x}function np(i,e){const t=ip(i,e);if(!t)return e;const n=td(t,i);return Ti(n,n.next),Ti(t,t.next)}function ip(i,e){let t=e,n=-1/0,r;const s=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){const h=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=s&&h>n&&(n=h,r=t.x<t.next.x?t:t.next,h===s))return r}t=t.next}while(t!==e);if(!r)return null;const o=r,c=r.x,l=r.y;let u=1/0,d;t=r;do s>=t.x&&t.x>=c&&s!==t.x&&Yi(a<l?s:n,a,c,l,a<l?n:s,a,t.x,t.y)&&(d=Math.abs(a-t.y)/(s-t.x),Or(t,i)&&(d<u||d===u&&(t.x>r.x||t.x===r.x&&rp(r,t)))&&(r=t,u=d)),t=t.next;while(t!==o);return r}function rp(i,e){return ht(i.prev,i,e.prev)<0&&ht(e.next,i,i.next)<0}function sp(i,e,t,n){let r=i;do r.z===0&&(r.z=Lo(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,ap(r)}function ap(i){let e,t,n,r,s,a,o,c,l=1;do{for(t=i,i=null,s=null,a=0;t;){for(a++,n=t,o=0,e=0;e<l&&(o++,n=n.nextZ,!!n);e++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||t.z<=n.z)?(r=t,t=t.nextZ,o--):(r=n,n=n.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;t=n}s.nextZ=null,l*=2}while(a>1);return i}function Lo(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function op(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Yi(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function lp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!cp(i,e)&&(Or(i,e)&&Or(e,i)&&up(i,e)&&(ht(i.prev,i,e.prev)||ht(i,e.prev,e))||Zs(i,e)&&ht(i.prev,i,i.next)>0&&ht(e.prev,e,e.next)>0)}function ht(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Zs(i,e){return i.x===e.x&&i.y===e.y}function ed(i,e,t,n){const r=_s(ht(i,e,t)),s=_s(ht(i,e,n)),a=_s(ht(t,n,i)),o=_s(ht(t,n,e));return!!(r!==s&&a!==o||r===0&&vs(i,t,e)||s===0&&vs(i,n,e)||a===0&&vs(t,i,n)||o===0&&vs(t,e,n))}function vs(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function _s(i){return i>0?1:i<0?-1:0}function cp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ed(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Or(i,e){return ht(i.prev,i,i.next)<0?ht(i,e,i.next)>=0&&ht(i,i.prev,e)>=0:ht(i,e,i.prev)<0||ht(i,i.next,e)<0}function up(i,e){let t=i,n=!1;const r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function td(i,e){const t=new Fo(i.i,i.x,i.y),n=new Fo(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function fc(i,e,t,n){const r=new Fo(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Br(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Fo(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function dp(i,e,t,n){let r=0;for(let s=e,a=t-n;s<t;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}class Lr{static area(e){const t=e.length;let n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return Lr.area(e)<0}static triangulateShape(e,t){const n=[],r=[],s=[];pc(e),mc(n,e);let a=e.length;t.forEach(pc);for(let c=0;c<t.length;c++)r.push(a),a+=t[c].length,mc(n,t[c]);const o=Yf.triangulate(n,r);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}}function pc(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function mc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class _l extends Jt{constructor(e=new Ju([new te(.5,.5),new te(-.5,.5),new te(-.5,-.5),new te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,r=[],s=[];for(let o=0,c=e.length;o<c;o++){const l=e[o];a(l)}this.setAttribute("position",new mt(r,3)),this.setAttribute("uv",new mt(s,2)),this.computeVertexNormals();function a(o){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,v=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,k=t.UVGenerator!==void 0?t.UVGenerator:hp;let y,g=!1,A,T,N,R;p&&(y=p.getSpacedPoints(u),g=!0,h=!1,A=p.computeFrenetFrames(u,!1),T=new D,N=new D,R=new D),h||(m=0,f=0,v=0,_=0);const M=o.extractPoints(l);let x=M.shape;const P=M.holes;if(!Lr.isClockWise(x)){x=x.reverse();for(let Y=0,ae=P.length;Y<ae;Y++){const w=P[Y];Lr.isClockWise(w)&&(P[Y]=w.reverse())}}const I=Lr.triangulateShape(x,P),V=x;for(let Y=0,ae=P.length;Y<ae;Y++){const w=P[Y];x=x.concat(w)}function q(Y,ae,w){return ae||console.error("THREE.ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(ae,w)}const H=x.length,ee=I.length;function G(Y,ae,w){let Se,J,_e;const oe=Y.x-ae.x,Ae=Y.y-ae.y,he=w.x-Y.x,S=w.y-Y.y,b=oe*oe+Ae*Ae,z=oe*S-Ae*he;if(Math.abs(z)>Number.EPSILON){const W=Math.sqrt(b),K=Math.sqrt(he*he+S*S),X=ae.x-Ae/W,Ee=ae.y+oe/W,le=w.x-S/K,fe=w.y+he/K,ze=((le-X)*S-(fe-Ee)*he)/(oe*S-Ae*he);Se=X+oe*ze-Y.x,J=Ee+Ae*ze-Y.y;const Q=Se*Se+J*J;if(Q<=2)return new te(Se,J);_e=Math.sqrt(Q/2)}else{let W=!1;oe>Number.EPSILON?he>Number.EPSILON&&(W=!0):oe<-Number.EPSILON?he<-Number.EPSILON&&(W=!0):Math.sign(Ae)===Math.sign(S)&&(W=!0),W?(Se=-Ae,J=oe,_e=Math.sqrt(b)):(Se=oe,J=Ae,_e=Math.sqrt(b/2))}return new te(Se/_e,J/_e)}const ne=[];for(let Y=0,ae=V.length,w=ae-1,Se=Y+1;Y<ae;Y++,w++,Se++)w===ae&&(w=0),Se===ae&&(Se=0),ne[Y]=G(V[Y],V[w],V[Se]);const ue=[];let me,Ce=ne.concat();for(let Y=0,ae=P.length;Y<ae;Y++){const w=P[Y];me=[];for(let Se=0,J=w.length,_e=J-1,oe=Se+1;Se<J;Se++,_e++,oe++)_e===J&&(_e=0),oe===J&&(oe=0),me[Se]=G(w[Se],w[_e],w[oe]);ue.push(me),Ce=Ce.concat(me)}for(let Y=0;Y<m;Y++){const ae=Y/m,w=f*Math.cos(ae*Math.PI/2),Se=v*Math.sin(ae*Math.PI/2)+_;for(let J=0,_e=V.length;J<_e;J++){const oe=q(V[J],ne[J],Se);se(oe.x,oe.y,-w)}for(let J=0,_e=P.length;J<_e;J++){const oe=P[J];me=ue[J];for(let Ae=0,he=oe.length;Ae<he;Ae++){const S=q(oe[Ae],me[Ae],Se);se(S.x,S.y,-w)}}}const Xe=v+_;for(let Y=0;Y<H;Y++){const ae=h?q(x[Y],Ce[Y],Xe):x[Y];g?(N.copy(A.normals[0]).multiplyScalar(ae.x),T.copy(A.binormals[0]).multiplyScalar(ae.y),R.copy(y[0]).add(N).add(T),se(R.x,R.y,R.z)):se(ae.x,ae.y,0)}for(let Y=1;Y<=u;Y++)for(let ae=0;ae<H;ae++){const w=h?q(x[ae],Ce[ae],Xe):x[ae];g?(N.copy(A.normals[Y]).multiplyScalar(w.x),T.copy(A.binormals[Y]).multiplyScalar(w.y),R.copy(y[Y]).add(N).add(T),se(R.x,R.y,R.z)):se(w.x,w.y,d/u*Y)}for(let Y=m-1;Y>=0;Y--){const ae=Y/m,w=f*Math.cos(ae*Math.PI/2),Se=v*Math.sin(ae*Math.PI/2)+_;for(let J=0,_e=V.length;J<_e;J++){const oe=q(V[J],ne[J],Se);se(oe.x,oe.y,d+w)}for(let J=0,_e=P.length;J<_e;J++){const oe=P[J];me=ue[J];for(let Ae=0,he=oe.length;Ae<he;Ae++){const S=q(oe[Ae],me[Ae],Se);g?se(S.x,S.y+y[u-1].y,y[u-1].x+w):se(S.x,S.y,d+w)}}}$(),re();function $(){const Y=r.length/3;if(h){let ae=0,w=H*ae;for(let Se=0;Se<ee;Se++){const J=I[Se];ke(J[2]+w,J[1]+w,J[0]+w)}ae=u+m*2,w=H*ae;for(let Se=0;Se<ee;Se++){const J=I[Se];ke(J[0]+w,J[1]+w,J[2]+w)}}else{for(let ae=0;ae<ee;ae++){const w=I[ae];ke(w[2],w[1],w[0])}for(let ae=0;ae<ee;ae++){const w=I[ae];ke(w[0]+H*u,w[1]+H*u,w[2]+H*u)}}n.addGroup(Y,r.length/3-Y,0)}function re(){const Y=r.length/3;let ae=0;xe(V,ae),ae+=V.length;for(let w=0,Se=P.length;w<Se;w++){const J=P[w];xe(J,ae),ae+=J.length}n.addGroup(Y,r.length/3-Y,1)}function xe(Y,ae){let w=Y.length;for(;--w>=0;){const Se=w;let J=w-1;J<0&&(J=Y.length-1);for(let _e=0,oe=u+m*2;_e<oe;_e++){const Ae=H*_e,he=H*(_e+1),S=ae+Se+Ae,b=ae+J+Ae,z=ae+J+he,W=ae+Se+he;Pe(S,b,z,W)}}}function se(Y,ae,w){c.push(Y),c.push(ae),c.push(w)}function ke(Y,ae,w){Te(Y),Te(ae),Te(w);const Se=r.length/3,J=k.generateTopUV(n,r,Se-3,Se-2,Se-1);je(J[0]),je(J[1]),je(J[2])}function Pe(Y,ae,w,Se){Te(Y),Te(ae),Te(Se),Te(ae),Te(w),Te(Se);const J=r.length/3,_e=k.generateSideWallUV(n,r,J-6,J-3,J-2,J-1);je(_e[0]),je(_e[1]),je(_e[3]),je(_e[1]),je(_e[2]),je(_e[3])}function Te(Y){r.push(c[Y*3+0]),r.push(c[Y*3+1]),r.push(c[Y*3+2])}function je(Y){s.push(Y.x),s.push(Y.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return fp(t,n,e)}static fromJSON(e,t){const n=[];for(let s=0,a=e.shapes.length;s<a;s++){const o=t[e.shapes[s]];n.push(o)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Co[r.type]().fromJSON(r)),new _l(n,e.options)}}const hp={generateTopUV:function(i,e,t,n,r){const s=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[r*3],u=e[r*3+1];return[new te(s,a),new te(o,c),new te(l,u)]},generateSideWallUV:function(i,e,t,n,r,s){const a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],d=e[n*3+2],h=e[r*3],f=e[r*3+1],v=e[r*3+2],_=e[s*3],m=e[s*3+1],p=e[s*3+2];return Math.abs(o-u)<Math.abs(a-l)?[new te(a,1-c),new te(l,1-d),new te(h,1-v),new te(_,1-p)]:[new te(o,1-c),new te(u,1-d),new te(f,1-v),new te(m,1-p)]}};function fp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){const s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class gl extends vl{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new gl(e.radius,e.detail)}}class Ks extends Jt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(r),l=o+1,u=c+1,d=e/o,h=t/c,f=[],v=[],_=[],m=[];for(let p=0;p<u;p++){const k=p*h-a;for(let y=0;y<l;y++){const g=y*d-s;v.push(g,-k,0),_.push(0,0,1),m.push(y/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let k=0;k<o;k++){const y=k+l*p,g=k+l*(p+1),A=k+1+l*(p+1),T=k+1+l*p;f.push(y,g,T),f.push(g,A,T)}this.setIndex(f),this.setAttribute("position",new mt(v,3)),this.setAttribute("normal",new mt(_,3)),this.setAttribute("uv",new mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ks(e.width,e.height,e.widthSegments,e.heightSegments)}}class pp extends Ft{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Io extends hr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=al,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class mp extends hr{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=al,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class vp extends hr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class _p extends hr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class xl extends Rt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class gp extends xl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Da=new lt,vc=new D,_c=new D;class nd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new te(512,512),this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ul,this._frameExtents=new te(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;vc.setFromMatrixPosition(e.matrixWorld),t.position.copy(vc),_c.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_c),t.updateMatrixWorld(),Da.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Da),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Da)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const gc=new lt,kr=new D,Ca=new D;class xp extends nd{constructor(){super(new Zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new te(4,2),this._viewportCount=6,this._viewports=[new ot(2,1,1,1),new ot(0,1,1,1),new ot(3,1,1,1),new ot(1,1,1,1),new ot(3,0,1,1),new ot(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),kr.setFromMatrixPosition(e.matrixWorld),n.position.copy(kr),Ca.copy(n.position),Ca.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ca),n.updateMatrixWorld(),r.makeTranslation(-kr.x,-kr.y,-kr.z),gc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gc)}}class yp extends xl{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new xp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class yl extends ju{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class bp extends nd{constructor(){super(new yl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Mp extends xl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new bp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Ep extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class kp{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=xc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=xc();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function xc(){return performance.now()}class yc{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=He(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(He(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Sp extends Pi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function bc(i,e,t,n){const r=wp(n);switch(t){case Tu:return i*e;case Au:return i*e;case Nu:return i*e*2;case Ru:return i*e/r.components*r.byteLength;case il:return i*e/r.components*r.byteLength;case Du:return i*e*2/r.components*r.byteLength;case rl:return i*e*2/r.components*r.byteLength;case Pu:return i*e*3/r.components*r.byteLength;case sn:return i*e*4/r.components*r.byteLength;case sl:return i*e*4/r.components*r.byteLength;case Ps:case As:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ns:case Rs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ao:case lo:return Math.max(i,16)*Math.max(e,8)/4;case so:case oo:return Math.max(i,8)*Math.max(e,8)/2;case co:case uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case po:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case mo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case vo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case _o:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case go:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case xo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case yo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case bo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Mo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Eo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ko:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case So:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case wo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ds:case To:case Po:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Cu:case Ao:return Math.ceil(i/4)*Math.ceil(e/4)*8;case No:case Ro:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function wp(i){switch(i){case Mn:case ku:return{byteLength:1,components:1};case Ur:case Su:case ei:return{byteLength:2,components:1};case tl:case nl:return{byteLength:2,components:4};case Mi:case el:case Fn:return{byteLength:4,components:1};case wu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Jo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Jo);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function id(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Tp(i){const e=new WeakMap;function t(o,c){const l=o.array,u=o.usage,d=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){const u=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,u);else{d.sort((f,v)=>f.start-v.start);let h=0;for(let f=1;f<d.length;f++){const v=d[h],_=d[f];_.start<=v.start+v.count+1?v.count=Math.max(v.count,_.start+_.count-v.start):(++h,d[h]=_)}d.length=h+1;for(let f=0,v=d.length;f<v;f++){const _=d[f];i.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var Pp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ap=`#ifdef USE_ALPHAHASH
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
#endif`,Np=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lp=`#ifdef USE_AOMAP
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
#endif`,Fp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ip=`#ifdef USE_BATCHING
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
#endif`,Up=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Op=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vp=`#ifdef USE_IRIDESCENCE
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
#endif`,Hp=`#ifdef USE_BUMPMAP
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
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$p=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Yp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Zp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Kp=`#define PI 3.141592653589793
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
} // validated`,Jp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Qp=`vec3 transformedNormal = objectNormal;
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
#endif`,em=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,im=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rm="gl_FragColor = linearToOutputTexel( gl_FragColor );",sm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,am=`#ifdef USE_ENVMAP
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
#endif`,om=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,lm=`#ifdef USE_ENVMAP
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
#endif`,cm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,um=`#ifdef USE_ENVMAP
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
#endif`,dm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mm=`#ifdef USE_GRADIENTMAP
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
}`,vm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_m=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xm=`uniform bool receiveShadow;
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
#endif`,ym=`#ifdef USE_ENVMAP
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
#endif`,bm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Em=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sm=`PhysicalMaterial material;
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
#endif`,wm=`struct PhysicalMaterial {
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
}`,Tm=`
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
#endif`,Pm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Am=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Im=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Um=`#if defined( USE_POINTS_UV )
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
#endif`,zm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Om=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gm=`#ifdef USE_MORPHTARGETS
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
#endif`,jm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ym=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zm=`#ifdef USE_NORMALMAP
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
#endif`,Km=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,e0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,t0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,n0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,i0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,r0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,s0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,a0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,o0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,l0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,c0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,u0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,h0=`float getShadowMask() {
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
}`,f0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,p0=`#ifdef USE_SKINNING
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
#endif`,m0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v0=`#ifdef USE_SKINNING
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
#endif`,_0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,g0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,x0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,y0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,b0=`#ifdef USE_TRANSMISSION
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
#endif`,M0=`#ifdef USE_TRANSMISSION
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
#endif`,E0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const T0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P0=`uniform sampler2D t2D;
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
}`,A0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C0=`#include <common>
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
}`,L0=`#if DEPTH_PACKING == 3200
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
}`,F0=`#define DISTANCE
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
}`,I0=`#define DISTANCE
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
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,z0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`uniform float scale;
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
}`,B0=`uniform vec3 diffuse;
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
}`,V0=`#include <common>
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
}`,H0=`uniform vec3 diffuse;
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
}`,G0=`#define LAMBERT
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
}`,j0=`#define LAMBERT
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
}`,W0=`#define MATCAP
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
}`,X0=`#define MATCAP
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
}`,$0=`#define NORMAL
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
}`,q0=`#define NORMAL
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
}`,Y0=`#define PHONG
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
}`,Z0=`#define PHONG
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
}`,K0=`#define STANDARD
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
}`,J0=`#define STANDARD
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
}`,Q0=`#define TOON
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
}`,ev=`#define TOON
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
}`,tv=`uniform float size;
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
}`,nv=`uniform vec3 diffuse;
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
}`,iv=`#include <common>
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
}`,rv=`uniform vec3 color;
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
}`,sv=`uniform float rotation;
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
}`,av=`uniform vec3 diffuse;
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
}`,Ve={alphahash_fragment:Pp,alphahash_pars_fragment:Ap,alphamap_fragment:Np,alphamap_pars_fragment:Rp,alphatest_fragment:Dp,alphatest_pars_fragment:Cp,aomap_fragment:Lp,aomap_pars_fragment:Fp,batching_pars_vertex:Ip,batching_vertex:Up,begin_vertex:zp,beginnormal_vertex:Op,bsdfs:Bp,iridescence_fragment:Vp,bumpmap_pars_fragment:Hp,clipping_planes_fragment:Gp,clipping_planes_pars_fragment:jp,clipping_planes_pars_vertex:Wp,clipping_planes_vertex:Xp,color_fragment:$p,color_pars_fragment:qp,color_pars_vertex:Yp,color_vertex:Zp,common:Kp,cube_uv_reflection_fragment:Jp,defaultnormal_vertex:Qp,displacementmap_pars_vertex:em,displacementmap_vertex:tm,emissivemap_fragment:nm,emissivemap_pars_fragment:im,colorspace_fragment:rm,colorspace_pars_fragment:sm,envmap_fragment:am,envmap_common_pars_fragment:om,envmap_pars_fragment:lm,envmap_pars_vertex:cm,envmap_physical_pars_fragment:ym,envmap_vertex:um,fog_vertex:dm,fog_pars_vertex:hm,fog_fragment:fm,fog_pars_fragment:pm,gradientmap_pars_fragment:mm,lightmap_pars_fragment:vm,lights_lambert_fragment:_m,lights_lambert_pars_fragment:gm,lights_pars_begin:xm,lights_toon_fragment:bm,lights_toon_pars_fragment:Mm,lights_phong_fragment:Em,lights_phong_pars_fragment:km,lights_physical_fragment:Sm,lights_physical_pars_fragment:wm,lights_fragment_begin:Tm,lights_fragment_maps:Pm,lights_fragment_end:Am,logdepthbuf_fragment:Nm,logdepthbuf_pars_fragment:Rm,logdepthbuf_pars_vertex:Dm,logdepthbuf_vertex:Cm,map_fragment:Lm,map_pars_fragment:Fm,map_particle_fragment:Im,map_particle_pars_fragment:Um,metalnessmap_fragment:zm,metalnessmap_pars_fragment:Om,morphinstance_vertex:Bm,morphcolor_vertex:Vm,morphnormal_vertex:Hm,morphtarget_pars_vertex:Gm,morphtarget_vertex:jm,normal_fragment_begin:Wm,normal_fragment_maps:Xm,normal_pars_fragment:$m,normal_pars_vertex:qm,normal_vertex:Ym,normalmap_pars_fragment:Zm,clearcoat_normal_fragment_begin:Km,clearcoat_normal_fragment_maps:Jm,clearcoat_pars_fragment:Qm,iridescence_pars_fragment:e0,opaque_fragment:t0,packing:n0,premultiplied_alpha_fragment:i0,project_vertex:r0,dithering_fragment:s0,dithering_pars_fragment:a0,roughnessmap_fragment:o0,roughnessmap_pars_fragment:l0,shadowmap_pars_fragment:c0,shadowmap_pars_vertex:u0,shadowmap_vertex:d0,shadowmask_pars_fragment:h0,skinbase_vertex:f0,skinning_pars_vertex:p0,skinning_vertex:m0,skinnormal_vertex:v0,specularmap_fragment:_0,specularmap_pars_fragment:g0,tonemapping_fragment:x0,tonemapping_pars_fragment:y0,transmission_fragment:b0,transmission_pars_fragment:M0,uv_pars_fragment:E0,uv_pars_vertex:k0,uv_vertex:S0,worldpos_vertex:w0,background_vert:T0,background_frag:P0,backgroundCube_vert:A0,backgroundCube_frag:N0,cube_vert:R0,cube_frag:D0,depth_vert:C0,depth_frag:L0,distanceRGBA_vert:F0,distanceRGBA_frag:I0,equirect_vert:U0,equirect_frag:z0,linedashed_vert:O0,linedashed_frag:B0,meshbasic_vert:V0,meshbasic_frag:H0,meshlambert_vert:G0,meshlambert_frag:j0,meshmatcap_vert:W0,meshmatcap_frag:X0,meshnormal_vert:$0,meshnormal_frag:q0,meshphong_vert:Y0,meshphong_frag:Z0,meshphysical_vert:K0,meshphysical_frag:J0,meshtoon_vert:Q0,meshtoon_frag:ev,points_vert:tv,points_frag:nv,shadow_vert:iv,shadow_frag:rv,sprite_vert:sv,sprite_frag:av},de={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},_n={basic:{uniforms:zt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:zt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:zt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:zt([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:zt([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:zt([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:zt([de.points,de.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:zt([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:zt([de.common,de.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:zt([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:zt([de.sprite,de.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distanceRGBA:{uniforms:zt([de.common,de.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distanceRGBA_vert,fragmentShader:Ve.distanceRGBA_frag},shadow:{uniforms:zt([de.lights,de.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};_n.physical={uniforms:zt([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};const gs={r:0,b:0,g:0},ci=new kn,ov=new lt;function lv(i,e,t,n,r,s,a){const o=new Ge(0);let c=s===!0?0:1,l,u,d=null,h=0,f=null;function v(y){let g=y.isScene===!0?y.background:null;return g&&g.isTexture&&(g=(y.backgroundBlurriness>0?t:e).get(g)),g}function _(y){let g=!1;const A=v(y);A===null?p(o,c):A&&A.isColor&&(p(A,1),g=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||g)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,g){const A=v(g);A&&(A.isCubeTexture||A.mapping===Ys)?(u===void 0&&(u=new ct(new fr(1,1,1),new Ft({name:"BackgroundCubeMaterial",uniforms:ur(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:Bt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,N,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),ci.copy(g.backgroundRotation),ci.x*=-1,ci.y*=-1,ci.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(ci.y*=-1,ci.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ov.makeRotationFromEuler(ci)),u.material.toneMapped=Ze.getTransfer(A.colorSpace)!==st,(d!==A||h!==A.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,d=A,h=A.version,f=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new ct(new Ks(2,2),new Ft({name:"BackgroundMaterial",uniforms:ur(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=Ze.getTransfer(A.colorSpace)!==st,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(d!==A||h!==A.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,d=A,h=A.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,g){y.getRGB(gs,Gu(i)),n.buffers.color.setClear(gs.r,gs.g,gs.b,g,a)}function k(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(y,g=1){o.set(y),c=g,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(o,c)},render:_,addToRenderList:m,dispose:k}}function cv(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null);let s=r,a=!1;function o(x,P,U,I,V){let q=!1;const H=d(I,U,P);s!==H&&(s=H,l(s.object)),q=f(x,I,U,V),q&&v(x,I,U,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,g(x,P,U,I),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return i.createVertexArray()}function l(x){return i.bindVertexArray(x)}function u(x){return i.deleteVertexArray(x)}function d(x,P,U){const I=U.wireframe===!0;let V=n[x.id];V===void 0&&(V={},n[x.id]=V);let q=V[P.id];q===void 0&&(q={},V[P.id]=q);let H=q[I];return H===void 0&&(H=h(c()),q[I]=H),H}function h(x){const P=[],U=[],I=[];for(let V=0;V<t;V++)P[V]=0,U[V]=0,I[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:U,attributeDivisors:I,object:x,attributes:{},index:null}}function f(x,P,U,I){const V=s.attributes,q=P.attributes;let H=0;const ee=U.getAttributes();for(const G in ee)if(ee[G].location>=0){const ue=V[G];let me=q[G];if(me===void 0&&(G==="instanceMatrix"&&x.instanceMatrix&&(me=x.instanceMatrix),G==="instanceColor"&&x.instanceColor&&(me=x.instanceColor)),ue===void 0||ue.attribute!==me||me&&ue.data!==me.data)return!0;H++}return s.attributesNum!==H||s.index!==I}function v(x,P,U,I){const V={},q=P.attributes;let H=0;const ee=U.getAttributes();for(const G in ee)if(ee[G].location>=0){let ue=q[G];ue===void 0&&(G==="instanceMatrix"&&x.instanceMatrix&&(ue=x.instanceMatrix),G==="instanceColor"&&x.instanceColor&&(ue=x.instanceColor));const me={};me.attribute=ue,ue&&ue.data&&(me.data=ue.data),V[G]=me,H++}s.attributes=V,s.attributesNum=H,s.index=I}function _(){const x=s.newAttributes;for(let P=0,U=x.length;P<U;P++)x[P]=0}function m(x){p(x,0)}function p(x,P){const U=s.newAttributes,I=s.enabledAttributes,V=s.attributeDivisors;U[x]=1,I[x]===0&&(i.enableVertexAttribArray(x),I[x]=1),V[x]!==P&&(i.vertexAttribDivisor(x,P),V[x]=P)}function k(){const x=s.newAttributes,P=s.enabledAttributes;for(let U=0,I=P.length;U<I;U++)P[U]!==x[U]&&(i.disableVertexAttribArray(U),P[U]=0)}function y(x,P,U,I,V,q,H){H===!0?i.vertexAttribIPointer(x,P,U,V,q):i.vertexAttribPointer(x,P,U,I,V,q)}function g(x,P,U,I){_();const V=I.attributes,q=U.getAttributes(),H=P.defaultAttributeValues;for(const ee in q){const G=q[ee];if(G.location>=0){let ne=V[ee];if(ne===void 0&&(ee==="instanceMatrix"&&x.instanceMatrix&&(ne=x.instanceMatrix),ee==="instanceColor"&&x.instanceColor&&(ne=x.instanceColor)),ne!==void 0){const ue=ne.normalized,me=ne.itemSize,Ce=e.get(ne);if(Ce===void 0)continue;const Xe=Ce.buffer,$=Ce.type,re=Ce.bytesPerElement,xe=$===i.INT||$===i.UNSIGNED_INT||ne.gpuType===el;if(ne.isInterleavedBufferAttribute){const se=ne.data,ke=se.stride,Pe=ne.offset;if(se.isInstancedInterleavedBuffer){for(let Te=0;Te<G.locationSize;Te++)p(G.location+Te,se.meshPerAttribute);x.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Te=0;Te<G.locationSize;Te++)m(G.location+Te);i.bindBuffer(i.ARRAY_BUFFER,Xe);for(let Te=0;Te<G.locationSize;Te++)y(G.location+Te,me/G.locationSize,$,ue,ke*re,(Pe+me/G.locationSize*Te)*re,xe)}else{if(ne.isInstancedBufferAttribute){for(let se=0;se<G.locationSize;se++)p(G.location+se,ne.meshPerAttribute);x.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let se=0;se<G.locationSize;se++)m(G.location+se);i.bindBuffer(i.ARRAY_BUFFER,Xe);for(let se=0;se<G.locationSize;se++)y(G.location+se,me/G.locationSize,$,ue,me*re,me/G.locationSize*se*re,xe)}}else if(H!==void 0){const ue=H[ee];if(ue!==void 0)switch(ue.length){case 2:i.vertexAttrib2fv(G.location,ue);break;case 3:i.vertexAttrib3fv(G.location,ue);break;case 4:i.vertexAttrib4fv(G.location,ue);break;default:i.vertexAttrib1fv(G.location,ue)}}}}k()}function A(){R();for(const x in n){const P=n[x];for(const U in P){const I=P[U];for(const V in I)u(I[V].object),delete I[V];delete P[U]}delete n[x]}}function T(x){if(n[x.id]===void 0)return;const P=n[x.id];for(const U in P){const I=P[U];for(const V in I)u(I[V].object),delete I[V];delete P[U]}delete n[x.id]}function N(x){for(const P in n){const U=n[P];if(U[x.id]===void 0)continue;const I=U[x.id];for(const V in I)u(I[V].object),delete I[V];delete U[x.id]}}function R(){M(),a=!0,s!==r&&(s=r,l(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:R,resetDefaultState:M,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfProgram:N,initAttributes:_,enableAttribute:m,disableUnusedAttributes:k}}function uv(i,e,t){let n;function r(l){n=l}function s(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function a(l,u,d){d!==0&&(i.drawArraysInstanced(n,l,u,d),t.update(u,n,d))}function o(l,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,d);let f=0;for(let v=0;v<d;v++)f+=u[v];t.update(f,n,1)}function c(l,u,d,h){if(d===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let v=0;v<l.length;v++)a(l[v],u[v],h[v]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,h,0,d);let v=0;for(let _=0;_<d;_++)v+=u[_]*h[_];t.update(v,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function dv(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const N=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(N){return!(N!==sn&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(N){const R=N===ei&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(N!==Mn&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==Fn&&!R)}function c(N){if(N==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const d=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),k=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),g=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=v>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:h,maxTextures:f,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:k,maxVaryings:y,maxFragmentUniforms:g,vertexTextures:A,maxSamples:T}}function hv(i){const e=this;let t=null,n=0,r=!1,s=!1;const a=new qn,o=new Be,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const f=d.length!==0||h||n!==0||r;return r=h,n=d.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){const v=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!r||v===null||v.length===0||s&&!m)s?u(null):l();else{const k=s?0:n,y=k*4;let g=p.clippingState||null;c.value=g,g=u(v,h,y,f);for(let A=0;A!==y;++A)g[A]=t[A];p.clippingState=g,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=k}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,v){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=c.value,v!==!0||m===null){const p=f+_*4,k=h.matrixWorldInverse;o.getNormalMatrix(k),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,g=f;y!==_;++y,g+=4)a.copy(d[y]).applyMatrix4(k,o),a.normal.toArray(m,g),m[g+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function fv(i){let e=new WeakMap;function t(a,o){return o===no?a.mapping=or:o===io&&(a.mapping=lr),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===no||o===io)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Cf(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",r),t(l.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const Zi=4,Mc=[.125,.215,.35,.446,.526,.582],hi=20,La=new yl,Ec=new Ge;let Fa=null,Ia=0,Ua=0,za=!1;const di=(1+Math.sqrt(5))/2,Gi=1/di,kc=[new D(-di,Gi,0),new D(di,Gi,0),new D(-Gi,0,di),new D(Gi,0,di),new D(0,di,-Gi),new D(0,di,Gi),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class Uo{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Fa=this._renderer.getRenderTarget(),Ia=this._renderer.getActiveCubeFace(),Ua=this._renderer.getActiveMipmapLevel(),za=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Fa,Ia,Ua),this._renderer.xr.enabled=za,e.scissorTest=!1,xs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===or||e.mapping===lr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Fa=this._renderer.getRenderTarget(),Ia=this._renderer.getActiveCubeFace(),Ua=this._renderer.getActiveMipmapLevel(),za=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:ei,format:sn,colorSpace:cr,depthBuffer:!1},r=Sc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sc(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=pv(s)),this._blurMaterial=mv(s,e,t)}return r}_compileMaterial(e){const t=new ct(this._lodPlanes[0],e);this._renderer.compile(t,La)}_sceneToCubeUV(e,t,n,r){const o=new Zt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(Ec),u.toneMapping=Kn,u.autoClear=!1;const f=new ll({name:"PMREM.Background",side:Bt,depthWrite:!1,depthTest:!1}),v=new ct(new fr,f);let _=!1;const m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,_=!0):(f.color.copy(Ec),_=!0);for(let p=0;p<6;p++){const k=p%3;k===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):k===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));const y=this._cubeSize;xs(r,k*y,p>2?y:0,y,y),u.setRenderTarget(r),_&&u.render(v,o),u.render(e,o)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=h,u.autoClear=d,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===or||e.mapping===lr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wc());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new ct(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const c=this._cubeSize;xs(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,La)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=kc[(r-s-1)%kc.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new ct(this._lodPlanes[r],l),h=l.uniforms,f=this._sizeLods[n]-1,v=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*hi-1),_=s/v,m=isFinite(s)?1+Math.floor(u*_):hi;m>hi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${hi}`);const p=[];let k=0;for(let N=0;N<hi;++N){const R=N/_,M=Math.exp(-R*R/2);p.push(M),N===0?k+=M:N<m&&(k+=2*M)}for(let N=0;N<p.length;N++)p[N]=p[N]/k;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:y}=this;h.dTheta.value=v,h.mipInt.value=y-n;const g=this._sizeLods[r],A=3*g*(r>y-Zi?r-y+Zi:0),T=4*(this._cubeSize-g);xs(t,A,T,3*g,2*g),c.setRenderTarget(t),c.render(d,La)}}function pv(i){const e=[],t=[],n=[];let r=i;const s=i-Zi+1+Mc.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let c=1/o;a>i-Zi?c=Mc[a-i+Zi-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),u=-l,d=1+l,h=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,v=6,_=3,m=2,p=1,k=new Float32Array(_*v*f),y=new Float32Array(m*v*f),g=new Float32Array(p*v*f);for(let T=0;T<f;T++){const N=T%3*2/3-1,R=T>2?0:-1,M=[N,R,0,N+2/3,R,0,N+2/3,R+1,0,N,R,0,N+2/3,R+1,0,N,R+1,0];k.set(M,_*v*T),y.set(h,m*v*T);const x=[T,T,T,T,T,T];g.set(x,p*v*T)}const A=new Jt;A.setAttribute("position",new yn(k,_)),A.setAttribute("uv",new yn(y,m)),A.setAttribute("faceIndex",new yn(g,p)),e.push(A),r>Zi&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Sc(i,e,t){const n=new En(i,e,t);return n.texture.mapping=Ys,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xs(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function mv(i,e,t){const n=new Float32Array(hi),r=new D(0,1,0);return new Ft({name:"SphericalGaussianBlur",defines:{n:hi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:bl(),fragmentShader:`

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
		`,blending:Tt,depthTest:!1,depthWrite:!1})}function wc(){return new Ft({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bl(),fragmentShader:`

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
		`,blending:Tt,depthTest:!1,depthWrite:!1})}function Tc(){return new Ft({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Tt,depthTest:!1,depthWrite:!1})}function bl(){return`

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
	`}function vv(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===no||c===io,u=c===or||c===lr;if(l||u){let d=e.get(o);const h=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new Uo(i)),d=l?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const f=o.image;return l&&f&&f.height>0||u&&f&&r(f)?(t===null&&(t=new Uo(i)),d=l?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",s),d.texture):null}}}return o}function r(o){let c=0;const l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function s(o){const c=o.target;c.removeEventListener("dispose",s);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function _v(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&Wi("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function gv(i,e,t,n){const r={},s=new WeakMap;function a(d){const h=d.target;h.index!==null&&e.remove(h.index);for(const v in h.attributes)e.remove(h.attributes[v]);h.removeEventListener("dispose",a),delete r[h.id];const f=s.get(h);f&&(e.remove(f),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return r[h.id]===!0||(h.addEventListener("dispose",a),r[h.id]=!0,t.memory.geometries++),h}function c(d){const h=d.attributes;for(const f in h)e.update(h[f],i.ARRAY_BUFFER)}function l(d){const h=[],f=d.index,v=d.attributes.position;let _=0;if(f!==null){const k=f.array;_=f.version;for(let y=0,g=k.length;y<g;y+=3){const A=k[y+0],T=k[y+1],N=k[y+2];h.push(A,T,T,N,N,A)}}else if(v!==void 0){const k=v.array;_=v.version;for(let y=0,g=k.length/3-1;y<g;y+=3){const A=y+0,T=y+1,N=y+2;h.push(A,T,T,N,N,A)}}else return;const m=new(Fu(h)?Hu:Vu)(h,1);m.version=_;const p=s.get(d);p&&e.remove(p),s.set(d,m)}function u(d){const h=s.get(d);if(h){const f=d.index;f!==null&&h.version<f.version&&l(d)}else l(d);return s.get(d)}return{get:o,update:c,getWireframeAttribute:u}}function xv(i,e,t){let n;function r(h){n=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function c(h,f){i.drawElements(n,f,s,h*a),t.update(f,n,1)}function l(h,f,v){v!==0&&(i.drawElementsInstanced(n,f,s,h*a,v),t.update(f,n,v))}function u(h,f,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,h,0,v);let m=0;for(let p=0;p<v;p++)m+=f[p];t.update(m,n,1)}function d(h,f,v,_){if(v===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)l(h[p]/a,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,h,0,_,0,v);let p=0;for(let k=0;k<v;k++)p+=f[k]*_[k];t.update(p,n,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function yv(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function bv(i,e,t){const n=new WeakMap,r=new ot;function s(a,o,c){const l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let h=n.get(o);if(h===void 0||h.count!==d){let M=function(){N.dispose(),n.delete(o),o.removeEventListener("dispose",M)};h!==void 0&&h.texture.dispose();const f=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],k=o.morphAttributes.color||[];let y=0;f===!0&&(y=1),v===!0&&(y=2),_===!0&&(y=3);let g=o.attributes.position.count*y,A=1;g>e.maxTextureSize&&(A=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);const T=new Float32Array(g*A*4*d),N=new Uu(T,g,A,d);N.type=Fn,N.needsUpdate=!0;const R=y*4;for(let x=0;x<d;x++){const P=m[x],U=p[x],I=k[x],V=g*A*4*x;for(let q=0;q<P.count;q++){const H=q*R;f===!0&&(r.fromBufferAttribute(P,q),T[V+H+0]=r.x,T[V+H+1]=r.y,T[V+H+2]=r.z,T[V+H+3]=0),v===!0&&(r.fromBufferAttribute(U,q),T[V+H+4]=r.x,T[V+H+5]=r.y,T[V+H+6]=r.z,T[V+H+7]=0),_===!0&&(r.fromBufferAttribute(I,q),T[V+H+8]=r.x,T[V+H+9]=r.y,T[V+H+10]=r.z,T[V+H+11]=I.itemSize===4?r.w:1)}}h={count:d,texture:N,size:new te(g,A)},n.set(o,h),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];const v=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function Mv(i,e,t,n){let r=new WeakMap;function s(c){const l=n.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==l&&(e.update(d),r.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;r.get(h)!==l&&(h.update(),r.set(h,l))}return d}function a(){r=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:a}}const rd=new Ht,Pc=new dl(1,1),sd=new Uu,ad=new gf,od=new Wu,Ac=[],Nc=[],Rc=new Float32Array(16),Dc=new Float32Array(9),Cc=new Float32Array(4);function pr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=Ac[r];if(s===void 0&&(s=new Float32Array(r),Ac[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Et(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Js(i,e){let t=Nc[e];t===void 0&&(t=new Int32Array(e),Nc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ev(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function kv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2fv(this.addr,e),kt(t,e)}}function Sv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Et(t,e))return;i.uniform3fv(this.addr,e),kt(t,e)}}function wv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4fv(this.addr,e),kt(t,e)}}function Tv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Et(t,n))return;Cc.set(n),i.uniformMatrix2fv(this.addr,!1,Cc),kt(t,n)}}function Pv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Et(t,n))return;Dc.set(n),i.uniformMatrix3fv(this.addr,!1,Dc),kt(t,n)}}function Av(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Et(t,n))return;Rc.set(n),i.uniformMatrix4fv(this.addr,!1,Rc),kt(t,n)}}function Nv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Rv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2iv(this.addr,e),kt(t,e)}}function Dv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;i.uniform3iv(this.addr,e),kt(t,e)}}function Cv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4iv(this.addr,e),kt(t,e)}}function Lv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Fv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2uiv(this.addr,e),kt(t,e)}}function Iv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;i.uniform3uiv(this.addr,e),kt(t,e)}}function Uv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4uiv(this.addr,e),kt(t,e)}}function zv(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Pc.compareFunction=Lu,s=Pc):s=rd,t.setTexture2D(e||s,r)}function Ov(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||ad,r)}function Bv(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||od,r)}function Vv(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||sd,r)}function Hv(i){switch(i){case 5126:return Ev;case 35664:return kv;case 35665:return Sv;case 35666:return wv;case 35674:return Tv;case 35675:return Pv;case 35676:return Av;case 5124:case 35670:return Nv;case 35667:case 35671:return Rv;case 35668:case 35672:return Dv;case 35669:case 35673:return Cv;case 5125:return Lv;case 36294:return Fv;case 36295:return Iv;case 36296:return Uv;case 35678:case 36198:case 36298:case 36306:case 35682:return zv;case 35679:case 36299:case 36307:return Ov;case 35680:case 36300:case 36308:case 36293:return Bv;case 36289:case 36303:case 36311:case 36292:return Vv}}function Gv(i,e){i.uniform1fv(this.addr,e)}function jv(i,e){const t=pr(e,this.size,2);i.uniform2fv(this.addr,t)}function Wv(i,e){const t=pr(e,this.size,3);i.uniform3fv(this.addr,t)}function Xv(i,e){const t=pr(e,this.size,4);i.uniform4fv(this.addr,t)}function $v(i,e){const t=pr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function qv(i,e){const t=pr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Yv(i,e){const t=pr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Zv(i,e){i.uniform1iv(this.addr,e)}function Kv(i,e){i.uniform2iv(this.addr,e)}function Jv(i,e){i.uniform3iv(this.addr,e)}function Qv(i,e){i.uniform4iv(this.addr,e)}function e_(i,e){i.uniform1uiv(this.addr,e)}function t_(i,e){i.uniform2uiv(this.addr,e)}function n_(i,e){i.uniform3uiv(this.addr,e)}function i_(i,e){i.uniform4uiv(this.addr,e)}function r_(i,e,t){const n=this.cache,r=e.length,s=Js(t,r);Et(n,s)||(i.uniform1iv(this.addr,s),kt(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||rd,s[a])}function s_(i,e,t){const n=this.cache,r=e.length,s=Js(t,r);Et(n,s)||(i.uniform1iv(this.addr,s),kt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||ad,s[a])}function a_(i,e,t){const n=this.cache,r=e.length,s=Js(t,r);Et(n,s)||(i.uniform1iv(this.addr,s),kt(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||od,s[a])}function o_(i,e,t){const n=this.cache,r=e.length,s=Js(t,r);Et(n,s)||(i.uniform1iv(this.addr,s),kt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||sd,s[a])}function l_(i){switch(i){case 5126:return Gv;case 35664:return jv;case 35665:return Wv;case 35666:return Xv;case 35674:return $v;case 35675:return qv;case 35676:return Yv;case 5124:case 35670:return Zv;case 35667:case 35671:return Kv;case 35668:case 35672:return Jv;case 35669:case 35673:return Qv;case 5125:return e_;case 36294:return t_;case 36295:return n_;case 36296:return i_;case 35678:case 36198:case 36298:case 36306:case 35682:return r_;case 35679:case 36299:case 36307:return s_;case 35680:case 36300:case 36308:case 36293:return a_;case 36289:case 36303:case 36311:case 36292:return o_}}class c_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Hv(t.type)}}class u_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=l_(t.type)}}class d_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],n)}}}const Oa=/(\w+)(\])?(\[|\.)?/g;function Lc(i,e){i.seq.push(e),i.map[e.id]=e}function h_(i,e,t){const n=i.name,r=n.length;for(Oa.lastIndex=0;;){const s=Oa.exec(n),a=Oa.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){Lc(t,l===void 0?new c_(o,i,e):new u_(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new d_(o),Lc(t,d)),t=d}}}class Ls{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);h_(s,a,this)}}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&n.push(a)}return n}}function Fc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const f_=37297;let p_=0;function m_(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Ic=new Be;function v_(i){Ze._getMatrix(Ic,Ze.workingColorSpace,i);const e=`mat3( ${Ic.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(i)){case Us:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Uc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+m_(i.getShaderSource(e),a)}else return r}function __(i,e){const t=v_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function g_(i,e){let t;switch(e){case gu:t="Linear";break;case xu:t="Reinhard";break;case yu:t="Cineon";break;case bu:t="ACESFilmic";break;case Mu:t="AgX";break;case Qo:t="Neutral";break;case qh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ys=new D;function x_(){Ze.getLuminanceCoefficients(ys);const i=ys.x.toFixed(4),e=ys.y.toFixed(4),t=ys.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function y_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pr).join(`
`)}function b_(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function M_(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Pr(i){return i!==""}function zc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Oc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const E_=/^[ \t]*#include +<([\w\d./]+)>/gm;function zo(i){return i.replace(E_,S_)}const k_=new Map;function S_(i,e){let t=Ve[e];if(t===void 0){const n=k_.get(e);if(n!==void 0)t=Ve[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return zo(t)}const w_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bc(i){return i.replace(w_,T_)}function T_(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Vc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function P_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===pu?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===mu?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Dn&&(e="SHADOWMAP_TYPE_VSM"),e}function A_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case or:case lr:e="ENVMAP_TYPE_CUBE";break;case Ys:e="ENVMAP_TYPE_CUBE_UV";break}return e}function N_(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case lr:e="ENVMAP_MODE_REFRACTION";break}return e}function R_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case _u:e="ENVMAP_BLENDING_MULTIPLY";break;case Xh:e="ENVMAP_BLENDING_MIX";break;case $h:e="ENVMAP_BLENDING_ADD";break}return e}function D_(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function C_(i,e,t,n){const r=i.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=P_(t),l=A_(t),u=N_(t),d=R_(t),h=D_(t),f=y_(t),v=b_(s),_=r.createProgram();let m,p,k=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Pr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Pr).join(`
`),p.length>0&&(p+=`
`)):(m=[Vc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pr).join(`
`),p=[Vc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Kn?"#define TONE_MAPPING":"",t.toneMapping!==Kn?Ve.tonemapping_pars_fragment:"",t.toneMapping!==Kn?g_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,__("linearToOutputTexel",t.outputColorSpace),x_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pr).join(`
`)),a=zo(a),a=zc(a,t),a=Oc(a,t),o=zo(o),o=zc(o,t),o=Oc(o,t),a=Bc(a),o=Bc(o),t.isRawShaderMaterial!==!0&&(k=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===$l?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$l?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=k+m+a,g=k+p+o,A=Fc(r,r.VERTEX_SHADER,y),T=Fc(r,r.FRAGMENT_SHADER,g);r.attachShader(_,A),r.attachShader(_,T),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function N(P){if(i.debug.checkShaderErrors){const U=r.getProgramInfoLog(_).trim(),I=r.getShaderInfoLog(A).trim(),V=r.getShaderInfoLog(T).trim();let q=!0,H=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,A,T);else{const ee=Uc(r,A,"vertex"),G=Uc(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+U+`
`+ee+`
`+G)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(I===""||V==="")&&(H=!1);H&&(P.diagnostics={runnable:q,programLog:U,vertexShader:{log:I,prefix:m},fragmentShader:{log:V,prefix:p}})}r.deleteShader(A),r.deleteShader(T),R=new Ls(r,_),M=M_(r,_)}let R;this.getUniforms=function(){return R===void 0&&N(this),R};let M;this.getAttributes=function(){return M===void 0&&N(this),M};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=r.getProgramParameter(_,f_)),x},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=p_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=T,this}let L_=0;class F_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new I_(e),t.set(e,n)),n}}class I_{constructor(e){this.id=L_++,this.code=e,this.usedTimes=0}}function U_(i,e,t,n,r,s,a){const o=new Ou,c=new F_,l=new Set,u=[],d=r.logarithmicDepthBuffer,h=r.vertexTextures;let f=r.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,x,P,U,I){const V=U.fog,q=I.geometry,H=M.isMeshStandardMaterial?U.environment:null,ee=(M.isMeshStandardMaterial?t:e).get(M.envMap||H),G=ee&&ee.mapping===Ys?ee.image.height:null,ne=v[M.type];M.precision!==null&&(f=r.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const ue=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,me=ue!==void 0?ue.length:0;let Ce=0;q.morphAttributes.position!==void 0&&(Ce=1),q.morphAttributes.normal!==void 0&&(Ce=2),q.morphAttributes.color!==void 0&&(Ce=3);let Xe,$,re,xe;if(ne){const rt=_n[ne];Xe=rt.vertexShader,$=rt.fragmentShader}else Xe=M.vertexShader,$=M.fragmentShader,c.update(M),re=c.getVertexShaderID(M),xe=c.getFragmentShaderID(M);const se=i.getRenderTarget(),ke=i.state.buffers.depth.getReversed(),Pe=I.isInstancedMesh===!0,Te=I.isBatchedMesh===!0,je=!!M.map,Y=!!M.matcap,ae=!!ee,w=!!M.aoMap,Se=!!M.lightMap,J=!!M.bumpMap,_e=!!M.normalMap,oe=!!M.displacementMap,Ae=!!M.emissiveMap,he=!!M.metalnessMap,S=!!M.roughnessMap,b=M.anisotropy>0,z=M.clearcoat>0,W=M.dispersion>0,K=M.iridescence>0,X=M.sheen>0,Ee=M.transmission>0,le=b&&!!M.anisotropyMap,fe=z&&!!M.clearcoatMap,ze=z&&!!M.clearcoatNormalMap,Q=z&&!!M.clearcoatRoughnessMap,ye=K&&!!M.iridescenceMap,Re=K&&!!M.iridescenceThicknessMap,Le=X&&!!M.sheenColorMap,be=X&&!!M.sheenRoughnessMap,We=!!M.specularMap,Fe=!!M.specularColorMap,Ke=!!M.specularIntensityMap,C=Ee&&!!M.transmissionMap,ce=Ee&&!!M.thicknessMap,j=!!M.gradientMap,Z=!!M.alphaMap,ge=M.alphaTest>0,ve=!!M.alphaHash,Oe=!!M.extensions;let ft=Kn;M.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(ft=i.toneMapping);const Dt={shaderID:ne,shaderType:M.type,shaderName:M.name,vertexShader:Xe,fragmentShader:$,defines:M.defines,customVertexShaderID:re,customFragmentShaderID:xe,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Te,batchingColor:Te&&I._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&I.instanceColor!==null,instancingMorph:Pe&&I.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:se===null?i.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:cr,alphaToCoverage:!!M.alphaToCoverage,map:je,matcap:Y,envMap:ae,envMapMode:ae&&ee.mapping,envMapCubeUVHeight:G,aoMap:w,lightMap:Se,bumpMap:J,normalMap:_e,displacementMap:h&&oe,emissiveMap:Ae,normalMapObjectSpace:_e&&M.normalMapType===Jh,normalMapTangentSpace:_e&&M.normalMapType===al,metalnessMap:he,roughnessMap:S,anisotropy:b,anisotropyMap:le,clearcoat:z,clearcoatMap:fe,clearcoatNormalMap:ze,clearcoatRoughnessMap:Q,dispersion:W,iridescence:K,iridescenceMap:ye,iridescenceThicknessMap:Re,sheen:X,sheenColorMap:Le,sheenRoughnessMap:be,specularMap:We,specularColorMap:Fe,specularIntensityMap:Ke,transmission:Ee,transmissionMap:C,thicknessMap:ce,gradientMap:j,opaque:M.transparent===!1&&M.blending===er&&M.alphaToCoverage===!1,alphaMap:Z,alphaTest:ge,alphaHash:ve,combine:M.combine,mapUv:je&&_(M.map.channel),aoMapUv:w&&_(M.aoMap.channel),lightMapUv:Se&&_(M.lightMap.channel),bumpMapUv:J&&_(M.bumpMap.channel),normalMapUv:_e&&_(M.normalMap.channel),displacementMapUv:oe&&_(M.displacementMap.channel),emissiveMapUv:Ae&&_(M.emissiveMap.channel),metalnessMapUv:he&&_(M.metalnessMap.channel),roughnessMapUv:S&&_(M.roughnessMap.channel),anisotropyMapUv:le&&_(M.anisotropyMap.channel),clearcoatMapUv:fe&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:ze&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:be&&_(M.sheenRoughnessMap.channel),specularMapUv:We&&_(M.specularMap.channel),specularColorMapUv:Fe&&_(M.specularColorMap.channel),specularIntensityMapUv:Ke&&_(M.specularIntensityMap.channel),transmissionMapUv:C&&_(M.transmissionMap.channel),thicknessMapUv:ce&&_(M.thicknessMap.channel),alphaMapUv:Z&&_(M.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(_e||b),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!q.attributes.uv&&(je||Z),fog:!!V,useFog:M.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:ke,skinning:I.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:Ce,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ft,decodeVideoTexture:je&&M.map.isVideoTexture===!0&&Ze.getTransfer(M.map.colorSpace)===st,decodeVideoTextureEmissive:Ae&&M.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(M.emissiveMap.colorSpace)===st,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Cn,flipSided:M.side===Bt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Oe&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&M.extensions.multiDraw===!0||Te)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Dt.vertexUv1s=l.has(1),Dt.vertexUv2s=l.has(2),Dt.vertexUv3s=l.has(3),l.clear(),Dt}function p(M){const x=[];if(M.shaderID?x.push(M.shaderID):(x.push(M.customVertexShaderID),x.push(M.customFragmentShaderID)),M.defines!==void 0)for(const P in M.defines)x.push(P),x.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(k(x,M),y(x,M),x.push(i.outputColorSpace)),x.push(M.customProgramCacheKey),x.join()}function k(M,x){M.push(x.precision),M.push(x.outputColorSpace),M.push(x.envMapMode),M.push(x.envMapCubeUVHeight),M.push(x.mapUv),M.push(x.alphaMapUv),M.push(x.lightMapUv),M.push(x.aoMapUv),M.push(x.bumpMapUv),M.push(x.normalMapUv),M.push(x.displacementMapUv),M.push(x.emissiveMapUv),M.push(x.metalnessMapUv),M.push(x.roughnessMapUv),M.push(x.anisotropyMapUv),M.push(x.clearcoatMapUv),M.push(x.clearcoatNormalMapUv),M.push(x.clearcoatRoughnessMapUv),M.push(x.iridescenceMapUv),M.push(x.iridescenceThicknessMapUv),M.push(x.sheenColorMapUv),M.push(x.sheenRoughnessMapUv),M.push(x.specularMapUv),M.push(x.specularColorMapUv),M.push(x.specularIntensityMapUv),M.push(x.transmissionMapUv),M.push(x.thicknessMapUv),M.push(x.combine),M.push(x.fogExp2),M.push(x.sizeAttenuation),M.push(x.morphTargetsCount),M.push(x.morphAttributeCount),M.push(x.numDirLights),M.push(x.numPointLights),M.push(x.numSpotLights),M.push(x.numSpotLightMaps),M.push(x.numHemiLights),M.push(x.numRectAreaLights),M.push(x.numDirLightShadows),M.push(x.numPointLightShadows),M.push(x.numSpotLightShadows),M.push(x.numSpotLightShadowsWithMaps),M.push(x.numLightProbes),M.push(x.shadowMapType),M.push(x.toneMapping),M.push(x.numClippingPlanes),M.push(x.numClipIntersection),M.push(x.depthPacking)}function y(M,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),M.push(o.mask)}function g(M){const x=v[M.type];let P;if(x){const U=_n[x];P=Zn.clone(U.uniforms)}else P=M.uniforms;return P}function A(M,x){let P;for(let U=0,I=u.length;U<I;U++){const V=u[U];if(V.cacheKey===x){P=V,++P.usedTimes;break}}return P===void 0&&(P=new C_(i,x,M,s),u.push(P)),P}function T(M){if(--M.usedTimes===0){const x=u.indexOf(M);u[x]=u[u.length-1],u.pop(),M.destroy()}}function N(M){c.remove(M)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:g,acquireProgram:A,releaseProgram:T,releaseShaderCache:N,programs:u,dispose:R}}function z_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,c){i.get(a)[o]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function O_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Hc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Gc(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(d,h,f,v,_,m){let p=i[e];return p===void 0?(p={id:d.id,object:d,geometry:h,material:f,groupOrder:v,renderOrder:d.renderOrder,z:_,group:m},i[e]=p):(p.id=d.id,p.object=d,p.geometry=h,p.material=f,p.groupOrder=v,p.renderOrder=d.renderOrder,p.z=_,p.group=m),e++,p}function o(d,h,f,v,_,m){const p=a(d,h,f,v,_,m);f.transmission>0?n.push(p):f.transparent===!0?r.push(p):t.push(p)}function c(d,h,f,v,_,m){const p=a(d,h,f,v,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?r.unshift(p):t.unshift(p)}function l(d,h){t.length>1&&t.sort(d||O_),n.length>1&&n.sort(h||Hc),r.length>1&&r.sort(h||Hc)}function u(){for(let d=e,h=i.length;d<h;d++){const f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:c,finish:u,sort:l}}function B_(){let i=new WeakMap;function e(n,r){const s=i.get(n);let a;return s===void 0?(a=new Gc,i.set(n,[a])):r>=s.length?(a=new Gc,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function V_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Ge};break;case"SpotLight":t={position:new D,direction:new D,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function H_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let G_=0;function j_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function W_(i){const e=new V_,t=H_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);const r=new D,s=new lt,a=new lt;function o(l){let u=0,d=0,h=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,v=0,_=0,m=0,p=0,k=0,y=0,g=0,A=0,T=0,N=0;l.sort(j_);for(let M=0,x=l.length;M<x;M++){const P=l[M],U=P.color,I=P.intensity,V=P.distance,q=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=U.r*I,d+=U.g*I,h+=U.b*I;else if(P.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(P.sh.coefficients[H],I);N++}else if(P.isDirectionalLight){const H=e.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const ee=P.shadow,G=t.get(P);G.shadowIntensity=ee.intensity,G.shadowBias=ee.bias,G.shadowNormalBias=ee.normalBias,G.shadowRadius=ee.radius,G.shadowMapSize=ee.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=q,n.directionalShadowMatrix[f]=P.shadow.matrix,k++}n.directional[f]=H,f++}else if(P.isSpotLight){const H=e.get(P);H.position.setFromMatrixPosition(P.matrixWorld),H.color.copy(U).multiplyScalar(I),H.distance=V,H.coneCos=Math.cos(P.angle),H.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),H.decay=P.decay,n.spot[_]=H;const ee=P.shadow;if(P.map&&(n.spotLightMap[A]=P.map,A++,ee.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[_]=ee.matrix,P.castShadow){const G=t.get(P);G.shadowIntensity=ee.intensity,G.shadowBias=ee.bias,G.shadowNormalBias=ee.normalBias,G.shadowRadius=ee.radius,G.shadowMapSize=ee.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=q,g++}_++}else if(P.isRectAreaLight){const H=e.get(P);H.color.copy(U).multiplyScalar(I),H.halfWidth.set(P.width*.5,0,0),H.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=H,m++}else if(P.isPointLight){const H=e.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),H.distance=P.distance,H.decay=P.decay,P.castShadow){const ee=P.shadow,G=t.get(P);G.shadowIntensity=ee.intensity,G.shadowBias=ee.bias,G.shadowNormalBias=ee.normalBias,G.shadowRadius=ee.radius,G.shadowMapSize=ee.mapSize,G.shadowCameraNear=ee.camera.near,G.shadowCameraFar=ee.camera.far,n.pointShadow[v]=G,n.pointShadowMap[v]=q,n.pointShadowMatrix[v]=P.shadow.matrix,y++}n.point[v]=H,v++}else if(P.isHemisphereLight){const H=e.get(P);H.skyColor.copy(P.color).multiplyScalar(I),H.groundColor.copy(P.groundColor).multiplyScalar(I),n.hemi[p]=H,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=de.LTC_FLOAT_1,n.rectAreaLTC2=de.LTC_FLOAT_2):(n.rectAreaLTC1=de.LTC_HALF_1,n.rectAreaLTC2=de.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;const R=n.hash;(R.directionalLength!==f||R.pointLength!==v||R.spotLength!==_||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==k||R.numPointShadows!==y||R.numSpotShadows!==g||R.numSpotMaps!==A||R.numLightProbes!==N)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=v,n.hemi.length=p,n.directionalShadow.length=k,n.directionalShadowMap.length=k,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=g,n.spotShadowMap.length=g,n.directionalShadowMatrix.length=k,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=g+A-T,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=N,R.directionalLength=f,R.pointLength=v,R.spotLength=_,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=k,R.numPointShadows=y,R.numSpotShadows=g,R.numSpotMaps=A,R.numLightProbes=N,n.version=G_++)}function c(l,u){let d=0,h=0,f=0,v=0,_=0;const m=u.matrixWorldInverse;for(let p=0,k=l.length;p<k;p++){const y=l[p];if(y.isDirectionalLight){const g=n.directional[d];g.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(m),d++}else if(y.isSpotLight){const g=n.spot[f];g.position.setFromMatrixPosition(y.matrixWorld),g.position.applyMatrix4(m),g.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const g=n.rectArea[v];g.position.setFromMatrixPosition(y.matrixWorld),g.position.applyMatrix4(m),a.identity(),s.copy(y.matrixWorld),s.premultiply(m),a.extractRotation(s),g.halfWidth.set(y.width*.5,0,0),g.halfHeight.set(0,y.height*.5,0),g.halfWidth.applyMatrix4(a),g.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){const g=n.point[h];g.position.setFromMatrixPosition(y.matrixWorld),g.position.applyMatrix4(m),h++}else if(y.isHemisphereLight){const g=n.hemi[_];g.direction.setFromMatrixPosition(y.matrixWorld),g.direction.transformDirection(m),_++}}}return{setup:o,setupView:c,state:n}}function jc(i){const e=new W_(i),t=[],n=[];function r(u){l.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function X_(i){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new jc(i),e.set(r,[o])):s>=a.length?(o=new jc(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const $_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,q_=`uniform sampler2D shadow_pass;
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
}`;function Y_(i,e,t){let n=new ul;const r=new te,s=new te,a=new ot,o=new vp({depthPacking:Kh}),c=new _p,l={},u=t.maxTextureSize,d={[Qn]:Bt,[Bt]:Qn,[Cn]:Cn},h=new Ft({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:$_,fragmentShader:q_}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const v=new Jt;v.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ct(v,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pu;let p=this.type;this.render=function(T,N,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const M=i.getRenderTarget(),x=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Tt),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const I=p!==Dn&&this.type===Dn,V=p===Dn&&this.type!==Dn;for(let q=0,H=T.length;q<H;q++){const ee=T[q],G=ee.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);const ne=G.getFrameExtents();if(r.multiply(ne),s.copy(G.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ne.x),r.x=s.x*ne.x,G.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ne.y),r.y=s.y*ne.y,G.mapSize.y=s.y)),G.map===null||I===!0||V===!0){const me=this.type!==Dn?{minFilter:Vt,magFilter:Vt}:{};G.map!==null&&G.map.dispose(),G.map=new En(r.x,r.y,me),G.map.texture.name=ee.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();const ue=G.getViewportCount();for(let me=0;me<ue;me++){const Ce=G.getViewport(me);a.set(s.x*Ce.x,s.y*Ce.y,s.x*Ce.z,s.y*Ce.w),U.viewport(a),G.updateMatrices(ee,me),n=G.getFrustum(),g(N,R,G.camera,ee,this.type)}G.isPointLightShadow!==!0&&this.type===Dn&&k(G,R),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,x,P)};function k(T,N){const R=e.update(_);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new En(r.x,r.y)),h.uniforms.shadow_pass.value=T.map.texture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(N,null,R,h,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(N,null,R,f,_,null)}function y(T,N,R,M){let x=null;const P=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)x=P;else if(x=R.isPointLight===!0?c:o,i.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0){const U=x.uuid,I=N.uuid;let V=l[U];V===void 0&&(V={},l[U]=V);let q=V[I];q===void 0&&(q=x.clone(),V[I]=q,N.addEventListener("dispose",A)),x=q}if(x.visible=N.visible,x.wireframe=N.wireframe,M===Dn?x.side=N.shadowSide!==null?N.shadowSide:N.side:x.side=N.shadowSide!==null?N.shadowSide:d[N.side],x.alphaMap=N.alphaMap,x.alphaTest=N.alphaTest,x.map=N.map,x.clipShadows=N.clipShadows,x.clippingPlanes=N.clippingPlanes,x.clipIntersection=N.clipIntersection,x.displacementMap=N.displacementMap,x.displacementScale=N.displacementScale,x.displacementBias=N.displacementBias,x.wireframeLinewidth=N.wireframeLinewidth,x.linewidth=N.linewidth,R.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const U=i.properties.get(x);U.light=R}return x}function g(T,N,R,M,x){if(T.visible===!1)return;if(T.layers.test(N.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&x===Dn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);const I=e.update(T),V=T.material;if(Array.isArray(V)){const q=I.groups;for(let H=0,ee=q.length;H<ee;H++){const G=q[H],ne=V[G.materialIndex];if(ne&&ne.visible){const ue=y(T,ne,M,x);T.onBeforeShadow(i,T,N,R,I,ue,G),i.renderBufferDirect(R,null,I,ue,T,G),T.onAfterShadow(i,T,N,R,I,ue,G)}}}else if(V.visible){const q=y(T,V,M,x);T.onBeforeShadow(i,T,N,R,I,q,null),i.renderBufferDirect(R,null,I,q,T,null),T.onAfterShadow(i,T,N,R,I,q,null)}}const U=T.children;for(let I=0,V=U.length;I<V;I++)g(U[I],N,R,M,x)}function A(T){T.target.removeEventListener("dispose",A);for(const R in l){const M=l[R],x=T.target.uuid;x in M&&(M[x].dispose(),delete M[x])}}}const Z_={[Ya]:Za,[Ka]:eo,[Ja]:to,[ar]:Qa,[Za]:Ya,[eo]:Ka,[to]:Ja,[Qa]:ar};function K_(i,e){function t(){let C=!1;const ce=new ot;let j=null;const Z=new ot(0,0,0,0);return{setMask:function(ge){j!==ge&&!C&&(i.colorMask(ge,ge,ge,ge),j=ge)},setLocked:function(ge){C=ge},setClear:function(ge,ve,Oe,ft,Dt){Dt===!0&&(ge*=ft,ve*=ft,Oe*=ft),ce.set(ge,ve,Oe,ft),Z.equals(ce)===!1&&(i.clearColor(ge,ve,Oe,ft),Z.copy(ce))},reset:function(){C=!1,j=null,Z.set(-1,0,0,0)}}}function n(){let C=!1,ce=!1,j=null,Z=null,ge=null;return{setReversed:function(ve){if(ce!==ve){const Oe=e.get("EXT_clip_control");ce?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT);const ft=ge;ge=null,this.setClear(ft)}ce=ve},getReversed:function(){return ce},setTest:function(ve){ve?se(i.DEPTH_TEST):ke(i.DEPTH_TEST)},setMask:function(ve){j!==ve&&!C&&(i.depthMask(ve),j=ve)},setFunc:function(ve){if(ce&&(ve=Z_[ve]),Z!==ve){switch(ve){case Ya:i.depthFunc(i.NEVER);break;case Za:i.depthFunc(i.ALWAYS);break;case Ka:i.depthFunc(i.LESS);break;case ar:i.depthFunc(i.LEQUAL);break;case Ja:i.depthFunc(i.EQUAL);break;case Qa:i.depthFunc(i.GEQUAL);break;case eo:i.depthFunc(i.GREATER);break;case to:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Z=ve}},setLocked:function(ve){C=ve},setClear:function(ve){ge!==ve&&(ce&&(ve=1-ve),i.clearDepth(ve),ge=ve)},reset:function(){C=!1,j=null,Z=null,ge=null,ce=!1}}}function r(){let C=!1,ce=null,j=null,Z=null,ge=null,ve=null,Oe=null,ft=null,Dt=null;return{setTest:function(rt){C||(rt?se(i.STENCIL_TEST):ke(i.STENCIL_TEST))},setMask:function(rt){ce!==rt&&!C&&(i.stencilMask(rt),ce=rt)},setFunc:function(rt,on,wn){(j!==rt||Z!==on||ge!==wn)&&(i.stencilFunc(rt,on,wn),j=rt,Z=on,ge=wn)},setOp:function(rt,on,wn){(ve!==rt||Oe!==on||ft!==wn)&&(i.stencilOp(rt,on,wn),ve=rt,Oe=on,ft=wn)},setLocked:function(rt){C=rt},setClear:function(rt){Dt!==rt&&(i.clearStencil(rt),Dt=rt)},reset:function(){C=!1,ce=null,j=null,Z=null,ge=null,ve=null,Oe=null,ft=null,Dt=null}}}const s=new t,a=new n,o=new r,c=new WeakMap,l=new WeakMap;let u={},d={},h=new WeakMap,f=[],v=null,_=!1,m=null,p=null,k=null,y=null,g=null,A=null,T=null,N=new Ge(0,0,0),R=0,M=!1,x=null,P=null,U=null,I=null,V=null;const q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,ee=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(G)[1]),H=ee>=1):G.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),H=ee>=2);let ne=null,ue={};const me=i.getParameter(i.SCISSOR_BOX),Ce=i.getParameter(i.VIEWPORT),Xe=new ot().fromArray(me),$=new ot().fromArray(Ce);function re(C,ce,j,Z){const ge=new Uint8Array(4),ve=i.createTexture();i.bindTexture(C,ve),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Oe=0;Oe<j;Oe++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(ce,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(ce+Oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return ve}const xe={};xe[i.TEXTURE_2D]=re(i.TEXTURE_2D,i.TEXTURE_2D,1),xe[i.TEXTURE_CUBE_MAP]=re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[i.TEXTURE_2D_ARRAY]=re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xe[i.TEXTURE_3D]=re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),se(i.DEPTH_TEST),a.setFunc(ar),J(!1),_e(Vl),se(i.CULL_FACE),w(Tt);function se(C){u[C]!==!0&&(i.enable(C),u[C]=!0)}function ke(C){u[C]!==!1&&(i.disable(C),u[C]=!1)}function Pe(C,ce){return d[C]!==ce?(i.bindFramebuffer(C,ce),d[C]=ce,C===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ce),C===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ce),!0):!1}function Te(C,ce){let j=f,Z=!1;if(C){j=h.get(ce),j===void 0&&(j=[],h.set(ce,j));const ge=C.textures;if(j.length!==ge.length||j[0]!==i.COLOR_ATTACHMENT0){for(let ve=0,Oe=ge.length;ve<Oe;ve++)j[ve]=i.COLOR_ATTACHMENT0+ve;j.length=ge.length,Z=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,Z=!0);Z&&i.drawBuffers(j)}function je(C){return v!==C?(i.useProgram(C),v=C,!0):!1}const Y={[hn]:i.FUNC_ADD,[Dh]:i.FUNC_SUBTRACT,[Ch]:i.FUNC_REVERSE_SUBTRACT};Y[Lh]=i.MIN,Y[Fh]=i.MAX;const ae={[wr]:i.ZERO,[Ih]:i.ONE,[Uh]:i.SRC_COLOR,[Wa]:i.SRC_ALPHA,[Vh]:i.SRC_ALPHA_SATURATE,[qa]:i.DST_COLOR,[$a]:i.DST_ALPHA,[zh]:i.ONE_MINUS_SRC_COLOR,[Xa]:i.ONE_MINUS_SRC_ALPHA,[Bh]:i.ONE_MINUS_DST_COLOR,[Oh]:i.ONE_MINUS_DST_ALPHA,[Hh]:i.CONSTANT_COLOR,[Gh]:i.ONE_MINUS_CONSTANT_COLOR,[jh]:i.CONSTANT_ALPHA,[Wh]:i.ONE_MINUS_CONSTANT_ALPHA};function w(C,ce,j,Z,ge,ve,Oe,ft,Dt,rt){if(C===Tt){_===!0&&(ke(i.BLEND),_=!1);return}if(_===!1&&(se(i.BLEND),_=!0),C!==vu){if(C!==m||rt!==M){if((p!==hn||g!==hn)&&(i.blendEquation(i.FUNC_ADD),p=hn,g=hn),rt)switch(C){case er:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hl:i.blendFunc(i.ONE,i.ONE);break;case Gl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}else switch(C){case er:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Gl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}k=null,y=null,A=null,T=null,N.set(0,0,0),R=0,m=C,M=rt}return}ge=ge||ce,ve=ve||j,Oe=Oe||Z,(ce!==p||ge!==g)&&(i.blendEquationSeparate(Y[ce],Y[ge]),p=ce,g=ge),(j!==k||Z!==y||ve!==A||Oe!==T)&&(i.blendFuncSeparate(ae[j],ae[Z],ae[ve],ae[Oe]),k=j,y=Z,A=ve,T=Oe),(ft.equals(N)===!1||Dt!==R)&&(i.blendColor(ft.r,ft.g,ft.b,Dt),N.copy(ft),R=Dt),m=C,M=!1}function Se(C,ce){C.side===Cn?ke(i.CULL_FACE):se(i.CULL_FACE);let j=C.side===Bt;ce&&(j=!j),J(j),C.blending===er&&C.transparent===!1?w(Tt):w(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),s.setMask(C.colorWrite);const Z=C.stencilWrite;o.setTest(Z),Z&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Ae(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?se(i.SAMPLE_ALPHA_TO_COVERAGE):ke(i.SAMPLE_ALPHA_TO_COVERAGE)}function J(C){x!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),x=C)}function _e(C){C!==Nh?(se(i.CULL_FACE),C!==P&&(C===Vl?i.cullFace(i.BACK):C===Rh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ke(i.CULL_FACE),P=C}function oe(C){C!==U&&(H&&i.lineWidth(C),U=C)}function Ae(C,ce,j){C?(se(i.POLYGON_OFFSET_FILL),(I!==ce||V!==j)&&(i.polygonOffset(ce,j),I=ce,V=j)):ke(i.POLYGON_OFFSET_FILL)}function he(C){C?se(i.SCISSOR_TEST):ke(i.SCISSOR_TEST)}function S(C){C===void 0&&(C=i.TEXTURE0+q-1),ne!==C&&(i.activeTexture(C),ne=C)}function b(C,ce,j){j===void 0&&(ne===null?j=i.TEXTURE0+q-1:j=ne);let Z=ue[j];Z===void 0&&(Z={type:void 0,texture:void 0},ue[j]=Z),(Z.type!==C||Z.texture!==ce)&&(ne!==j&&(i.activeTexture(j),ne=j),i.bindTexture(C,ce||xe[C]),Z.type=C,Z.texture=ce)}function z(){const C=ue[ne];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function W(){try{i.compressedTexImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function K(){try{i.compressedTexImage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function X(){try{i.texSubImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Ee(){try{i.texSubImage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function le(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function fe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function ze(){try{i.texStorage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Q(){try{i.texStorage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function ye(){try{i.texImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Re(){try{i.texImage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function Le(C){Xe.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),Xe.copy(C))}function be(C){$.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),$.copy(C))}function We(C,ce){let j=l.get(ce);j===void 0&&(j=new WeakMap,l.set(ce,j));let Z=j.get(C);Z===void 0&&(Z=i.getUniformBlockIndex(ce,C.name),j.set(C,Z))}function Fe(C,ce){const Z=l.get(ce).get(C);c.get(ce)!==Z&&(i.uniformBlockBinding(ce,Z,C.__bindingPointIndex),c.set(ce,Z))}function Ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ne=null,ue={},d={},h=new WeakMap,f=[],v=null,_=!1,m=null,p=null,k=null,y=null,g=null,A=null,T=null,N=new Ge(0,0,0),R=0,M=!1,x=null,P=null,U=null,I=null,V=null,Xe.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:se,disable:ke,bindFramebuffer:Pe,drawBuffers:Te,useProgram:je,setBlending:w,setMaterial:Se,setFlipSided:J,setCullFace:_e,setLineWidth:oe,setPolygonOffset:Ae,setScissorTest:he,activeTexture:S,bindTexture:b,unbindTexture:z,compressedTexImage2D:W,compressedTexImage3D:K,texImage2D:ye,texImage3D:Re,updateUBOMapping:We,uniformBlockBinding:Fe,texStorage2D:ze,texStorage3D:Q,texSubImage2D:X,texSubImage3D:Ee,compressedTexSubImage2D:le,compressedTexSubImage3D:fe,scissor:Le,viewport:be,reset:Ke}}function J_(i,e,t,n,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new te,u=new WeakMap;let d;const h=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(S,b){return f?new OffscreenCanvas(S,b):Os("canvas")}function _(S,b,z){let W=1;const K=he(S);if((K.width>z||K.height>z)&&(W=z/Math.max(K.width,K.height)),W<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){const X=Math.floor(W*K.width),Ee=Math.floor(W*K.height);d===void 0&&(d=v(X,Ee));const le=b?v(X,Ee):d;return le.width=X,le.height=Ee,le.getContext("2d").drawImage(S,0,0,X,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+X+"x"+Ee+")."),le}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),S;return S}function m(S){return S.generateMipmaps}function p(S){i.generateMipmap(S)}function k(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(S,b,z,W,K=!1){if(S!==null){if(i[S]!==void 0)return i[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let X=b;if(b===i.RED&&(z===i.FLOAT&&(X=i.R32F),z===i.HALF_FLOAT&&(X=i.R16F),z===i.UNSIGNED_BYTE&&(X=i.R8)),b===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(X=i.R8UI),z===i.UNSIGNED_SHORT&&(X=i.R16UI),z===i.UNSIGNED_INT&&(X=i.R32UI),z===i.BYTE&&(X=i.R8I),z===i.SHORT&&(X=i.R16I),z===i.INT&&(X=i.R32I)),b===i.RG&&(z===i.FLOAT&&(X=i.RG32F),z===i.HALF_FLOAT&&(X=i.RG16F),z===i.UNSIGNED_BYTE&&(X=i.RG8)),b===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(X=i.RG8UI),z===i.UNSIGNED_SHORT&&(X=i.RG16UI),z===i.UNSIGNED_INT&&(X=i.RG32UI),z===i.BYTE&&(X=i.RG8I),z===i.SHORT&&(X=i.RG16I),z===i.INT&&(X=i.RG32I)),b===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(X=i.RGB8UI),z===i.UNSIGNED_SHORT&&(X=i.RGB16UI),z===i.UNSIGNED_INT&&(X=i.RGB32UI),z===i.BYTE&&(X=i.RGB8I),z===i.SHORT&&(X=i.RGB16I),z===i.INT&&(X=i.RGB32I)),b===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),z===i.UNSIGNED_INT&&(X=i.RGBA32UI),z===i.BYTE&&(X=i.RGBA8I),z===i.SHORT&&(X=i.RGBA16I),z===i.INT&&(X=i.RGBA32I)),b===i.RGB&&z===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),b===i.RGBA){const Ee=K?Us:Ze.getTransfer(W);z===i.FLOAT&&(X=i.RGBA32F),z===i.HALF_FLOAT&&(X=i.RGBA16F),z===i.UNSIGNED_BYTE&&(X=Ee===st?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function g(S,b){let z;return S?b===null||b===Mi||b===Ei?z=i.DEPTH24_STENCIL8:b===Fn?z=i.DEPTH32F_STENCIL8:b===Ur&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Mi||b===Ei?z=i.DEPTH_COMPONENT24:b===Fn?z=i.DEPTH_COMPONENT32F:b===Ur&&(z=i.DEPTH_COMPONENT16),z}function A(S,b){return m(S)===!0||S.isFramebufferTexture&&S.minFilter!==Vt&&S.minFilter!==xn?Math.log2(Math.max(b.width,b.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?b.mipmaps.length:1}function T(S){const b=S.target;b.removeEventListener("dispose",T),R(b),b.isVideoTexture&&u.delete(b)}function N(S){const b=S.target;b.removeEventListener("dispose",N),x(b)}function R(S){const b=n.get(S);if(b.__webglInit===void 0)return;const z=S.source,W=h.get(z);if(W){const K=W[b.__cacheKey];K.usedTimes--,K.usedTimes===0&&M(S),Object.keys(W).length===0&&h.delete(z)}n.remove(S)}function M(S){const b=n.get(S);i.deleteTexture(b.__webglTexture);const z=S.source,W=h.get(z);delete W[b.__cacheKey],a.memory.textures--}function x(S){const b=n.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),n.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(b.__webglFramebuffer[W]))for(let K=0;K<b.__webglFramebuffer[W].length;K++)i.deleteFramebuffer(b.__webglFramebuffer[W][K]);else i.deleteFramebuffer(b.__webglFramebuffer[W]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[W])}else{if(Array.isArray(b.__webglFramebuffer))for(let W=0;W<b.__webglFramebuffer.length;W++)i.deleteFramebuffer(b.__webglFramebuffer[W]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let W=0;W<b.__webglColorRenderbuffer.length;W++)b.__webglColorRenderbuffer[W]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[W]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const z=S.textures;for(let W=0,K=z.length;W<K;W++){const X=n.get(z[W]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),a.memory.textures--),n.remove(z[W])}n.remove(S)}let P=0;function U(){P=0}function I(){const S=P;return S>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+r.maxTextures),P+=1,S}function V(S){const b=[];return b.push(S.wrapS),b.push(S.wrapT),b.push(S.wrapR||0),b.push(S.magFilter),b.push(S.minFilter),b.push(S.anisotropy),b.push(S.internalFormat),b.push(S.format),b.push(S.type),b.push(S.generateMipmaps),b.push(S.premultiplyAlpha),b.push(S.flipY),b.push(S.unpackAlignment),b.push(S.colorSpace),b.join()}function q(S,b){const z=n.get(S);if(S.isVideoTexture&&oe(S),S.isRenderTargetTexture===!1&&S.version>0&&z.__version!==S.version){const W=S.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(z,S,b);return}}t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+b)}function H(S,b){const z=n.get(S);if(S.version>0&&z.__version!==S.version){$(z,S,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+b)}function ee(S,b){const z=n.get(S);if(S.version>0&&z.__version!==S.version){$(z,S,b);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+b)}function G(S,b){const z=n.get(S);if(S.version>0&&z.__version!==S.version){re(z,S,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+b)}const ne={[bi]:i.REPEAT,[mi]:i.CLAMP_TO_EDGE,[ro]:i.MIRRORED_REPEAT},ue={[Vt]:i.NEAREST,[Yh]:i.NEAREST_MIPMAP_NEAREST,[Kr]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[oa]:i.LINEAR_MIPMAP_NEAREST,[vi]:i.LINEAR_MIPMAP_LINEAR},me={[Qh]:i.NEVER,[af]:i.ALWAYS,[ef]:i.LESS,[Lu]:i.LEQUAL,[tf]:i.EQUAL,[sf]:i.GEQUAL,[nf]:i.GREATER,[rf]:i.NOTEQUAL};function Ce(S,b){if(b.type===Fn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===xn||b.magFilter===oa||b.magFilter===Kr||b.magFilter===vi||b.minFilter===xn||b.minFilter===oa||b.minFilter===Kr||b.minFilter===vi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(S,i.TEXTURE_WRAP_S,ne[b.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,ne[b.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,ne[b.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,ue[b.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,ue[b.minFilter]),b.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,me[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Vt||b.minFilter!==Kr&&b.minFilter!==vi||b.type===Fn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(S,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Xe(S,b){let z=!1;S.__webglInit===void 0&&(S.__webglInit=!0,b.addEventListener("dispose",T));const W=b.source;let K=h.get(W);K===void 0&&(K={},h.set(W,K));const X=V(b);if(X!==S.__cacheKey){K[X]===void 0&&(K[X]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),K[X].usedTimes++;const Ee=K[S.__cacheKey];Ee!==void 0&&(K[S.__cacheKey].usedTimes--,Ee.usedTimes===0&&M(b)),S.__cacheKey=X,S.__webglTexture=K[X].texture}return z}function $(S,b,z){let W=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(W=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(W=i.TEXTURE_3D);const K=Xe(S,b),X=b.source;t.bindTexture(W,S.__webglTexture,i.TEXTURE0+z);const Ee=n.get(X);if(X.version!==Ee.__version||K===!0){t.activeTexture(i.TEXTURE0+z);const le=Ze.getPrimaries(Ze.workingColorSpace),fe=b.colorSpace===Yn?null:Ze.getPrimaries(b.colorSpace),ze=b.colorSpace===Yn||le===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);let Q=_(b.image,!1,r.maxTextureSize);Q=Ae(b,Q);const ye=s.convert(b.format,b.colorSpace),Re=s.convert(b.type);let Le=y(b.internalFormat,ye,Re,b.colorSpace,b.isVideoTexture);Ce(W,b);let be;const We=b.mipmaps,Fe=b.isVideoTexture!==!0,Ke=Ee.__version===void 0||K===!0,C=X.dataReady,ce=A(b,Q);if(b.isDepthTexture)Le=g(b.format===ki,b.type),Ke&&(Fe?t.texStorage2D(i.TEXTURE_2D,1,Le,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,Le,Q.width,Q.height,0,ye,Re,null));else if(b.isDataTexture)if(We.length>0){Fe&&Ke&&t.texStorage2D(i.TEXTURE_2D,ce,Le,We[0].width,We[0].height);for(let j=0,Z=We.length;j<Z;j++)be=We[j],Fe?C&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,be.width,be.height,ye,Re,be.data):t.texImage2D(i.TEXTURE_2D,j,Le,be.width,be.height,0,ye,Re,be.data);b.generateMipmaps=!1}else Fe?(Ke&&t.texStorage2D(i.TEXTURE_2D,ce,Le,Q.width,Q.height),C&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Q.width,Q.height,ye,Re,Q.data)):t.texImage2D(i.TEXTURE_2D,0,Le,Q.width,Q.height,0,ye,Re,Q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Fe&&Ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ce,Le,We[0].width,We[0].height,Q.depth);for(let j=0,Z=We.length;j<Z;j++)if(be=We[j],b.format!==sn)if(ye!==null)if(Fe){if(C)if(b.layerUpdates.size>0){const ge=bc(be.width,be.height,b.format,b.type);for(const ve of b.layerUpdates){const Oe=be.data.subarray(ve*ge/be.data.BYTES_PER_ELEMENT,(ve+1)*ge/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,ve,be.width,be.height,1,ye,Oe)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,be.width,be.height,Q.depth,ye,be.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,Le,be.width,be.height,Q.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?C&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,be.width,be.height,Q.depth,ye,Re,be.data):t.texImage3D(i.TEXTURE_2D_ARRAY,j,Le,be.width,be.height,Q.depth,0,ye,Re,be.data)}else{Fe&&Ke&&t.texStorage2D(i.TEXTURE_2D,ce,Le,We[0].width,We[0].height);for(let j=0,Z=We.length;j<Z;j++)be=We[j],b.format!==sn?ye!==null?Fe?C&&t.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,be.width,be.height,ye,be.data):t.compressedTexImage2D(i.TEXTURE_2D,j,Le,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?C&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,be.width,be.height,ye,Re,be.data):t.texImage2D(i.TEXTURE_2D,j,Le,be.width,be.height,0,ye,Re,be.data)}else if(b.isDataArrayTexture)if(Fe){if(Ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ce,Le,Q.width,Q.height,Q.depth),C)if(b.layerUpdates.size>0){const j=bc(Q.width,Q.height,b.format,b.type);for(const Z of b.layerUpdates){const ge=Q.data.subarray(Z*j/Q.data.BYTES_PER_ELEMENT,(Z+1)*j/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,Q.width,Q.height,1,ye,Re,ge)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ye,Re,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Le,Q.width,Q.height,Q.depth,0,ye,Re,Q.data);else if(b.isData3DTexture)Fe?(Ke&&t.texStorage3D(i.TEXTURE_3D,ce,Le,Q.width,Q.height,Q.depth),C&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ye,Re,Q.data)):t.texImage3D(i.TEXTURE_3D,0,Le,Q.width,Q.height,Q.depth,0,ye,Re,Q.data);else if(b.isFramebufferTexture){if(Ke)if(Fe)t.texStorage2D(i.TEXTURE_2D,ce,Le,Q.width,Q.height);else{let j=Q.width,Z=Q.height;for(let ge=0;ge<ce;ge++)t.texImage2D(i.TEXTURE_2D,ge,Le,j,Z,0,ye,Re,null),j>>=1,Z>>=1}}else if(We.length>0){if(Fe&&Ke){const j=he(We[0]);t.texStorage2D(i.TEXTURE_2D,ce,Le,j.width,j.height)}for(let j=0,Z=We.length;j<Z;j++)be=We[j],Fe?C&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,ye,Re,be):t.texImage2D(i.TEXTURE_2D,j,Le,ye,Re,be);b.generateMipmaps=!1}else if(Fe){if(Ke){const j=he(Q);t.texStorage2D(i.TEXTURE_2D,ce,Le,j.width,j.height)}C&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,Re,Q)}else t.texImage2D(i.TEXTURE_2D,0,Le,ye,Re,Q);m(b)&&p(W),Ee.__version=X.version,b.onUpdate&&b.onUpdate(b)}S.__version=b.version}function re(S,b,z){if(b.image.length!==6)return;const W=Xe(S,b),K=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+z);const X=n.get(K);if(K.version!==X.__version||W===!0){t.activeTexture(i.TEXTURE0+z);const Ee=Ze.getPrimaries(Ze.workingColorSpace),le=b.colorSpace===Yn?null:Ze.getPrimaries(b.colorSpace),fe=b.colorSpace===Yn||Ee===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);const ze=b.isCompressedTexture||b.image[0].isCompressedTexture,Q=b.image[0]&&b.image[0].isDataTexture,ye=[];for(let Z=0;Z<6;Z++)!ze&&!Q?ye[Z]=_(b.image[Z],!0,r.maxCubemapSize):ye[Z]=Q?b.image[Z].image:b.image[Z],ye[Z]=Ae(b,ye[Z]);const Re=ye[0],Le=s.convert(b.format,b.colorSpace),be=s.convert(b.type),We=y(b.internalFormat,Le,be,b.colorSpace),Fe=b.isVideoTexture!==!0,Ke=X.__version===void 0||W===!0,C=K.dataReady;let ce=A(b,Re);Ce(i.TEXTURE_CUBE_MAP,b);let j;if(ze){Fe&&Ke&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ce,We,Re.width,Re.height);for(let Z=0;Z<6;Z++){j=ye[Z].mipmaps;for(let ge=0;ge<j.length;ge++){const ve=j[ge];b.format!==sn?Le!==null?Fe?C&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ge,0,0,ve.width,ve.height,Le,ve.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ge,We,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?C&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ge,0,0,ve.width,ve.height,Le,be,ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ge,We,ve.width,ve.height,0,Le,be,ve.data)}}}else{if(j=b.mipmaps,Fe&&Ke){j.length>0&&ce++;const Z=he(ye[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ce,We,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(Q){Fe?C&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,ye[Z].width,ye[Z].height,Le,be,ye[Z].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,We,ye[Z].width,ye[Z].height,0,Le,be,ye[Z].data);for(let ge=0;ge<j.length;ge++){const Oe=j[ge].image[Z].image;Fe?C&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ge+1,0,0,Oe.width,Oe.height,Le,be,Oe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ge+1,We,Oe.width,Oe.height,0,Le,be,Oe.data)}}else{Fe?C&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Le,be,ye[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,We,Le,be,ye[Z]);for(let ge=0;ge<j.length;ge++){const ve=j[ge];Fe?C&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ge+1,0,0,Le,be,ve.image[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ge+1,We,Le,be,ve.image[Z])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),X.__version=K.version,b.onUpdate&&b.onUpdate(b)}S.__version=b.version}function xe(S,b,z,W,K,X){const Ee=s.convert(z.format,z.colorSpace),le=s.convert(z.type),fe=y(z.internalFormat,Ee,le,z.colorSpace),ze=n.get(b),Q=n.get(z);if(Q.__renderTarget=b,!ze.__hasExternalTextures){const ye=Math.max(1,b.width>>X),Re=Math.max(1,b.height>>X);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,X,fe,ye,Re,b.depth,0,Ee,le,null):t.texImage2D(K,X,fe,ye,Re,0,Ee,le,null)}t.bindFramebuffer(i.FRAMEBUFFER,S),_e(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,K,Q.__webglTexture,0,J(b)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,W,K,Q.__webglTexture,X),t.bindFramebuffer(i.FRAMEBUFFER,null)}function se(S,b,z){if(i.bindRenderbuffer(i.RENDERBUFFER,S),b.depthBuffer){const W=b.depthTexture,K=W&&W.isDepthTexture?W.type:null,X=g(b.stencilBuffer,K),Ee=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=J(b);_e(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le,X,b.width,b.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,le,X,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,X,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,S)}else{const W=b.textures;for(let K=0;K<W.length;K++){const X=W[K],Ee=s.convert(X.format,X.colorSpace),le=s.convert(X.type),fe=y(X.internalFormat,Ee,le,X.colorSpace),ze=J(b);z&&_e(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ze,fe,b.width,b.height):_e(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ze,fe,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,fe,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ke(S,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,S),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const W=n.get(b.depthTexture);W.__renderTarget=b,(!W.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),q(b.depthTexture,0);const K=W.__webglTexture,X=J(b);if(b.depthTexture.format===tr)_e(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(b.depthTexture.format===ki)_e(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Pe(S){const b=n.get(S),z=S.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==S.depthTexture){const W=S.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),W){const K=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,W.removeEventListener("dispose",K)};W.addEventListener("dispose",K),b.__depthDisposeCallback=K}b.__boundDepthTexture=W}if(S.depthTexture&&!b.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");ke(b.__webglFramebuffer,S)}else if(z){b.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[W]),b.__webglDepthbuffer[W]===void 0)b.__webglDepthbuffer[W]=i.createRenderbuffer(),se(b.__webglDepthbuffer[W],S,!1);else{const K=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=b.__webglDepthbuffer[W];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,X)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),se(b.__webglDepthbuffer,S,!1);else{const W=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,K)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Te(S,b,z){const W=n.get(S);b!==void 0&&xe(W.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Pe(S)}function je(S){const b=S.texture,z=n.get(S),W=n.get(b);S.addEventListener("dispose",N);const K=S.textures,X=S.isWebGLCubeRenderTarget===!0,Ee=K.length>1;if(Ee||(W.__webglTexture===void 0&&(W.__webglTexture=i.createTexture()),W.__version=b.version,a.memory.textures++),X){z.__webglFramebuffer=[];for(let le=0;le<6;le++)if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer[le]=[];for(let fe=0;fe<b.mipmaps.length;fe++)z.__webglFramebuffer[le][fe]=i.createFramebuffer()}else z.__webglFramebuffer[le]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer=[];for(let le=0;le<b.mipmaps.length;le++)z.__webglFramebuffer[le]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Ee)for(let le=0,fe=K.length;le<fe;le++){const ze=n.get(K[le]);ze.__webglTexture===void 0&&(ze.__webglTexture=i.createTexture(),a.memory.textures++)}if(S.samples>0&&_e(S)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let le=0;le<K.length;le++){const fe=K[le];z.__webglColorRenderbuffer[le]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[le]);const ze=s.convert(fe.format,fe.colorSpace),Q=s.convert(fe.type),ye=y(fe.internalFormat,ze,Q,fe.colorSpace,S.isXRRenderTarget===!0),Re=J(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,ye,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,z.__webglColorRenderbuffer[le])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),se(z.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture),Ce(i.TEXTURE_CUBE_MAP,b);for(let le=0;le<6;le++)if(b.mipmaps&&b.mipmaps.length>0)for(let fe=0;fe<b.mipmaps.length;fe++)xe(z.__webglFramebuffer[le][fe],S,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,fe);else xe(z.__webglFramebuffer[le],S,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);m(b)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let le=0,fe=K.length;le<fe;le++){const ze=K[le],Q=n.get(ze);t.bindTexture(i.TEXTURE_2D,Q.__webglTexture),Ce(i.TEXTURE_2D,ze),xe(z.__webglFramebuffer,S,ze,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,0),m(ze)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let le=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(le=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,W.__webglTexture),Ce(le,b),b.mipmaps&&b.mipmaps.length>0)for(let fe=0;fe<b.mipmaps.length;fe++)xe(z.__webglFramebuffer[fe],S,b,i.COLOR_ATTACHMENT0,le,fe);else xe(z.__webglFramebuffer,S,b,i.COLOR_ATTACHMENT0,le,0);m(b)&&p(le),t.unbindTexture()}S.depthBuffer&&Pe(S)}function Y(S){const b=S.textures;for(let z=0,W=b.length;z<W;z++){const K=b[z];if(m(K)){const X=k(S),Ee=n.get(K).__webglTexture;t.bindTexture(X,Ee),p(X),t.unbindTexture()}}}const ae=[],w=[];function Se(S){if(S.samples>0){if(_e(S)===!1){const b=S.textures,z=S.width,W=S.height;let K=i.COLOR_BUFFER_BIT;const X=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=n.get(S),le=b.length>1;if(le)for(let fe=0;fe<b.length;fe++)t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let fe=0;fe<b.length;fe++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),le){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[fe]);const ze=n.get(b[fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ze,0)}i.blitFramebuffer(0,0,z,W,0,0,z,W,K,i.NEAREST),c===!0&&(ae.length=0,w.length=0,ae.push(i.COLOR_ATTACHMENT0+fe),S.depthBuffer&&S.resolveDepthBuffer===!1&&(ae.push(X),w.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,w)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ae))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),le)for(let fe=0;fe<b.length;fe++){t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[fe]);const ze=n.get(b[fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,ze,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&c){const b=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function J(S){return Math.min(r.maxSamples,S.samples)}function _e(S){const b=n.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function oe(S){const b=a.render.frame;u.get(S)!==b&&(u.set(S,b),S.update())}function Ae(S,b){const z=S.colorSpace,W=S.format,K=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||z!==cr&&z!==Yn&&(Ze.getTransfer(z)===st?(W!==sn||K!==Mn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),b}function he(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(l.width=S.naturalWidth||S.width,l.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(l.width=S.displayWidth,l.height=S.displayHeight):(l.width=S.width,l.height=S.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=U,this.setTexture2D=q,this.setTexture2DArray=H,this.setTexture3D=ee,this.setTextureCube=G,this.rebindTextures=Te,this.setupRenderTarget=je,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=_e}function Q_(i,e){function t(n,r=Yn){let s;const a=Ze.getTransfer(r);if(n===Mn)return i.UNSIGNED_BYTE;if(n===tl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===nl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ku)return i.BYTE;if(n===Su)return i.SHORT;if(n===Ur)return i.UNSIGNED_SHORT;if(n===el)return i.INT;if(n===Mi)return i.UNSIGNED_INT;if(n===Fn)return i.FLOAT;if(n===ei)return i.HALF_FLOAT;if(n===Tu)return i.ALPHA;if(n===Pu)return i.RGB;if(n===sn)return i.RGBA;if(n===Au)return i.LUMINANCE;if(n===Nu)return i.LUMINANCE_ALPHA;if(n===tr)return i.DEPTH_COMPONENT;if(n===ki)return i.DEPTH_STENCIL;if(n===Ru)return i.RED;if(n===il)return i.RED_INTEGER;if(n===Du)return i.RG;if(n===rl)return i.RG_INTEGER;if(n===sl)return i.RGBA_INTEGER;if(n===Ps||n===As||n===Ns||n===Rs)if(a===st)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ps)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===As)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ns)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Rs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ps)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===As)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ns)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Rs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===so||n===ao||n===oo||n===lo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===so)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ao)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===oo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===lo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===co||n===uo||n===ho)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===co||n===uo)return a===st?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ho)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===fo||n===po||n===mo||n===vo||n===_o||n===go||n===xo||n===yo||n===bo||n===Mo||n===Eo||n===ko||n===So||n===wo)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===fo)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===po)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===mo)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vo)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_o)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===go)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xo)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yo)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bo)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mo)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Eo)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ko)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===So)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wo)return a===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ds||n===To||n===Po)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Ds)return a===st?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===To)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Po)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cu||n===Ao||n===No||n===Ro)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ds)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ao)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===No)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ro)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ei?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const eg={type:"move"};class Ba{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,v=.005;l.inputState.pinching&&h>f+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=f-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(eg)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Tr;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const tg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ng=`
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

}`;class ig{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const r=new Ht,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Ft({vertexShader:tg,fragmentShader:ng,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ct(new Ks(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class rg extends Pi{constructor(e,t){super();const n=this;let r=null,s=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,h=null,f=null,v=null;const _=new ig,m=t.getContextAttributes();let p=null,k=null;const y=[],g=[],A=new te;let T=null;const N=new Zt;N.viewport=new ot;const R=new Zt;R.viewport=new ot;const M=[N,R],x=new Ep;let P=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let re=y[$];return re===void 0&&(re=new Ba,y[$]=re),re.getTargetRaySpace()},this.getControllerGrip=function($){let re=y[$];return re===void 0&&(re=new Ba,y[$]=re),re.getGripSpace()},this.getHand=function($){let re=y[$];return re===void 0&&(re=new Ba,y[$]=re),re.getHandSpace()};function I($){const re=g.indexOf($.inputSource);if(re===-1)return;const xe=y[re];xe!==void 0&&(xe.update($.inputSource,$.frame,l||a),xe.dispatchEvent({type:$.type,data:$.inputSource}))}function V(){r.removeEventListener("select",I),r.removeEventListener("selectstart",I),r.removeEventListener("selectend",I),r.removeEventListener("squeeze",I),r.removeEventListener("squeezestart",I),r.removeEventListener("squeezeend",I),r.removeEventListener("end",V),r.removeEventListener("inputsourceschange",q);for(let $=0;$<y.length;$++){const re=g[$];re!==null&&(g[$]=null,y[$].disconnect(re))}P=null,U=null,_.reset(),e.setRenderTarget(p),f=null,h=null,d=null,r=null,k=null,Xe.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",I),r.addEventListener("selectstart",I),r.addEventListener("selectend",I),r.addEventListener("squeeze",I),r.addEventListener("squeezestart",I),r.addEventListener("squeezeend",I),r.addEventListener("end",V),r.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(A),r.renderState.layers===void 0){const re={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,re),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),k=new En(f.framebufferWidth,f.framebufferHeight,{format:sn,type:Mn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let re=null,xe=null,se=null;m.depth&&(se=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=m.stencil?ki:tr,xe=m.stencil?Ei:Mi);const ke={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:s};d=new XRWebGLBinding(r,t),h=d.createProjectionLayer(ke),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),k=new En(h.textureWidth,h.textureHeight,{format:sn,type:Mn,depthTexture:new dl(h.textureWidth,h.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}k.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),Xe.setContext(r),Xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function q($){for(let re=0;re<$.removed.length;re++){const xe=$.removed[re],se=g.indexOf(xe);se>=0&&(g[se]=null,y[se].disconnect(xe))}for(let re=0;re<$.added.length;re++){const xe=$.added[re];let se=g.indexOf(xe);if(se===-1){for(let Pe=0;Pe<y.length;Pe++)if(Pe>=g.length){g.push(xe),se=Pe;break}else if(g[Pe]===null){g[Pe]=xe,se=Pe;break}if(se===-1)break}const ke=y[se];ke&&ke.connect(xe)}}const H=new D,ee=new D;function G($,re,xe){H.setFromMatrixPosition(re.matrixWorld),ee.setFromMatrixPosition(xe.matrixWorld);const se=H.distanceTo(ee),ke=re.projectionMatrix.elements,Pe=xe.projectionMatrix.elements,Te=ke[14]/(ke[10]-1),je=ke[14]/(ke[10]+1),Y=(ke[9]+1)/ke[5],ae=(ke[9]-1)/ke[5],w=(ke[8]-1)/ke[0],Se=(Pe[8]+1)/Pe[0],J=Te*w,_e=Te*Se,oe=se/(-w+Se),Ae=oe*-w;if(re.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Ae),$.translateZ(oe),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),ke[10]===-1)$.projectionMatrix.copy(re.projectionMatrix),$.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{const he=Te+oe,S=je+oe,b=J-Ae,z=_e+(se-Ae),W=Y*je/S*he,K=ae*je/S*he;$.projectionMatrix.makePerspective(b,z,W,K,he,S),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function ne($,re){re===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(re.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let re=$.near,xe=$.far;_.texture!==null&&(_.depthNear>0&&(re=_.depthNear),_.depthFar>0&&(xe=_.depthFar)),x.near=R.near=N.near=re,x.far=R.far=N.far=xe,(P!==x.near||U!==x.far)&&(r.updateRenderState({depthNear:x.near,depthFar:x.far}),P=x.near,U=x.far),N.layers.mask=$.layers.mask|2,R.layers.mask=$.layers.mask|4,x.layers.mask=N.layers.mask|R.layers.mask;const se=$.parent,ke=x.cameras;ne(x,se);for(let Pe=0;Pe<ke.length;Pe++)ne(ke[Pe],se);ke.length===2?G(x,N,R):x.projectionMatrix.copy(N.projectionMatrix),ue($,x,se)};function ue($,re,xe){xe===null?$.matrix.copy(re.matrixWorld):($.matrix.copy(xe.matrixWorld),$.matrix.invert(),$.matrix.multiply(re.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(re.projectionMatrix),$.projectionMatrixInverse.copy(re.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Do*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function($){c=$,h!==null&&(h.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(x)};let me=null;function Ce($,re){if(u=re.getViewerPose(l||a),v=re,u!==null){const xe=u.views;f!==null&&(e.setRenderTargetFramebuffer(k,f.framebuffer),e.setRenderTarget(k));let se=!1;xe.length!==x.cameras.length&&(x.cameras.length=0,se=!0);for(let Pe=0;Pe<xe.length;Pe++){const Te=xe[Pe];let je=null;if(f!==null)je=f.getViewport(Te);else{const ae=d.getViewSubImage(h,Te);je=ae.viewport,Pe===0&&(e.setRenderTargetTextures(k,ae.colorTexture,h.ignoreDepthValues?void 0:ae.depthStencilTexture),e.setRenderTarget(k))}let Y=M[Pe];Y===void 0&&(Y=new Zt,Y.layers.enable(Pe),Y.viewport=new ot,M[Pe]=Y),Y.matrix.fromArray(Te.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(Te.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(je.x,je.y,je.width,je.height),Pe===0&&(x.matrix.copy(Y.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),se===!0&&x.cameras.push(Y)}const ke=r.enabledFeatures;if(ke&&ke.includes("depth-sensing")){const Pe=d.getDepthInformation(xe[0]);Pe&&Pe.isValid&&Pe.texture&&_.init(e,Pe,r.renderState)}}for(let xe=0;xe<y.length;xe++){const se=g[xe],ke=y[xe];se!==null&&ke!==void 0&&ke.update(se,re,l||a)}me&&me($,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),v=null}const Xe=new id;Xe.setAnimationLoop(Ce),this.setAnimationLoop=function($){me=$},this.dispose=function(){}}}const ui=new kn,sg=new lt;function ag(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Gu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,k,y,g){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),d(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,g)):p.isMeshMatcapMaterial?(s(m,p),v(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,k,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Bt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Bt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const k=e.get(p),y=k.envMap,g=k.envMapRotation;y&&(m.envMap.value=y,ui.copy(g),ui.x*=-1,ui.y*=-1,ui.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ui.y*=-1,ui.z*=-1),m.envMapRotation.value.setFromMatrix4(sg.makeRotationFromEuler(ui)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,k,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*k,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,k){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Bt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=k.texture,m.transmissionSamplerSize.value.set(k.width,k.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const k=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(k.matrixWorld),m.nearDistance.value=k.shadow.camera.near,m.farDistance.value=k.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function og(i,e,t,n){let r={},s={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(k,y){const g=y.program;n.uniformBlockBinding(k,g)}function l(k,y){let g=r[k.id];g===void 0&&(v(k),g=u(k),r[k.id]=g,k.addEventListener("dispose",m));const A=y.program;n.updateUBOMapping(k,A);const T=e.render.frame;s[k.id]!==T&&(h(k),s[k.id]=T)}function u(k){const y=d();k.__bindingPointIndex=y;const g=i.createBuffer(),A=k.__size,T=k.usage;return i.bindBuffer(i.UNIFORM_BUFFER,g),i.bufferData(i.UNIFORM_BUFFER,A,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,g),g}function d(){for(let k=0;k<o;k++)if(a.indexOf(k)===-1)return a.push(k),k;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(k){const y=r[k.id],g=k.uniforms,A=k.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let T=0,N=g.length;T<N;T++){const R=Array.isArray(g[T])?g[T]:[g[T]];for(let M=0,x=R.length;M<x;M++){const P=R[M];if(f(P,T,M,A)===!0){const U=P.__offset,I=Array.isArray(P.value)?P.value:[P.value];let V=0;for(let q=0;q<I.length;q++){const H=I[q],ee=_(H);typeof H=="number"||typeof H=="boolean"?(P.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,U+V,P.__data)):H.isMatrix3?(P.__data[0]=H.elements[0],P.__data[1]=H.elements[1],P.__data[2]=H.elements[2],P.__data[3]=0,P.__data[4]=H.elements[3],P.__data[5]=H.elements[4],P.__data[6]=H.elements[5],P.__data[7]=0,P.__data[8]=H.elements[6],P.__data[9]=H.elements[7],P.__data[10]=H.elements[8],P.__data[11]=0):(H.toArray(P.__data,V),V+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(k,y,g,A){const T=k.value,N=y+"_"+g;if(A[N]===void 0)return typeof T=="number"||typeof T=="boolean"?A[N]=T:A[N]=T.clone(),!0;{const R=A[N];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return A[N]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function v(k){const y=k.uniforms;let g=0;const A=16;for(let N=0,R=y.length;N<R;N++){const M=Array.isArray(y[N])?y[N]:[y[N]];for(let x=0,P=M.length;x<P;x++){const U=M[x],I=Array.isArray(U.value)?U.value:[U.value];for(let V=0,q=I.length;V<q;V++){const H=I[V],ee=_(H),G=g%A,ne=G%ee.boundary,ue=G+ne;g+=ne,ue!==0&&A-ue<ee.storage&&(g+=A-ue),U.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=g,g+=ee.storage}}}const T=g%A;return T>0&&(g+=A-T),k.__size=g,k.__cache={},this}function _(k){const y={boundary:0,storage:0};return typeof k=="number"||typeof k=="boolean"?(y.boundary=4,y.storage=4):k.isVector2?(y.boundary=8,y.storage=8):k.isVector3||k.isColor?(y.boundary=16,y.storage=12):k.isVector4?(y.boundary=16,y.storage=16):k.isMatrix3?(y.boundary=48,y.storage=48):k.isMatrix4?(y.boundary=64,y.storage=64):k.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",k),y}function m(k){const y=k.target;y.removeEventListener("dispose",m);const g=a.indexOf(y.__bindingPointIndex);a.splice(g,1),i.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function p(){for(const k in r)i.deleteBuffer(r[k]);a=[],r={},s={}}return{bind:c,update:l,dispose:p}}class lg{constructor(e={}){const{canvas:t=cf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const v=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const k=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=rn,this.toneMapping=Kn,this.toneMappingExposure=1;const g=this;let A=!1,T=0,N=0,R=null,M=-1,x=null;const P=new ot,U=new ot;let I=null;const V=new Ge(0);let q=0,H=t.width,ee=t.height,G=1,ne=null,ue=null;const me=new ot(0,0,H,ee),Ce=new ot(0,0,H,ee);let Xe=!1;const $=new ul;let re=!1,xe=!1;const se=new lt,ke=new lt,Pe=new D,Te=new ot,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Y=!1;function ae(){return R===null?G:1}let w=n;function Se(E,L){return t.getContext(E,L)}try{const E={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Jo}`),t.addEventListener("webglcontextlost",Z,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",ve,!1),w===null){const L="webgl2";if(w=Se(L,E),w===null)throw Se(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let J,_e,oe,Ae,he,S,b,z,W,K,X,Ee,le,fe,ze,Q,ye,Re,Le,be,We,Fe,Ke,C;function ce(){J=new _v(w),J.init(),Fe=new Q_(w,J),_e=new dv(w,J,e,Fe),oe=new K_(w,J),_e.reverseDepthBuffer&&h&&oe.buffers.depth.setReversed(!0),Ae=new yv(w),he=new z_,S=new J_(w,J,oe,he,_e,Fe,Ae),b=new fv(g),z=new vv(g),W=new Tp(w),Ke=new cv(w,W),K=new gv(w,W,Ae,Ke),X=new Mv(w,K,W,Ae),Le=new bv(w,_e,S),Q=new hv(he),Ee=new U_(g,b,z,J,_e,Ke,Q),le=new ag(g,he),fe=new B_,ze=new X_(J),Re=new lv(g,b,z,oe,X,f,c),ye=new Y_(g,X,_e),C=new og(w,Ae,_e,oe),be=new uv(w,J,Ae),We=new xv(w,J,Ae),Ae.programs=Ee.programs,g.capabilities=_e,g.extensions=J,g.properties=he,g.renderLists=fe,g.shadowMap=ye,g.state=oe,g.info=Ae}ce();const j=new rg(g,w);this.xr=j,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){const E=J.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=J.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(E){E!==void 0&&(G=E,this.setSize(H,ee,!1))},this.getSize=function(E){return E.set(H,ee)},this.setSize=function(E,L,O=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=E,ee=L,t.width=Math.floor(E*G),t.height=Math.floor(L*G),O===!0&&(t.style.width=E+"px",t.style.height=L+"px"),this.setViewport(0,0,E,L)},this.getDrawingBufferSize=function(E){return E.set(H*G,ee*G).floor()},this.setDrawingBufferSize=function(E,L,O){H=E,ee=L,G=O,t.width=Math.floor(E*O),t.height=Math.floor(L*O),this.setViewport(0,0,E,L)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(me)},this.setViewport=function(E,L,O,B){E.isVector4?me.set(E.x,E.y,E.z,E.w):me.set(E,L,O,B),oe.viewport(P.copy(me).multiplyScalar(G).round())},this.getScissor=function(E){return E.copy(Ce)},this.setScissor=function(E,L,O,B){E.isVector4?Ce.set(E.x,E.y,E.z,E.w):Ce.set(E,L,O,B),oe.scissor(U.copy(Ce).multiplyScalar(G).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(E){oe.setScissorTest(Xe=E)},this.setOpaqueSort=function(E){ne=E},this.setTransparentSort=function(E){ue=E},this.getClearColor=function(E){return E.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor.apply(Re,arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha.apply(Re,arguments)},this.clear=function(E=!0,L=!0,O=!0){let B=0;if(E){let F=!1;if(R!==null){const ie=R.texture.format;F=ie===sl||ie===rl||ie===il}if(F){const ie=R.texture.type,pe=ie===Mn||ie===Mi||ie===Ur||ie===Ei||ie===tl||ie===nl,Me=Re.getClearColor(),we=Re.getClearAlpha(),Ie=Me.r,Ue=Me.g,Ne=Me.b;pe?(v[0]=Ie,v[1]=Ue,v[2]=Ne,v[3]=we,w.clearBufferuiv(w.COLOR,0,v)):(_[0]=Ie,_[1]=Ue,_[2]=Ne,_[3]=we,w.clearBufferiv(w.COLOR,0,_))}else B|=w.COLOR_BUFFER_BIT}L&&(B|=w.DEPTH_BUFFER_BIT),O&&(B|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Z,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Re.dispose(),fe.dispose(),ze.dispose(),he.dispose(),b.dispose(),z.dispose(),X.dispose(),Ke.dispose(),C.dispose(),Ee.dispose(),j.dispose(),j.removeEventListener("sessionstart",Pl),j.removeEventListener("sessionend",Al),ii.stop()};function Z(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function ge(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const E=Ae.autoReset,L=ye.enabled,O=ye.autoUpdate,B=ye.needsUpdate,F=ye.type;ce(),Ae.autoReset=E,ye.enabled=L,ye.autoUpdate=O,ye.needsUpdate=B,ye.type=F}function ve(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Oe(E){const L=E.target;L.removeEventListener("dispose",Oe),ft(L)}function ft(E){Dt(E),he.remove(E)}function Dt(E){const L=he.get(E).programs;L!==void 0&&(L.forEach(function(O){Ee.releaseProgram(O)}),E.isShaderMaterial&&Ee.releaseShaderCache(E))}this.renderBufferDirect=function(E,L,O,B,F,ie){L===null&&(L=je);const pe=F.isMesh&&F.matrixWorld.determinant()<0,Me=Md(E,L,O,B,F);oe.setMaterial(B,pe);let we=O.index,Ie=1;if(B.wireframe===!0){if(we=K.getWireframeAttribute(O),we===void 0)return;Ie=2}const Ue=O.drawRange,Ne=O.attributes.position;let Ye=Ue.start*Ie,nt=(Ue.start+Ue.count)*Ie;ie!==null&&(Ye=Math.max(Ye,ie.start*Ie),nt=Math.min(nt,(ie.start+ie.count)*Ie)),we!==null?(Ye=Math.max(Ye,0),nt=Math.min(nt,we.count)):Ne!=null&&(Ye=Math.max(Ye,0),nt=Math.min(nt,Ne.count));const _t=nt-Ye;if(_t<0||_t===1/0)return;Ke.setup(F,B,Me,O,we);let pt,Je=be;if(we!==null&&(pt=W.get(we),Je=We,Je.setIndex(pt)),F.isMesh)B.wireframe===!0?(oe.setLineWidth(B.wireframeLinewidth*ae()),Je.setMode(w.LINES)):Je.setMode(w.TRIANGLES);else if(F.isLine){let De=B.linewidth;De===void 0&&(De=1),oe.setLineWidth(De*ae()),F.isLineSegments?Je.setMode(w.LINES):F.isLineLoop?Je.setMode(w.LINE_LOOP):Je.setMode(w.LINE_STRIP)}else F.isPoints?Je.setMode(w.POINTS):F.isSprite&&Je.setMode(w.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Je.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))Je.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const De=F._multiDrawStarts,wt=F._multiDrawCounts,it=F._multiDrawCount,ln=we?W.get(we).bytesPerElement:1,Ai=he.get(B).currentProgram.getUniforms();for(let $t=0;$t<it;$t++)Ai.setValue(w,"_gl_DrawID",$t),Je.render(De[$t]/ln,wt[$t])}else if(F.isInstancedMesh)Je.renderInstances(Ye,_t,F.count);else if(O.isInstancedBufferGeometry){const De=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,wt=Math.min(O.instanceCount,De);Je.renderInstances(Ye,_t,wt)}else Je.render(Ye,_t)};function rt(E,L,O){E.transparent===!0&&E.side===Cn&&E.forceSinglePass===!1?(E.side=Bt,E.needsUpdate=!0,$r(E,L,O),E.side=Qn,E.needsUpdate=!0,$r(E,L,O),E.side=Cn):$r(E,L,O)}this.compile=function(E,L,O=null){O===null&&(O=E),p=ze.get(O),p.init(L),y.push(p),O.traverseVisible(function(F){F.isLight&&F.layers.test(L.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),E!==O&&E.traverseVisible(function(F){F.isLight&&F.layers.test(L.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();const B=new Set;return E.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const ie=F.material;if(ie)if(Array.isArray(ie))for(let pe=0;pe<ie.length;pe++){const Me=ie[pe];rt(Me,O,F),B.add(Me)}else rt(ie,O,F),B.add(ie)}),y.pop(),p=null,B},this.compileAsync=function(E,L,O=null){const B=this.compile(E,L,O);return new Promise(F=>{function ie(){if(B.forEach(function(pe){he.get(pe).currentProgram.isReady()&&B.delete(pe)}),B.size===0){F(E);return}setTimeout(ie,10)}J.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let on=null;function wn(E){on&&on(E)}function Pl(){ii.stop()}function Al(){ii.start()}const ii=new id;ii.setAnimationLoop(wn),typeof self<"u"&&ii.setContext(self),this.setAnimationLoop=function(E){on=E,j.setAnimationLoop(E),E===null?ii.stop():ii.start()},j.addEventListener("sessionstart",Pl),j.addEventListener("sessionend",Al),this.render=function(E,L){if(L!==void 0&&L.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(L),L=j.getCamera()),E.isScene===!0&&E.onBeforeRender(g,E,L,R),p=ze.get(E,y.length),p.init(L),y.push(p),ke.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),$.setFromProjectionMatrix(ke),xe=this.localClippingEnabled,re=Q.init(this.clippingPlanes,xe),m=fe.get(E,k.length),m.init(),k.push(m),j.enabled===!0&&j.isPresenting===!0){const ie=g.xr.getDepthSensingMesh();ie!==null&&ta(ie,L,-1/0,g.sortObjects)}ta(E,L,0,g.sortObjects),m.finish(),g.sortObjects===!0&&m.sort(ne,ue),Y=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,Y&&Re.addToRenderList(m,E),this.info.render.frame++,re===!0&&Q.beginShadows();const O=p.state.shadowsArray;ye.render(O,E,L),re===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();const B=m.opaque,F=m.transmissive;if(p.setupLights(),L.isArrayCamera){const ie=L.cameras;if(F.length>0)for(let pe=0,Me=ie.length;pe<Me;pe++){const we=ie[pe];Rl(B,F,E,we)}Y&&Re.render(E);for(let pe=0,Me=ie.length;pe<Me;pe++){const we=ie[pe];Nl(m,E,we,we.viewport)}}else F.length>0&&Rl(B,F,E,L),Y&&Re.render(E),Nl(m,E,L);R!==null&&(S.updateMultisampleRenderTarget(R),S.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(g,E,L),Ke.resetDefaultState(),M=-1,x=null,y.pop(),y.length>0?(p=y[y.length-1],re===!0&&Q.setGlobalState(g.clippingPlanes,p.state.camera)):p=null,k.pop(),k.length>0?m=k[k.length-1]:m=null};function ta(E,L,O,B){if(E.visible===!1)return;if(E.layers.test(L.layers)){if(E.isGroup)O=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(L);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||$.intersectsSprite(E)){B&&Te.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ke);const pe=X.update(E),Me=E.material;Me.visible&&m.push(E,pe,Me,O,Te.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||$.intersectsObject(E))){const pe=X.update(E),Me=E.material;if(B&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Te.copy(E.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Te.copy(pe.boundingSphere.center)),Te.applyMatrix4(E.matrixWorld).applyMatrix4(ke)),Array.isArray(Me)){const we=pe.groups;for(let Ie=0,Ue=we.length;Ie<Ue;Ie++){const Ne=we[Ie],Ye=Me[Ne.materialIndex];Ye&&Ye.visible&&m.push(E,pe,Ye,O,Te.z,Ne)}}else Me.visible&&m.push(E,pe,Me,O,Te.z,null)}}const ie=E.children;for(let pe=0,Me=ie.length;pe<Me;pe++)ta(ie[pe],L,O,B)}function Nl(E,L,O,B){const F=E.opaque,ie=E.transmissive,pe=E.transparent;p.setupLightsView(O),re===!0&&Q.setGlobalState(g.clippingPlanes,O),B&&oe.viewport(P.copy(B)),F.length>0&&Xr(F,L,O),ie.length>0&&Xr(ie,L,O),pe.length>0&&Xr(pe,L,O),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function Rl(E,L,O,B){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[B.id]===void 0&&(p.state.transmissionRenderTarget[B.id]=new En(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?ei:Mn,minFilter:vi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ze.workingColorSpace}));const ie=p.state.transmissionRenderTarget[B.id],pe=B.viewport||P;ie.setSize(pe.z,pe.w);const Me=g.getRenderTarget();g.setRenderTarget(ie),g.getClearColor(V),q=g.getClearAlpha(),q<1&&g.setClearColor(16777215,.5),g.clear(),Y&&Re.render(O);const we=g.toneMapping;g.toneMapping=Kn;const Ie=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),p.setupLightsView(B),re===!0&&Q.setGlobalState(g.clippingPlanes,B),Xr(E,O,B),S.updateMultisampleRenderTarget(ie),S.updateRenderTargetMipmap(ie),J.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let Ne=0,Ye=L.length;Ne<Ye;Ne++){const nt=L[Ne],_t=nt.object,pt=nt.geometry,Je=nt.material,De=nt.group;if(Je.side===Cn&&_t.layers.test(B.layers)){const wt=Je.side;Je.side=Bt,Je.needsUpdate=!0,Dl(_t,O,B,pt,Je,De),Je.side=wt,Je.needsUpdate=!0,Ue=!0}}Ue===!0&&(S.updateMultisampleRenderTarget(ie),S.updateRenderTargetMipmap(ie))}g.setRenderTarget(Me),g.setClearColor(V,q),Ie!==void 0&&(B.viewport=Ie),g.toneMapping=we}function Xr(E,L,O){const B=L.isScene===!0?L.overrideMaterial:null;for(let F=0,ie=E.length;F<ie;F++){const pe=E[F],Me=pe.object,we=pe.geometry,Ie=B===null?pe.material:B,Ue=pe.group;Me.layers.test(O.layers)&&Dl(Me,L,O,we,Ie,Ue)}}function Dl(E,L,O,B,F,ie){E.onBeforeRender(g,L,O,B,F,ie),E.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),F.onBeforeRender(g,L,O,B,E,ie),F.transparent===!0&&F.side===Cn&&F.forceSinglePass===!1?(F.side=Bt,F.needsUpdate=!0,g.renderBufferDirect(O,L,B,F,E,ie),F.side=Qn,F.needsUpdate=!0,g.renderBufferDirect(O,L,B,F,E,ie),F.side=Cn):g.renderBufferDirect(O,L,B,F,E,ie),E.onAfterRender(g,L,O,B,F,ie)}function $r(E,L,O){L.isScene!==!0&&(L=je);const B=he.get(E),F=p.state.lights,ie=p.state.shadowsArray,pe=F.state.version,Me=Ee.getParameters(E,F.state,ie,L,O),we=Ee.getProgramCacheKey(Me);let Ie=B.programs;B.environment=E.isMeshStandardMaterial?L.environment:null,B.fog=L.fog,B.envMap=(E.isMeshStandardMaterial?z:b).get(E.envMap||B.environment),B.envMapRotation=B.environment!==null&&E.envMap===null?L.environmentRotation:E.envMapRotation,Ie===void 0&&(E.addEventListener("dispose",Oe),Ie=new Map,B.programs=Ie);let Ue=Ie.get(we);if(Ue!==void 0){if(B.currentProgram===Ue&&B.lightsStateVersion===pe)return Ll(E,Me),Ue}else Me.uniforms=Ee.getUniforms(E),E.onBeforeCompile(Me,g),Ue=Ee.acquireProgram(Me,we),Ie.set(we,Ue),B.uniforms=Me.uniforms;const Ne=B.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ne.clippingPlanes=Q.uniform),Ll(E,Me),B.needsLights=kd(E),B.lightsStateVersion=pe,B.needsLights&&(Ne.ambientLightColor.value=F.state.ambient,Ne.lightProbe.value=F.state.probe,Ne.directionalLights.value=F.state.directional,Ne.directionalLightShadows.value=F.state.directionalShadow,Ne.spotLights.value=F.state.spot,Ne.spotLightShadows.value=F.state.spotShadow,Ne.rectAreaLights.value=F.state.rectArea,Ne.ltc_1.value=F.state.rectAreaLTC1,Ne.ltc_2.value=F.state.rectAreaLTC2,Ne.pointLights.value=F.state.point,Ne.pointLightShadows.value=F.state.pointShadow,Ne.hemisphereLights.value=F.state.hemi,Ne.directionalShadowMap.value=F.state.directionalShadowMap,Ne.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ne.spotShadowMap.value=F.state.spotShadowMap,Ne.spotLightMatrix.value=F.state.spotLightMatrix,Ne.spotLightMap.value=F.state.spotLightMap,Ne.pointShadowMap.value=F.state.pointShadowMap,Ne.pointShadowMatrix.value=F.state.pointShadowMatrix),B.currentProgram=Ue,B.uniformsList=null,Ue}function Cl(E){if(E.uniformsList===null){const L=E.currentProgram.getUniforms();E.uniformsList=Ls.seqWithValue(L.seq,E.uniforms)}return E.uniformsList}function Ll(E,L){const O=he.get(E);O.outputColorSpace=L.outputColorSpace,O.batching=L.batching,O.batchingColor=L.batchingColor,O.instancing=L.instancing,O.instancingColor=L.instancingColor,O.instancingMorph=L.instancingMorph,O.skinning=L.skinning,O.morphTargets=L.morphTargets,O.morphNormals=L.morphNormals,O.morphColors=L.morphColors,O.morphTargetsCount=L.morphTargetsCount,O.numClippingPlanes=L.numClippingPlanes,O.numIntersection=L.numClipIntersection,O.vertexAlphas=L.vertexAlphas,O.vertexTangents=L.vertexTangents,O.toneMapping=L.toneMapping}function Md(E,L,O,B,F){L.isScene!==!0&&(L=je),S.resetTextureUnits();const ie=L.fog,pe=B.isMeshStandardMaterial?L.environment:null,Me=R===null?g.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:cr,we=(B.isMeshStandardMaterial?z:b).get(B.envMap||pe),Ie=B.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Ue=!!O.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Ne=!!O.morphAttributes.position,Ye=!!O.morphAttributes.normal,nt=!!O.morphAttributes.color;let _t=Kn;B.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(_t=g.toneMapping);const pt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Je=pt!==void 0?pt.length:0,De=he.get(B),wt=p.state.lights;if(re===!0&&(xe===!0||E!==x)){const Ut=E===x&&B.id===M;Q.setState(B,E,Ut)}let it=!1;B.version===De.__version?(De.needsLights&&De.lightsStateVersion!==wt.state.version||De.outputColorSpace!==Me||F.isBatchedMesh&&De.batching===!1||!F.isBatchedMesh&&De.batching===!0||F.isBatchedMesh&&De.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&De.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&De.instancing===!1||!F.isInstancedMesh&&De.instancing===!0||F.isSkinnedMesh&&De.skinning===!1||!F.isSkinnedMesh&&De.skinning===!0||F.isInstancedMesh&&De.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&De.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&De.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&De.instancingMorph===!1&&F.morphTexture!==null||De.envMap!==we||B.fog===!0&&De.fog!==ie||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==Q.numPlanes||De.numIntersection!==Q.numIntersection)||De.vertexAlphas!==Ie||De.vertexTangents!==Ue||De.morphTargets!==Ne||De.morphNormals!==Ye||De.morphColors!==nt||De.toneMapping!==_t||De.morphTargetsCount!==Je)&&(it=!0):(it=!0,De.__version=B.version);let ln=De.currentProgram;it===!0&&(ln=$r(B,L,F));let Ai=!1,$t=!1,vr=!1;const ut=ln.getUniforms(),Qt=De.uniforms;if(oe.useProgram(ln.program)&&(Ai=!0,$t=!0,vr=!0),B.id!==M&&(M=B.id,$t=!0),Ai||x!==E){oe.buffers.depth.getReversed()?(se.copy(E.projectionMatrix),df(se),hf(se),ut.setValue(w,"projectionMatrix",se)):ut.setValue(w,"projectionMatrix",E.projectionMatrix),ut.setValue(w,"viewMatrix",E.matrixWorldInverse);const Gt=ut.map.cameraPosition;Gt!==void 0&&Gt.setValue(w,Pe.setFromMatrixPosition(E.matrixWorld)),_e.logarithmicDepthBuffer&&ut.setValue(w,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&ut.setValue(w,"isOrthographic",E.isOrthographicCamera===!0),x!==E&&(x=E,$t=!0,vr=!0)}if(F.isSkinnedMesh){ut.setOptional(w,F,"bindMatrix"),ut.setOptional(w,F,"bindMatrixInverse");const Ut=F.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),ut.setValue(w,"boneTexture",Ut.boneTexture,S))}F.isBatchedMesh&&(ut.setOptional(w,F,"batchingTexture"),ut.setValue(w,"batchingTexture",F._matricesTexture,S),ut.setOptional(w,F,"batchingIdTexture"),ut.setValue(w,"batchingIdTexture",F._indirectTexture,S),ut.setOptional(w,F,"batchingColorTexture"),F._colorsTexture!==null&&ut.setValue(w,"batchingColorTexture",F._colorsTexture,S));const en=O.morphAttributes;if((en.position!==void 0||en.normal!==void 0||en.color!==void 0)&&Le.update(F,O,ln),($t||De.receiveShadow!==F.receiveShadow)&&(De.receiveShadow=F.receiveShadow,ut.setValue(w,"receiveShadow",F.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(Qt.envMap.value=we,Qt.flipEnvMap.value=we.isCubeTexture&&we.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&L.environment!==null&&(Qt.envMapIntensity.value=L.environmentIntensity),$t&&(ut.setValue(w,"toneMappingExposure",g.toneMappingExposure),De.needsLights&&Ed(Qt,vr),ie&&B.fog===!0&&le.refreshFogUniforms(Qt,ie),le.refreshMaterialUniforms(Qt,B,G,ee,p.state.transmissionRenderTarget[E.id]),Ls.upload(w,Cl(De),Qt,S)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Ls.upload(w,Cl(De),Qt,S),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&ut.setValue(w,"center",F.center),ut.setValue(w,"modelViewMatrix",F.modelViewMatrix),ut.setValue(w,"normalMatrix",F.normalMatrix),ut.setValue(w,"modelMatrix",F.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){const Ut=B.uniformsGroups;for(let Gt=0,na=Ut.length;Gt<na;Gt++){const ri=Ut[Gt];C.update(ri,ln),C.bind(ri,ln)}}return ln}function Ed(E,L){E.ambientLightColor.needsUpdate=L,E.lightProbe.needsUpdate=L,E.directionalLights.needsUpdate=L,E.directionalLightShadows.needsUpdate=L,E.pointLights.needsUpdate=L,E.pointLightShadows.needsUpdate=L,E.spotLights.needsUpdate=L,E.spotLightShadows.needsUpdate=L,E.rectAreaLights.needsUpdate=L,E.hemisphereLights.needsUpdate=L}function kd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,L,O){he.get(E.texture).__webglTexture=L,he.get(E.depthTexture).__webglTexture=O;const B=he.get(E);B.__hasExternalTextures=!0,B.__autoAllocateDepthBuffer=O===void 0,B.__autoAllocateDepthBuffer||J.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),B.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,L){const O=he.get(E);O.__webglFramebuffer=L,O.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(E,L=0,O=0){R=E,T=L,N=O;let B=!0,F=null,ie=!1,pe=!1;if(E){const we=he.get(E);if(we.__useDefaultFramebuffer!==void 0)oe.bindFramebuffer(w.FRAMEBUFFER,null),B=!1;else if(we.__webglFramebuffer===void 0)S.setupRenderTarget(E);else if(we.__hasExternalTextures)S.rebindTextures(E,he.get(E.texture).__webglTexture,he.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ne=E.depthTexture;if(we.__boundDepthTexture!==Ne){if(Ne!==null&&he.has(Ne)&&(E.width!==Ne.image.width||E.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");S.setupDepthRenderbuffer(E)}}const Ie=E.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(pe=!0);const Ue=he.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ue[L])?F=Ue[L][O]:F=Ue[L],ie=!0):E.samples>0&&S.useMultisampledRTT(E)===!1?F=he.get(E).__webglMultisampledFramebuffer:Array.isArray(Ue)?F=Ue[O]:F=Ue,P.copy(E.viewport),U.copy(E.scissor),I=E.scissorTest}else P.copy(me).multiplyScalar(G).floor(),U.copy(Ce).multiplyScalar(G).floor(),I=Xe;if(oe.bindFramebuffer(w.FRAMEBUFFER,F)&&B&&oe.drawBuffers(E,F),oe.viewport(P),oe.scissor(U),oe.setScissorTest(I),ie){const we=he.get(E.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+L,we.__webglTexture,O)}else if(pe){const we=he.get(E.texture),Ie=L||0;w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,we.__webglTexture,O||0,Ie)}M=-1},this.readRenderTargetPixels=function(E,L,O,B,F,ie,pe){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=he.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&pe!==void 0&&(Me=Me[pe]),Me){oe.bindFramebuffer(w.FRAMEBUFFER,Me);try{const we=E.texture,Ie=we.format,Ue=we.type;if(!_e.textureFormatReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!_e.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=E.width-B&&O>=0&&O<=E.height-F&&w.readPixels(L,O,B,F,Fe.convert(Ie),Fe.convert(Ue),ie)}finally{const we=R!==null?he.get(R).__webglFramebuffer:null;oe.bindFramebuffer(w.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(E,L,O,B,F,ie,pe){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=he.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&pe!==void 0&&(Me=Me[pe]),Me){const we=E.texture,Ie=we.format,Ue=we.type;if(!_e.textureFormatReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!_e.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(L>=0&&L<=E.width-B&&O>=0&&O<=E.height-F){oe.bindFramebuffer(w.FRAMEBUFFER,Me);const Ne=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,Ne),w.bufferData(w.PIXEL_PACK_BUFFER,ie.byteLength,w.STREAM_READ),w.readPixels(L,O,B,F,Fe.convert(Ie),Fe.convert(Ue),0);const Ye=R!==null?he.get(R).__webglFramebuffer:null;oe.bindFramebuffer(w.FRAMEBUFFER,Ye);const nt=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await uf(w,nt,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,Ne),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,ie),w.deleteBuffer(Ne),w.deleteSync(nt),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,L=null,O=0){E.isTexture!==!0&&(Wi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),L=arguments[0]||null,E=arguments[1]);const B=Math.pow(2,-O),F=Math.floor(E.image.width*B),ie=Math.floor(E.image.height*B),pe=L!==null?L.x:0,Me=L!==null?L.y:0;S.setTexture2D(E,0),w.copyTexSubImage2D(w.TEXTURE_2D,O,0,0,pe,Me,F,ie),oe.unbindTexture()};const Sd=w.createFramebuffer(),wd=w.createFramebuffer();this.copyTextureToTexture=function(E,L,O=null,B=null,F=0,ie=null){E.isTexture!==!0&&(Wi("WebGLRenderer: copyTextureToTexture function signature has changed."),B=arguments[0]||null,E=arguments[1],L=arguments[2],ie=arguments[3]||0,O=null),ie===null&&(F!==0?(Wi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ie=F,F=0):ie=0);let pe,Me,we,Ie,Ue,Ne,Ye,nt,_t;const pt=E.isCompressedTexture?E.mipmaps[ie]:E.image;if(O!==null)pe=O.max.x-O.min.x,Me=O.max.y-O.min.y,we=O.isBox3?O.max.z-O.min.z:1,Ie=O.min.x,Ue=O.min.y,Ne=O.isBox3?O.min.z:0;else{const en=Math.pow(2,-F);pe=Math.floor(pt.width*en),Me=Math.floor(pt.height*en),E.isDataArrayTexture?we=pt.depth:E.isData3DTexture?we=Math.floor(pt.depth*en):we=1,Ie=0,Ue=0,Ne=0}B!==null?(Ye=B.x,nt=B.y,_t=B.z):(Ye=0,nt=0,_t=0);const Je=Fe.convert(L.format),De=Fe.convert(L.type);let wt;L.isData3DTexture?(S.setTexture3D(L,0),wt=w.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(S.setTexture2DArray(L,0),wt=w.TEXTURE_2D_ARRAY):(S.setTexture2D(L,0),wt=w.TEXTURE_2D),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,L.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,L.unpackAlignment);const it=w.getParameter(w.UNPACK_ROW_LENGTH),ln=w.getParameter(w.UNPACK_IMAGE_HEIGHT),Ai=w.getParameter(w.UNPACK_SKIP_PIXELS),$t=w.getParameter(w.UNPACK_SKIP_ROWS),vr=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,pt.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,pt.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Ie),w.pixelStorei(w.UNPACK_SKIP_ROWS,Ue),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Ne);const ut=E.isDataArrayTexture||E.isData3DTexture,Qt=L.isDataArrayTexture||L.isData3DTexture;if(E.isDepthTexture){const en=he.get(E),Ut=he.get(L),Gt=he.get(en.__renderTarget),na=he.get(Ut.__renderTarget);oe.bindFramebuffer(w.READ_FRAMEBUFFER,Gt.__webglFramebuffer),oe.bindFramebuffer(w.DRAW_FRAMEBUFFER,na.__webglFramebuffer);for(let ri=0;ri<we;ri++)ut&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,he.get(E).__webglTexture,F,Ne+ri),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,he.get(L).__webglTexture,ie,_t+ri)),w.blitFramebuffer(Ie,Ue,pe,Me,Ye,nt,pe,Me,w.DEPTH_BUFFER_BIT,w.NEAREST);oe.bindFramebuffer(w.READ_FRAMEBUFFER,null),oe.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(F!==0||E.isRenderTargetTexture||he.has(E)){const en=he.get(E),Ut=he.get(L);oe.bindFramebuffer(w.READ_FRAMEBUFFER,Sd),oe.bindFramebuffer(w.DRAW_FRAMEBUFFER,wd);for(let Gt=0;Gt<we;Gt++)ut?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,en.__webglTexture,F,Ne+Gt):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,en.__webglTexture,F),Qt?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Ut.__webglTexture,ie,_t+Gt):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Ut.__webglTexture,ie),F!==0?w.blitFramebuffer(Ie,Ue,pe,Me,Ye,nt,pe,Me,w.COLOR_BUFFER_BIT,w.NEAREST):Qt?w.copyTexSubImage3D(wt,ie,Ye,nt,_t+Gt,Ie,Ue,pe,Me):w.copyTexSubImage2D(wt,ie,Ye,nt,Ie,Ue,pe,Me);oe.bindFramebuffer(w.READ_FRAMEBUFFER,null),oe.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else Qt?E.isDataTexture||E.isData3DTexture?w.texSubImage3D(wt,ie,Ye,nt,_t,pe,Me,we,Je,De,pt.data):L.isCompressedArrayTexture?w.compressedTexSubImage3D(wt,ie,Ye,nt,_t,pe,Me,we,Je,pt.data):w.texSubImage3D(wt,ie,Ye,nt,_t,pe,Me,we,Je,De,pt):E.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,ie,Ye,nt,pe,Me,Je,De,pt.data):E.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,ie,Ye,nt,pt.width,pt.height,Je,pt.data):w.texSubImage2D(w.TEXTURE_2D,ie,Ye,nt,pe,Me,Je,De,pt);w.pixelStorei(w.UNPACK_ROW_LENGTH,it),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,ln),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Ai),w.pixelStorei(w.UNPACK_SKIP_ROWS,$t),w.pixelStorei(w.UNPACK_SKIP_IMAGES,vr),ie===0&&L.generateMipmaps&&w.generateMipmap(wt),oe.unbindTexture()},this.copyTextureToTexture3D=function(E,L,O=null,B=null,F=0){return E.isTexture!==!0&&(Wi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),O=arguments[0]||null,B=arguments[1]||null,E=arguments[2],L=arguments[3],F=arguments[4]||0),Wi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,L,O,B,F)},this.initRenderTarget=function(E){he.get(E).__webglFramebuffer===void 0&&S.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?S.setTextureCube(E,0):E.isData3DTexture?S.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?S.setTexture2DArray(E,0):S.setTexture2D(E,0),oe.unbindTexture()},this.resetState=function(){T=0,N=0,R=null,oe.reset(),Ke.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}}const Wc=.25,Oo=1.35,tt=(i,e=.9,t=0)=>new Io({color:i,roughness:e,metalness:t}),Xc=i=>{const e=tt(i,1);return e.flatShading=!0,e},ld={board:tt(14936040),grass:tt(11121564),road:tt(8818580),walk:tt(13620179),mark:tt(15922163),neighbour:tt(14935266),wall:tt(15658732),plinth:tt(9212822),inner:tt(15987698),cap:tt(2372155),slab:tt(13947596),roof:tt(12040630),metal:tt(3884363,.5,.3),glass:tt(5005677,.08,.55),timber:tt(11110243,.75),oak:tt(13483170,.7),tile:tt(12832980,.6),screed:tt(13225163),door:tt(16447732,.6),soft:tt(9413547),white:tt(16250869,.6),stair:tt(12567491),asphalt:tt(10857648),stall:tt(12896715),ztp:tt(8825287),leaf:Xc(7767404),leaf2:Xc(8819835),trunk:tt(8088150),car1:tt(15330284,.35,.2),car2:tt(6255232,.35,.2),car3:tt(10700091,.35,.2),carglass:tt(2964034,.2,.3)};class Bs{constructor(){Qe(this,"buf",new Map)}box(e,t,n,r,s){if(t.u1-t.u0<.004||t.v1-t.v0<.004||r-n<.004)return;const a=this.buf.get(s)??{p:[],n:[]};this.buf.set(s,a);const o=[[t.u0,t.v0],[t.u1,t.v0],[t.u1,t.v1],[t.u0,t.v1]].map(([u,d])=>{const h=Pt(e,u,d);return[h.x,-h.y]}),c=(u,d,h,f,v,_)=>{a.p.push(u[0],h,u[1],d[0],h,d[1],d[0],f,d[1],u[0],h,u[1],d[0],f,d[1],u[0],f,u[1]);for(let m=0;m<6;m++)a.n.push(v,0,_)},l=[[e.uy,e.ux],[e.ux,-e.uy],[-e.uy,-e.ux],[-e.ux,e.uy]];for(let u=0;u<4;u++)c(o[u],o[(u+1)%4],n,r,l[u][0],l[u][1]);for(const[u,d]of[[r,1],[n,-1]]){const h=d>0?[0,1,2,0,2,3]:[0,2,1,0,3,2];for(const f of h)a.p.push(o[f][0],u,o[f][1]),a.n.push(0,d,0)}}into(e){for(const[t,{p:n,n:r}]of this.buf){const s=new Jt;s.setAttribute("position",new mt(n,3)),s.setAttribute("normal",new mt(r,3)),e.add(Vs(s,t))}}}function Vs(i,e){const t=new ct(i,ld[e]);return t.castShadow=t.receiveShadow=!0,t.name=e,t}function Ki(i,e,t,n,r=!1){const s=new Ju(i.map(c=>new te(c.x,c.y))),a=new _l(s,{depth:t-e,bevelEnabled:!1});a.rotateX(-Math.PI/2),a.translate(0,e,0);const o=Vs(a,n);return o.castShadow=r,o}const gi=i=>{const e=new Tr;return e.name=i,e},cg={bed:[.45,"soft"],wardrobe:[1.33,"white"],sofa:[.42,"soft"],tv:[.45,"oak"],desk:[.74,"oak"],table:[.74,"oak"],table2:[.74,"oak"],counter:[.9,"white"],counter2:[.9,"white"],tub:[.55,"white"],shower:[.05,"white"],wc:[.42,"white"],sink:[.85,"white"],washer:[.85,"white"]};function ug(i,e,t,n,r,s,a){const o=t.kind==="ext"?"wall":"inner",c=a?Oo:r,l=(f,v,_,m)=>{const p=Rr(t,f,v),k=Math.min(m,c);k<=_||(t.kind==="ext"&&s&&_<.3?(i.box(e,p,n+_,n+Math.min(.3,k),"plinth"),k>.3&&i.box(e,p,n+.3,n+k,o)):i.box(e,p,n+_,n+k,o),a&&k===c&&i.box(e,p,n+k,n+k+.012,"cap"))};for(const[f,v]of cu(t))l(f,v,0,r);const u=t.dir==="u"?e.D:e.L,d=t.c<u/2?-1:1,h=(f,v,_,m)=>{const p=t.c+d*t.t/2,k=p-d*_,y=p-d*m,g=Math.min(k,y),A=Math.max(k,y);return t.dir==="u"?{u0:f,u1:v,v0:g,v1:A}:{u0:g,u1:A,v0:f,v1:v}};for(const f of t.cuts){f.sill>.01&&l(f.s0,f.s1,0,f.sill),f.head<r-.01&&l(f.s0,f.s1,f.head,r);const v=n+f.sill,_=n+Math.min(f.head,c);if(t.kind!=="ext"){f.kind==="lift"&&i.box(e,Rr({...t,t:.06},f.s0,f.s1),v,_,"metal"),f.kind==="door"&&!a&&i.box(e,Rr({...t,t:.04},f.s0+.02,f.s1-.02),v,_-.02,"door");continue}if(_-v<.1)continue;const m=.06,p=.16,k=.23,y=f.s1-f.s0;if(f.kind==="entrance"){i.box(e,h(f.s0,f.s1,.2,.25),v,_,"timber"),a||i.box(e,h(f.s0-.3,f.s1+.3,-1.1,0),n+f.head+.12,n+f.head+.24,"metal");continue}i.box(e,h(f.s0+m,f.s1-m,.19,.205),v+m,_-(a?0:m),"glass");const g=Math.max(1,Math.round(y/1.1));for(let A=0;A<=g;A++){const T=f.s0+(y-m)*A/g;i.box(e,h(T,T+m,p,k),v,_,"metal")}if(i.box(e,h(f.s0,f.s1,p,k),v,v+m,"metal"),a||i.box(e,h(f.s0,f.s1,p,k),_-m,_,"metal"),f.sill>.01&&i.box(e,h(f.s0-.03,f.s1+.03,-.04,p),v-.03,v,"metal"),f.shade&&!a){const A=Math.min(.9,y*.38),T=Math.max(4,Math.round(A/.085));for(let N=0;N<T;N++)i.box(e,h(f.s0-.05+A*N/T,f.s0-.05+A*N/T+.05,-.07,-.02),v-.04,_+.05,"timber");for(const N of[v+.1,_-.15])i.box(e,h(f.s0-.05,f.s0-.05+A-.03,-.045,-.02),N,N+.05,"timber")}}}function dg(i,e,t,n,r){i.box(e,t,n-.2,n-.02,"slab");const s=t.v1<=.02?"v1":t.v0>=e.D-.02?"v0":t.u1<=.02?"u1":"u0",a=.03,o=1.05;for(const c of["u0","u1","v0","v1"].filter(l=>l!==s)){const l=c==="u0"?{...t,u1:t.u0+a}:c==="u1"?{...t,u0:t.u1-a}:c==="v0"?{...t,v1:t.v0+a}:{...t,v0:t.v1-a};i.box(e,l,n+o-.04,n+o,"metal"),i.box(e,l,n+.05,n+.08,"metal");const u=c[0]==="v",d=u?l.u1-l.u0:l.v1-l.v0,h=Math.round(d/.13);for(let f=0;f<=h;f++){const v=(d-.014)*f/h;i.box(e,u?{u0:l.u0+v,u1:l.u0+v+.014,v0:l.v0+.008,v1:l.v1-.008}:{v0:l.v0+v,v1:l.v0+v+.014,u0:l.u0+.008,u1:l.u1-.008},n+.08,n+o-.04,"metal")}}}function hg(i,e,t,n,r,s){const a=Yo(t,e),o=a[0]==="v",c=o?t.v1-t.v0:t.u1-t.u0,l=o?t.u1-t.u0:t.v1-t.v0,u=.1,d=l/2-u,h=.35,f=c-.35-d,v=Math.max(6,Math.round(r/2/.17)),_=(p,k,y,g)=>{const[A,T]=a==="v1"?[t.v1-g,t.v1-y]:a==="v0"?[t.v0+y,t.v0+g]:a==="u1"?[t.u1-g,t.u1-y]:[t.u0+y,t.u0+g];return o?{u0:t.u0+p,u1:t.u0+k,v0:A,v1:T}:{u0:A,u1:T,v0:t.v0+p,v1:t.v0+k}},m=(p,k,y,g,A)=>{A<s&&i.box(e,_(p,k,y,g),n+Math.max(0,A-.3),n+A,"stair")};for(let p=0;p<v;p++){const k=h+(f-h)*p/v,y=h+(f-h)*(p+1)/v;m(u,l/2-.05,k,y,r/2*((p+1)/v)),m(l/2+.05,l-u,k,y,r-r/2*((p+1)/v)+r/2/v)}m(u,l-u,f,c-.35,r/2)}function fg(i,e){const t=gi("building"),n=qs(i.building.footprint),r=i.params.storey_h,s={u0:0,u1:n.L,v0:0,v1:n.D},a={u0:.02,u1:n.L-.02,v0:.02,v1:n.D-.02};for(const o of i.building.floors){if(e!==null&&o.index>e)break;const c=new Bs,l=gi(`floor-${o.index}`),u=o.index===e,d=o.z;l.userData={z:d};const h=o.index>0?o.cores.map(f=>vt(n,f.stair)):[];if(!h.length)c.box(n,a,d-(o.index?Wc:.02),d,"slab");else{const f=[a.u0,a.u1,...h.flatMap(v=>[v.u0+.1,v.u1-.1])].sort((v,_)=>v-_);for(let v=0;v+1<f.length;v++){const _=(f[v]+f[v+1])/2,m=h.filter(p=>p.u0<_&&p.u1>_).map(p=>[p.v0+.3,p.v1-.3]);for(const[p,k]of qo([[a.v0,a.v1]],m))c.box(n,{u0:f[v],u1:f[v+1],v0:p,v1:k},d-Wc,d,"slab")}}for(const f of lu(i,o,n))(f.kind==="ext"||u)&&ug(c,n,f,d,r,o.index===0,u);for(const f of o.units){if(f.balcony){const v=vt(n,f.balcony);o.index===0?c.box(n,v,.02,.07,"timber"):dg(c,n,v,d,u)}if(u){for(const v of f.rooms)c.box(n,vt(n,v.poly),d,d+.015,v.zone==="Wet"?"tile":"oak");for(const v of hu(n,f))for(const _ of v){const[m,p]=cg[_.kind]??[.5,"soft"],k=(y,g,A,T,N,R,M)=>{const x=_.map(y,g),P=_.map(A,T);c.box(n,{u0:Math.min(x[0],P[0]),u1:Math.max(x[0],P[0]),v0:Math.min(x[1],P[1]),v1:Math.max(x[1],P[1])},d+N,d+R,M)};if(_.kind.startsWith("table")){k(0,.45,_.w,_.d-.45,m-.05,m,p),k(_.w/2-.08,_.d/2-.25,_.w/2+.08,_.d/2+.25,.015,m-.05,p);const y=Math.max(1,Math.round(_.w/.65));for(let g=0;g<y;g++){const A=_.w*(g+.5)/y;k(A-.2,0,A+.2,.4,.4,.45,"soft"),k(A-.2,_.d-.4,A+.2,_.d,.4,.45,"soft")}}else k(0,0,_.w,_.d,.015,m,p),_.kind==="bed"&&(k(0,0,_.w,.06,m,.95,"oak"),k(.08,.1,_.w-.08,.5,m,m+.1,"white")),_.kind==="sofa"&&k(0,0,_.w,.2,m,.8,"soft"),_.kind==="counter"&&_.w>2&&k(0,0,.6,_.d,m,Oo-.01,"white")}}}if(u){for(const f of o.cores)if(c.box(n,vt(n,f.poly),d,d+.012,"screed"),f.lift){const v=vt(n,f.lift);c.box(n,{u0:v.u0+.2,u1:v.u1-.2,v0:v.v0+.2,v1:v.v1-.2},d+.012,d+1.2,"metal")}}for(const f of o.cores)(u||o.index<i.building.floors.length-1)&&hg(c,n,vt(n,f.stair),d,r,u?Oo:r);c.into(l),t.add(l)}if(e===null){const o=new Bs,c=i.building.floors.length*r,l=.35,u=.55,d=gi("roof");o.box(n,a,c,c+.12,"roof");for(const h of[{...s,v1:l},{...s,v0:n.D-l},{u0:0,u1:l,v0:l,v1:n.D-l},{u0:n.L-l,u1:n.L,v0:l,v1:n.D-l}])o.box(n,h,c,c+u,"wall"),o.box(n,h,c+u,c+u+.04,"metal");for(const h of i.building.floors[0].cores)h.lift&&o.box(n,vt(n,h.lift),c+.12,c+1.1,"wall");o.into(d),t.add(d)}return t}function pg(i,e){const t=gi("site"),n=sr(yi(i.plot)),r=n.reduce((c,l)=>c+l.x,0)/n.length,s=n.reduce((c,l)=>c+l.y,0)/n.length,a=new ct(new pl(500,64),ld.board);a.rotation.x=-Math.PI/2,a.position.set(r,-.03,-s),a.receiveShadow=!0,t.add(a);const o=Ki(n,-.02,0,"grass");o.name="plot",t.add(o);for(const c of Zo(i)){t.add(Ki(c.walk,-.02,.04,"walk"),Ki(c.road,-.02,0,"road"));const[l,u]=c.mark,d=Math.hypot(u.x-l.x,u.y-l.y),h={o:l,ux:(u.x-l.x)/d,uy:(u.y-l.y)/d,L:d,D:1},f=new Bs;for(let v=1;v+2<d;v+=5)f.box(h,{u0:v,u1:v+2,v0:-.06,v1:.06},0,.006,"mark");f.into(t)}for(const c of i.neighbours)t.add(Ki(sr(yi(c.footprint)),0,c.height_m,"neighbour",!0));if(e){const c=gi("trees");uu(i,e).forEach((l,u)=>{const d=Vs(new ml(.1,.14,l.h*.45,6),"trunk"),h=u%2?"leaf":"leaf2";d.position.set(l.x,l.h*.22,-l.y),c.add(d);for(const[f,v,_,m]of[[0,.62,0,.8],[.42,.52,.28,.55],[-.42,.56,-.22,.58],[.1,.82,-.12,.52],[-.12,.5,.42,.5]]){const p=Vs(new gl(l.r*m,1),h);p.position.set(l.x+f*l.r,l.h*v,-l.y+_*l.r),p.scale.y=.9,c.add(p)}}),t.add(c)}return t}function mg(i){const e=gi("parking"),t=new Bs;return i.lot.aisle.exterior.length>3&&e.add(Ki(sr(i.lot.aisle.exterior),-.015,.02,"asphalt")),i.lot.stalls.forEach((n,r)=>{let s=qs(n.poly);if(e.add(Ki(sr(n.poly.exterior),-.015,.025,n.ztp?"ztp":"stall")),t.box(s,{u0:0,u1:s.D<s.L?s.L:.08,v0:0,v1:s.D<s.L?.08:s.D},.025,.03,"mark"),r*7%5===1||n.ztp)return;if(s.D<s.L){const u=n.poly.exterior[1],d=n.poly.exterior[2];s={o:u,ux:(d.x-u.x)/s.D,uy:(d.y-u.y)/s.D,L:s.D,D:s.L}}const a=s.L/2,o=s.D/2,c=["car1","car2","car1","car3"][r%4],l=(u,d,h)=>({u0:a-u/2,u1:a+u/2,v0:o+d,v1:o+h});t.box(s,l(1.78,-2.1,2.1),.3,.78,c),t.box(s,l(1.5,-1.4,.75),.78,1.32,"carglass"),t.box(s,l(1.46,-1.2,.5),1.32,1.4,c);for(const u of[-1.35,1.35])t.box(s,l(1.7,u-.32,u+.32),.025,.4,"carglass")}),t.into(e),e}function vg(i,e,t=null){const n=gi("model");return n.add(pg(e,i)),i&&n.add(fg(i,t),mg(i)),n}function _g(i){i.traverse(e=>{var t;(t=e.geometry)==null||t.dispose()})}const Ml={SectionRow:"Rad sekcií",Triplex:"Trojbyt",PointBlock:"Bodový dom"},an=i=>document.getElementById(i),Kt=i=>i.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),yt=(i,e=0)=>Number.isFinite(i)?i.toLocaleString("sk-SK",{maximumFractionDigits:e,minimumFractionDigits:e}):"–",$c=i=>yt(i,Math.abs(i-Math.round(i))<.005?0:2),cd=i=>`${i} ${i===1?"byt":i>=2&&i<=4?"byty":"bytov"}`,gg={Ok:["ok","vyhovuje"],Conditional:["cond","vyhovuje, hodnotu pravidla treba overiť"],Fail:["fail","nevyhovuje"]};function xg(i){const e=new Set,t=i.checks.filter(n=>n.outcome==="Fail"&&!e.has(n.rule_id+n.subject)&&e.add(n.rule_id+n.subject));return t.length?`<ul class="issues">${t.map(n=>`<li>${Kt(n.subject[0].toUpperCase()+n.subject.slice(1))}${Number.isFinite(n.limit)&&n.limit?`<small>${$c(n.measured)}, limit ${$c(n.limit)}</small>`:""}</li>`).join("")}</ul>`:'<p class="good">Všetky kontrolované pravidlá vychádzajú.</p>'}function yg(i,e,t){if(!i){an("status").innerHTML=`<div class="big"><b>–</b></div><ul class="issues"><li>${Kt(e||"Na pozemku sa zatiaľ nezmestil žiadny dom.")}</li></ul>`;return}const n=i.metrics.mix.map(([r,s])=>`${s}× ${r.replace("kk","+kk")}`).join(", ");an("status").innerHTML=`<div class="big"><b>${i.metrics.units}</b><span>${cd(i.metrics.units).replace(/^\d+ /,"")} (${Kt(n)})</span></div>
    ${e?`<ul class="issues"><li>${Kt(e)}</li></ul>`:xg(i)}
    ${t?'<p class="note">Hodnoty pravidiel ešte nie sú overené v platných predpisoch.</p>':""}`}function bg(i,e){if(!i){an("metrics").innerHTML="";return}const t=i.metrics,n=e.limits,r=(o,c,l=1)=>o==null?"":` <small>z ${yt(o*l,c)}</small>`,s=(o,c)=>c!=null&&o>c+1e-6,a=[["Pozemok",`${yt(t.plot_area)} m²`,!1],["Čistá plocha bytov",`${yt(t.net_area)} m²`,!1],["Hrubá podlažná plocha",`${yt(t.gfa)} m²`,!1],["Zastavanosť",`${yt(t.coverage*100,1)} %${r(n.max_coverage,0,100)}`,s(t.coverage,n.max_coverage)],["Index podlažných plôch",`${yt(t.floor_ratio,2)}${r(n.max_floor_ratio,2)}`,s(t.floor_ratio,n.max_floor_ratio)],["Zeleň",`${yt(t.green_ratio*100,1)} %${n.min_green!=null?` <small>min. ${yt(n.min_green*100)}</small>`:""}`,n.min_green!=null&&t.green_ratio<n.min_green-1e-6],["Parkovanie",`${t.stalls} <small>z ${t.stalls_required}</small>`,t.stalls<t.stalls_required],["Výška",`${yt(i.building.height,1)} m${r(n.max_height_m,1)}`,s(i.building.height,n.max_height_m)]];an("metrics").innerHTML=`<h2>Bilancie</h2><dl>${a.map(([o,c,l])=>`<dt>${o}</dt><dd class="${l?"bad":""}">${c}</dd>`).join("")}</dl>`}function Mg(i,e){if(!i){an("housebox").innerHTML="";return}const t=ir(i),n=(s,a,o)=>`<div class="row"><span>${a}</span><span class="step"><button data-s="${s}" data-d="-1" aria-label="${a} menej">−</button><output>${o}</output><button data-s="${s}" data-d="1" aria-label="${a} viac">+</button></span></div>`,r=(t==="SectionRow"?i.sections:1)*i.section_len;an("housebox").innerHTML=`<h2>Dom</h2><div class="row"><div class="seg">${Object.keys(Xo).map(s=>`<button data-t="${s}" class="${s===t?"on":""}">${Ml[s]}</button>`).join("")}</div></div>
    ${n("floors","Podlažia",i.floors)}${t==="SectionRow"?n("sections","Sekcie",i.sections):""}<div class="row"><span>Rozmer</span><span>${yt(r,1)} × ${yt(i.depth,1)} m</span></div>`,an("housebox").querySelectorAll("button").forEach(s=>s.addEventListener("click",()=>{if(s.dataset.t)e("type",s.dataset.t);else{const a=s.dataset.s;e(a,i[a]+Number(s.dataset.d))}}))}const qc=[["max_floors","Najviac podlaží",1,1],["max_coverage","Zastavanosť do (%)",100,1],["max_floor_ratio","Index podl. plôch do",1,.05],["min_green","Zeleň aspoň (%)",100,1],["max_height_m","Výška do (m)",1,.5]];function ud(i,e){an("limits").innerHTML=`<h2>Regulatívy územného plánu</h2>${qc.map(([t,n,r,s])=>`<label class="row">${n}<input type="number" min="0" step="${s}" data-k="${t}" placeholder="bez limitu" value="${i[t]==null?"":Math.round(i[t]*r*100)/100}"></label>`).join("")}`,an("limits").querySelectorAll("input").forEach(t=>t.addEventListener("change",()=>{const n=qc.find(s=>s[0]===t.dataset.k),r=t.value===""||Number(t.value)<=0?null:Number(t.value)/n[2];e(n[0],r!=null&&n[0]==="max_floors"?Math.max(1,Math.round(r)):r)}))}function Eg(i){const e=an("details"),t=[...e.querySelectorAll("details")].map(s=>s.open);if(!i){e.innerHTML="";return}const n=i.score,r=[["Súlad s pravidlami",n.compliance],["Výťažnosť",n.yield_],["Kvalita bytov",n.quality],["Ekonomika",n.economy],["Neufertove odporúčania",n.advice]];e.innerHTML=`<details><summary>Hodnotenie ${yt(n.total*100)} zo 100</summary><dl>${r.filter(s=>s[1]!=null).map(([s,a])=>`<dt>${s}</dt><dd>${yt(a*100)}</dd>`).join("")}</dl></details>${kg(i.checks)}${Sg(i.advice)}`,e.querySelectorAll("details").forEach((s,a)=>{s.open=!!t[a]})}function kg(i){const e={Fail:0,Conditional:1,Ok:2};return`<details><summary>Všetky kontroly (${i.length})</summary><ul class="checks">${[...i].sort((t,n)=>e[t.outcome]-e[n.outcome]).map(t=>{const[n,r]=gg[t.outcome];return`<li class="${n}">${Kt(t.subject)}: ${r} <span class="val">${Number.isFinite(t.limit)?`${yt(t.measured,2)}, limit ${yt(t.limit,2)}`:""}</span><div class="cite">${Kt(t.citation)}</div></li>`}).join("")}</ul></details>`}function Sg(i){return!i||i.length===0?"":`<details><summary>Neufert – odporúčania, splnené ${i.filter(t=>t.outcome!=="Fail").length} z ${i.length}</summary><p class="note">Nie sú predpis a návrh neblokujú.</p><ul class="checks">${[...i].sort((t,n)=>+(t.outcome!=="Fail")-+(n.outcome!=="Fail")).map(t=>{const[n,r]=t.outcome==="Fail"?["adv-miss","odporúčanie nesplnené"]:["adv-ok","podľa odporúčania"];return`<li class="${n}">${Kt(t.subject)}: ${r} <span class="val">${Number.isFinite(t.limit)?`${yt(t.measured,2)}, odporúčané ${yt(t.limit,2)}`:""}</span><div class="cite">${Kt(t.citation)}</div></li>`}).join("")}</ul></details>`}function wg(i){const e=ir(i.params);return`${Ml[e]}${e==="SectionRow"&&i.params.sections>1?` ${i.params.sections}×`:""}, ${i.params.floors} NP`}function Tg(i,e){const t=yi(i.plot),n=t.map(o=>o.x),r=t.map(o=>-o.y),s=Math.min(...n)-1,a=Math.min(...r)-1;return`<svg class="world" viewBox="${s} ${a} ${Math.max(...n)+1-s} ${Math.max(...r)+1-a}" aria-hidden="true">${du({...i,edges:[],neighbours:[]},e,!1)}${fu(e,1,"thumb")}</svg>`}function Pg(i,e,t,n,r,s,a){const o=u=>{var d;return((d=s.find(h=>h.id===u))==null?void 0:d.text)??u};an("stripinfo").innerHTML=Kt(r)+e.map(u=>` <span title="${Kt(u[2].map(o).join("; "))}">${Kt(u[1])}.</span>`).join("");const c=an("options"),l=c.scrollLeft;c.innerHTML=i.map((u,d)=>{const h=u.metrics.stalls_required-u.metrics.stalls;return`<button class="opt${u.id===n?" sel":""}" data-i="${d}">${Tg(t,u)}<span class="pts" title="Hodnotenie zo 100">${yt(u.score.total*100)}</span><b>${cd(u.metrics.units)}, ${yt(u.metrics.net_area)} m²</b><span>${Kt(wg(u))}</span>${h>0?`<small class="bad">chýba ${h} státí</small>`:u.flags.length?`<small class="bad">${Kt(u.flags[0].split(":")[0])}</small>`:`<small>${u.metrics.stalls} státí, vychádza</small>`}</button>`}).join(""),c.scrollLeft=l,c.querySelectorAll("button").forEach(u=>u.addEventListener("click",()=>a(i[Number(u.dataset.i)])))}const Yc={type:"change"},El={type:"start"},dd={type:"end"},bs=new zu,Zc=new qn,Ag=Math.cos(70*lf.DEG2RAD),bt=new D,Wt=2*Math.PI,at={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Va=1e-6;class Ng extends Sp{constructor(e,t=null){super(e,t),this.state=at.NONE,this.enabled=!0,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Qi.ROTATE,MIDDLE:Qi.DOLLY,RIGHT:Qi.PAN},this.touches={ONE:qi.ROTATE,TWO:qi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new Si,this._lastTargetPosition=new D,this._quat=new Si().setFromUnitVectors(e.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new yc,this._sphericalDelta=new yc,this._scale=1,this._panOffset=new D,this._rotateStart=new te,this._rotateEnd=new te,this._rotateDelta=new te,this._panStart=new te,this._panEnd=new te,this._panDelta=new te,this._dollyStart=new te,this._dollyEnd=new te,this._dollyDelta=new te,this._dollyDirection=new D,this._mouse=new te,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Dg.bind(this),this._onPointerDown=Rg.bind(this),this._onPointerUp=Cg.bind(this),this._onContextMenu=Bg.bind(this),this._onMouseWheel=Ig.bind(this),this._onKeyDown=Ug.bind(this),this._onTouchStart=zg.bind(this),this._onTouchMove=Og.bind(this),this._onMouseDown=Lg.bind(this),this._onMouseMove=Fg.bind(this),this._interceptControlDown=Vg.bind(this),this._interceptControlUp=Hg.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Yc),this.update(),this.state=at.NONE}update(e=null){const t=this.object.position;bt.copy(t).sub(this.target),bt.applyQuaternion(this._quat),this._spherical.setFromVector3(bt),this.autoRotate&&this.state===at.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Wt:n>Math.PI&&(n-=Wt),r<-Math.PI?r+=Wt:r>Math.PI&&(r-=Wt),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(bt.setFromSpherical(this._spherical),bt.applyQuaternion(this._quatInverse),t.copy(this.target).add(bt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=bt.length();a=this._clampDistance(o*this._scale);const c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),s=!!c}else if(this.object.isOrthographicCamera){const o=new D(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=c!==this.object.zoom;const l=new D(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=bt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(bs.origin.copy(this.object.position),bs.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(bs.direction))<Ag?this.object.lookAt(this.target):(Zc.setFromNormalAndCoplanarPoint(this.object.up,this.target),bs.intersectPlane(Zc,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Va||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Va||this._lastTargetPosition.distanceToSquared(this.target)>Va?(this.dispatchEvent(Yc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Wt/60*this.autoRotateSpeed*e:Wt/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){bt.setFromMatrixColumn(t,0),bt.multiplyScalar(-e),this._panOffset.add(bt)}_panUp(e,t){this.screenSpacePanning===!0?bt.setFromMatrixColumn(t,1):(bt.setFromMatrixColumn(t,0),bt.crossVectors(this.object.up,bt)),bt.multiplyScalar(e),this._panOffset.add(bt)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;bt.copy(r).sub(this.target);let s=bt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),r=e-n.left,s=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Wt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Wt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Wt*this.rotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Wt*this.rotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Wt*this.rotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Wt*this.rotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),r=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Wt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Wt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new te,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Rg(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Dg(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Cg(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(dd),this.state=at.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Lg(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Qi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=at.DOLLY;break;case Qi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=at.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=at.ROTATE}break;case Qi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=at.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=at.PAN}break;default:this.state=at.NONE}this.state!==at.NONE&&this.dispatchEvent(El)}function Fg(i){switch(this.state){case at.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case at.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case at.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Ig(i){this.enabled===!1||this.enableZoom===!1||this.state!==at.NONE||(i.preventDefault(),this.dispatchEvent(El),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(dd))}function Ug(i){this.enabled!==!1&&this._handleKeyDown(i)}function zg(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case qi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=at.TOUCH_ROTATE;break;case qi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=at.TOUCH_PAN;break;default:this.state=at.NONE}break;case 2:switch(this.touches.TWO){case qi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=at.TOUCH_DOLLY_PAN;break;case qi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=at.TOUCH_DOLLY_ROTATE;break;default:this.state=at.NONE}break;default:this.state=at.NONE}this.state!==at.NONE&&this.dispatchEvent(El)}function Og(i){switch(this._trackPointer(i),this.state){case at.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case at.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case at.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case at.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=at.NONE}}function Bg(i){this.enabled!==!1&&i.preventDefault()}function Vg(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Hg(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class Gg extends Xu{constructor(){super();const e=new fr;e.deleteAttribute("uv");const t=new Io({side:Bt}),n=new Io,r=new yp(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);const s=new ct(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const a=new ct(e,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);const o=new ct(e,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);const c=new ct(e,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);const l=new ct(e,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);const u=new ct(e,n);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);const d=new ct(e,n);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);const h=new ct(e,ji(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);const f=new ct(e,ji(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const v=new ct(e,ji(17));v.position.set(14.904,12.198,-1.832),v.scale.set(.15,4.265,6.331),this.add(v);const _=new ct(e,ji(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);const m=new ct(e,ji(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const p=new ct(e,ji(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function ji(i){const e=new ll;return e.color.setScalar(i),e}const Fs={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class mr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const jg=new yl(-1,1,1,-1,0,1);class Wg extends Jt{constructor(){super(),this.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new mt([0,2,0,0,2,0],2))}}const Xg=new Wg;class kl{constructor(e){this._mesh=new ct(Xg,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,jg)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class $g extends mr{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Ft?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Zn.clone(e.uniforms),this.material=new Ft({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new kl(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Kc extends mr{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class qg extends mr{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Yg{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new te);this._width=n.width,this._height=n.height,t=new En(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ei}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new $g(Fs),this.copyPass.material.blending=Tt,this.clock=new kp}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let r=0,s=this.passes.length;r<s;r++){const a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Kc!==void 0&&(a instanceof Kc?n=!0:a instanceof qg&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new te);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Zg extends mr{constructor(e,t,n=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ge}render(e,t,n){const r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}}const Ms={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new te},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new lt},cameraProjectionMatrixInverse:{value:new lt},cameraWorldMatrix:{value:new lt},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new D(-1,-1,-1)},sceneBoxMax:{value:new D(1,1,1)}},vertexShader:`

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
		}`},Es={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},Ha={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function Kg(i=5){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=Jg(e),n=t.length,r=new Uint8Array(n*4);for(let a=0;a<n;++a){const o=t[a],c=2*Math.PI*o/n,l=new D(Math.cos(c),Math.sin(c),0).normalize();r[a*4]=(l.x*.5+.5)*255,r[a*4+1]=(l.y*.5+.5)*255,r[a*4+2]=127,r[a*4+3]=255}const s=new $u(r,e,e);return s.wrapS=bi,s.wrapT=bi,s.needsUpdate=!0,s}function Jg(i){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0);let r=Math.floor(e/2),s=e-1;for(let a=1;a<=t;){if(r===-1&&s===e?(s=e-2,r=0):(s===e&&(s=0),r<0&&(r=e-1)),n[r*e+s]!==0){s-=2,r++;continue}else n[r*e+s]=a++;s++,r--}return n}const ks={defines:{SAMPLES:16,SAMPLE_VECTORS:hd(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new te},cameraProjectionMatrixInverse:{value:new lt},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function hd(i,e,t){const n=Qg(i,e,t);let r="vec3[SAMPLES](";for(let s=0;s<i;s++){const a=n[s];r+=`vec3(${a.x}, ${a.y}, ${a.z})${s<i-1?",":")"}`}return r}function Qg(i,e,t){const n=[];for(let r=0;r<i;r++){const s=2*Math.PI*e*r/i,a=Math.pow(r/(i-1),t);n.push(new D(Math.cos(s),Math.sin(s),a))}return n}class ex{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(e,t,n){return e[0]*t+e[1]*n}dot3(e,t,n,r){return e[0]*t+e[1]*n+e[2]*r}dot4(e,t,n,r,s){return e[0]*t+e[1]*n+e[2]*r+e[3]*s}noise(e,t){let n,r,s;const a=.5*(Math.sqrt(3)-1),o=(e+t)*a,c=Math.floor(e+o),l=Math.floor(t+o),u=(3-Math.sqrt(3))/6,d=(c+l)*u,h=c-d,f=l-d,v=e-h,_=t-f;let m,p;v>_?(m=1,p=0):(m=0,p=1);const k=v-m+u,y=_-p+u,g=v-1+2*u,A=_-1+2*u,T=c&255,N=l&255,R=this.perm[T+this.perm[N]]%12,M=this.perm[T+m+this.perm[N+p]]%12,x=this.perm[T+1+this.perm[N+1]]%12;let P=.5-v*v-_*_;P<0?n=0:(P*=P,n=P*P*this.dot(this.grad3[R],v,_));let U=.5-k*k-y*y;U<0?r=0:(U*=U,r=U*U*this.dot(this.grad3[M],k,y));let I=.5-g*g-A*A;return I<0?s=0:(I*=I,s=I*I*this.dot(this.grad3[x],g,A)),70*(n+r+s)}noise3d(e,t,n){let r,s,a,o;const l=(e+t+n)*.3333333333333333,u=Math.floor(e+l),d=Math.floor(t+l),h=Math.floor(n+l),f=1/6,v=(u+d+h)*f,_=u-v,m=d-v,p=h-v,k=e-_,y=t-m,g=n-p;let A,T,N,R,M,x;k>=y?y>=g?(A=1,T=0,N=0,R=1,M=1,x=0):k>=g?(A=1,T=0,N=0,R=1,M=0,x=1):(A=0,T=0,N=1,R=1,M=0,x=1):y<g?(A=0,T=0,N=1,R=0,M=1,x=1):k<g?(A=0,T=1,N=0,R=0,M=1,x=1):(A=0,T=1,N=0,R=1,M=1,x=0);const P=k-A+f,U=y-T+f,I=g-N+f,V=k-R+2*f,q=y-M+2*f,H=g-x+2*f,ee=k-1+3*f,G=y-1+3*f,ne=g-1+3*f,ue=u&255,me=d&255,Ce=h&255,Xe=this.perm[ue+this.perm[me+this.perm[Ce]]]%12,$=this.perm[ue+A+this.perm[me+T+this.perm[Ce+N]]]%12,re=this.perm[ue+R+this.perm[me+M+this.perm[Ce+x]]]%12,xe=this.perm[ue+1+this.perm[me+1+this.perm[Ce+1]]]%12;let se=.6-k*k-y*y-g*g;se<0?r=0:(se*=se,r=se*se*this.dot3(this.grad3[Xe],k,y,g));let ke=.6-P*P-U*U-I*I;ke<0?s=0:(ke*=ke,s=ke*ke*this.dot3(this.grad3[$],P,U,I));let Pe=.6-V*V-q*q-H*H;Pe<0?a=0:(Pe*=Pe,a=Pe*Pe*this.dot3(this.grad3[re],V,q,H));let Te=.6-ee*ee-G*G-ne*ne;return Te<0?o=0:(Te*=Te,o=Te*Te*this.dot3(this.grad3[xe],ee,G,ne)),32*(r+s+a+o)}noise4d(e,t,n,r){const s=this.grad4,a=this.simplex,o=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20;let u,d,h,f,v;const _=(e+t+n+r)*c,m=Math.floor(e+_),p=Math.floor(t+_),k=Math.floor(n+_),y=Math.floor(r+_),g=(m+p+k+y)*l,A=m-g,T=p-g,N=k-g,R=y-g,M=e-A,x=t-T,P=n-N,U=r-R,I=M>x?32:0,V=M>P?16:0,q=x>P?8:0,H=M>U?4:0,ee=x>U?2:0,G=P>U?1:0,ne=I+V+q+H+ee+G,ue=a[ne][0]>=3?1:0,me=a[ne][1]>=3?1:0,Ce=a[ne][2]>=3?1:0,Xe=a[ne][3]>=3?1:0,$=a[ne][0]>=2?1:0,re=a[ne][1]>=2?1:0,xe=a[ne][2]>=2?1:0,se=a[ne][3]>=2?1:0,ke=a[ne][0]>=1?1:0,Pe=a[ne][1]>=1?1:0,Te=a[ne][2]>=1?1:0,je=a[ne][3]>=1?1:0,Y=M-ue+l,ae=x-me+l,w=P-Ce+l,Se=U-Xe+l,J=M-$+2*l,_e=x-re+2*l,oe=P-xe+2*l,Ae=U-se+2*l,he=M-ke+3*l,S=x-Pe+3*l,b=P-Te+3*l,z=U-je+3*l,W=M-1+4*l,K=x-1+4*l,X=P-1+4*l,Ee=U-1+4*l,le=m&255,fe=p&255,ze=k&255,Q=y&255,ye=o[le+o[fe+o[ze+o[Q]]]]%32,Re=o[le+ue+o[fe+me+o[ze+Ce+o[Q+Xe]]]]%32,Le=o[le+$+o[fe+re+o[ze+xe+o[Q+se]]]]%32,be=o[le+ke+o[fe+Pe+o[ze+Te+o[Q+je]]]]%32,We=o[le+1+o[fe+1+o[ze+1+o[Q+1]]]]%32;let Fe=.6-M*M-x*x-P*P-U*U;Fe<0?u=0:(Fe*=Fe,u=Fe*Fe*this.dot4(s[ye],M,x,P,U));let Ke=.6-Y*Y-ae*ae-w*w-Se*Se;Ke<0?d=0:(Ke*=Ke,d=Ke*Ke*this.dot4(s[Re],Y,ae,w,Se));let C=.6-J*J-_e*_e-oe*oe-Ae*Ae;C<0?h=0:(C*=C,h=C*C*this.dot4(s[Le],J,_e,oe,Ae));let ce=.6-he*he-S*S-b*b-z*z;ce<0?f=0:(ce*=ce,f=ce*ce*this.dot4(s[be],he,S,b,z));let j=.6-W*W-K*K-X*X-Ee*Ee;return j<0?v=0:(j*=j,v=j*j*this.dot4(s[We],W,K,X,Ee)),27*(u+d+h+f+v)}}class vn extends mr{constructor(e,t,n,r,s,a,o){super(),this.width=n!==void 0?n:512,this.height=r!==void 0?r:512,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Kg(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new En(this.width,this.height,{type:ei}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Ft({defines:Object.assign({},Ms.defines),uniforms:Zn.clone(Ms.uniforms),vertexShader:Ms.vertexShader,fragmentShader:Ms.fragmentShader,blending:Tt,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new mp,this.normalMaterial.blending=Tt,this.pdMaterial=new Ft({defines:Object.assign({},ks.defines),uniforms:Zn.clone(ks.uniforms),vertexShader:ks.vertexShader,fragmentShader:ks.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Ft({defines:Object.assign({},Es.defines),uniforms:Zn.clone(Es.uniforms),vertexShader:Es.vertexShader,fragmentShader:Es.fragmentShader,blending:Tt}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Ft({uniforms:Zn.clone(Fs.uniforms),vertexShader:Fs.vertexShader,fragmentShader:Fs.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:qa,blendDst:wr,blendEquation:hn,blendSrcAlpha:$a,blendDstAlpha:wr,blendEquationAlpha:hn}),this.blendMaterial=new Ft({uniforms:Zn.clone(Ha.uniforms),vertexShader:Ha.vertexShader,fragmentShader:Ha.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:vu,blendSrc:qa,blendDst:wr,blendEquation:hn,blendSrcAlpha:$a,blendDstAlpha:wr,blendEquationAlpha:hn}),this.fsQuad=new kl(null),this.originalClearColor=new Ge,this.setGBuffer(s?s.depthTexture:void 0,s?s.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new dl,this.depthTexture.format=ki,this.depthTexture.type=Ei,this.normalRenderTarget=new En(this.width,this.height,{minFilter:Vt,magFilter:Vt,type:ei,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const n=this.normalTexture?1:0,r=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=r,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=r,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=hd(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case vn.OUTPUT.Off:break;case vn.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Tt,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case vn.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Tt,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case vn.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Tt,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case vn.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case vn.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Tt,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case vn.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Tt,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(e,t,n,r,s){e.getClearColor(this.originalClearColor);const a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r!=null&&(e.setClearColor(r),e.setClearAlpha(s||0),e.clear()),this.fsQuad.material=t,this.fsQuad.render(e),e.autoClear=o,e.setClearColor(this.originalClearColor),e.setClearAlpha(a)}renderOverride(e,t,n,r,s){e.getClearColor(this.originalClearColor);const a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r=t.clearColor||r,s=t.clearAlpha||s,r!=null&&(e.setClearColor(r),e.setClearAlpha(s||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this.originalClearColor),e.setClearAlpha(a)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(n){t.set(n,n.visible),(n.isPoints||n.isLine)&&(n.visible=!1)})}restoreVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(n){const r=t.get(n);n.visible=r}),t.clear()}generateNoise(e=64){const t=new ex,n=e*e*4,r=new Uint8Array(n);for(let a=0;a<e;a++)for(let o=0;o<e;o++){const c=a,l=o;r[(a*e+o)*4]=(t.noise(c,l)*.5+.5)*255,r[(a*e+o)*4+1]=(t.noise(c+e,l)*.5+.5)*255,r[(a*e+o)*4+2]=(t.noise(c,l+e)*.5+.5)*255,r[(a*e+o)*4+3]=(t.noise(c+e,l+e)*.5+.5)*255}const s=new $u(r,e,e,sn,Mn);return s.wrapS=bi,s.wrapT=bi,s.needsUpdate=!0,s}}vn.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const tx={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class nx extends mr{constructor(){super();const e=tx;this.uniforms=Zn.clone(e.uniforms),this.material=new pp({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new kl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ze.getTransfer(this._outputColorSpace)===st&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===gu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===xu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===yu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===bu?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Mu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Qo&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class ix{constructor(e){Qe(this,"scene",new Xu);Qe(this,"camera");Qe(this,"renderer");Qe(this,"controls");Qe(this,"composer");Qe(this,"sun",new Mp(16774112,3));Qe(this,"hemi",new gp(14674677,7037264,.4));Qe(this,"house",new D);Qe(this,"model",null);Qe(this,"focus",new D);Qe(this,"radius",40);Qe(this,"day",new Ge(15331056));Qe(this,"night",new Ge(2766400));Qe(this,"dirty",2);this.host=e,this.renderer=new lg({antialias:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=mu,this.renderer.toneMapping=Qo,this.renderer.toneMappingExposure=.9,e.appendChild(this.renderer.domElement),this.camera=new Zt(40,1,.3,2e3),this.controls=new Ng(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.maxPolarAngle=Math.PI/2-.02,this.scene.background=this.day.clone(),this.scene.fog=new cl(this.day.clone(),120,420),this.controls.addEventListener("change",()=>this.touch());const t=new Uo(this.renderer);this.scene.environment=t.fromScene(new Gg,.04).texture,this.scene.environmentIntensity=.45,this.sun.castShadow=!0,this.sun.shadow.mapSize.set(4096,4096),this.sun.shadow.bias=-3e-4,this.sun.shadow.normalBias=.03,this.scene.add(this.sun,this.sun.target,this.hemi),this.composer=new Yg(this.renderer),this.composer.addPass(new Zg(this.scene,this.camera));const n=new vn(this.scene,this.camera,1,1);n.updateGtaoMaterial({radius:.6,distanceExponent:1.5,thickness:1,scale:1.2}),this.composer.addPass(n),this.composer.addPass(new nx),new ResizeObserver(()=>this.resize()).observe(e),this.resize();const r=()=>{this.controls.update(),this.dirty>0&&this.host.clientWidth&&(this.dirty--,this.composer.render()),requestAnimationFrame(r)};r()}touch(){this.dirty=2}resize(){this.touch();const e=this.host.clientWidth||1,t=this.host.clientHeight||1;this.renderer.setSize(e,t),this.composer.setSize(e,t),this.camera.aspect=e/t,this.camera.updateProjectionMatrix()}setModel(e,t){if(this.model&&(this.scene.remove(this.model),_g(this.model)),this.touch(),this.model=e,this.scene.add(e),new wi().setFromObject(e.getObjectByName("building")??e.getObjectByName("plot")??e).getCenter(this.house),t){const n=new wi().setFromObject(e.getObjectByName("plot")??e);n.getCenter(this.focus),this.radius=Math.max(n.getSize(new D).length()*.6,20);const r=this.sun.shadow.camera;r.left=r.bottom=-this.radius*1.6,r.right=r.top=this.radius*1.6,r.near=1,r.far=this.radius*8,r.updateProjectionMatrix()}}setSun(e){const t=e?new D(e[0],e[2],-e[1]):new D(0,1,0);this.sun.position.copy(this.focus).addScaledVector(t,this.radius*3),this.sun.target.position.copy(this.focus);const n=Math.max(t.y,0),r=e?Math.min(n*4,1):0;this.sun.intensity=e?.8+3.4*r:0,this.sun.color.set(16769732).lerp(new Ge(16775923),r),this.hemi.intensity=e?.9+.5*r:.25,this.scene.environmentIntensity=e?.4:.12;const s=this.night.clone().lerp(this.day,e?.55+.45*r:0);this.scene.background.copy(s),this.scene.fog.color.copy(s),this.renderer.toneMappingExposure=.95,this.touch()}setView(e,t){const n=this.focus.clone().lerp(this.house,.6),r=this.radius/Math.min(1,this.camera.aspect);if(this.controls.target.set(n.x,2,n.z),e==="axo"&&this.camera.position.set(n.x-r*.62,r*.72,n.z+r*.82),e==="walk"){if(t){const s=new D(t.x-this.house.x,0,-t.y-this.house.z),a=Math.max(s.length(),this.house.y*3.6+16);this.camera.position.copy(this.house).addScaledVector(s.normalize(),a).setY(1.7)}else this.camera.position.set(n.x-r*.35,1.7,n.z+r*.62);this.controls.target.set(this.house.x,this.house.y*.85,this.house.z)}this.controls.update(),this.touch()}}const Sl={"2+kk a 3+kk":[["2kk",.5],["3kk",.5]],"2+kk":[["2kk",1]],"1+kk, 2+kk, 3+kk":[["1kk",.25],["2kk",.45],["3kk",.3]],"3+kk a 4+kk":[["3kk",.6],["4kk",.4]]},qe=i=>document.getElementById(i);let At,Nt,It=null,et=null,Vn=!1,ni=null,Mt="",xi="",fi=0,nn=null,Bo="axo",On=[],jr=[],Vr=!1,Vo=0;const Xi=new Set,Un=[],_i=[];let Bn=null;const fd=()=>({edit:Nt,params:It,own:Vn,family:ni,mix:Hr});let Hr=Object.keys(Sl)[0];const pd=()=>Sl[Hr],wl=new Worker(new URL(""+new URL("live_worker-Bs3E7qUT.js",import.meta.url).href,import.meta.url),{type:"module"});wl.onerror=i=>{Vr=!1,ti(`Výpočet možností sa zastavil: ${i.message}`,!0)};wl.onmessage=i=>{const e=i.data;e.seq===Vo&&(Vr=!e.done,e.error&&ti(e.error,!0),e.variants&&(On=e.variants,jr=e.notes??[]),!Vn&&!Xt.busy?Jc(e.done):!Vn&&Mt&&Jc(!1),yd())};function Qs(){const i=Ga.filter(e=>!Xi.has(e));Vo++,Vr=!0,wl.postMessage({seq:Vo,raw:$s(Nt),mix:pd(),types:i})}function Jc(i){var r;const e=ni??(!i&&et?$i(et.params):null),t=On.find(s=>$i(s.params)===e)??(i||!et||Mt?On[0]:void 0);if(!t){i&&!On.length&&(et=null,It=null,Mt=((r=jr[0])==null?void 0:r[1])??"",bn());return}(!et||!!Mt||$i(t.params)!==$i(et.params)||t.score.total>et.score.total+(i?1e-6:.02)||t.flags.length<et.flags.length)&&t.id!==(et==null?void 0:et.id)&&md(t)}function md(i){et=i,It=i.params,Mt="",bn()}function Hs(i){var n,r;It=i;const e=lh(i);if(e.ok)return et=e.variant,Mt="",!0;const t=(n=e.blocked)==null?void 0:n.rules.map(s=>{var a;return(a=At.rules.find(o=>o.id===s))==null?void 0:a.text}).find(Boolean);return Mt=((r=e.blocked)==null?void 0:r.reason)||t||e.error,!1}function Gs(i,e,t=!1){Nt=i,t&&(Vn=!1,ni=null,It=null,et=null,On=[],jr=[],Mt="",Fr=!0);const n=Go($s(Nt));if(!n.ok){if(xi=n.error,e){ea(Bn),ti(`Zmena sa nedala použiť: ${n.error}.`,!0);return}bn();return}xi="",At.site=n.site,It&&Hs({...It,mix:pd()}),Qs(),e&&Tl(),bn()}function js(i,e){Vn=!0;const t=Hs(i);if(e&&!t){if(ti(`Tam dom stáť nemôže: ${Mt}`,!0),!Is){ea(Bn);return}i=Is,Hs(i)}else t&&!e&&(Is=i);e&&(ni=$i(i),Tl()),bn()}let Is=null;function Wr(){Bn=fd(),Is=null}function Tl(){Bn&&(Un.push(Bn),Un.length>200&&Un.shift(),_i.length=0,Bn=null)}function ea(i){if(!i)return;const e=i.edit!==Nt||i.mix!==Hr;Bn=null,{edit:Nt,params:It,own:Vn,family:ni}=i,Hr=qe("mix").value=i.mix,xi="";const t=Go($s(Nt));t.ok&&(At.site=t.site),It?Hs(It):(et=null,Mt=""),e&&(Qs(),ud(Nt.raw.limits,vd)),bn()}function Ss(i,e){if(Xt.busy)return;const t=i.pop();t&&(e.push(fd()),ea(t))}function vd(i,e){Wr(),Gs({...Nt,raw:{...Nt.raw,limits:{...Nt.raw.limits,[i]:e}}},!0)}function rx(i,e){It&&(Wr(),js(i==="type"?xh(It,e):{...It,[i]:Math.max(1,Math.min(i==="sections"?4:12,Number(e)))},!0))}const Xt=new Ah(qe("svg"),{plot:(i,e,t)=>e?Gs(i,!0,t):Qc(()=>Gs(i,!1)),house:(i,e)=>e?js(i,!0):Qc(()=>js(i,!1)),begin:Wr,cancel:()=>{Gr=null,ea(Bn)},hint:i=>ti(i),drawing:i=>{qe("board").classList.toggle("pen",i),qe("draw").classList.toggle("on",i)}});let Gr=null;function Qc(i){Gr||requestAnimationFrame(_d),Gr=i}function _d(){const i=Gr;Gr=null,i==null||i()}qe("svg").addEventListener("pointerup",_d,!0);const Ws=new ix(qe("view"));let eu=[],Ho=0,Fr=!0;function sx(){Ho=0;const i=Mt?null:et,e=[i,At.site,nn];e.every((t,n)=>t===eu[n])||(eu=e,Ws.setModel(vg(i,At.site,nn),Fr),gd(),Fr&&(Ws.setView(Bo,xd()),Fr=!et))}function gd(){const i=ax(),[e,t]=At.site.lat_lon;Ws.setSun(ch(e,t,i.month,i.day,i.minutes,At.site.grid_convergence_deg??0))}function xd(){const i=Zo(At.site).map(r=>({x:r,l:Math.hypot(r.mark[1].x-r.mark[0].x,r.mark[1].y-r.mark[0].y)})).sort((r,s)=>s.l-r.l)[0];if(!i)return;const[,,e,t]=i.x.road,n=.68;return{x:t.x+(e.x-t.x)*n,y:t.y+(e.y-t.y)*n}}const tu=[31,28,31,30,31,30,31,31,30,31,30,31];function ax(){let i=Number(qe("date").value),e=0;for(;i>tu[e];)i-=tu[e++];const t=Number(qe("time").value);return qe("o-date").textContent=`${i}. ${e+1}.`,qe("o-time").textContent=`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`,{month:e+1,day:i,minutes:t}}function ox(){const i=(et==null?void 0:et.building.floors.length)??0;fi=Math.min(fi,Math.max(0,i-1)),nn!==null&&nn>=i&&(nn=null);const e=(n,r)=>{n.innerHTML=r.map(([s,a])=>`<button class="${a?"on":""}">${s}</button>`).join(""),[...n.children].forEach((s,a)=>s.addEventListener("click",r[a][2]))},t=Array.from({length:i},(n,r)=>r);e(document.querySelector("#board .floors"),t.map(n=>[`${n+1}. NP`,n===fi,()=>{fi=n,nn!==null&&(nn=n),bn()}])),e(qe("cuts"),i?[["Celý dom",nn===null,()=>{nn=null,bn()}],...t.map(n=>[`Rez ${n+1}. NP`,n===nn,()=>{nn=n,fi=n,bn()}])]:[])}function bn(){const i=Mt&&!Xt.busy?null:et;Xt.set({edit:Nt,site:At.site,variant:i,params:It,floor:fi,houseError:Mt,plotError:xi}),yg(i,xi||(Mt&&!Xt.busy?`Dom tu stáť nemôže: ${Mt}. Posuň ho alebo vyber možnosť dole.`:Mt),!!(et!=null&&et.conditional)),bg(i,At.site),Mg(It,rx),Xt.busy||(Eg(i),ox(),yd());const e=Nt.raw.name===Wo;qe("ownplot").hidden=!e,qe("site").value=e?"":bd,qe("undo").disabled=!Un.length,qe("redo").disabled=!_i.length,qe("save").disabled=!et||!!Mt,!Ho&&!xi&&!(Mt&&Xt.busy)&&(Ho=window.setTimeout(sx,Xt.busy?90:0))}function yd(){const i=Vr?"Hľadám ďalšie možnosti…":On.length?`${On.length} možností, najlepšia z každého typu je vpredu.`:"Na tento pozemok sa nezmestil žiadny dom. Zväčši ho alebo uprav regulatívy.";Pg(On,Vr?[]:jr,At.site,(et==null?void 0:et.id)??null,i,At.rules,e=>{Wr(),Vn=!1,ni=$i(e.params),Tl(),md(e)})}let nu=0;function ti(i,e=!1){const t=qe("hint");clearTimeout(nu),t.textContent=i,t.hidden=!i,t.classList.toggle("bad",e),e&&(nu=window.setTimeout(()=>{t.hidden=!0},5e3))}let bd="";function iu(i){if(!i)return;if(bd=i,At=oh(i),!At.ok){ti(At.error??"Pozemok sa nedal načítať.",!0);return}Nt=dh(ru(i)),It=null,et=null,Vn=!1,ni=null,On=[],jr=[],Un.length=_i.length=0,Bn=null,Fr=!0,nn=null,fi=0,xi=Mt="";const e=Go($s(Nt));e.ok&&(At.site=e.site),ud(Nt.raw.limits,vd),bn(),Xt.fit(),Qs()}function lx(){if(!et)return;const i=document.createElement("a");i.href=URL.createObjectURL(new Blob([JSON.stringify({variant:et,site:At.site},null,1)],{type:"application/json"})),i.download=`${et.id}.json`,i.click(),URL.revokeObjectURL(i.href)}ah().then(()=>{const i=sh(),e=qe("site");e.innerHTML=i.map(n=>`<option value="${n}">${ru(n).name}</option>`).join("")+`<option id="ownplot" value="" hidden>${Wo}</option>`,e.value=i.find(n=>n!=="test_square")??i[0],e.addEventListener("change",()=>iu(e.value)),qe("mix").innerHTML=Object.keys(Sl).map(n=>`<option>${n}</option>`).join(""),qe("mix").addEventListener("change",()=>{Wr(),Hr=qe("mix").value,Gs({...Nt},!0)}),qe("types").innerHTML=Ga.map(n=>`<button data-t="${n}" aria-pressed="true">${Ml[n]}</button>`).join(""),qe("types").querySelectorAll("button").forEach(n=>n.addEventListener("click",()=>{const r=n.dataset.t;if(Xi.has(r))Xi.delete(r);else if(Xi.size<Ga.length-1)Xi.add(r);else{ti("Aspoň jeden typ domu musí zostať zapnutý.",!0);return}n.setAttribute("aria-pressed",String(!Xi.has(r))),Vn||(ni=null),Qs()})),qe("draw").addEventListener("click",()=>{qe("stage").dataset.l==="model"&&t("both"),Xt.startPen()}),qe("undo").addEventListener("click",()=>Ss(Un,_i)),qe("redo").addEventListener("click",()=>Ss(_i,Un)),qe("save").addEventListener("click",lx),qe("zin").addEventListener("click",()=>Xt.zoom(1.3)),qe("zout").addEventListener("click",()=>Xt.zoom(1/1.3)),qe("zhouse").addEventListener("click",()=>Xt.fitHouse()),qe("zplot").addEventListener("click",()=>Xt.fit()),window.addEventListener("keydown",n=>{if(!(n.ctrlKey||n.metaKey)||n.target instanceof HTMLInputElement)return;const r=n.key.toLowerCase();r==="z"&&!n.shiftKey&&(n.preventDefault(),Ss(Un,_i)),(r==="y"||r==="z"&&n.shiftKey)&&(n.preventDefault(),Ss(_i,Un))});const t=n=>{qe("stage").dataset.l=n,document.querySelectorAll("#layout button").forEach(r=>r.classList.toggle("on",r.dataset.l===n))};document.querySelectorAll("#layout button").forEach(n=>n.addEventListener("click",()=>t(n.dataset.l))),t("both"),document.querySelectorAll("#views button").forEach(n=>n.addEventListener("click",()=>{Bo=n.dataset.view,document.querySelectorAll("#views button").forEach(r=>r.classList.toggle("on",r===n)),Ws.setView(Bo,xd())}));for(const n of["date","time"])qe(n).addEventListener("input",gd);iu(e.value)}).catch(i=>ti(`Aplikácia sa nespustila: ${i}`,!0));
