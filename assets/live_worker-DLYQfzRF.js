var I=`{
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
`,T=`# Referenčná vrstva: Neufert, Architects' Data, 4th ed. (EN) – BÝVANIE (PDF s. 148–179, tlačené s. 135–166).\r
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
`,M=`# Neufert 4th ed. EN – referenčná vrstva: denné svetlo, preslnenie, tienenie, odstupy (DIN 5034, MBO).\r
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
`,W=`# Neufert 4th ed. EN - referenčná vrstva: doprava (cesty, parkovanie, rampy, bicykle, MHD)\r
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
`,Z=`# Neufert 4th ed. EN – referenčná vrstva: exteriér (terén, oporné múry, chodníky, vonkajšie schody,\r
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
`,A=`# Neufert 4th ed.: kancelárie a výškové budovy. Referenčná vrstva, všetky hodnoty DOČASNÉ (status unverified).\r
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
`,C=`# Neufert 4th ed. EN -> referencna vrstva: KONSTRUKCIE (okna, dvere, schodiska, eskalatory, vytahy)\r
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
`,H=`# Neufert 4th ed.: škôlky, ihriská, školy, predajne. Referenčná vrstva, všetky hodnoty DOČASNÉ (status unverified).\r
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
`,B=`# Neufert 4th ed. EN – referenčná vrstva: požiarna ochrana (DE: MBO, DIN 4102, DIN 14090).\r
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
`,q=`# Referenčná vrstva: Neufert, Architects' Data, 4th ed. (EN) – UBYTOVANIE: študentské, seniorské bývanie, hotely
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
`,L=`# Neufert 4th ed. EN -> referencna vrstva: ZAKLADY (pristupnost, clovek, moduly a rastre)\r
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
`,K=`# Neufert 4th ed. EN - referenčná vrstva: zásobovanie a odpad\r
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
`,J=`# Bytový dom: trakt, únik, miestnosti, oslnenie, stúpačky. Všetky hodnoty DOČASNÉ (status unverified).\r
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
`,U=`# Statická doprava a napojenie. Všetky hodnoty DOČASNÉ (status unverified).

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

[[rule]]
id = "parking.oneway_aisle"
domain = "doprava"
text = "Šírka jednosmernej uličky podľa uhla státí (uhol, šírka)"
source = "OVERIŤ: STN 73 6056 (dočasne Neufert, s. 390)"
value = [[0.0, 3.5], [30.0, 3.0], [45.0, 3.0], [60.0, 4.4]]
unit = "m"
status = "unverified"
kind = "hard"
check = "min"

[[rule]]
id = "parking.parallel"
domain = "doprava"
text = "Rozmer pozdĺžneho státia (dĺžka × šírka)"
source = "OVERIŤ: STN 73 6056 (dočasne Neufert, s. 390)"
value = { l = 6.0, w = 2.0 }
unit = "m"
status = "unverified"
kind = "hard"
check = "size"

[[rule]]
id = "parking.lane_w"
domain = "doprava"
text = "Šírka jednosmernej spojky medzi uličkami"
source = "Osnova – predbežná hodnota, OVERIŤ vlečnými krivkami"
value = 4.0
unit = "m"
status = "unverified"
kind = "hard"
check = "min"

[[rule]]
id = "parking.turn_from"
domain = "doprava"
text = "Dĺžka slepej uličky, od ktorej potrebuje miesto na otočenie"
source = "Osnova – predbežná hodnota, OVERIŤ: STN 73 6056"
value = 20.0
unit = "m"
status = "unverified"
kind = "hard"
check = "max"

[[rule]]
id = "parking.tree_island_w"
domain = "doprava"
text = "Šírka ostrovčeka so stromom medzi státiami"
source = "Osnova – predbežná hodnota"
value = 1.5
unit = "m"
status = "unverified"
kind = "hard"
check = "min"
`,G=`# Odstupy. Všetky hodnoty sú DOČASNÉ (status unverified) – prepísať z originálnych predpisov a ÚPN obce.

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
`,Y=`# Katalóg schém bytov v1 (stav draft – skontroluje a schváli architekt).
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
`;function $(n,r){let a,o;try{let i,u,t,s;try{i=l(n,e.__wbindgen_malloc,e.__wbindgen_realloc),u=c,t=l(r,e.__wbindgen_malloc,e.__wbindgen_realloc),s=c}catch(m){throw t&&e.__wbindgen_free(t,s*1,1),i&&e.__wbindgen_free(i,u*1,1),m}const d=e.live_start(i,u,t,s);return a=d[0],o=d[1],k(d[0],d[1])}finally{e.__wbindgen_free(a,o,1)}}function Q(){let n,r;try{const a=e.live_start_park();return n=a[0],r=a[1],k(a[0],a[1])}finally{e.__wbindgen_free(n,r,1)}}function X(n,r){let a,o;try{let i,u,t,s;try{i=l(n,e.__wbindgen_malloc,e.__wbindgen_realloc),u=c,t=l(r,e.__wbindgen_malloc,e.__wbindgen_realloc),s=c}catch(m){throw t&&e.__wbindgen_free(t,s*1,1),i&&e.__wbindgen_free(i,u*1,1),m}const d=e.live_start_sets(i,u,t,s);return a=d[0],o=d[1],k(d[0],d[1])}finally{e.__wbindgen_free(a,o,1)}}function S(n,r){let a,o;try{const i=e.live_step(n,r);return a=i[0],o=i[1],k(i[0],i[1])}finally{e.__wbindgen_free(a,o,1)}}function nn(n,r,a,o){let i,u;try{let t,s,d,m,f,w,b,x;try{t=l(n,e.__wbindgen_malloc,e.__wbindgen_realloc),s=c,d=l(r,e.__wbindgen_malloc,e.__wbindgen_realloc),m=c,f=l(a,e.__wbindgen_malloc,e.__wbindgen_realloc),w=c,b=l(o,e.__wbindgen_malloc,e.__wbindgen_realloc),x=c}catch(R){throw b&&e.__wbindgen_free(b,x*1,1),f&&e.__wbindgen_free(f,w*1,1),d&&e.__wbindgen_free(d,m*1,1),t&&e.__wbindgen_free(t,s*1,1),R}const y=e.load_project_layers(t,s,d,m,f,w,b,x);return i=y[0],u=y[1],k(y[0],y[1])}finally{e.__wbindgen_free(i,u,1)}}function rn(n){let r,a;try{const o=l(n,e.__wbindgen_malloc,e.__wbindgen_realloc),i=c,u=e.set_site(o,i);return r=u[0],a=u[1],k(u[0],u[1])}finally{e.__wbindgen_free(r,a,1)}}function en(){return{__proto__:null,"./osnova_wasm_bg.js":{__proto__:null,__wbindgen_init_externref_table:function(){const r=e.__wbindgen_externrefs;r.set(0,void 0),r.set(1024,void 0),r.set(1025,null),r.set(1026,!0),r.set(1027,!1)}}}}function k(n,r){return n=n>>>0,an(N().subarray(n,n+r))}let p=null;function N(){return(p===null||p.byteLength===0)&&(p=new Uint8Array(e.memory.buffer)),p}function l(n,r,a){if(a===void 0){const s=_.encode(n),d=r(s.length,1)>>>0;return N().subarray(d,d+s.length).set(s),c=s.length,d}let o=n.length,i=r(o,1)>>>0;const u=N();let t=0;for(;t<o;t++){const s=n.charCodeAt(t);if(s>127)break;u[i+t]=s}if(t!==o){t!==0&&(n=n.slice(t)),i=a(i,o,o=t+n.length*3,1)>>>0;const s=N().subarray(i+t,i+o),d=_.encodeInto(n,s);t+=d.written,i=a(i,o,t,1)>>>0}return c=t,i}let g=new TextDecoder("utf-8",{ignoreBOM:!0});g.decode();const tn=2146435072;let z=0;function an(n){return z+=n.length,z>=tn&&(g=new TextDecoder("utf-8",{ignoreBOM:!0}),g.decode(),z=n.length),g.decode(n)}const _=new TextEncoder;"encodeInto"in _||(_.encodeInto=function(n,r){const a=_.encode(n);return r.set(a),{read:n.length,written:a.length}});let c=0,e;function on(n,r){return e=n.exports,p=null,e.__wbindgen_start(),e}async function sn(n,r){if(typeof Response=="function"&&n instanceof Response){if(!n.ok)throw new Error(`failed to fetch Wasm: ${n.status} ${n.statusText} fetching '${n.url}'`);if(typeof WebAssembly.instantiateStreaming=="function")try{return await WebAssembly.instantiateStreaming(n,r)}catch(i){if(a(n.type)&&n.headers.get("Content-Type")!=="application/wasm")console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n",i);else throw i}const o=await n.arrayBuffer();return await WebAssembly.instantiate(o,r)}else{const o=await WebAssembly.instantiate(n,r);return o instanceof WebAssembly.Instance?{instance:o,module:n}:o}function a(o){switch(o){case"basic":case"cors":case"default":return!0}return!1}}let v;async function dn(n){return e!==void 0?e:(v===void 0&&(v=un(n),v.catch(()=>{v=void 0})),v)}async function un(n){n!==void 0&&(Object.getPrototypeOf(n)===Object.prototype?{module_or_path:n}=n:console.warn("using deprecated parameters for the initialization function; pass a single object instead")),n===void 0&&(n=new URL(""+new URL("osnova_wasm_bg-CSLEZp03.wasm",import.meta.url).href,import.meta.url));const r=en();(typeof n=="string"||typeof Request=="function"&&n instanceof Request||typeof URL=="function"&&n instanceof URL)&&(n=fetch(n));const{instance:a,module:o}=await sn(await n,r);return on(a)}const D=Object.assign({"../../data/sites/test_square.json":I}),cn=Object.assign({"../../data/rules/ref/neufert/byvanie.toml":T,"../../data/rules/ref/neufert/denne_svetlo.toml":M,"../../data/rules/ref/neufert/doprava.toml":W,"../../data/rules/ref/neufert/exterier.toml":Z,"../../data/rules/ref/neufert/kancelarie.toml":A,"../../data/rules/ref/neufert/konstrukcie.toml":C,"../../data/rules/ref/neufert/obcianska_vybavenost.toml":H,"../../data/rules/ref/neufert/poziar.toml":B,"../../data/rules/ref/neufert/ubytovanie.toml":q,"../../data/rules/ref/neufert/zaklady.toml":L,"../../data/rules/ref/neufert/zasobovanie.toml":K}),ln=Object.assign({"../../data/rules/sk/bytovy_dom.toml":J,"../../data/rules/sk/doprava.toml":U,"../../data/rules/sk/odstupy.toml":G}),mn=Object.assign({"../../data/catalog/units/byty_v1.toml":Y}),j=n=>Object.keys(n).sort().map(r=>n[r]);function hn(){return Object.keys(D).map(n=>n.split("/").pop().replace(".json","")).sort()}async function kn(){await dn()}function vn(n){const r=Object.keys(D).find(a=>a.endsWith(`/${n}.json`));return r?JSON.parse(nn(D[r],JSON.stringify(j(cn)),JSON.stringify(j(ln)),JSON.stringify(j(mn)))):{ok:!1,error:`pozemok ${n} neexistuje`,warnings:[],site:null,rules:[]}}function pn(n){const r=JSON.parse(rn(JSON.stringify(n)));return r.ok&&n.roads&&(r.site.roads=n.roads),r}const _n=(n,r,a=!1)=>JSON.parse((a?X:$)(JSON.stringify(n),JSON.stringify(r))),fn=()=>JSON.parse(Q()),bn=(n,r)=>JSON.parse(S(n,r)),F=(n,r)=>JSON.parse(S(n,r)),E=n=>self.postMessage(n),yn=()=>new Promise(n=>{const r=new MessageChannel;r.port1.onmessage=()=>{r.port1.close(),n()},r.port2.postMessage(0)});let h=null,P=!1,O=!1;async function V(){if(!P){P=!0;try{for(await kn();h;){const n=h;h=null;try{if(!O){const u=vn(hn()[0]);if(!u.ok)throw new Error(u.error);O=!0}const r=pn(n.raw);if(!r.ok)throw new Error(r.error);const a=n.parking?fn():_n(n.mix,n.types,n.many);if(!a.ok)throw new Error(a.error);let o=!1,i=0;for(;;){const u=performance.now();let t;do{if(t=F(n.many?1:2,0),!t.ok)throw new Error(t.error);t.changed&&(o=!0)}while(!t.done&&performance.now()-u<14);if(t.done||o&&performance.now()-i>(n.many?300:100)){if(n.parking){const{variants:s,why:d}=bn(0,12);E({seq:n.seq,done:t.done,tried:t.tried,parks:s??[],why:d})}else{const{variants:s,notes:d}=F(0,12);E({seq:n.seq,done:t.done,tried:t.tried,variants:s,notes:d})}o=!1,i=performance.now()}if(t.done||(await yn(),h))break}}catch(r){E({seq:n.seq,done:!0,tried:0,variants:[],notes:[],parks:n.parking?[]:void 0,error:r instanceof Error?r.message:String(r)})}}}finally{P=!1}h&&V()}}self.onmessage=n=>{h=n.data,V()};
