/* cob-agent-admin — page Agent IA de l'administration COB (onglets questions, produits, fiche vendeur, relances, réglages),
 sortie de cob-admin (découpage, 13/11/2026). 92 éléments recopiés à l'identique depuis cob-admin ce97059d (empreintes SHA-256 vérifiées).
 Le haut du site, les outils communs, les droits d'affichage et le morceau Relances (cob-relances-admin) restent fournis par cob-admin.
 Appelé uniquement par la liaison AGENTADMIN de cob-admin (aucune adresse publique), demande signée avec COB_AGENTADMIN_HMAC.
 Liaisons : DB (base D1 de production), PRODUITS (cob-produits : la section Produits, signée par COB_PRODUITS_HMAC ; si elle tombe, l'onglet affiche « momentanément indisponible »). Les boutons de la page appellent toujours les API de cob-admin. */
function escapeHtml(value){return String(value??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}
const WORLD_TZ="AF:Afghanistan:Asia/Kabul|ZA:Afrique du Sud:Africa/Johannesburg|AL:Albanie:Europe/Tirane|DZ:Algérie:Africa/Algiers|DE:Allemagne:Europe/Berlin|AD:Andorre:Europe/Andorra|AO:Angola:Africa/Lagos|AI:Anguilla:America/Puerto_Rico|AQ:Antarctique:Antarctica/Casey|AG:Antigua-et-Barbuda:America/Puerto_Rico|SA:Arabie saoudite:Asia/Riyadh|AR:Argentine:America/Argentina/Buenos_Aires|AM:Arménie:Asia/Yerevan|AW:Aruba:America/Puerto_Rico|AU:Australie:Australia/Sydney|AT:Autriche:Europe/Vienna|AZ:Azerbaïdjan:Asia/Baku|BS:Bahamas:America/Toronto|BH:Bahreïn:Asia/Qatar|BD:Bangladesh:Asia/Dhaka|BB:Barbade:America/Barbados|BE:Belgique:Europe/Brussels|BZ:Belize:America/Belize|BJ:Bénin:Africa/Porto-Novo|BM:Bermudes:Atlantic/Bermuda|BT:Bhoutan:Asia/Thimphu|BY:Biélorussie:Europe/Minsk|BO:Bolivie:America/La_Paz|BA:Bosnie-Herzégovine:Europe/Belgrade|BW:Botswana:Africa/Maputo|BR:Brésil:America/Sao_Paulo|BN:Brunei:Asia/Kuching|BG:Bulgarie:Europe/Sofia|BF:Burkina Faso:Africa/Ouagadougou|BI:Burundi:Africa/Bujumbura|KH:Cambodge:Asia/Bangkok|CM:Cameroun:Africa/Douala|CA:Canada (Québec):America/Toronto|CV:Cap-Vert:Atlantic/Cape_Verde|CL:Chili:America/Santiago|CN:Chine:Asia/Shanghai|CY:Chypre:Asia/Nicosia|CO:Colombie:America/Bogota|KM:Comores:Africa/Nairobi|CG:Congo-Brazzaville:Africa/Brazzaville|CD:Congo-Kinshasa:Africa/Kinshasa|KP:Corée du Nord:Asia/Pyongyang|KR:Corée du Sud:Asia/Seoul|CR:Costa Rica:America/Costa_Rica|CI:Côte d'Ivoire:Africa/Abidjan|HR:Croatie:Europe/Belgrade|CU:Cuba:America/Havana|CW:Curaçao:America/Puerto_Rico|DK:Danemark:Europe/Berlin|DJ:Djibouti:Africa/Nairobi|DM:Dominique:America/Puerto_Rico|EG:Égypte:Africa/Cairo|AE:Émirats arabes unis:Asia/Dubai|EC:Équateur:America/Guayaquil|ER:Érythrée:Africa/Nairobi|ES:Espagne:Europe/Madrid|EE:Estonie:Europe/Tallinn|SZ:Eswatini:Africa/Johannesburg|VA:État de la Cité du Vatican:Europe/Rome|US:États-Unis:America/New_York|ET:Éthiopie:Africa/Nairobi|FJ:Fidji:Pacific/Fiji|FI:Finlande:Europe/Helsinki|FR:France:Europe/Paris|GA:Gabon:Africa/Libreville|GM:Gambie:Africa/Abidjan|GE:Géorgie:Asia/Tbilisi|GS:Géorgie du Sud-et-les Îles Sandwich du Sud:Atlantic/South_Georgia|GH:Ghana:Africa/Accra|GI:Gibraltar:Europe/Gibraltar|GR:Grèce:Europe/Athens|GD:Grenade:America/Puerto_Rico|GL:Groenland:America/Nuuk|GP:Guadeloupe:America/Puerto_Rico|GU:Guam:Pacific/Guam|GT:Guatemala:America/Guatemala|GG:Guernesey:Europe/London|GN:Guinée:Africa/Conakry|GQ:Guinée équatoriale:Africa/Malabo|GW:Guinée-Bissau:Africa/Bissau|GY:Guyana:America/Guyana|GF:Guyane française:America/Cayenne|HT:Haïti:America/Port-au-Prince|HN:Honduras:America/Tegucigalpa|HU:Hongrie:Europe/Budapest|CX:Île Christmas:Asia/Bangkok|IM:Île de Man:Europe/London|NF:Île Norfolk:Pacific/Norfolk|AX:Îles Åland:Europe/Helsinki|KY:Îles Caïmans:America/Panama|CC:Îles Cocos:Asia/Yangon|CK:Îles Cook:Pacific/Rarotonga|FO:Îles Féroé:Atlantic/Faroe|FK:Îles Malouines:Atlantic/Stanley|MP:Îles Mariannes du Nord:Pacific/Guam|MH:Îles Marshall:Pacific/Majuro|UM:Îles mineures éloignées des États-Unis:Pacific/Wake|PN:Îles Pitcairn:Pacific/Pitcairn|SB:Îles Salomon:Pacific/Guadalcanal|TC:Îles Turques-et-Caïques:America/Grand_Turk|VG:Îles Vierges britanniques:America/Puerto_Rico|VI:Îles Vierges des États-Unis:America/Puerto_Rico|IN:Inde:Asia/Kolkata|ID:Indonésie:Asia/Jakarta|IQ:Irak:Asia/Baghdad|IR:Iran:Asia/Tehran|IE:Irlande:Europe/Dublin|IS:Islande:Africa/Abidjan|IL:Israël:Asia/Jerusalem|IT:Italie:Europe/Rome|JM:Jamaïque:America/Jamaica|JP:Japon:Asia/Tokyo|JE:Jersey:Europe/London|JO:Jordanie:Asia/Amman|KZ:Kazakhstan:Asia/Almaty|KE:Kenya:Africa/Nairobi|KG:Kirghizstan:Asia/Bishkek|KI:Kiribati:Pacific/Tarawa|KW:Koweït:Asia/Riyadh|RE:La Réunion:Asia/Dubai|LA:Laos:Asia/Bangkok|LS:Lesotho:Africa/Johannesburg|LV:Lettonie:Europe/Riga|LB:Liban:Asia/Beirut|LR:Liberia:Africa/Monrovia|LY:Libye:Africa/Tripoli|LI:Liechtenstein:Europe/Zurich|LT:Lituanie:Europe/Vilnius|LU:Luxembourg:Europe/Brussels|MK:Macédoine du Nord:Europe/Belgrade|MG:Madagascar:Indian/Antananarivo|MY:Malaisie:Asia/Kuala_Lumpur|MW:Malawi:Africa/Maputo|MV:Maldives:Indian/Maldives|ML:Mali:Africa/Bamako|MT:Malte:Europe/Malta|MA:Maroc:Africa/Casablanca|MQ:Martinique:America/Martinique|MU:Maurice:Indian/Mauritius|MR:Mauritanie:Africa/Abidjan|YT:Mayotte:Africa/Nairobi|MX:Mexique:America/Mexico_City|FM:Micronésie:Pacific/Pohnpei|MD:Moldavie:Europe/Chisinau|MC:Monaco:Europe/Paris|MN:Mongolie:Asia/Ulaanbaatar|ME:Monténégro:Europe/Belgrade|MS:Montserrat:America/Puerto_Rico|MZ:Mozambique:Africa/Maputo|MM:Myanmar (Birmanie):Asia/Yangon|NA:Namibie:Africa/Windhoek|NR:Nauru:Pacific/Nauru|NP:Népal:Asia/Kathmandu|NI:Nicaragua:America/Managua|NE:Niger:Africa/Niamey|NG:Nigeria:Africa/Lagos|NU:Niue:Pacific/Niue|NO:Norvège:Europe/Berlin|NC:Nouvelle-Calédonie:Pacific/Noumea|NZ:Nouvelle-Zélande:Pacific/Auckland|OM:Oman:Asia/Dubai|UG:Ouganda:Africa/Nairobi|UZ:Ouzbékistan:Asia/Tashkent|PK:Pakistan:Asia/Karachi|PW:Palaos:Pacific/Palau|PA:Panama:America/Panama|PG:Papouasie-Nouvelle-Guinée:Pacific/Port_Moresby|PY:Paraguay:America/Asuncion|NL:Pays-Bas:Europe/Brussels|BQ:Pays-Bas caribéens:America/Puerto_Rico|PE:Pérou:America/Lima|PH:Philippines:Asia/Manila|PL:Pologne:Europe/Warsaw|PF:Polynésie française:Pacific/Tahiti|PR:Porto Rico:America/Puerto_Rico|PT:Portugal:Europe/Lisbon|QA:Qatar:Asia/Qatar|HK:R.A.S. chinoise de Hong Kong:Asia/Hong_Kong|MO:R.A.S. chinoise de Macao:Asia/Macau|CF:Centrafrique:Africa/Bangui|DO:République dominicaine:America/Santo_Domingo|RO:Roumanie:Europe/Bucharest|GB:Royaume-Uni:Europe/London|RU:Russie:Europe/Moscow|RW:Rwanda:Africa/Kigali|EH:Sahara occidental:Africa/El_Aaiun|BL:Saint-Barthélemy:America/Puerto_Rico|KN:Saint-Christophe-et-Niévès:America/Puerto_Rico|SM:Saint-Marin:Europe/Rome|MF:Saint-Martin:America/Puerto_Rico|SX:Saint-Martin (partie néerlandaise):America/Puerto_Rico|PM:Saint-Pierre-et-Miquelon:America/Miquelon|VC:Saint-Vincent-et-les Grenadines:America/Puerto_Rico|SH:Sainte-Hélène:Africa/Abidjan|LC:Sainte-Lucie:America/Puerto_Rico|SV:Salvador:America/El_Salvador|WS:Samoa:Pacific/Apia|AS:Samoa américaines:Pacific/Pago_Pago|ST:Sao Tomé-et-Principe:Africa/Sao_Tome|SN:Sénégal:Africa/Dakar|RS:Serbie:Europe/Belgrade|SC:Seychelles:Asia/Dubai|SL:Sierra Leone:Africa/Abidjan|SG:Singapour:Asia/Singapore|SK:Slovaquie:Europe/Prague|SI:Slovénie:Europe/Belgrade|SO:Somalie:Africa/Nairobi|SD:Soudan:Africa/Khartoum|SS:Soudan du Sud:Africa/Juba|LK:Sri Lanka:Asia/Colombo|SE:Suède:Europe/Berlin|CH:Suisse:Europe/Zurich|SR:Suriname:America/Paramaribo|SJ:Svalbard et Jan Mayen:Europe/Berlin|SY:Syrie:Asia/Damascus|TJ:Tadjikistan:Asia/Dushanbe|TW:Taïwan:Asia/Taipei|TZ:Tanzanie:Africa/Nairobi|TD:Tchad:Africa/Ndjamena|CZ:Tchéquie:Europe/Prague|TF:Terres australes françaises:Indian/Kerguelen|IO:Territoire britannique de l'océan Indien:Indian/Chagos|PS:Territoires palestiniens:Asia/Gaza|TH:Thaïlande:Asia/Bangkok|TL:Timor oriental:Asia/Dili|TG:Togo:Africa/Lome|TK:Tokelau:Pacific/Fakaofo|TO:Tonga:Pacific/Tongatapu|TT:Trinité-et-Tobago:America/Puerto_Rico|TN:Tunisie:Africa/Tunis|TM:Turkménistan:Asia/Ashgabat|TR:Turquie:Europe/Istanbul|TV:Tuvalu:Pacific/Tarawa|UA:Ukraine:Europe/Kyiv|UY:Uruguay:America/Montevideo|VU:Vanuatu:Pacific/Efate|VE:Venezuela:America/Caracas|VN:Viêt Nam:Asia/Ho_Chi_Minh|WF:Wallis-et-Futuna:Pacific/Tarawa|YE:Yémen:Asia/Riyadh|ZM:Zambie:Africa/Maputo|ZW:Zimbabwe:Africa/Maputo"
;
const COUNTRIES={};
for(const row of WORLD_TZ.split("|")){const[code,name]=row.split(":");COUNTRIES[code]=code==="CD"?"RD Congo (Kinshasa)":name;if(code==="CD")COUNTRIES.CDE="RD Congo (Lubumbashi, Est)"}
const PRODUCT_COUNTRY_CURRENCIES={};
for(const part of "EUR:AD,AT,AX,BE,BG,BL,CY,DE,EA,EE,ES,EU,FI,FR,GF,GP,GR,HR,IC,IE,IT,LT,LU,LV,MC,ME,MF,MQ,MT,NL,PM,PT,RE,SI,SK,SM,TF,VA,XK,YT|USD:AS,BQ,DG,EC,FM,GU,IO,MH,MP,PR,PW,SV,TC,TL,UM,US,VG,VI,ZW|AUD:AU,CC,CX,HM,KI,NF,NR,TV|XCD:AG,AI,DM,GD,KN,LC,MS,VC|XOF:BF,BJ,CI,GW,ML,NE,SN,TG|GBP:GB,GG,GS,IM,JE,TA|XAF:CF,CG,CM,GA,GQ,TD|NZD:CK,NU,NZ,PN,TK|DKK:DK,FO,GL|NOK:BV,NO,SJ|XPF:NC,PF,WF|ZAR:LS,NA,ZA|CDF:CD,CDE|CHF:CH,LI|ILS:IL,PS|INR:BT,IN|MAD:EH,MA|SHP:AC,SH|XCG:CW,SX|AED:AE|AFN:AF|ALL:AL|AMD:AM|AOA:AO|ARS:AR|AWG:AW|AZN:AZ|BAM:BA|BBD:BB|BDT:BD|BHD:BH|BIF:BI|BMD:BM|BND:BN|BOB:BO|BRL:BR|BSD:BS|BWP:BW|BYN:BY|BZD:BZ|CAD:CA|CLP:CL|CNY:CN|COP:CO|CRC:CR|CUP:CU|CVE:CV|CZK:CZ|DJF:DJ|DOP:DO|DZD:DZ|EGP:EG|ERN:ER|ETB:ET|FJD:FJ|FKP:FK|GEL:GE|GHS:GH|GIP:GI|GMD:GM|GNF:GN|GTQ:GT|GYD:GY|HKD:HK|HNL:HN|HTG:HT|HUF:HU|IDR:ID|IQD:IQ|IRR:IR|ISK:IS|JMD:JM|JOD:JO|JPY:JP|KES:KE|KGS:KG|KHR:KH|KMF:KM|KPW:KP|KRW:KR|KWD:KW|KYD:KY|KZT:KZ|LAK:LA|LBP:LB|LKR:LK|LRD:LR|LYD:LY|MDL:MD|MGA:MG|MKD:MK|MMK:MM|MNT:MN|MOP:MO|MRU:MR|MUR:MU|MVR:MV|MWK:MW|MXN:MX|MYR:MY|MZN:MZ|NGN:NG|NIO:NI|NPR:NP|OMR:OM|PAB:PA|PEN:PE|PGK:PG|PHP:PH|PKR:PK|PLN:PL|PYG:PY|QAR:QA|RON:RO|RSD:RS|RUB:RU|RWF:RW|SAR:SA|SBD:SB|SCR:SC|SDG:SD|SEK:SE|SGD:SG|SLE:SL|SOS:SO|SRD:SR|SSP:SS|STN:ST|SYP:SY|SZL:SZ|THB:TH|TJS:TJ|TMT:TM|TND:TN|TOP:TO|TRY:TR|TTD:TT|TWD:TW|TZS:TZ|UAH:UA|UGX:UG|UYU:UY|UZS:UZ|VES:VE|VND:VN|VUV:VU|WST:WS|YER:YE|ZMW:ZM".split("|")){const a=part.split(":");for(const code of a[1].split(","))PRODUCT_COUNTRY_CURRENCIES[code]=a[0]}
function productCurrency(code){return PRODUCT_COUNTRY_CURRENCIES[String(code||"").trim().toUpperCase()]||""}
function currencyOptions(current=""){const selected=String(current||"").toUpperCase(),codes=[...new Set([...Object.values(PRODUCT_COUNTRY_CURRENCIES),selected].filter(Boolean))].sort(),names={XAF:"Franc CFA (CEMAC)",XOF:"Franc CFA (UEMOA)",DZD:"Dinar algérien",CAD:"Dollar canadien",EUR:"Euro",USD:"Dollar américain"};return '<option value="">'+t("Choisir une devise","Select a currency")+"</option>"+codes.map(k=>'<option value="'+k+'"'+(k===selected?' selected':'')+'>'+k+(names[k]?' — '+names[k]:'')+'</option>').join("")}
// Listes Pays/Devise remplies seulement au clic (13/11/2026) : la page n'envoie que l'option choisie.
function countryOne(selected=""){const full=countryOptions(selected);const m=full.match(/<option value="[^"]*" data-currency="[^"]*" selected>[^<]*<\/option>/);return m?m[0]:full.slice(0,full.indexOf("</option>")+9)}
function currencyOne(current=""){const full=currencyOptions(current);const m=full.match(/<option value="[^"]*" selected>[^<]*<\/option>/);return m?m[0]:full.slice(0,full.indexOf("</option>")+9)}
function countryOptions(selected=""){
return`<option value="">${selected?"":"Choisir le pays"}</option>`+Object.entries(COUNTRIES).map((([k,n])=>`<option value="${k}" data-currency="${productCurrency(k)}"${k===selected?" selected":""}>${n}</option>`)).join("")}
const OFFER_TYPES=[["physical","Produit physique","Physical product"],["digital","Produit numérique","Digital product"],["service","Service","Service"]];
const OFFER_FLOWS={physical:[["physical_delivery","Livraison du colis","Parcel delivery"]],digital:[["digital_review","Paiement vérifié, puis envoi de l'accès","Payment checked, then access sent"]],service:[["service_quote","Devis","Quote"],["service_booking","Prise de rendez-vous","Booking"]]};
function offerOf(st,product){const P=String(product||"").trim().toUpperCase(),g=k=>String((st||{})[k+":"+P]??"");let type=g("offer_type").trim().toLowerCase();if(type!=="digital"&&type!=="service")type="physical";const fl=OFFER_FLOWS[type].map((x=>x[0]));const w=g("offer_workflow");const cur=g("offer_currency").trim().toUpperCase()
;return{type:type,unit:g("offer_unit").replace(/[<>\r\n]/g,"").trim().slice(0,48),workflow:fl.includes(w)?w:fl[0],currency:/^[A-Z]{3}$/.test(cur)?cur:"",name:g("offer_public_name").replace(/[<>\r\n]/g,"").trim().slice(0,80),claims:g("forbidden_claims")}}
const OF_CSS=`<style>.of-form input:not([type=hidden]),.of-form select{min-height:36px;height:36px;padding-top:6px;padding-bottom:6px}.of-form textarea{min-height:110px}.of-form .of-cnt{display:block;text-align:right;color:var(--muted);font-size:12px;margin-top:4px}.of-form .of-cnt.bad{color:var(--red,#d70015)}.of-form .of-cnt.ok{color:var(--green,#248a3d)}.of-form input::placeholder{text-transform:none}@media (pointer:coarse),(max-width:640px){.of-form input:not([type=hidden]),.of-form select{min-height:44px;height:44px}}</style>`;
function ofTip(fr,en){return""}
function ofClaimsN(v){return String(v||"").split("\n").filter((x=>x.trim())).length}
function offerForm(settings,product,i){const o=offerOf(settings,product),np=o.type!=="physical",flows=Object.entries(OFFER_FLOWS).flatMap((([k,l])=>l.map((x=>[k,...x]))))
;return`${OF_CSS}<form id="offer-form-${i}" class="of-form" data-product-offer novalidate>
<input type="hidden" name="product" value="${escapeHtml(product)}">
<label class="field"><span class="label">${t("Type d'offre","Offer type")} ${ofTip("Produit physique : un colis livré. Produit numérique : ebook, formation… l'accès est envoyé après vérification du paiement. Service : devis ou rendez-vous.","Physical: a delivered parcel. Digital: ebook, course… access sent after payment check. Service: quote or booking.")}</span><select name="offer_type" data-of-type>${OFFER_TYPES.map((([v,fr,en])=>`<option value="${v}" data-en="${escapeHtml(en)}"${v===o.type?" selected":""}>${fr}</option>`)).join("")}</select><small class="error" data-error="offer_type"></small></label>
<label class="field"><span class="label">${t("Pays de vente","Sales country")} <b class="req">*</b> ${ofTip("Le pays propose automatiquement sa devise.","The country automatically suggests its currency.")}</span><select name="country" data-of-country data-lazy-opts="country" required>${countryOne(settings["country:"+product]||"")}</select><small class="error" data-error="country"></small></label>
<label class="field"><span class="label">${t("Devise","Currency")} <b class="req">*</b> ${ofTip("Devise proposée selon le pays, mais modifiable. Aucun prix existant n'est converti.","Suggested from the country, but editable. Existing prices are not converted.")}</span><select name="offer_currency" data-of-currency data-lazy-opts="currency" required>${currencyOne(o.currency||productCurrency(settings["country:"+product]||""))}</select><small class="error" data-error="offer_currency"></small></label>

<label class="field"><span class="label">${t("Nom public","Public name")} ${ofTip("Le nom que l'agent donne au client. Vide = le nom du produit.","The name the agent gives the customer. Empty = the product name.")}</span><input name="offer_public_name" maxlength="80" autocomplete="off" placeholder="${escapeHtml(product)}" value="${escapeHtml(o.name)}"><small class="error" data-error="offer_public_name"></small></label>
<label class="field" data-of-np${np?"":" hidden"}><span class="label">${t("Déroulement","Process")} ${ofTip("Ce que fait l'agent quand le client est d'accord : il enregistre la demande et l'équipe prend le relais (aucun colis, aucune commande Meta).","What the agent does once the customer agrees: it records the request and the team takes over (no parcel, no Meta order).")}</span><select name="offer_workflow" data-of-flow>${flows.map((([k,v,fr,en])=>`<option value="${v}" data-type="${k}" data-en="${escapeHtml(en)}"${k===o.type&&v===o.workflow?" selected":""}>${fr}</option>`)).join("")}</select><small class="error" data-error="offer_workflow"></small></label>
<label class="field" data-of-np${np?"":" hidden"}><span class="label">${t("Unité vendue","Unit sold")} ${ofTip("Ce que le client achète, au singulier : accès, séance, heure, consultation… Vide = « unité ».","What the customer buys, singular: access, session, hour… Empty = “unit”.")}</span><input name="offer_unit" maxlength="48" autocomplete="off" placeholder="unité" value="${escapeHtml(o.unit)}"><small class="error" data-error="offer_unit"></small></label>

<div class="actions"><span class="msg" id="offer-msg-${i}"></span><button type="submit">${t("Valider","Save")}</button></div></form>`}
const PLANS=["both","orders","whatsapp"];
const PLAN_OFF={orders:new Set(["discussions","cmd_alertes","capi","comptes","audiences","numeros","clients","questions","produits","vendeur","paiements","reglages","relances"]),whatsapp:new Set(["cmd_commandes","cmd_saisie","cmd_livreur","cmd_livreurs"])};
const BRAND_LOGO_RE=/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/;
const COMPANY_KEYS=Object.freeze({company_address:220,company_city:80,company_country:80,company_phone:45,company_email:160,company_registration_no:100,company_tax_no:100});
let BRAND={name:"COB",logo:"",plan:"both",at:0};
async function loadBrand(env,force=false){
 if(!force&&Date.now()-BRAND.at<3e4)return BRAND;
 let m={};try{m=Object.fromEntries(((await env.DB.prepare("SELECT key,value FROM admin_settings WHERE key IN ('brand_name','brand_logo','plan','company_address','company_city','company_country','company_phone','company_email','company_registration_no','company_tax_no')").all()).results||[]).map(r=>[r.key,r.value]))}catch{}
 BRAND={name:String(m.brand_name||"").replace(/[<>"&]/g,"").trim().slice(0,40)||"COB",logo:BRAND_LOGO_RE.test(m.brand_logo||"")?m.brand_logo:"",plan:PLANS.includes(m.plan)?m.plan:"both",at:Date.now()};
 for(const [k,max]of Object.entries(COMPANY_KEYS))BRAND[k]=String(m[k]||"").trim().slice(0,max);
 return BRAND;
}
function brandName(){return BRAND.name||"COB"}
function planOf(){return BRAND.plan||"both"}
function t(fr,en){return`<span data-en="${escapeHtml(en)}">${fr}</span>`}
function subtabs(items,attr="data-go",cls="subtabs"){return`<nav class="${cls}">${items.map((([id,fr,en,badge=""])=>`<button type="button" ${attr}="${id}"><span data-en="${escapeHtml(en)}">${fr}</span>${badge?" "+badge:""}</button>`)).join("")}</nav>`}
function tabset(id,items,cls=""){const list=items.filter(Boolean)
;const tabs=list.filter((x=>!x[5]?.pop)),pops=list.filter((x=>x[5]?.pop));const popFor=k=>pops.filter((p=>p[5].pop===k||k===tabs[0]?.[0]&&!tabs.some((x=>x[0]===p[5].pop))))
;const popBtn=p=>p[0]==="offre-edit"?"":`<button type="button" class="small${/^(ajouter|nouveau)/.test(p[0])?" pri":""}" data-pop="pop-${escapeHtml(id)}-${p[0]}" data-pop-key="${p[0]}"><span data-en="${escapeHtml((/^(ajouter|nouveau)/.test(p[0])?"+ ":"✏️ ")+p[2])}">${(/^(ajouter|nouveau)/.test(p[0])?"+ ":"✏️ ")+p[1]}</span></button>`
;return`<div class="tabset${cls?" "+cls:""}${tabs.length===1?" single":""}" data-tabs="${escapeHtml(id)}">\n  <nav class="subtabs inner tabbar">${tabs.map((([k,fr,en,,badge=""])=>`<button type="button" data-tab="${k}"><span data-en="${escapeHtml(en)}">${fr}</span>${badge?" "+badge:""}</button>`)).join("")}</nav>\n  ${tabs.map((([k,,,html])=>`<div class="tabpane" data-pane="${k}">${popFor(k).length?`<div class="pane-tools">${popFor(k).map(popBtn).join("")}</div>`:""}${html}</div>`)).join("\n  ")}\n  ${pops.map((p=>`<div class="popform" id="pop-${escapeHtml(id)}-${p[0]}" data-title-fr="${escapeHtml(p[1])}" data-title-en="${escapeHtml(p[2])}" hidden>${p[3]}</div>`)).join("\n  ")}\n</div>`
}
function rowMenu(items){const list=items.filter(Boolean)
;return`<div class="rm"><button type="button" class="more" data-more aria-label="Options" title="Options">⋯</button><div class="menu" hidden>${list.map((it=>it.sep?'<div class="sep"></div>':it.head?`<div class="mh">${it.head}</div>`:`<button type="button" class="mi${it.on||it.radio?" on":""}${it.danger?" danger":""}" ${it.attrs||""}${it.disabled?" disabled":""}>${it.on!==undefined?'<span class="sw"></span>':it.radio!==undefined?'<span class="radio"></span>':""}<span>${it.label}</span></button>`)).join("")}</div></div>`
}
function switchBtn(on,attrs,labelOn,labelOff,name=""){return`<button type="button" class="switch${on?" on":""}" role="switch" aria-checked="${on}"${name?` aria-label="${escapeHtml(name)}"`:""} ${attrs}><span class="sw"></span><span class="sw-l"><span class="lon"${on?"":" hidden"}>${labelOn}</span><span class="loff"${on?" hidden":""}>${labelOff}</span></span></button>`}
const ICONS={check:'<path d="M20 6 9 17l-5-5"/>',"arrow-left-right":'<path d="M8 3 4 7l4 4"/><path d="M4 7h16"/><path d="m16 21 4-4-4-4"/><path d="M20 17H4"/>',diff:'<path d="M12 3v14"/><path d="M5 10h14"/><path d="M5 21h14"/>',file:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',
send:'<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>',upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>',"maximize-2":'<path d="M15 3h6v6"/><path d="m21 3-7 7"/><path d="m3 21 7-7"/><path d="M9 21H3v-6"/>',
pointer:'<path d="M22 14a8 8 0 0 1-8 8"/> <path d="M18 11v-1a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/> <path d="M14 10V9a2 2 0 0 0-2-2a2 2 0 0 0-2 2v1"/> <path d="M10 9.5V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v10"/> <path d="M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>',"arrow-down":'<path d="M12 5v14"/> <path d="m19 12-7 7-7-7"/>',
"arrow-up":'<path d="m5 12 7-7 7 7"/> <path d="M12 19V5"/>',ban:'<circle cx="12" cy="12" r="10"/> <path d="m4.9 4.9 14.2 14.2"/>',bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/> <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
"bell-off":'<path d="M8.7 3A6 6 0 0 1 18 8a21.3 21.3 0 0 0 .6 5"/> <path d="M17 17H3s3-2 3-9a4.67 4.67 0 0 1 .3-1.7"/> <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/> <path d="m2 2 20 20"/>',bike:'<circle cx="18.5" cy="17.5" r="3.5"/> <circle cx="5.5" cy="17.5" r="3.5"/> <circle cx="15" cy="5" r="1"/> <path d="M12 17.5V14l-3-3 4-3 2 3h2"/>',
bot:'<path d="M12 8V4H8"/> <rect width="16" height="12" x="4" y="8" rx="2"/> <path d="M2 14h2"/> <path d="M20 14h2"/> <path d="M15 13v2"/> <path d="M9 13v2"/>',
brain:'<path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/> <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/> <path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"/> <path d="M17.599 6.5a3 3 0 0 0 .399-1.375"/> <path d="M6.003 5.125A3 3 0 0 0 6.401 6.5"/> <path d="M3.477 10.896a4 4 0 0 1 .585-.396"/> <path d="M19.938 10.5a4 4 0 0 1 .585.396"/> <path d="M6 18a4 4 0 0 1-1.967-.516"/> <path d="M19.967 17.484A4 4 0 0 1 18 18"/>',
"calendar-days":'<path d="M8 2v4"/> <path d="M16 2v4"/> <rect width="18" height="18" x="3" y="4" rx="2"/> <path d="M3 10h18"/> <path d="M8 14h.01"/> <path d="M12 14h.01"/> <path d="M16 14h.01"/> <path d="M8 18h.01"/> <path d="M12 18h.01"/> <path d="M16 18h.01"/>',
camera:'<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/> <circle cx="12" cy="13" r="3"/>',"chart-column":'<path d="M3 3v16a2 2 0 0 0 2 2h16"/> <path d="M18 17V9"/> <path d="M13 17V5"/> <path d="M8 17v-3"/>',"circle-check":'<circle cx="12" cy="12" r="10"/> <path d="m9 12 2 2 4-4"/>',
"circle-dot":'<circle cx="12" cy="12" r="10"/> <circle cx="12" cy="12" r="1"/>',"circle-help":'<circle cx="12" cy="12" r="10"/> <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/> <path d="M12 17h.01"/>',"circle-x":'<circle cx="12" cy="12" r="10"/> <path d="m15 9-6 6"/> <path d="m9 9 6 6"/>',
clapperboard:'<path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z"/> <path d="m6.2 5.3 3.1 3.9"/> <path d="m12.4 3.4 3.1 4"/> <path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
"clipboard-list":'<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/> <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/> <path d="M12 11h4"/> <path d="M12 16h4"/> <path d="M8 11h.01"/> <path d="M8 16h.01"/>',clock:'<circle cx="12" cy="12" r="10"/> <polyline points="12 6 12 12 16 14"/>',
compass:'<path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"/> <circle cx="12" cy="12" r="10"/>',copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/> <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/> <polyline points="7 10 12 15 17 10"/> <line x1="12" x2="12" y1="15" y2="3"/>',eraser:'<path d="m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21"/> <path d="M22 21H7"/> <path d="m5 11 9 9"/>',
"external-link":'<path d="M15 3h6v6"/> <path d="M10 14 21 3"/> <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',"folder-kanban":'<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/> <path d="M8 10v4"/> <path d="M12 10v2"/> <path d="M16 10v6"/>',
globe:'<circle cx="12" cy="12" r="10"/> <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/> <path d="M2 12h20"/>',hand:'<path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/> <path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/> <path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/> <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>',
"hand-helping":'<path d="M11 12h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 14"/> <path d="m7 18 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9"/> <path d="m2 13 6 6"/>',
hourglass:'<path d="M5 22h14"/> <path d="M5 2h14"/> <path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"/> <path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/>',image:'<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/> <circle cx="9" cy="9" r="2"/> <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
"key-round":'<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/> <circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',
lightbulb:'<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/> <path d="M9 18h6"/> <path d="M10 22h4"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/> <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
lock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/> <path d="M7 11V7a5 5 0 0 1 10 0v4"/>',"lock-open":'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/> <path d="M7 11V7a5 5 0 0 1 9.9-1"/>',mail:'<rect width="20" height="16" x="2" y="4" rx="2"/> <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
map:'<path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"/> <path d="M15 5.764v15"/> <path d="M9 3.236v15"/>',
"map-pin":'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/> <circle cx="12" cy="10" r="3"/>',"message-circle":'<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',mic:'<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/> <path d="M19 10v2a7 7 0 0 1-14 0v-2"/> <line x1="12" x2="12" y1="19" y2="22"/>',
move:'<path d="M12 2v20"/> <path d="m15 19-3 3-3-3"/> <path d="m19 9 3 3-3 3"/> <path d="M2 12h20"/> <path d="m5 9-3 3 3 3"/> <path d="m9 5 3-3 3 3"/>',navigation:'<polygon points="3 11 22 2 13 21 11 13 3 11"/>',
"notebook-pen":'<path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4"/> <path d="M2 6h4"/> <path d="M2 10h4"/> <path d="M2 14h4"/> <path d="M2 18h4"/> <path d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"/>',
package:'<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/> <path d="M12 22V12"/> <path d="m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7"/> <path d="m7.5 4.27 9 5.15"/>',paperclip:'<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',
pause:'<rect x="14" y="4" width="4" height="16" rx="1"/> <rect x="6" y="4" width="4" height="16" rx="1"/>',pencil:'<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/> <path d="m15 5 4 4"/>',
phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',play:'<polygon points="6 3 20 12 6 21 6 3"/>',
plus:'<path d="M5 12h14"/> <path d="M12 5v14"/>',receipt:'<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/> <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/> <path d="M12 17.5v-11"/>',
recycle:'<path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5"/> <path d="M11 19h8.203a1.83 1.83 0 0 0 1.556-.89 1.784 1.784 0 0 0 0-1.775l-1.226-2.12"/> <path d="m14 16-3 3 3 3"/> <path d="M8.293 13.596 7.196 9.5 3.1 10.598"/> <path d="m9.344 5.811 1.093-1.892A1.83 1.83 0 0 1 11.985 3a1.784 1.784 0 0 1 1.546.888l3.943 6.843"/> <path d="m13.378 9.633 4.096 1.098 1.097-4.096"/>',
"refresh-cw":'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/> <path d="M21 3v5h-5"/> <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/> <path d="M8 16H3v5"/>',repeat:'<path d="m17 2 4 4-4 4"/> <path d="M3 11v-1a4 4 0 0 1 4-4h14"/> <path d="m7 22-4-4 4-4"/> <path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/> <path d="M3 3v5h5"/>',route:'<circle cx="6" cy="19" r="3"/> <path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/> <circle cx="18" cy="5" r="3"/>',search:'<circle cx="11" cy="11" r="8"/> <path d="m21 21-4.3-4.3"/>',
settings:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/> <circle cx="12" cy="12" r="3"/>',
siren:'<path d="M7 18v-6a5 5 0 1 1 10 0v6"/> <path d="M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2z"/> <path d="M21 12h1"/> <path d="M18.5 4.5 18 5"/> <path d="M2 12h1"/> <path d="M12 2v1"/> <path d="m4.929 4.929.707.707"/> <path d="M12 12v6"/>',"skip-back":'<polygon points="19 20 9 12 19 4 19 20"/> <line x1="5" x2="5" y1="19" y2="5"/>',
"skip-forward":'<polygon points="5 4 15 12 5 20 5 4"/> <line x1="19" x2="19" y1="5" y2="19"/>',smartphone:'<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/> <path d="M12 18h.01"/>',
sparkles:'<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/> <path d="M20 3v4"/> <path d="M22 5h-4"/> <path d="M4 17v2"/> <path d="M5 18H3"/>',
star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',
tag:'<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/> <circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',target:'<circle cx="12" cy="12" r="10"/> <circle cx="12" cy="12" r="6"/> <circle cx="12" cy="12" r="2"/>',
timer:'<line x1="10" x2="14" y1="2" y2="2"/> <line x1="12" x2="15" y1="14" y2="11"/> <circle cx="12" cy="14" r="8"/>',"trash-2":'<path d="M3 6h18"/> <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/> <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/> <line x1="10" x2="10" y1="11" y2="17"/> <line x1="14" x2="14" y1="11" y2="17"/>',
"trending-up":'<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/> <polyline points="16 7 22 7 22 13"/>',"triangle-alert":'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/> <path d="M12 9v4"/> <path d="M12 17h.01"/>',
truck:'<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/> <path d="M15 18H9"/> <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/> <circle cx="17" cy="18" r="2"/> <circle cx="7" cy="18" r="2"/>',"undo-2":'<path d="M9 14 4 9l5-5"/> <path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"/>',
user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/> <circle cx="12" cy="7" r="4"/>',"user-round":'<circle cx="12" cy="8" r="5"/> <path d="M20 21a8 8 0 0 0-16 0"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/> <circle cx="9" cy="7" r="4"/> <path d="M22 21v-2a4 4 0 0 0-3-3.87"/> <path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
"volume-1":'<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/> <path d="M16 9a5 5 0 0 1 0 6"/>',
"volume-2":'<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/> <path d="M16 9a5 5 0 0 1 0 6"/> <path d="M19.364 18.364a9 9 0 0 0 0-12.728"/>',
"volume-x":'<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/> <line x1="22" x2="16" y1="9" y2="15"/> <line x1="16" x2="22" y1="9" y2="15"/>',
wallet:'<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/> <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',x:'<path d="M18 6 6 18"/> <path d="m6 6 12 12"/>',
store:'<path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/> <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/> <path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/> <path d="M2 7h20"/> <path d="M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7"/>',
"messages-square":'<path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z"/> <path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1"/>',"chevron-left":'<path d="m15 18-6-6 6-6"/>'};
function ic(n,cls="ic"){return ICONS[n]?`<svg class="${cls}" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]}</svg>`:""}
const BRAND_FOOT="";
const LLM_CHOICES=[["","Standard (recommandé)","Standard (recommended)"],["openai/gpt-oss-120b","Standard, serveur rapide en premier","Standard, fast server first"],["@cf/openai/gpt-oss-120b","Standard, serveur principal seul","Standard, main server only"],["claude-haiku-5-5","Premium (clé à fournir)","Premium (key required)"],["deepseek-flash","DeepSeek Flash (clé à fournir)","DeepSeek Flash (key required)"]];
async function listEmployees(env){const r=await env.DB.prepare(`\n    SELECT id, matricule, name, phone, role, active, failed_attempts, locked_until, created_at\n    FROM agent_employees ORDER BY active DESC, name`).all();return r.results||[]}
async function listEmails(env){
const r=await env.DB.prepare(`SELECT id, email, active, created_at FROM agent_notify_emails ORDER BY active DESC, email`).all();return r.results||[]}
async function listNotes(env){
const r=await env.DB.prepare(`\n    SELECT id, cob_number, product_name, content, active, status, author_name, author_matricule, created_at, reviewed_at, reviewed_by, topic, use_when, replaces, replaced_by, archived_at\n    FROM agent_knowledge_notes\n    ORDER BY CASE WHEN status = 'pending' AND active = 1 THEN 0 ELSE 1 END, id DESC\n    LIMIT 300`).all();return r.results||[]}
async function listMediaAdmin(env){
const r=await env.DB.prepare(`\n    SELECT id, cob_number, product_name, kind, mime, size, description, auto_send, sort_order, status, active, author_name, created_at, topic, use_when, replaces, replaced_by, archived_at\n    FROM agent_media WHERE product_name NOT IN ('#FIRST', '#EXPEDITION') ORDER BY product_name, CASE kind WHEN 'image' THEN 0 WHEN 'video' THEN 1 ELSE 2 END, sort_order, id LIMIT 1000`).all()
;return r.results||[]}
let firstTablesReady=false;
async function ensureFirstTables(env){if(firstTablesReady)return
;await env.DB.batch([env.DB.prepare(`CREATE TABLE IF NOT EXISTS agent_first_seqs (id INTEGER PRIMARY KEY AUTOINCREMENT, product_name TEXT NOT NULL, name TEXT NOT NULL, numbers TEXT NOT NULL DEFAULT '', active INTEGER NOT NULL DEFAULT 1, created_at TEXT NOT NULL, updated_at TEXT NOT NULL)`),env.DB.prepare(`CREATE TABLE IF NOT EXISTS agent_first_items (id INTEGER PRIMARY KEY AUTOINCREMENT, seq_id INTEGER NOT NULL, sort_order INTEGER NOT NULL DEFAULT 0, kind TEXT NOT NULL, text TEXT, media_id INTEGER, created_at TEXT NOT NULL)`),env.DB.prepare(`CREATE TABLE IF NOT EXISTS agent_first_sends (conversation_id TEXT PRIMARY KEY, seq_id INTEGER NOT NULL, product_name TEXT, cob_number TEXT, sent_at TEXT NOT NULL)`)])
;firstTablesReady=true}
async function migrateFirstMessages(env){const rows=(await env.DB.prepare(`SELECT key, value FROM agent_settings WHERE key LIKE 'first_messages:%' OR key LIKE 'first_messages_on:%' OR key LIKE 'first_migrated:%'`).all()).results||[];const st=Object.fromEntries(rows.map((r=>[r.key,r.value])));const now=(new Date).toISOString()
;for(const r of rows.filter((r=>r.key.startsWith("first_messages:")))){const product=r.key.slice("first_messages:".length);if(st["first_migrated:"+product])continue;const parts=String(r.value||"").split(/\n\s*-{3,}\s*\n/).map((x=>x.trim())).filter(Boolean);const has=await env.DB.prepare(`SELECT 1 AS x FROM agent_first_seqs WHERE product_name = ? LIMIT 1`).bind(product).first()
;if(parts.length&&!has){const on=String(st["first_messages_on:"+product]??"1")!=="0"?1:0;const s=await env.DB.prepare(`INSERT INTO agent_first_seqs (product_name, name, numbers, active, created_at, updated_at) VALUES (?, 'Variante A', '', ?, ?, ?)`).bind(product,on,now,now).run();const sid=s.meta.last_row_id
;await env.DB.batch(parts.map(((x,k)=>env.DB.prepare(`INSERT INTO agent_first_items (seq_id, sort_order, kind, text, created_at) VALUES (?, ?, 'text', ?, ?)`).bind(sid,(k+1)*10,x.slice(0,1e3),now))))}
await env.DB.prepare(`INSERT INTO agent_settings (key, value, updated_at) VALUES (?, '1', ?) ON CONFLICT(key) DO UPDATE SET value = '1', updated_at = excluded.updated_at`).bind("first_migrated:"+product,now).run()}}
async function listFirstSeqs(env){await ensureFirstTables(env);await migrateFirstMessages(env).catch((()=>{}))
;const[s,it,st]=await Promise.all([env.DB.prepare(`SELECT * FROM agent_first_seqs ORDER BY product_name, id`).all(),env.DB.prepare(`SELECT i.id, i.seq_id, i.sort_order, i.kind, i.text, i.media_id, m.mime, m.size, m.description FROM agent_first_items i LEFT JOIN agent_media m ON m.id = i.media_id ORDER BY i.seq_id, i.sort_order, i.id`).all(),env.DB.prepare(`SELECT s.seq_id, COUNT(*) AS sent,\n        SUM(CASE WHEN EXISTS (SELECT 1 FROM agent_messages x WHERE x.conversation_id = s.conversation_id AND x.role = 'user' AND x.created_at > s.sent_at) THEN 1 ELSE 0 END) AS replied,\n        SUM(CASE WHEN EXISTS (SELECT 1 FROM agent_orders o WHERE o.conversation_id = s.conversation_id) THEN 1 ELSE 0 END) AS ordered\n      FROM agent_first_sends s GROUP BY s.seq_id`).all().catch((()=>({
results:[]})))]);const items=it.results||[],stats=Object.fromEntries((st.results||[]).map((r=>[r.seq_id,r])));return(s.results||[]).map((q=>({...q,items:items.filter((x=>x.seq_id===q.id)),stats:stats[q.id]||{sent:0,replied:0,ordered:0}})))}
function parseVoices(text){return String(text||"").split("\n").map((l=>l.split("="))).filter((p=>p.length>=2)).map((p=>({name:p[0].trim().slice(0,40),id:p.slice(1).join("=").trim()}))).filter((v=>v.name&&v.id))}
function voiceIdentity(v){if(!v)return null;const g=/\((femme|f|woman)\)/i.test(v.name)?"f":/\((homme|h|m|man)\)/i.test(v.name)?"m":"";const name=v.name.replace(/\([^)]*\)/g,"").replace(/\s+/g," ").trim();return g&&name?{name:name,gender:g}:null}
function productIdentity(settings,product){const vid=settings["voice_id:"+product]||settings.voice_id||""
;return voiceIdentity(parseVoices(settings.voices).find((v=>v.id===vid)))}
async function getPlaybook(env){const row=await env.DB.prepare(`SELECT value FROM agent_settings WHERE key = 'playbook'`).first();return row?.value||""}
async function listPayments(env){const r=await env.DB.prepare(`SELECT * FROM agent_payment_methods ORDER BY active DESC, country, city`).all();return r.results||[]}
async function listStock(env){
const r=await env.DB.prepare(`SELECT product_name, city_key, city, status, restock_date, updated_at, updated_by FROM agent_stock ORDER BY product_name, city`).all().catch((()=>({results:[]})));return r.results||[]}
async function knownPlaces(env){
const refs=(await env.DB.prepare(`SELECT kind, name FROM cmd_refs WHERE kind IN ('country', 'city') AND active = 1`).all().catch((()=>({results:[]})))).results||[];const pays=(await env.DB.prepare(`SELECT country AS name FROM agent_payment_methods`).all().catch((()=>({results:[]})))).results||[];return{
countries:[...new Set([...refs.filter((r=>r.kind==="country")).map((r=>r.name)),...pays.map((r=>r.name))].filter(Boolean).map(String))],cities:[...new Set(refs.filter((r=>r.kind==="city")).map((r=>String(r.name))))]}}
async function getAgentSettings(env){const r=await env.DB.prepare(`SELECT key, value FROM agent_settings`).all();const s={};for(const row of r.results||[])s[row.key]=row.value;return s}
let suggestionsReady=false;
async function listSuggestions(env){
if(!suggestionsReady){suggestionsReady=true;await env.DB.prepare(`CREATE TABLE IF NOT EXISTS agent_suggestions (id INTEGER PRIMARY KEY AUTOINCREMENT, cob_number TEXT, kind TEXT NOT NULL DEFAULT 'autre', text TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'pending', decided_by TEXT, decided_at TEXT, done_at TEXT, done_note TEXT, sent_at TEXT, created_at TEXT NOT NULL)`).run().catch((()=>{}))}
const r=await env.DB.prepare(`SELECT s.*, (SELECT MAX(a.matricule) FROM cob_meta_accounts a WHERE a.whatsapp_number = s.cob_number) AS matricule FROM agent_suggestions s\n    WHERE s.status <> 'deleted' AND NOT (s.status = 'pending' AND s.created_at < ?) AND NOT (s.status <> 'pending' AND COALESCE(s.decided_at, s.created_at) < ?)\n    ORDER BY CASE s.status WHEN 'pending' THEN 0 WHEN 'approved' THEN 1 ELSE 2 END, s.id DESC LIMIT 200`).bind(new Date(Date.now()-864e5).toISOString(),new Date(Date.now()-2*864e5).toISOString()).all().catch((()=>({
results:[]})));return r.results||[]}
function suggestionsPane(list,canDecide=true){const kind={code:t("Code","Code"),vente:t("Vente","Sales"),fiche:t("Fiche vendeur","Seller sheet"),autre:t("Autre","Other")}
;const state=x=>x.status==="pending"?`<span class="badge warn">${t("À décider","To decide")}</span>`:x.status==="refused"?`<span class="badge">${t("Refusée","Rejected")}</span>`:x.done_at?`<span class="badge good">${t("Faite","Done")}</span>`:`<span class="badge good">${t("Approuvée","Approved")}</span>${x.kind==="code"?`<br><small class="muted">${t("à réaliser par Claude","to be done by Claude")}</small>`:""}`
;const rows=list.map((x=>`<tr class="${x.status==="refused"?"off":""}">\n      <td><b>n°${x.id}</b><br><small class="muted">${escapeHtml(String(x.created_at||"").slice(0,10))}${x.matricule?" · "+escapeHtml(x.matricule):""}</small></td>\n      <td>${kind[x.kind]||kind.autre}</td>\n      <td class="content">${escapeHtml(x.text)}${x.done_note?`<br><small class="muted">${escapeHtml(x.done_note)}</small>`:""}</td>\n      <td>${state(x)}${x.decided_by?`<br><small class="muted">${escapeHtml(x.decided_by)}</small>`:""}</td>\n      <td class="btns">${!canDecide?"":`<button type="button" class="small ghost" data-del="sug" data-id="${x.id}" data-sugdel="${x.id}">${t("Effacer","Delete")}</button>`}${!canDecide?"":x.status==="pending"?`<button type="button" class="ghost" data-sug="${x.id}" data-act="refuse">${t("Refuser","Reject")}</button><button type="button" data-sug="${x.id}" data-act="approve">${t("Approuver","Approve")}</button>`:x.status==="approved"&&!x.done_at?`<button type="button" class="ghost" data-sug="${x.id}" data-act="done">${t("Marquer faite","Mark done")}</button>`:""}</td>\n    </tr>`)).join("")
;return`\n    \n    <div class="table-wrap"><table>\n      <thead><tr><th>${t("N°","No.")}</th><th>${t("Type","Type")}</th><th>${t("Suggestion","Suggestion")}</th><th>${t("Statut","Status")}</th><th class="btns">${t("Action","Action")}</th></tr></thead>\n      <tbody>${rows||`<tr><td colspan="5">${t("Aucune suggestion pour l'instant.","No suggestion yet.")}</td></tr>`}</tbody>\n    </table></div>`
}
async function listAgentNumbers(env){
const r=await env.DB.prepare(`\n    SELECT p.whatsapp_number, p.product_name, COALESCE(n.active, 0) AS active, COALESCE(n.reply_clients, 1) AS reply_clients,\n      (SELECT MAX(a.matricule) FROM cob_meta_accounts a WHERE a.whatsapp_number = p.whatsapp_number) AS matricule\n    FROM (SELECT DISTINCT whatsapp_number,product_name FROM cob_fiches) p LEFT JOIN agent_numbers n ON n.whatsapp_number = p.whatsapp_number\n    ORDER BY matricule, p.product_name, p.whatsapp_number`).all().catch((()=>env.DB.prepare(`\n    SELECT p.whatsapp_number, p.product_name, COALESCE(n.active, 0) AS active, COALESCE(n.reply_clients, 1) AS reply_clients\n    FROM (SELECT DISTINCT whatsapp_number,product_name FROM cob_fiches) p LEFT JOIN agent_numbers n ON n.whatsapp_number = p.whatsapp_number\n    ORDER BY p.product_name, p.whatsapp_number`).all()))
;return r.results||[]}
async function listQuestions(env,who){
 const tid=String(who?.tenant_id||"");if(!tid||(!who?.full&&(!who?.perms||levelOf(who,"questions")<1)))return [];
 const r=await env.DB.prepare("SELECT q.id,q.product_name,q.cob_number,q.conversation_id,q.customer_number,q.question,q.status,q.answer,q.answered_at,q.answered_by,q.reviewed_by,q.reviewed_at,q.relayed_at,q.created_at,(SELECT t.employee_name || '|' || t.taken_at FROM agent_takeovers t JOIN agent_conversations c ON c.conversation_id=t.conversation_id WHERE t.conversation_id=q.conversation_id AND t.released_at IS NULL AND c.paused_until>? ORDER BY t.id DESC LIMIT 1) AS taken FROM agent_questions q WHERE EXISTS(SELECT 1 FROM agent_conversations c JOIN cob_meta_accounts a ON a.whatsapp_number=c.cob_number AND a.zernio_account_id=c.account_id WHERE c.conversation_id=q.conversation_id AND c.cob_number=q.cob_number AND c.customer_number=q.customer_number AND a.tenant_id=? AND a.active=1 AND NOT EXISTS(SELECT 1 FROM cob_wa_removed_accounts r WHERE r.account_id=a.id) AND (SELECT COUNT(DISTINCT m.tenant_id) FROM cob_meta_accounts m WHERE m.active=1 AND m.whatsapp_number=c.cob_number AND m.zernio_account_id=c.account_id)=1) ORDER BY CASE q.status WHEN 'open' THEN 0 ELSE 1 END,q.id DESC LIMIT 200").bind(new Date().toISOString(),tid).all();
 return r.results||[];
}
async function listKnowledgeGaps(env,who){const tid=String(who?.tenant_id||"");if(!tid||(!who.full&&(levelOf(who,"questions")<2||levelOf(who,"produits")<2)))return [];const r=await env.DB.prepare("SELECT g.source_question_id AS id,f.product_name,f.country,g.created_at "+"FROM cob_knowledge_gaps g JOIN cob_fiches f ON f.id=g.fiche_id JOIN agent_questions q ON q.id=g.source_question_id JOIN agent_conversations c ON c.conversation_id=q.conversation_id AND c.customer_number=q.customer_number AND c.cob_number=q.cob_number WHERE g.state='pending' AND f.tenant_id=? AND f.whatsapp_number=q.cob_number AND UPPER(TRIM(f.product_name))=UPPER(TRIM(q.product_name)) AND (COALESCE(TRIM(c.product_name),'')='' OR UPPER(TRIM(c.product_name))=UPPER(TRIM(f.product_name))) AND (COALESCE(TRIM(c.country_code),'')='' OR UPPER(TRIM(c.country_code))=UPPER(TRIM(f.country))) AND EXISTS(SELECT 1 FROM cob_meta_accounts a WHERE a.tenant_id=f.tenant_id AND a.active=1 AND a.whatsapp_number=c.cob_number AND a.zernio_account_id=c.account_id AND UPPER(TRIM(a.product_name))=UPPER(TRIM(f.product_name)) AND NOT EXISTS(SELECT 1 FROM cob_wa_removed_accounts r WHERE r.account_id=a.id)) AND (SELECT COUNT(DISTINCT a.tenant_id) FROM cob_meta_accounts a WHERE a.active=1 AND a.whatsapp_number=c.cob_number AND a.zernio_account_id=c.account_id)=1"+" ORDER BY g.created_at,g.source_question_id LIMIT 100").bind(tid).all();return r.results||[]}
async function listProductSheets(env){
const r=await env.DB.prepare(`\n    SELECT p.product_name, s.sheet, s.updated_at,\n      (SELECT GROUP_CONCAT(DISTINCT whatsapp_number) FROM cob_fiches c WHERE UPPER(TRIM(c.product_name)) = p.product_name) AS numbers\n    FROM (SELECT product_name FROM cob_catalog_products WHERE active = 1) p\n    LEFT JOIN agent_products s ON s.product_name = p.product_name\n    ORDER BY p.product_name`).all()
;return r.results||[]}
const NOTE_STATUS={pending:["En attente","Pending"],approved:["Validée","Approved"],
rejected:["Refusée","Rejected"]};
const KIND_NAME={image:["Photo","Photo"],video:["Vidéo","Video"],audio:["Vocal","Voice note"]};
const TOPIC_NAME={presentation:["Présentation","Presentation"],prix:["Prix","Price"],promo:["Promotion","Promotion"],livraison:["Livraison","Delivery"],paiement:["Paiement","Payment"],utilisation:["Mode d'emploi","How to use"],resultats:["Résultats","Results"],
avis:["Avis clients","Reviews"],objection:["Objections","Objections"],commande:["Commande","Order"],autre:["Autre","Other"]};
function classLine(x){const[fr,en]=TOPIC_NAME[x.topic]||["Sans sujet","No topic"]
;return`<br><small><b>${t(fr,en)}</b>${x.use_when?" · "+escapeHtml(String(x.use_when).slice(0,160)):""}</small>`+(x.archived_at?`<br><span class="badge bad">${t("Archivé","Archived")}${x.replaced_by?" · "+t("remplacé par ","replaced by ")+escapeHtml(x.replaced_by):""}</span>`:"")+(x.replaces&&!x.archived_at?`<br><small>${t("Remplace","Replaces")} ${escapeHtml(x.replaces)}${x.status==="pending"?t(" (à la validation)"," (on approval)"):""}</small>`:"")
}
function statusBadge(status){const[fr,en]=NOTE_STATUS[status]||[escapeHtml(status),String(status??"")];return`<span class="badge ${status==="pending"?"warn":status==="approved"?"good":"bad"}">${t(fr,en)}</span>`}
function delBtn(kind,id,tipFr,tipEn,extra=""){
return`<button type="button" class="small danger" data-del="${kind}" data-id="${escapeHtml(String(id))}"${extra}>${t("Supprimer","Delete")}</button>`}
function audioBtn(src){return`<button type="button" class="aplay" data-audio="${escapeHtml(src)}" aria-label="Écouter" data-tip="Écouter" data-tip-en="Listen">${ic("play")}</button>`}
function mediaRow(x){const[kfr,ken]=KIND_NAME[x.kind]||["Fichier","File"];const desc=String(x.description||"").replace(/^\[(Image|Vocal|Video)\]\s*/,"");const on=Number(x.active)===1,auto=Number(x.auto_send)===1
;return`\n    <tr class="${on?"":"off"}">\n      <td>${x.kind==="image"?`<img src="/agent/media/${Number(x.id)}" alt="" loading="lazy" decoding="async" style="max-width:102px;max-height:82px;border-radius:8px">`:x.kind==="video"?`<video controls preload="none" src="/agent/media/${x.id}" style="max-width:164px;max-height:104px;border-radius:8px"></video>`:audioBtn(`/agent/media/${Number(x.id)}`)}\n        <br><small><b>${t(kfr,ken)}</b> · ${t("Ordre","Order")} ${escapeHtml(String(x.sort_order??""))}</small></td>\n      <td class="content" data-dbl><small>${escapeHtml(desc.slice(0,300))}</small><br><small>${t("par","by")} ${escapeHtml(x.author_name||"?")}</small>${classLine(x)}</td>\n      <td>${statusBadge(x.status)}${x.product_name==="*"?` <span class="badge">🌍 ${t("Tous les produits","All products")}</span>`:""}<br>\n        <small>${auto?t("Présentation (si rien n'est parti après 3 réponses)","Presentation (if nothing was sent after 3 replies)"):t("Envoyé sur demande","Sent on request")}</small></td>\n      <td class="btns">${delBtn("media",x.id,"Supprime le fichier et sa ligne, pour de bon.","Removes the file and its row for good.",x.product_name==="*"?' data-all="1"':"")}${rowMenu([{
label:"✏️ "+t("Modifier…","Edit…"),attrs:`data-media="${x.id}" data-act="edit" data-desc="${escapeHtml(desc)}" data-topic="${escapeHtml(x.topic||"")}" data-when="${escapeHtml(x.use_when||"")}" data-order="${escapeHtml(String(x.sort_order??""))}"`},{sep:true},{label:t("Utilisé par l'agent (actif)","Used by the agent (active)"),on:on,
attrs:`data-media="${x.id}" data-act="active" data-val="${on?"0":"1"}"`},{label:t("Fichier de présentation","Presentation file"),on:auto,attrs:`data-media="${x.id}" data-act="auto" data-val="${auto?"0":"1"}"`},{sep:true},{label:t("Validé","Approved"),radio:x.status==="approved",disabled:x.status==="approved",attrs:`data-media="${x.id}" data-act="status" data-val="approved"`},{
label:t("Refusé","Rejected"),radio:x.status==="rejected",disabled:x.status==="rejected",attrs:`data-media="${x.id}" data-act="status" data-val="rejected"`}])}</td>\n    </tr>`}
function noteRow(n){const content=String(n.content||"");const short=content.length>180?content.slice(0,180)+"…":content;const on=Number(n.active)===1
;return`\n    <tr class="${on?"":"off"}">\n      <td>${statusBadge(n.status)}${on?"":`<br><small>${t("désactivée","disabled")}</small>`}</td>\n      <td><small>${escapeHtml(n.author_name||"?")}${n.author_matricule?" ("+escapeHtml(n.author_matricule)+")":""}<br>${escapeHtml(String(n.created_at||"").slice(0,16).replace("T"," "))}</small></td>\n      <td class="content" data-dbl>${content.length>180?`<details><summary>${escapeHtml(short)}</summary><div>${escapeHtml(content)}</div></details>`:escapeHtml(content)}${classLine(n)}</td>\n      <td class="btns">${delBtn("note",n.id,"Supprime cette note pour de bon.","Removes this note for good.")}${rowMenu([{
label:"✏️ "+t("Modifier…","Edit…"),attrs:`data-note="${n.id}" data-act="edit" data-content="${escapeHtml(content)}" data-topic="${escapeHtml(n.topic||"")}" data-when="${escapeHtml(n.use_when||"")}"`},{sep:true},{label:t("Utilisée par l'agent (active)","Used by the agent (active)"),on:on,attrs:`data-note="${n.id}" data-act="active" data-val="${on?"0":"1"}"`},{sep:true},{
label:t("Validée","Approved"),radio:n.status==="approved",disabled:n.status==="approved",attrs:`data-note="${n.id}" data-act="status" data-val="approved"`},{label:t("Refusée","Rejected"),radio:n.status==="rejected",disabled:n.status==="rejected",attrs:`data-note="${n.id}" data-act="status" data-val="rejected"`}])}</td>\n    </tr>`}
function productChecks(p,settings,pm,pn,payments,agentNumbers,questions){const sheet=String(p.sheet||"");const low=sheet.toLowerCase();const has=re=>re.test(low);const code=String(settings["country:"+p.product_name]||"").toUpperCase();const countryName=COUNTRIES[code]||"";const norm=v=>String(v||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").trim()
;const count=k=>pm.filter((x=>x.kind===k&&Number(x.active)===1&&x.status==="approved")).length;const nums=agentNumbers.filter((n=>String(n.product_name||"").toUpperCase()===p.product_name));const openQ=questions.filter((q=>q.status==="open"&&String(q.product_name||"").toUpperCase()===p.product_name)).length;const pending=pn.filter((n=>n.status==="pending"&&Number(n.active)===1)).length
;const officialGrid=String(settings["price_grid_lines:"+p.product_name]||"").trim();const hasOfficialPrice=officialGrid.split(/\r?\n/).some(line=>/^\d+\s*,\s*\d+/.test(line));const hasStructuredNegotiation=String(settings["max_discount:"+p.product_name]??"").trim()!==""||officialGrid.split(/\r?\n/).some(line=>line.split(",").length>=3);const items=[{ok:Boolean(countryName),req:true,fr:"Pays des clients choisi",en:"Customers' country chosen",tab:"fiche",pane:"pays"},{ok:sheet.trim().length>=200,req:true,fr:"Fiche produit remplie",en:"Product sheet filled in",tab:"fiche",pane:"texte"},{ok:hasOfficialPrice||/\d[\d\s.]*\s*(fcfa|f\b|francs|xaf|xof|€|\$)/i.test(sheet)||has(/\bprix\b/),req:true,fr:"Fiche : prix par quantité",
en:"Sheet: price per quantity",tab:"fiche",pane:"texte"},{ok:hasStructuredNegotiation||has(/palier|prix minimum|n[ée]gociation|r[ée]duction/),req:true,fr:"Fiche : paliers de négociation (prix minimum)",en:"Sheet: negotiation steps (minimum price)",tab:"fiche",pane:"texte"},{ok:has(/livraison|livr[ée]/),req:true,fr:"Fiche : livraison (villes, délais, frais)",en:"Sheet: delivery (cities, delays, fees)",tab:"fiche",
pane:"texte"},{ok:has(/paiement|payer|pay[ée]|cash|mobile money|orange money|momo/),req:true,fr:"Fiche : mode de paiement",en:"Sheet: payment method",tab:"fiche",pane:"texte"},{ok:has(/utilis|mode d.emploi|application|appliquer|comment l/),req:false,fr:"Fiche : mode d'utilisation",en:"Sheet: how to use",tab:"fiche",pane:"texte"},{ok:has(/r[ée]sultat|avantage|b[ée]n[ée]fice|efficac/),req:false,
fr:"Fiche : avantages et résultats",en:"Sheet: benefits and results",tab:"fiche",pane:"texte"},{ok:has(/contre.?indication|danger|enceinte|allerg|pr[ée]caution|effet/),req:false,fr:"Fiche : précautions (enceinte, allergie...)",en:"Sheet: precautions (pregnancy, allergy...)",tab:"fiche",pane:"texte"},{ok:Boolean(settings["voice_id:"+p.product_name]||settings.voice_id),req:true,fr:"Voix choisie (ou voix par défaut)",
en:"Voice chosen (or default voice)",tab:"fiche",pane:"pays"},{ok:Boolean(productIdentity(settings,p.product_name)),req:true,fr:"Identité de la voix (prénom + genre)",en:"Voice identity (name + gender)",tab:"fiche",pane:"pays"},{ok:count("image")>0,req:true,fr:"Au moins une photo validée",en:"At least one approved photo",tab:"medias",pane:"ajouter"},{
ok:count("video")>0,req:false,fr:"Au moins une vidéo validée",en:"At least one approved video",tab:"medias",pane:"ajouter"},{ok:count("audio")>0,req:false,fr:"Au moins un vocal validé",en:"At least one approved voice note",tab:"medias",pane:"ajouter"},{
ok:nums.some((n=>Number(n.active)===1)),req:true,fr:"Numéro WhatsApp avec l'agent activé",en:"WhatsApp number with the agent on",href:"/#liste"},{ok:!countryName||payments.some((x=>Number(x.active)===1&&norm(x.country)===norm(countryName))),req:false,fr:`Moyen de paiement à distance pour ${countryName||"le pays"}`,en:`Remote payment method for ${countryName||"the country"}`,go:"paiements"},{
ok:openQ===0,req:false,fr:`Questions clients sans réponse (${openQ})`,en:`Unanswered customer questions (${openQ})`,go:"questions"}];return{items:items,missingReq:items.filter((x=>!x.ok&&x.req)).length,missingTip:items.filter((x=>!x.ok&&!x.req)).length,countryName:countryName}}
function numField(settings,def,label,help){const[k,min,max]=def;return`<label class="field"><span class="label">${label}</span><input name="${k}" type="number" min="${min}" max="${max}" step="1" inputmode="numeric" value="${escapeHtml(settingValue(settings,def))}"><small class="error" data-error="${k}"></small></label>`}
function settingsFormIn(id,group,inner,btn){return`<div class="lim-form" data-for="${id}"><input type="hidden" name="group" value="${group}" form="${id}"><div class="grid">${inner}</div>\n      <div class="actions"><span class="msg" id="${id}-msg"></span><button type="submit" form="${id}">${btn||t("Enregistrer","Save")}</button></div></div>`}
function destPanel(settings,emps,cobNums=[]){const live=new Set(emps.map((e=>String(e.id))))
;const tip=(fr,en)=>""
;const fromTip=tip("Numéro WhatsApp qui envoie ce message à l'équipe. Il faut que la personne ait écrit à ce numéro dans les dernières 23 h (règle WhatsApp) ; sinon un autre numéro est utilisé.","WhatsApp number that sends this message to the team. The person must have written to this number in the last 23 h (WhatsApp rule); otherwise another number is used.");const fromSel=k=>{
const cur=String(settings["dest_from:"+k]||"")
;return`<div class="dest-from"><span>${t("Envoyé par","Sent by")}</span><select name="from_${k}" aria-label="Envoyé par"><option value="" data-en="Number concerned">Numéro concerné</option>${cobNums.map((x=>`<option value="${escapeHtml(x.number)}"${x.number===cur?" selected":""}>${escapeHtml(x.mat?x.mat+" (+"+x.number+")":"+"+x.number)}</option>`)).join("")}</select>${fromTip}</div><small class="error" data-error="from_${k}"></small>`
};const modes=[["resp","Responsables","Managers"],["all","Tous les employés","All staff"],["none","Personne","Nobody"],["ids","Personnes choisies","Chosen people"]];const fromVals=DEST_TYPES.map((([k])=>String(settings["dest_from:"+k]||""))),fromSame=fromVals.every((v=>v===fromVals[0]));const rows=DEST_TYPES.map((([k,fr,en,defWa,defMail])=>{const raw=String(settings["dest_wa:"+k]??defWa)
;const mode=raw.startsWith("ids:")?"ids":["resp","all","none"].includes(raw)?raw:defWa;const wa=mode==="ids"?"ids:"+raw.slice(4).split(",").filter((id=>live.has(id))).join(","):mode;const mail=String(settings["dest_mail:"+k]??defMail)==="1"
;return`<tr data-dest="${k}">\n      <td><b>${t(escapeHtml(fr),en)}</b>${k==="rapports"?tip("Exceptions par numéro : sous le tableau. Elles passent avant ce choix.","Per-number exceptions: below the table. They come before this choice."):""}</td>\n      <td><select data-dmode aria-label="WhatsApp">${modes.map((([v,f,e])=>`<option value="${v}" data-en="${e}"${v===mode?" selected":""}>${f}</option>`)).join("")}</select>\n        <input type="hidden" name="wa_${k}" value="${escapeHtml(wa)}">\n        <div class="dest-pick"${mode==="ids"?"":" hidden"}><div class="chips" data-dchips></div>\n          <div class="combo"><input data-dadd autocomplete="off" placeholder="+ Ajouter : matricule" data-ph-en="+ Add: ID"><div class="combo-list" hidden></div></div></div>\n        <small class="error" data-error="wa_${k}"></small></td>\n      <td class="nowrap"><input type="hidden" name="mail_${k}" value="${mail?"1":"0"}">${switchBtn(mail,`data-dmail="${k}"`,t("Oui","Yes"),t("Non","No"))}<small class="error" data-error="mail_${k}"></small></td>\n    </tr>`
})).join("");return`\n    <script type="application/json" id="dest-emps">${JSON.stringify(emps.map((e=>({id:Number(e.id),
name:String(e.name||""),mat:String(e.matricule||""),resp:e.role==="responsable"
})))).replace(/</g,"\\u003c")}<\/script>\n    <form id="dest-form" novalidate>\n      <div class="dest-from-all"><label class="field" style="max-width:420px"><span class="label">${t("Envoyé par","Sent by")}${fromTip}</span><select id="dest-from-all" aria-label="Envoyé par"><option value="" data-en="Number concerned">Numéro concerné</option>${cobNums.map((x=>`<option value="${escapeHtml(x.number)}"${fromVals.every((v=>v===x.number))?" selected":""}>${escapeHtml(x.mat?x.mat+" · +"+x.number:"+"+x.number)}</option>`)).join("")}${fromSame?"":`<option value="__mix" selected data-en="Depends on the message (Advanced)">Selon le message (Avancé)</option>`}</select></label>\n        <details class="more-opts"${fromSame?"":" open"}><summary>${t("Avancé : numéro qui envoie, message par message","Advanced: sending number, message by message")}</summary>\n          <div class="grid">${DEST_TYPES.map((([k,fr,en])=>`<label class="field"><span class="label">${t(escapeHtml(fr),en)}</span>${fromSel(k)}</label>`)).join("")}</div></details></div>\n      <div class="dest-wrap"><table>\n      <thead><tr><th>${t("Message","Message")}</th><th>${t("WhatsApp à","WhatsApp to")}</th><th>${t("E-mail","E-mail")}${tip("Envoie aux adresses de l'onglet E-mails.","Sends to the addresses in the E-mails tab.")}</th></tr></thead>\n      <tbody>${rows}</tbody></table></div>\n      <div class="actions"><span class="msg" id="dest-msg"></span><button type="submit">${t("Enregistrer","Save")}</button></div></form>\n    ${repExceptions(settings,emps,cobNums)}`
}
function repExceptions(settings,emps,cobNums){const name=new Map(emps.map((e=>[String(e.id),e.name])));const list=cobNums.map((x=>({...x,off:String(settings["report_off:"+x.number]||"")==="1",ids:String(settings["report_to:"+x.number]||"").split(",").filter((id=>name.has(id)))})));const ex=list.filter((x=>x.off||x.ids.length));const lab=x=>x.mat?x.mat+" · +"+x.number:"+"+x.number
;return`<details class="more-opts rep-ex"${ex.length?" open":""}><summary>${t("Rapports : exceptions par numéro","Reports: per-number exceptions")} (${ex.length})</summary>\n      <script type="application/json" id="rep-nums">${JSON.stringify(list.map((x=>({n:x.number,label:lab(x),off:x.off,ids:x.ids.join(",")
})))).replace(/</g,"\\u003c")}<\/script>\n      <div class="table-wrap"><table><tbody>${ex.map((x=>`<tr><td><b>${escapeHtml(lab(x))}</b></td><td>${x.off?`<span class="badge">${t("Rapports coupés","Reports off")}</span>`:escapeHtml(x.ids.map((id=>name.get(id))).join(", "))}</td><td class="btns"><button type="button" class="small" data-repx="${escapeHtml(x.number)}">${t("Modifier","Edit")}</button></td></tr>`)).join("")||`<tr><td>${t("Aucune : tous les numéros suivent la ligne Rapports.","None: every number follows the Reports row.")}</td></tr>`}</tbody></table></div>\n      <div class="combo" style="max-width:420px;margin-top:10px"><input id="repx-add" autocomplete="off" placeholder="+ Ajouter une exception : tapez le matricule" data-ph-en="+ Add an exception: type the ID"><div class="combo-list" hidden></div></div>\n    </details>`
}
async function loadCatalog(env,settings={}){const all=async sql=>(await env.DB.prepare(sql).all().catch((()=>({results:[]})))).results||[];/* COB-SECONDARY-CATALOG-CANONICAL-20261123 */const rows=await all(`SELECT product_name AS name, active FROM cob_catalog_products WHERE active=1 ORDER BY product_name`);const articles=rows.map(r=>({name:String(r.name),active:true,prices:{},agent:[],stock:null}));let cfg={};try{cfg=JSON.parse((await env.DB.prepare(`SELECT value FROM cmd_meta WHERE key = 'stock_prod'`).first().catch((()=>null)))?.value||"{}")||{}}catch{}
const bal=await all(`SELECT service, product, qty FROM stock_bal`);const qty={};for(const b of bal)qty[b.product]=(qty[b.product]||0)+Math.max(0,Number(b.qty)||0);let map={};return{articles:articles,cfg:cfg,qty:qty,catalog:[...new Set([...Object.keys(cfg),...bal.map((b=>String(b.product)))])].sort(),map:map}}
function cutDivs(html,openPrefix){let out=html
;for(let start=out.indexOf(openPrefix);start>=0;start=out.indexOf(openPrefix,start)){const re=/<div\b|<\/div>/g;re.lastIndex=start;let depth=0,m,end=-1;while(m=re.exec(out)){depth+=m[0]==="</div>"?-1:1;if(depth===0){end=m.index+m[0].length;break}}if(end<0)break;out=out.slice(0,start)+out.slice(end)}return out}
function parseShipAdmin(text){const cities=[],notes=[]
;for(const raw of String(text||"").split(/\r?\n/)){const l=raw.replace(/[\t\u00a0\u202f]/g," ").trim();if(!l)continue;if(/^[#-]/.test(l)){const n=l.replace(/^[#\-\s]+/,"").trim();if(n)notes.push(n);continue}const mt=l.match(/^([^:=]+?)\s*[:=]\s*(.+)$/);if(!mt){notes.push(l);continue}const v=mt[2].trim(),num=v.replace(/(\d)[\s.](?=\d{3}\b)/g,"$1").match(/\d+/)
;const kind=num?"ship":/livr|domicile|gratuit|free|home/i.test(v)?"home":/consult|confirm|conseill|ask/i.test(v)?"ask":null;if(!kind){notes.push(l);continue}cities.push({name:mt[1].trim(),kind:kind,fee:kind==="ship"?Number(num[0]):0})}return{cities:cities,notes:notes}}
const canSeeProducts=who=>levelOf(who,"produits")>=1||Math.max(levelOf(who,"cmd_listes"),levelOf(who,"cmd_commandes"))>=1
;
const COB_NOTIFY_CLIENT_JS="(function(){var box=document.getElementById(\"cob-notify-device\");if(!box)return;var sound=document.getElementById(\"cob-notify-sound\"),vib=document.getElementById(\"cob-notify-vibrate\"),state=document.getElementById(\"cob-notify-state\");function get(k,d){try{var v=localStorage.getItem(\"cob:notify:\"+k);return v===null?d:v===\"1\"}catch(e){return d}}function put(k,v){try{localStorage.setItem(\"cob:notify:\"+k,v?\"1\":\"0\")}catch(e){}}sound.checked=get(\"sound\",false);vib.checked=get(\"vibrate\",true);sound.addEventListener(\"change\",function(){put(\"sound\",sound.checked)});vib.addEventListener(\"change\",function(){put(\"vibrate\",vib.checked)});function beep(){var A=window.AudioContext||window.webkitAudioContext;if(!A)return;var a=new A(),o=a.createOscillator(),g=a.createGain();o.frequency.value=880;g.gain.setValueAtTime(.0001,a.currentTime);g.gain.exponentialRampToValueAtTime(.12,a.currentTime+.02);g.gain.exponentialRampToValueAtTime(.0001,a.currentTime+.35);o.connect(g);g.connect(a.destination);o.start();o.stop(a.currentTime+.36);o.onended=function(){a.close().catch(function(){})}}document.getElementById(\"cob-notify-test\").addEventListener(\"click\",function(){if(sound.checked)try{beep()}catch(e){}if(vib.checked&&navigator.vibrate)navigator.vibrate([120,60,120]);state.textContent=\"Test local lancé. Les réglages du téléphone contrôlent son et vibration.\"});function status(t){if(t){state.textContent=t;return}state.textContent=(\"Notification\" in window)?(Notification.permission===\"granted\"?\"Les alertes sont autorisées sur cet appareil.\":Notification.permission===\"denied\"?\"Les alertes sont bloquées dans les réglages de cet appareil.\":\"Les alertes ne sont pas encore autorisées sur cet appareil.\"):\"Pour recevoir les alertes sur iPhone, ajoutez COB à l’écran d’accueil.\"}document.getElementById(\"cob-notify-allow\").addEventListener(\"click\",async function(){if(\"Notification\" in window)try{await Notification.requestPermission()}catch(e){}status()});async function reg(){if(!(\"serviceWorker\" in navigator)||!(\"PushManager\" in window)||!(\"Notification\" in window))throw Error(\"Ce navigateur ne permet pas ces alertes. Sur iPhone, ajoutez COB à l’écran d’accueil et ouvrez-le depuis son icône.\");return navigator.serviceWorker.register(\"/cob-sw.js\",{scope:\"/\"})}async function api(path,payload){var r=await fetch(path,{method:\"POST\",headers:{\"Content-Type\":\"application/json\"},body:JSON.stringify(payload)});var j=await r.json();if(!r.ok||!j.success)throw Error(j.error||\"Erreur serveur\");return j}document.getElementById(\"cob-notify-push\").addEventListener(\"click\",async function(){try{var perm=Notification.permission;if(perm!==\"granted\")perm=await Notification.requestPermission();if(perm!==\"granted\")throw Error(\"Autorisation non accordée. Ouvre les réglages de notifications du téléphone.\");var service=await reg(),cfg=await fetch(\"/api/push/config\").then(r=>r.json());if(!cfg.success||!cfg.public_key)throw Error(cfg.error||\"Clé Push absente\");var p=cfg.public_key.replace(/-/g,\"+\").replace(/_/g,\"/\"),bin=atob(p.padEnd(Math.ceil(p.length/4)*4,\"=\")),key=Uint8Array.from(bin,c=>c.charCodeAt(0));var sub=await service.pushManager.getSubscription()||await service.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:key});var d=sub.toJSON();await api(\"/api/push/subscribe\",{endpoint:sub.endpoint,keys:d.keys||{}});status(\"Alertes activées : vous recevrez les nouvelles commandes même lorsque COB est fermé.\")}catch(e){status(\"Activation impossible : \"+e.message)}});document.getElementById(\"cob-notify-stop\").addEventListener(\"click\",async function(){try{var service=await reg(),sub=await service.pushManager.getSubscription();if(sub){await api(\"/api/push/unsubscribe\",{endpoint:sub.endpoint});await sub.unsubscribe()}status(\"Alertes désactivées sur cet appareil.\")}catch(e){status(\"Désactivation impossible : \"+e.message)}});document.getElementById(\"cob-notify-test-push\").addEventListener(\"click\",async function(){try{var service=await reg(),sub=await service.pushManager.getSubscription();if(!sub)throw Error(\"Activez d’abord les alertes sur ce téléphone.\");var v=await api(\"/api/push/test\",{endpoint:sub.endpoint});status(\"Essai envoyé. Vérifiez les notifications de votre téléphone.\")}catch(e){status(\"Essai : \"+e.message)}});status()})();";
function renderAgentPage(employees,emails,notes,media=[],playbook="",products=[],settings={},agentNumbers=[],questions=[],payments=[],stock=[],relances=[],situations=[],firstSeqs=[],relcob=null,access=null,suggestions=[],extra={}){const notifyOnly=extra.notifyOnly===true;const relA=access?access.rel:2;const roWrap=(lvl,html)=>lvl===1?`<div data-ro="1">${html}</div>`:html
;const openQuestions=questions.filter(q=>q.status==="open");
const qOpen=openQuestions.filter(q=>!q.taken),qProgress=openQuestions.filter(q=>!!q.taken),qDone=questions.filter(q=>q.status!=="open");
const qRow=q=>`<tr><td><b>${escapeHtml(q.product_name||"?")}</b><br><small>${escapeHtml(String(q.created_at||"").slice(0,16).replace("T"," "))}</small></td><td class="content"><b>${escapeHtml(q.question||"")}</b>${q.taken?`<br><small>${t("Pris en charge par","Handled by")} ${escapeHtml(String(q.taken).split("|")[0])}</small>`:""}${q.status!=="open"&&q.answer?`<br><small>${t("Réponse historique (non réutilisée)","Historical answer (not reused)")}: ${escapeHtml(q.answer)}</small>`:""}</td><td><div class="actions">${q.customer_number&&q.conversation_id?`<a class="small btn ghost" target="_top" href="/discussions?ph=${encodeURIComponent(String(q.customer_number).replace(/\D/g,""))}&amp;conv=${encodeURIComponent(String(q.conversation_id))}#all">${t("Ouvrir la discussion","Open conversation")}</a>`:""}${(access?.full||Number(access?.produits)>=2?`<a class="small btn ghost" target="_top" href="/discussions?onglet=questions&amp;enrich=${Number(q.id)}">${t("Compléter la fiche","Improve product sheet")}</a>`:"")}${q.status==="open"?(q.taken?"":`<button class="small" data-qclose="resolve" data-qid="${Number(q.id)}">${t("Clore l’intervention","Resolve handoff")}</button><button class="small" data-qclose="ignore" data-qid="${Number(q.id)}">${t("Classer sans suite","Dismiss")}</button>`):`<span>${q.status==="resolved"?t("Terminée","Resolved"):q.status==="ignored"?t("Classée","Dismissed"):t("Historique","Archived")}</span>`}</div></td></tr>`;
const questionRows=qOpen.map(qRow).join(""),progressRows=qProgress.map(qRow).join(""),historyRows=qDone.map(qRow).join("");
;const activeEmps=employees.filter((e=>Number(e.active)===1))
;const mailRows=emails.map((m=>`\n    <tr class="${Number(m.active)===1?"":"off"}">\n      <td>${escapeHtml(m.email)}</td>\n      <td class="nowrap">${switchBtn(Number(m.active)===1,`data-mail="${m.id}" data-val="${Number(m.active)===1?"0":"1"}"`,t("Active","On"),t("Coupée","Off"))}</td>\n      <td class="btns">${!access||access.full?delBtn("mail",m.id,"Supprime cette adresse pour de bon (responsables seulement).","Removes this address for good (managers only)."):""}</td>\n    </tr>`)).join("")
;const view=extra.view||"",cat=extra.cat||null;const lvOf=k=>!access?2:access[k]!==undefined?Number(access[k])||0:access.full?2:0
;const lvCat=lvOf("cat")
;const pendingAll=notes.filter((n=>n.status==="pending"&&Number(n.active)===1)).length
;let page=`<!doctype html>\n<html lang="fr">\n<head>\n${brandHead(brandName()+(view==="produits"?" Admin · Produits":" Admin · Agent IA"))}\n</head>\n<body>\n${view==="produits"?brandTop("cmd",t("Fiches IA","AI product sheets"),"",`<nav class="subtabs"><button type="button" data-go="produits"><span data-en="Products">Produits</span>${pendingAll?` <span class="badge warn">${pendingAll}</span>`:""}</button>${cat&&lvCat>=1?`<a class="sublink" href="/catalogue#stock"><span data-en="Stock">Stock</span></a>`:""}</nav>`,["/","WhatsApp et pub","WhatsApp & ads"]):notifyOnly?brandTop("params",t("Notifications","Notifications"),t("Alertes de l’entreprise et de l’Agent IA.","Company and AI Agent alerts."),subtabs([["notifications","Notifications","Notifications"]]),["/parametres","Paramètres","Settings"]):brandTop("agent",t("Agent IA","AI agent"),t("Tout ce que l'agent dit, envoie et sait.","Everything the agent says, sends and knows."),subtabs([["questions","Questions","Questions",lvOf("questions")>=1&&openQuestions.length?`<span class="badge warn">${openQuestions.length}</span>`:""]]),["/parametres","Paramètres","Settings"])}\n<main id="main" tabindex="-1">\n\n  <section class="card panel" data-panel="questions">\n    <h2>${t("Interventions humaines","Human handoffs")}</h2>
    ${extra.gaps?.length?`<div class="table-wrap"><h3>${t("Fiches à compléter","Knowledge gaps")}</h3><p>${t("Lacunes confirmées, indépendantes des interventions clients.","Confirmed gaps, independent of customer handoffs.")}</p><table><thead><tr><th>${t("Produit / pays","Product / country")}</th><th>${t("Action","Action")}</th></tr></thead><tbody>${extra.gaps.map(g=>`<tr><td>${escapeHtml(g.product_name)} · ${escapeHtml(g.country)}</td><td><a class="small btn ghost" target="_top" href="/discussions?onglet=questions&amp;enrich=${Number(g.id)}">${t("Continuer dans l’assistant","Continue in assistant")}</a></td></tr>`).join("")}</tbody></table></div>`:""}\n    <p>${t("Traitez les clients dans leur discussion. Pour une information durable manquante, utilisez l’assistant de fiche.","Handle customers in their conversation. For missing reusable information, use the product sheet assistant.")}</p>\n    ${tabset("questions",[["ouvertes","À traiter","Pending",`<div class="table-wrap"><table><thead><tr><th>${t("Produit / date","Product / date")}</th><th>${t("Situation","Situation")}</th><th>${t("Actions","Actions")}</th></tr></thead><tbody>${questionRows||`<tr><td colspan="3">${t("Aucune intervention en attente","No pending handoff")}</td></tr>`}</tbody></table></div>`,`<span class="pill">${qOpen.length}</span>`],["en_cours","En cours","In progress",`<div class="table-wrap"><table><thead><tr><th>${t("Produit / date","Product / date")}</th><th>${t("Situation","Situation")}</th><th>${t("Actions","Actions")}</th></tr></thead><tbody>${progressRows||`<tr><td colspan="3">${t("Aucune prise en charge active","No active handoff")}</td></tr>`}</tbody></table></div>`,`<span class="pill">${qProgress.length}</span>`],["historique","Historique","History",`<div class="table-wrap"><table><thead><tr><th>${t("Produit / date","Product / date")}</th><th>${t("Situation","Situation")}</th><th>${t("Actions","Actions")}</th></tr></thead><tbody>${historyRows||`<tr><td colspan="3">${t("Historique vide","No history")}</td></tr>`}</tbody></table></div>`,`<span class="pill">${qDone.length}</span>`]])}\n  </section>\n\n  <!--COB-PRODUITS-PANEL-->\n\n  <section class="panel prm-sec" data-panel="vendeur"><div class="prm" id="prm"></div><script type="application/json" id="prm-data">${(()=>{const all=[...NUM_SETTINGS.limites,...NUM_SETTINGS.auto];const v={},b={};all.forEach((x=>{v[x[0]]=settingValue(settings,x);b[x[0]]=[x[1],x[2]]}));v.playbook=String(playbook||"");return JSON.stringify({v:v,b:b}).replace(/</g,"\\u003c")})()}</script><style>/* COB-PARAMETRES-AGENT-20261113 */
.prm{max-width:720px;margin:0 auto;padding:0 4px 60px;color:var(--text,#1d1d1f);font-size:17px;-webkit-font-smoothing:antialiased}
.prm button{all:unset;box-sizing:border-box;cursor:pointer}
.prm button:focus-visible{outline:2px solid #0a84ff;outline-offset:-2px}
.prm-top{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;padding:8px 4px 4px}
.prm-top h2{margin:0;font-size:28px;line-height:1.15;font-weight:700;letter-spacing:-.02em;color:var(--text,#1d1d1f)}
.prm-meta{display:flex;align-items:center;gap:14px;font-size:14px;color:var(--muted,#6e6e73);padding-bottom:4px}
.prm-ok{color:var(--ok,#248a3d)}.prm-bad{color:var(--err,#d70015)!important}
.prm .prm-ref{display:inline-flex;align-items:center;gap:6px;font-size:14px;color:#0a84ff;padding:6px 0}
.prm-spin{animation:prmsp .8s linear infinite}@keyframes prmsp{to{transform:rotate(360deg)}}
.prm-cap{font-size:13px;color:var(--muted,#6e6e73);margin:22px 16px 7px}
.prm-first{margin-top:14px}
.prm-grp{background:var(--card,#fff);border-radius:12px}
.prm-it{position:relative}
.prm-it+.prm-it>.prm-rw::before{content:"";position:absolute;top:0;left:16px;right:0;height:1px;background:var(--hair,#e5e5ea)}
.prm .prm-rw{position:relative;display:flex;align-items:center;gap:12px;width:100%;min-height:48px;padding:12px 16px;font-size:17px;color:var(--text,#1d1d1f);text-align:left}
.prm .prm-rw:hover{background:var(--fill,#fafafa)}
.prm-it:first-child>.prm-rw{border-radius:12px 12px 0 0}.prm-it:last-child>.prm-rw{border-radius:0 0 12px 12px}.prm-it:only-child>.prm-rw{border-radius:12px}
.prm-rl{flex:1;min-width:0}
.prm-rv{color:var(--muted,#6e6e73);max-width:55%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:right}
.prm-chev{flex:none;color:var(--muted,#6e6e73);opacity:.55}
.prm .prm-bd{position:fixed;inset:0;z-index:40;cursor:default}
.prm-pop{position:absolute;right:12px;bottom:calc(100% - 6px);z-index:41;width:300px;max-width:calc(100% - 24px);background:var(--card,#fff);border-radius:14px;box-shadow:0 12px 40px rgba(0,0,0,.28),0 0 0 .5px rgba(127,127,127,.25);padding:6px;box-sizing:border-box}
.prm-pop.wide{width:min(560px,calc(100% - 24px))}
.prm-opts{max-height:230px;overflow-y:auto;scrollbar-width:none;overscroll-behavior:contain}
.prm-opts::-webkit-scrollbar{display:none}
.prm .prm-op{display:flex;align-items:center;justify-content:space-between;width:100%;font-size:16px;padding:10px 12px;border-radius:9px;min-height:42px;color:var(--text,#1d1d1f)}
.prm .prm-op:hover{background:var(--fill,#f2f2f7)}.prm .prm-op.on{color:#0a84ff}
.prm input.prm-in,.prm textarea.prm-ta{all:unset;box-sizing:border-box;display:block;width:100%;font-family:inherit;color:var(--text,#1d1d1f);padding:10px 12px}
.prm input.prm-in{font-size:17px}
.prm textarea.prm-ta{font-size:16px;line-height:1.45;min-height:220px;max-height:50vh;overflow-y:auto;white-space:pre-wrap}
.prm-hint{font-size:12px;color:var(--muted,#8e8e93);padding:0 12px 6px}
.prm-foot{font-size:13px;color:var(--muted,#6e6e73);margin:8px 16px 0;line-height:1.4}
</style><script>(function(){
"use strict";
var root=document.getElementById("prm"),dataEl=document.getElementById("prm-data");
if(!root||!dataEl)return;
var D;try{D=JSON.parse(dataEl.textContent)}catch(e){return}
var LIM=["quota_replies_hour","quota_replies_day","quota_voice_day","max_messages","reply_delay_s","unanswered_check_min","human_pause_minutes","voice_max_s","reply_delay_quick_s","client_mode_minutes"];
var AUTO=["auto_answer_after_min","auto_media_max","reply_media_max","ship_proofs_max"];
var CATS=["Limites","Envois","Méthode de vente"];
var GROUPS={
"Limites":[{t:"Par client",rows:[{k:"quota_replies_hour",l:"Réponses par heure"},{k:"quota_replies_day",l:"Réponses par jour"},{k:"quota_voice_day",l:"Vocaux par jour"}]},{t:"Reprise",rows:[{k:"human_pause_minutes",l:"Reprise par l’IA après un humain",u:"min"}],f:"L’IA se tait quand un vendeur écrit, puis reprend ce temps après son dernier message."}],
"Envois":[{t:"Fichiers joints à une réponse",rows:[{k:"reply_media_max",l:"Fichiers par réponse",u:"max"},{k:"ship_proofs_max",l:"Preuves d’expédition",u:"max"}]}],
"Méthode de vente":[{t:"Façon de vendre",rows:[{k:"playbook",l:"Méthode",long:true}]}]
};
var st={cat:"Limites",edit:null,draft:"",err:""},flashT=0;
try{var c0=localStorage.getItem("cob-prm-cat");if(CATS.indexOf(c0)>=0)st.cat=c0}catch(e){}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return c==="&"?"&amp;":c==="<"?"&lt;":c===">"?"&gt;":"&quot;"})}
function rowDef(id){if(id==="cat")return {k:"cat",l:"Catégorie",pick:true};var g=GROUPS[st.cat]||[];for(var i=0;i<g.length;i++)for(var j=0;j<g[i].rows.length;j++)if(g[i].rows[j].k===id)return g[i].rows[j];return null}
function shown(d){if(d.pick)return st.cat;var v=D.v[d.k];if(d.long){v=String(v||"").trim();return v?(v.length>34?v.slice(0,34)+"…":v):"Aucune"}return String(v)+(d.u?" "+d.u:"")}
var CHEV='<svg class="prm-chev" width="9" height="15" viewBox="0 0 9 15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m1.5 1.5 6 6-6 6"/></svg>';
var CHECK='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
var REF='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>';
var BD='<button type="button" class="prm-bd" data-act="close" aria-label="Fermer"></button>';
function pop(d){
 if(d.pick)return BD+'<div class="prm-pop"><div class="prm-opts" role="listbox" aria-label="Catégorie">'+CATS.map(function(o){var on=o===st.cat;return '<button type="button" class="prm-op'+(on?" on":"")+'" role="option" aria-selected="'+on+'" data-pick="'+esc(o)+'"><span>'+esc(o)+'</span>'+(on?CHECK:"")+'</button>'}).join("")+'</div></div>';
 var bad=st.err?'<div class="prm-hint prm-bad">'+esc(st.err)+'</div>':'';
 if(d.long)return BD+'<div class="prm-pop wide"><textarea class="prm-ta" aria-label="'+esc(d.l)+'">'+esc(st.draft)+'</textarea>'+(bad||'<div class="prm-hint"><span data-count>'+st.draft.length+'</span> caractères</div>')+'</div>';
 var b=D.b[d.k]||[0,99999];
 return BD+'<div class="prm-pop"><input class="prm-in" type="number" inputmode="numeric" min="'+b[0]+'" max="'+b[1]+'" value="'+esc(st.draft)+'" aria-label="'+esc(d.l)+'">'+(bad||'<div class="prm-hint">De '+b[0]+' à '+b[1]+(d.u==="min"?" min":"")+'</div>')+'</div>';
}
function row(d){var ed=st.edit===d.k;return '<div class="prm-it"><button type="button" class="prm-rw" data-open="'+d.k+'" aria-expanded="'+ed+'"><span class="prm-rl">'+esc(d.l)+'</span><span class="prm-rv">'+esc(shown(d))+'</span>'+CHEV+'</button>'+(ed?pop(d):"")+'</div>'}
function render(){
 var old=root.querySelector(".prm-flash"),fl=old?[old.textContent,old.className]:null;
 var h='<div class="prm-top"><h2>Réglages de l’agent</h2><div class="prm-meta"><span class="prm-flash" aria-live="polite"></span><button type="button" class="prm-ref" data-act="refresh" aria-label="Actualiser">'+REF+'Actualiser</button></div></div>';
 h+='<div class="prm-grp prm-first">'+row({k:"cat",l:"Catégorie",pick:true})+'</div>';
 (GROUPS[st.cat]||[]).forEach(function(g){h+='<div class="prm-cap">'+esc(g.t)+'</div><div class="prm-grp">'+g.rows.map(row).join("")+'</div>'+(g.f?'<p class="prm-foot">'+esc(g.f)+'</p>':"")});
 root.innerHTML=h;
 if(fl&&fl[0]){var f=root.querySelector(".prm-flash");f.textContent=fl[0];f.className=fl[1]}
 if(st.edit){var inp=root.querySelector(".prm-in,.prm-ta");if(inp){inp.focus();if(inp.tagName==="TEXTAREA"){inp.selectionStart=inp.selectionEnd=inp.value.length}}var p=root.querySelector(".prm-pop");if(p){var r=p.getBoundingClientRect();if(r.top<150)window.scrollBy(0,r.top-150)}}
}
function say(t,bad){var f=root.querySelector(".prm-flash");if(!f)return;f.textContent=t;f.className="prm-flash "+(bad?"prm-bad":"prm-ok");clearTimeout(flashT);flashT=setTimeout(function(){var g=root.querySelector(".prm-flash");if(g){g.textContent="";g.className="prm-flash"}},bad?4000:1600)}
function payload(k){if(k==="playbook")return ["/api/playbook",{content:D.v.playbook}];var list=LIM.indexOf(k)>=0?LIM:AUTO,o={group:list===LIM?"limites":"auto"};list.forEach(function(x){o[x]=D.v[x]});return ["/api/agent-limits",o]}
function save(k,prev){var p=payload(k);fetch(p[0],{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify(p[1])}).then(function(r){return r.json().catch(function(){return {}})}).then(function(d){if(d&&d.success){say("Enregistré");return}var m=(d&&(d.error||(d.errors&&Object.values(d.errors)[0])))||"Non enregistré";D.v[k]=prev;render();say(String(m),true)}).catch(function(){D.v[k]=prev;render();say("Erreur de connexion, non enregistré",true)})}
function close(){st.edit=null;st.err="";st.draft="";render()}
function commit(){var d=rowDef(st.edit);if(!d||d.pick){close();return}
 if(d.long){var t=st.draft,n=t.trim().length;if(t===String(D.v.playbook||"")){close();return}if(n<50||t.length>24000){st.err=n<50?"Au moins 50 caractères ("+n+" pour l’instant)":"24 000 caractères au plus";render();return}var pv=D.v.playbook;D.v.playbook=t;close();save("playbook",pv);return}
 var v=String(st.draft).replace(/[^0-9]/g,"");if(v===""){close();return}var b=D.b[d.k]||[0,99999],num=Number(v);if(num<b[0]||num>b[1]){st.err="Entre "+b[0]+" et "+b[1];render();return}v=String(num);if(v===String(D.v[d.k])){close();return}var pr=D.v[d.k];D.v[d.k]=v;close();save(d.k,pr)}
function refresh(btn){var svg=btn.querySelector("svg");if(!svg||svg.classList.contains("prm-spin"))return;svg.classList.add("prm-spin");var t0=Date.now();fetch(location.pathname+location.search,{credentials:"same-origin",cache:"no-store"}).then(function(r){return r.text()}).then(function(html){var el=new DOMParser().parseFromString(html,"text/html").getElementById("prm-data");var nd=JSON.parse(el.textContent);setTimeout(function(){D=nd;st.edit=null;st.err="";render();say("Page actualisée")},Math.max(0,600-(Date.now()-t0)))}).catch(function(){svg.classList.remove("prm-spin");say("Actualisation impossible",true)})}
root.addEventListener("click",function(e){var t=e.target.closest("[data-open],[data-pick],[data-act]");if(!t||!root.contains(t))return;
 if(t.dataset.pick){st.cat=t.dataset.pick;try{localStorage.setItem("cob-prm-cat",st.cat)}catch(x){}close();return}
 var a=t.dataset.act;if(a==="close"){commit();return}if(a==="refresh"){refresh(t);return}
 if(t.dataset.open){var k=t.dataset.open;if(st.edit===k){commit();return}st.edit=k;st.err="";st.draft=k==="cat"?"":String(D.v[k]==null?"":D.v[k]);render()}});
root.addEventListener("input",function(e){if(e.target.matches(".prm-in,.prm-ta")){st.draft=e.target.value;var c=root.querySelector("[data-count]");if(c)c.textContent=String(st.draft.length)}});
root.addEventListener("keydown",function(e){if(!st.edit)return;if(e.key==="Escape"){e.preventDefault();e.stopPropagation();close();return}if(e.key==="Enter"&&e.target.matches(".prm-in")){e.preventDefault();commit()}});
render();
})();</script></section>\n\n  \n\n  \n\n  ${extra.relFrag?extra.relFrag.html:""}\n\n</main>\n${BRAND_FOOT}\n<script>\n  async function post(url, body) {\n    const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body || {}) });\n    return r.json().catch(() => ({}));\n  }\n  // Fichier envoye tel quel (binaire) ; ses informations voyagent dans l'en-tete X-Cob-Meta.\n  async function sendFile(url, file, meta) {\n    const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/octet-stream", "X-Cob-Meta": encodeURIComponent(JSON.stringify(meta || {})) }, body: file });\n    return r.json().catch(() => ({}));\n  }\n  function done() { location.reload(); }\n  const STAY = /^(dest-form|hook-form|set-form|playbook-form|lim-.*|country-form-\\d+|voice-form-\\d+|prod-form-\\d+|round-form-\\d+)$/;\n  // Interrupteur : bascule sur place (libellé, couleur, valeur suivante), sans recharger la page.\n  function flip(b) {\n    const on = !b.classList.contains("on"); b.classList.toggle("on", on);\n    if (b.dataset.val !== undefined) b.dataset.val = on ? "0" : "1";\n    const lon = b.querySelector(".lon"), loff = b.querySelector(".loff"); if (lon && loff) { lon.hidden = !on; loff.hidden = on; } b.setAttribute("aria-checked", String(on));\n    b.dispatchEvent(new CustomEvent("cob-flip", { bubbles: true, detail: { on } }));\n  }\n(function(){var s=document.createElement('style');s.textContent='/* COB-GLOBAL-FIELD-CLEAR-20261111 */form .error[data-error]:not(:empty),[data-for] .error[data-error]:not(:empty){color:var(--orange,#f7931e)!important;font-weight:650!important;line-height:1.4}';document.head.appendChild(s);})();  function bindForm(id, url, msgId, confirmText) {\n    const form = document.getElementById(id), msg = document.getElementById(msgId), scope = document.querySelector('[data-for="' + id + '"]') || form; // design2 § 7.7 : champs hors du <form>\n    if (!form) return;var clearFieldError=function(ev){var el=ev.target;if(!el||!el.name)return;var keys=[el.name,'set_'+el.name,'rel_'+el.name];scope.querySelectorAll('[data-error]').forEach(function(note){if(keys.includes(note.getAttribute('data-error')))note.textContent='';});if(msg&&msg.classList.contains('err')){msg.textContent='';msg.className='msg';}};scope.addEventListener('input',clearFieldError);scope.addEventListener('change',clearFieldError);\n    form.addEventListener("submit", async (e) => {\n      e.preventDefault();\n      scope.querySelectorAll("[data-error]").forEach(el => el.textContent = "");\n      msg.textContent = ""; msg.className = "msg";\n      const body = Object.fromEntries(new FormData(form).entries());\n      // Confirmation seulement pour une mise en service (confirmText renvoie alors un texte) ; jamais pour un simple réglage.\n      const ask = confirmText ? confirmText(body) : "";\n      if (ask && !(await cobConfirm(ask, { danger: true }))) return;\n      const btn = e.submitter || scope.querySelector("button[type=submit]"); btn.disabled = true;\n      try {\n        const data = await post(url, body);\n        // Réglage : le formulaire montre déjà la nouvelle valeur, pas de rechargement. Ajout d'une ligne : la page se met à jour.\n        if (data.success) { msg.textContent = L("Enregistré ✓", "Saved ✓"); msg.className = "msg ok"; if (form.hasAttribute("data-stay") || STAY.test(id)) { setTimeout(() => { if (msg.className === "msg ok") msg.textContent = ""; }, 2500); return; } setTimeout(done, 800); return; }\n        for (const [k, v] of Object.entries(data.errors || {})) { const el = scope.querySelector('[data-error="' + k + '"]'); if (el) { el.textContent = v; const details = el.closest("details"); if (details) details.open = true; } }\n        const firstErr = Array.from(scope.querySelectorAll("[data-error]")).find(el => el.textContent);\n        if (firstErr && window.cobShowPane) cobShowPane(firstErr);\n        var mappedError=firstErr&&form.classList.contains("cob-lot5-form"); msg.textContent=mappedError?"":data.error || L("Corrige les champs en rouge.", "Fix the fields in red."); msg.className=mappedError?"msg":"msg err";\n      } catch { msg.textContent = L("Erreur de connexion.", "Connection error."); msg.className = "msg err"; }\n      finally { btn.disabled = false; }\n    });\n  }\n

  /* COB-FORMS-LOT5-20261111: 10 scoped admin save workflows, existing native/server validation only. */
  (function(){
    var ids=["capi-form","lim-limites","lim-auto","dest-form","playbook-form","hook-form","set-form"];
    var prefixes=["round-form-","prod-form-"];
    function tracked(form){
      return form&&!!form.id&&(ids.indexOf(form.id)!==-1||prefixes.some(function(p){return form.id.indexOf(p)===0;}));
    }
    var forms=Array.from(document.querySelectorAll("form")).filter(tracked);
    if(!forms.length)return;
    var sheet=document.createElement("style");
    sheet.textContent=".cob-lot5-scope .error:not(:empty),.cob-lot5-scope .cob-lot5-hint,.cob-lot5-field .error:not(:empty),.cob-lot5-field .cob-lot5-hint{color:var(--orange,#f7931e)!important;font-weight:650!important;font-size:12px;line-height:1.4;display:block;margin-top:5px;white-space:normal;overflow-wrap:anywhere}.cob-lot5-field .label{color:inherit!important}";
    document.head.appendChild(sheet);
    function host(input){
      return input.closest("label.field")||input.closest(".field")||input.closest("td")||input.closest("label")||input.parentElement;
    }
    function clear(input){
      var h=host(input);
      if(!h)return;
      h.querySelectorAll(".cob-lot5-hint").forEach(function(el){el.remove();});
      h.querySelectorAll("[data-error]").forEach(function(el){el.textContent="";});
    }
    function hintText(input){
      var v=input.validity;
      if(v.valueMissing)return "Renseignez ce champ.";
      if(v.typeMismatch)return "V\u00e9rifiez le format indiqu\u00e9.";
      if(v.rangeUnderflow||v.rangeOverflow||v.stepMismatch||v.badInput)return "V\u00e9rifiez la valeur autoris\u00e9e.";
      if(v.patternMismatch)return "V\u00e9rifiez le format demand\u00e9.";
      if(v.tooLong||v.tooShort)return "V\u00e9rifiez la longueur du texte.";
      return "V\u00e9rifiez ce champ.";
    }
    function show(input,text){
      var h=host(input);if(!h)return;
      h.classList.add("cob-lot5-field");
      var el=h.querySelector(".cob-lot5-hint");
      if(!el){el=document.createElement("small");el.className="cob-lot5-hint";el.setAttribute("role","status");h.appendChild(el);}
      el.textContent=text;
    }
    forms.forEach(function(form){
      form.classList.add("cob-lot5-form");
      var scope=document.querySelector('[data-for="'+form.id+'"]')||form;
      scope.classList.add("cob-lot5-scope");
      Array.from(form.elements).forEach(function(el){
        if(!el.matches||!el.matches("input,select,textarea"))return;
        el.addEventListener("input",function(){clear(el);});
        el.addEventListener("change",function(){clear(el);});
      });
    });
    document.addEventListener("submit",function(e){
      var form=e.target;
      if(!tracked(form))return;
      var bad=Array.from(form.elements).filter(function(el){
        if(!el.matches||!el.matches("input,select,textarea")||!el.willValidate||el.disabled)return false;
        if(!el.getClientRects().length)return false;
        return !el.validity.valid;
      });
      if(!bad.length)return;
      e.preventDefault();
      e.stopImmediatePropagation();
      bad.forEach(function(el){show(el,hintText(el));});
      var first=bad[0],parent=host(first);
      var details=parent&&parent.closest("details");if(details)details.open=true;
      first.focus({preventScroll:true});
      if(parent)parent.scrollIntoView({block:"nearest",behavior:"smooth"});
    },true);
  })();
  /* COB-ADMIN-SIX-FORMS-20261111: preserve existing required-marked fields and all server validations. */
  (function(){
    var specs={
      "sit-form":["theme","triggers","situation","conduite"],
      "pay-form":["country","details"],
      "mail-form":["email"]
    };
    var forms=Array.from(document.querySelectorAll('#sit-form,#pay-form,#mail-form,form.upload-form,form[id^="country-form-"]'));
    if(!forms.length)return;
    var sty=document.createElement("style");
    sty.textContent='form[data-cob-batch="1"] b.req{display:none!important}form[data-cob-batch="1"] button[type="submit"][aria-disabled="true"]{opacity:.53!important;filter:saturate(.42)!important;box-shadow:none!important;cursor:help!important}form[data-cob-batch="1"] .cob-batch-hint{display:block;font-size:11px;font-weight:650;line-height:1.4;margin-top:5px;color:var(--orange,var(--accent,#f7931e))!important;overflow-wrap:anywhere}form[data-cob-batch="1"] small.error:not(:empty){color:var(--orange,var(--accent,#f7931e))!important}';
    document.head.appendChild(sty);
    function names(f){
      if(f.matches(".upload-form"))return ["file","description"];
      if(f.id.indexOf("country-form-")===0)return ["country"];
      return specs[f.id]||[];
    }
    function good(f,name){
      var input=f.elements.namedItem(name);
      if(!input)return true;
      if(input.type==="file")return input.files&&input.files.length>0;
      var value=String(input.value||"").trim();
      if(!value)return false;
      if(name==="description"&&f.matches(".upload-form"))return value.length>=5;
      if(name==="conduite"&&f.id==="sit-form")return value.length>=10;
      return !(input.validity&&!input.validity.valid);
    }
    function render(f,attempt){
      if(attempt)f.dataset.cobBatchAttempted="1";
      var required=names(f),pending=[];
      required.forEach(function(name){
        var input=f.elements.namedItem(name),ok=good(f,name),holder=input&&input.closest("label.field"),msg=holder&&holder.querySelector(".cob-batch-hint");
        if(!ok)pending.push(name);
        if(!holder)return;
        if(!ok&&f.dataset.cobBatchAttempted==="1"){
          if(!msg){msg=document.createElement("small");msg.className="cob-batch-hint";holder.appendChild(msg);}
          msg.textContent=name==="file"? "Choisissez un fichier.":name==="description"?"D\u00e9crivez le fichier (5 caract\u00e8res minimum).":name==="email"?"Indiquez une adresse e-mail valide.":name==="country"?"Choisissez un pays.":name==="conduite"?"D\u00e9crivez la conduite (10 caract\u00e8res minimum).":"Compl\u00e9tez ce champ.";
        }else if(msg)msg.remove();
      });
      var button=f.querySelector('button[type="submit"]');
      if(button){button.hidden=f.matches(".upload-form")&&pending.length>0;button.setAttribute("data-incomplete",pending.length?"true":"false");}
      return pending.length===0;
    }
    forms.forEach(function(f){
      if(!f.querySelector('button[type="submit"]'))return;
      f.dataset.cobBatch="1";
      f.addEventListener("input",function(){render(f,false);});
      f.addEventListener("change",function(){render(f,false);});
      f.addEventListener("submit",function(event){
        if(render(f,true))return;
        event.preventDefault();event.stopImmediatePropagation();
        var first=f.querySelector(".cob-batch-hint");
        if(first){var field=first.closest("label.field"),control=field&&field.querySelector("input,select,textarea");if(control)control.focus({preventScroll:true});}
      },true);
      render(f,false);
    });
  })();
  bindForm("mail-form", "/api/emails", "mail-msg");\n  bindForm("dest-form", "/api/agent-recipients", "dest-msg");\n  (function () {\n    const all = document.getElementById("dest-from-all"); if (!all) return;\n    all.addEventListener("change", () => { if (all.value === "__mix") return; document.querySelectorAll('#dest-form select[name^="from_"]').forEach(x => { x.value = all.value; }); });\n  })();\n  document.addEventListener("cob-ui-ready", () => {\n    const box = document.getElementById("rep-nums"); if (!box) return;\n    const nums = JSON.parse(box.textContent || "[]"), emps = JSON.parse((document.getElementById("dest-emps") || {}).textContent || "[]");\n    const post = (u, b) => fetch(u, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(b) }).then(r => r.json()).catch(() => ({}));\n    async function edit(n) {\n      const x = nums.find(y => y.n === n); if (!x) return;\n      const v = await cobForm(L("Rapports de ", "Reports of ") + x.label, [\n        { name: "on", label: L("Rapports de ce numéro", "This number's reports"), type: "select", options: [["1", L("Envoyés", "Sent")], ["0", L("Coupés", "Off")]], value: x.off ? "0" : "1" },\n        { name: "ids", label: L("Qui les reçoit", "Who receives them"), type: "checks", options: emps.map(e => [String(e.id), e.name + " · " + e.mat]), value: x.ids, help: L("Personne = la ligne Rapports du tableau.", "Nobody = the Reports row of the table.") }\n      ]);\n      if (!v) return;\n      let d = await post("/api/report-recipients", { whatsapp_number: n, enabled: v.on === "1" });\n      if (d.success) d = await post("/api/report-recipients", { whatsapp_number: n, ids: v.on === "1" ? v.ids : "" });\n      if (!d.success) return cobAlert(d.error || L("Action impossible.", "Action failed."));\n      location.reload();\n    }\n    document.addEventListener("click", e => { const b = e.target.closest("[data-repx]"); if (b) edit(b.dataset.repx); });\n    const add = document.getElementById("repx-add");\n    if (add) cobCombo(add, () => nums.map((x, i) => ({ id: i, label: x.label, search: x.label.toLowerCase() })), i => edit(nums[i].n));\n  });\n  bindForm("hook-form", "/api/notify-webhook", "hook-msg");\n  // Destinataires : choix du mode, personnes choisies (recherche par matricule + pastilles), interrupteur e-mail.\n  document.addEventListener("cob-ui-ready", () => {\n    const form = document.getElementById("dest-form"); if (!form) return;\n    const emps = JSON.parse((document.getElementById("dest-emps") || {}).textContent || "[]");\n    const byId = new Map(emps.map(e => [e.id, e]));\n    form.querySelectorAll("tr[data-dest]").forEach(tr => {\n      const k = tr.dataset.dest, sel = tr.querySelector("[data-dmode]"), hid = form.querySelector('[name="wa_' + k + '"]');\n      const pick = tr.querySelector(".dest-pick"), chips = tr.querySelector("[data-dchips]"), add = tr.querySelector("[data-dadd]");\n      let chosen = hid.value.startsWith("ids:") ? hid.value.slice(4).split(",").filter(Boolean).map(Number).filter(id => byId.has(id)) : [];\n      const sync = () => { hid.value = sel.value === "ids" ? "ids:" + chosen.join(",") : sel.value; };\n      const draw = () => {\n        chips.innerHTML = chosen.length ? chosen.map(id => '<span class="chip">' + cobEsc(byId.get(id).name) + ' <small>' + cobEsc(byId.get(id).mat) + '</small><button type="button" class="x" data-x="' + id + '" aria-label="' + L("Retirer", "Remove") + '">×</button></span>').join("")\n          : '<span class="chip none"><span data-en="Nobody chosen" data-fr="Personne de choisi">' + L("Personne de choisi", "Nobody chosen") + "</span></span>";\n        sync();\n      };\n      chips.addEventListener("click", e => { const x = e.target.closest("[data-x]"); if (!x || x.disabled) return; chosen = chosen.filter(id => id !== Number(x.dataset.x)); draw(); });\n      cobCombo(add, () => emps.filter(e => !chosen.includes(e.id)).map(e => ({ id: e.id, label: e.name, sub: e.mat + (e.resp ? " · " + L("responsable", "manager") : ""), search: (e.mat + " " + e.name).toLowerCase() })),\n        id => { if (chosen.length < 50) chosen.push(id); draw(); });\n      sel.addEventListener("change", () => { pick.hidden = sel.value !== "ids"; sync(); if (sel.value === "ids" && !chosen.length) add.focus(); });\n      draw();\n    });\n    form.querySelectorAll("[data-dmail]").forEach(b => b.addEventListener("click", () => {\n      const hid = form.querySelector('[name="mail_' + b.dataset.dmail + '"]'), on = hid.value !== "1", lab = b.querySelector("span:last-child > span") || b.querySelector("span:last-child");\n      hid.value = on ? "1" : "0"; b.classList.toggle("on", on);\n      lab.dataset.fr = on ? "Oui" : "Non"; lab.dataset.en = on ? "Yes" : "No"; lab.textContent = L(lab.dataset.fr, lab.dataset.en);\n    }));\n  });\n  document.querySelectorAll("[data-for]").forEach(b => b.querySelectorAll("input, select, textarea, button[type=submit]").forEach(x => x.setAttribute("form", b.dataset.for))); // design2 § 7.7\n  document.querySelectorAll("form[data-limits]").forEach(f => bindForm(f.id, "/api/agent-limits", f.id + "-msg")); (function(){var main=document.getElementById("set-form");if(!main)return;var ids=["lim-limites","lim-auto"];ids.forEach(function(id){var b=document.querySelector('button[type="submit"][form="'+id+'"]');if(b)b.hidden=true;});main.addEventListener("submit",function(){ids.forEach(function(id){var f=document.getElementById(id);if(f&&f.requestSubmit)f.requestSubmit();});});})(); /* COB-REGLAGES-UN-SEUL-ENREGISTRER-20261113 */\n  // Listes de relance : deplacees dans Numeros et produits › Suivi clients (28/10).\n  bindForm("rel-form", "/api/relances", "rel-msg");
  /* COB-RELANCE-FORM-READY-20261111: same existing API rules, text-only orange help. */
  (function(){
    var f=document.getElementById("rel-form");
    if(!f)return;
    var btn=f.querySelector('button[type="submit"]');
    if(!btn)return;
    var style=document.createElement("style");
    style.textContent='#rel-form b.req{display:none!important}#rel-form button[type="submit"][aria-disabled="true"]{opacity:.53!important;filter:saturate(.42)!important;cursor:help!important;box-shadow:none!important}#rel-form .cob-rel-hint,#rel-form small.error:not(:empty){display:block;color:var(--orange,var(--accent,#f7931e))!important;font-size:11px;font-weight:650;line-height:1.4;margin-top:5px;overflow-wrap:anywhere}';
    document.head.appendChild(style);
    function check(attempt){
      if(attempt)f.dataset.cobRelAttempted="1";
      var mode=f.elements.mode.value,nm=f.elements.name.value.trim(),val=mode==="heure"?f.elements.at_time.value:f.elements.delay.value;
      var mins=Number(val)*(f.elements.unit.value==="h"&&mode==="delai"?60:1);
      var problems={
        name:nm.length<2,
        delay:mode==="delai"&&(!String(val).trim()||!Number.isFinite(mins)||Math.round(mins)<1||Math.round(mins)>1380),
        at_time:mode==="heure"&&(!val||!f.elements.at_time.validity.valid)
      };
      Object.keys(problems).forEach(function(key){
        var el=f.elements.namedItem(key),holder=el&&el.closest("label.field"),hint=holder&&holder.querySelector(".cob-rel-hint");
        if(!holder)return;
        if(problems[key]&&f.dataset.cobRelAttempted==="1"){
          if(!hint){hint=document.createElement("small");hint.className="cob-rel-hint";holder.appendChild(hint);}
          hint.textContent=key==="name"?"Donnez un nom (2 caract\u00e8res minimum).":key==="delay"?"Indiquez un d\u00e9lai de 1 minute \u00e0 23 heures.":"Choisissez une heure.";
        }else if(hint)hint.remove();
      });
      var valid=!Object.values(problems).some(Boolean);
      btn.hidden=false;btn.setAttribute("data-incomplete",valid?"false":"true");
      return valid;
    }
    f.addEventListener("input",function(){check(false);});
    f.addEventListener("change",function(){check(false);});
    f.addEventListener("submit",function(event){
      if(check(true))return;
      event.preventDefault();event.stopImmediatePropagation();
      var first=f.querySelector(".cob-rel-hint");
      if(first){var control=first.closest("label.field")?.querySelector("input,select");if(control)control.focus({preventScroll:true});}
    },true);
    document.addEventListener("click",function(e){
      if(e.target.closest("[data-reledit],#rel-cancel"))setTimeout(function(){check(false);},0);
    });
    check(false);
  })();
\n  (function () {\n    const f = document.getElementById("rel-form"); if (!f) return;\n    const sync = () => f.querySelectorAll("[data-relmode]").forEach(el => { el.hidden = el.dataset.relmode !== f.elements.mode.value; });\n    f.elements.mode.addEventListener("change", sync); sync();\n    const cancel = document.getElementById("rel-cancel");\n    cancel.addEventListener("click", () => { f.reset(); f.elements.rel_id.value = ""; cancel.hidden = true; sync(); document.getElementById("rel-title").textContent = L("Ajouter une relance", "Add a follow-up"); });\n    document.querySelectorAll("[data-reledit]").forEach(b => b.addEventListener("click", () => {\n      f.elements.rel_id.value = b.dataset.reledit; f.elements.name.value = b.dataset.name; f.elements.mode.value = b.dataset.mode;\n      const m = Number(b.dataset.minutes) || 0;\n      if (m && m % 60 === 0) { f.elements.delay.value = m / 60; f.elements.unit.value = "h"; } else { f.elements.delay.value = m || ""; f.elements.unit.value = "min"; }\n      f.elements.at_time.value = b.dataset.time; f.elements.instruction.value = b.dataset.instruction;\n      cancel.hidden = false; sync(); document.getElementById("rel-title").textContent = L("Modifier la relance", "Edit follow-up");\n      cobShowPane(f);\n    }));\n  })();\n  bindForm("playbook-form", "/api/playbook", "playbook-msg");\n  bindForm("set-form", "/api/agent-settings", "set-msg");
  // Devise proposée par pays sans convertir les prix existants.
  document.querySelectorAll('form.of-form[data-product-offer]').forEach(function(form){
    const country=form.querySelector('[data-of-country]'),currency=form.querySelector('[data-of-currency]');
    if(!country||!currency)return;
    country.addEventListener('change',function(){if(window.cobLazyFill)window.cobLazyFill(currency);currency.value=country.selectedOptions[0]?.dataset.currency||'';});
  });
  document.querySelectorAll('form[id^=country-form-]').forEach(function(form){
    const country=form.querySelector('select[name=country]'),code=form.querySelector('input[name=offer_currency]');
    if(!country||!code)return;
    country.addEventListener('change',function(){code.value=country.selectedOptions[0]?.dataset.currency||'';});
    const btn=form.querySelector('[data-pop-key=offre-edit]');
    if(btn)btn.addEventListener('click',function(){
      const popup=document.getElementById(btn.dataset.pop);
      if(!popup)return;const otherCountry=popup.querySelector('[data-of-country]'),otherCurrency=popup.querySelector('[data-of-currency]');
      if(window.cobLazyFill){window.cobLazyFill(otherCountry);window.cobLazyFill(otherCurrency);}if(otherCountry)otherCountry.value=country.value;
      if(otherCurrency)otherCurrency.value=code.value||country.selectedOptions[0]?.dataset.currency||'';
    });
  });
  document.querySelectorAll("form[id^=country-form-]").forEach(f => { const i = f.id.slice(13); bindForm(f.id, "/api/product-country", "country-msg-" + i); });
  // Type d'offre (06/11) : deroulement et unite seulement pour numerique ou service ; compteurs de caracteres.
  /* COB-BATCH2-OFFERS-20261111: existing offer + sales-method forms only. */
  (function(){
    var forms=document.querySelectorAll("form.of-form");
    if(!forms.length)return;
    var css=document.createElement("style");
    css.textContent='.of-form b.req{display:none!important}.of-form button[type="submit"][aria-disabled="true"]{opacity:.52!important;filter:saturate(.45)!important;cursor:help!important;box-shadow:none!important}.of-form .cob-b2-hint,.of-form small.error:not(:empty){display:block;color:var(--orange,#f7931e)!important;font-size:11px;font-weight:650;line-height:1.4;margin:5px 0 0}.of-form .of-cnt.bad{color:var(--muted)!important}';
    document.head.appendChild(css);
    forms.forEach(function(f){
      var btn=f.querySelector('button[type="submit"]');if(!btn)return;
      function state(attempt){
        if(attempt)f.dataset.b2Attempted="1";
        var errors={};
        if(f.hasAttribute("data-product-offer")){
          var country=f.elements.namedItem("country"),currency=f.elements.namedItem("offer_currency");
          if(!country||!String(country.value||"").trim())errors.country=L("Choisissez le pays.","Choose a country.");
          if(!currency||!/^[A-Z]{3}$/.test(String(currency.value||"").trim()))errors.offer_currency=L("Choisissez la devise.","Choose a currency.");
        }else{
          var method=f.elements.namedItem("method"),claims=f.elements.namedItem("claims");
          if(method&&method.value.length>16000)errors.method=L("16 000 caract\u00e8res maximum.","Max 16,000 characters.");
          if(claims){
            var text=claims.value.trim(),lines=text.split(/\\r?\\n/);
            if(text.length>2000||lines.some(function(line){return line.trim().length>200;}))errors.claims=L("200 caract\u00e8res maximum par phrase ; 2 000 au total.","Max 200 per line; 2,000 total.");
          }
        }
        Object.keys({country:1,offer_currency:1,method:1,claims:1}).forEach(function(k){
          var field=f.elements.namedItem(k)?.closest(".field");if(!field)return;
          var hint=field.querySelector(".cob-b2-hint");
          if(errors[k]&&f.dataset.b2Attempted==="1"){
            if(!hint){hint=document.createElement("small");hint.className="cob-b2-hint";field.appendChild(hint);}
            hint.textContent=errors[k];
          }else if(hint)hint.remove();
        });
        var ok=Object.keys(errors).length===0;
        btn.hidden=false;btn.setAttribute("data-incomplete",ok?"false":"true");
        return ok;
      }
      f.addEventListener("input",function(){state(false);});
      f.addEventListener("change",function(){state(false);});
      f.addEventListener("submit",function(e){
        if(state(true))return;
        e.preventDefault();e.stopImmediatePropagation();
        var hint=f.querySelector(".cob-b2-hint");var input=hint?.closest(".field")?.querySelector("input,select,textarea");
        if(input)input.focus({preventScroll:true});
      },true);
      state(false);
    });
  })();
  document.querySelectorAll("form.of-form").forEach(function (f) {
    const ty = f.querySelector("[data-of-type]"), fl = f.querySelector("[data-of-flow]"), all = fl ? Array.from(fl.options) : [];
    const L = function (a, b) { return window.L ? window.L(a, b) : a; };
    function sync() {
      if (ty && fl) {
        const v = ty.value, cur = fl.value, keep = all.filter(function (o) { return o.dataset.type === v; });
        fl.innerHTML = ""; keep.forEach(function (o) { fl.appendChild(o); });
        if (keep.some(function (o) { return o.value === cur; })) fl.value = cur; else if (keep[0]) fl.value = keep[0].value;
        fl.disabled = keep.length < 2;
        f.querySelectorAll("[data-of-np]").forEach(function (x) { x.hidden = v === "physical"; });
      }
      f.querySelectorAll("[data-of-count]").forEach(function (a) {
        const n = a.value.trim().length, max = Number(a.dataset.ofCount), min = Number(a.dataset.ofMin || 0), c = a.parentNode.querySelector(".of-cnt"); if (!c) return;
        c.textContent = n.toLocaleString("fr-FR") + " / " + max.toLocaleString("fr-FR") + (min ? (n === 0 ? L(" · vide : méthode standard", " · empty: standard method") : n < min ? L(" · prise en compte dès ", " · used from ") + min : L(" · prise en compte", " · in use")) : "");
        c.className = "of-cnt" + (n > max || (min && n > 0 && n < min) ? " bad" : min && n >= min ? " ok" : "");
      });
    }
    if (ty) ty.addEventListener("change", sync);
    f.addEventListener("input", sync);
    f.addEventListener("reset", function () { setTimeout(sync, 0); });
    sync();
    if (f.id.indexOf("offer-form-") === 0) bindForm(f.id, "/api/offer-type", "offer-msg-" + f.id.slice(11));
    else bindForm(f.id, "/api/type-playbooks", "typepb-msg-" + f.id.slice(12));
  });\n  // Nouveau produit : utiliser le catalogue partagé, sans imposer la fiche IA.
 document.querySelectorAll("form[id^=stock-form-]").forEach(f => { const i = f.id.slice(11); bindForm(f.id, "/api/stock", "stock-msg-" + i, b => L("Enregistrer le stock de ", "Save stock for ") + b.product + " - " + (b.city || "?") + " ?"); });\n  document.querySelectorAll("form[id^=prod-form-]").forEach(f => { const i = f.id.slice(10); bindForm(f.id, "/api/product-sheet", "prod-msg-" + i); });
  // Entretien IA facultatif : la fiche existante n'est modifiée qu'après validation explicite.
 document.querySelectorAll("[data-sheet-ai]").forEach(function(button){
  button.addEventListener("click",function(){
   var form=button.closest("form"),product=button.dataset.product,editor=form&&form.querySelector('textarea[name="content"]');
   if(!product||!editor||document.querySelector(".cob-sheet-ai-back"))return;
   var back=document.createElement("div");back.className="modal-back cob-sheet-ai-back";
   back.innerHTML='<div class="modal cob-sheet-ai-modal" role="dialog" aria-modal="true"><h3>Préparer la fiche avec l’IA</h3>'
     +''
     +'<div class="cob-ai-thread" role="log" aria-live="polite"></div>'
     +'<label class="field">Votre réponse<textarea data-ai-input rows="3" placeholder="Expliquez le produit, son utilisation, ses avantages…"></textarea></label>'
     +'<div class="actions"><button type="button" data-ai-send>Envoyer</button><button type="button" class="secondary" data-ai-summary>Présenter la compréhension</button></div>'
     +'<div data-ai-review hidden><label class="field">Fiche proposée, à vérifier<textarea data-ai-draft rows="12"></textarea></label>'
     +''
     +'<button type="button" class="pri" data-ai-approve>Je valide et j’enregistre cette fiche</button></div>'
     +'<p class="msg" data-ai-msg role="status"></p><div class="actions"><button type="button" class="ghost" data-ai-close>Fermer sans enregistrer</button></div></div>';
   document.body.appendChild(back);
   if(!document.getElementById("cob-sheet-ai-css")){var st=document.createElement("style");st.id="cob-sheet-ai-css";st.textContent=".cob-sheet-ai-back{z-index:180}.cob-sheet-ai-modal{box-sizing:border-box;width:min(700px,calc(100vw - 20px));max-width:700px;max-height:90dvh;overflow:auto;padding:18px}.cob-ai-thread{display:flex;flex-direction:column;gap:7px;max-height:32dvh;min-height:100px;overflow-y:auto;padding:10px;border:1px solid var(--hair);border-radius:10px;margin:12px 0}.cob-ai-line{white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.4;padding:9px 11px;border-radius:9px;background:var(--seg)}.cob-ai-line.user{margin-left:10%;background:var(--seg-on)}.cob-sheet-ai-modal textarea{box-sizing:border-box;width:100%;max-width:100%;min-width:0;font:inherit}.cob-sheet-ai-modal .actions{display:flex;justify-content:flex-end;gap:8px;flex-wrap:wrap;margin-top:10px}.cob-sheet-ai-modal button{min-height:40px}";document.head.appendChild(st)}
   var log=back.querySelector(".cob-ai-thread"),input=back.querySelector("[data-ai-input]"),review=back.querySelector("[data-ai-review]"),draft=back.querySelector("[data-ai-draft]"),msg=back.querySelector("[data-ai-msg]"),send=back.querySelector("[data-ai-send]"),summary=back.querySelector("[data-ai-summary]"),approve=back.querySelector("[data-ai-approve]"),history=[],busy=false;
   var cf=Array.from(document.querySelectorAll('form[id^="country-form-"]')).find(f=>f.querySelector('input[name=product]')?.value===product);
   var fdata=cf?new FormData(cf):null,country=fdata?String(fdata.get("country")||""):"",prices=fdata?String(fdata.get("price_grid_lines")||""):"",discount=fdata?String(fdata.get("max_discount")||""):"";
   function line(role,text){var e=document.createElement("div");e.className="cob-ai-line "+role;e.textContent=(role==="user"?"Vous : ":"IA : ")+text;log.appendChild(e);log.scrollTop=log.scrollHeight}
   function close(){document.removeEventListener("keydown",esc,true);back.remove()}
   function esc(e){if(e.key==="Escape"){e.preventDefault();close()}}
   document.addEventListener("keydown",esc,true);back.querySelector("[data-ai-close]").onclick=close;
   function lock(flag){busy=flag;send.disabled=flag;summary.disabled=flag;approve.disabled=flag;msg.textContent=flag?"L’IA prépare sa réponse…":""}
   line("agent","Décrivez ce produit, les clients concernés et son utilisation. Je vous poserai des questions avant de créer sa fiche.");
   async function ask(text,isReview){
     if(busy||!text.trim())return;lock(true);line("user",text);
     var context="Tu aides à préparer la fiche commerciale du produit COB "+product+". Pays configuré : "+(country||"inconnu")+". Grille tarifaire visible : "+(prices.slice(0,400)||"non configurée")+". Remise maximale : "+(discount||"non configurée")+". ";
     var task=isReview?"Expose clairement « Ce que j’ai compris » puis une fiche commerciale structurée à confirmer par le responsable. Signale toutes les inconnues. Ne prétends pas avoir enregistré la fiche. Ne réinvente aucun prix ni condition de livraison.":"Reformule les faits que tu as compris puis pose au maximum trois questions utiles. N'invente pas de détails ni de prix. Ne fais aucune action.";
     var d;try{d=await post("/api/assistant",{page:"agent.fiche-produit",lang:document.documentElement.lang==="en"?"en":"fr",history:history.slice(-10),text:(context+task+" Message utilisateur : "+text).slice(0,1950)})}catch(e){d={success:false,error:"Connexion à l’IA indisponible."}}
     if(!back.isConnected)return;lock(false);history.push({role:"user",text:text});
     if(!d.success||!d.reply){msg.textContent=d.error||"L’IA ne répond pas.";return}
     var reply=String(d.reply).slice(0,16000);history.push({role:"agent",text:reply});line("agent",reply);
     if(isReview){draft.value=reply;review.hidden=false;draft.focus()}
   }
   send.onclick=function(){var t=input.value.trim();if(!t)return;input.value="";ask(t,false)};
   summary.onclick=function(){if(!history.some(x=>x.role==="user")){msg.textContent="Décrivez d’abord votre produit.";input.focus();return}ask("Reprends toutes mes explications et prépare maintenant la synthèse et la fiche à valider.",true)};
   approve.onclick=async function(){
     if(busy||review.hidden)return;var content=draft.value.trim();
     if(content.length<50||content.length>16000){msg.textContent="Fiche : entre 50 et 16 000 caractères.";return}
     lock(true);var d;try{d=await post("/api/product-sheet",{product:product,content:content})}catch(e){d={success:false,error:"Connexion indisponible."}}
     lock(false);if(!d.success){msg.textContent=d.error||"Échec de la validation.";return}
     editor.value=content;close();location.reload();
   };
   input.focus();
  });
 });
\n\n  \n\n  // Modifier un fichier ou une note : une seule fenetre (texte, sujet, quand, position).\n  var TOPIC_OPTS = () => [["presentation", L("Présentation du produit", "Product presentation")], ["resultats", L("Résultats", "Results")], ["prix", L("Prix", "Price")], ["promo", L("Promotion", "Promotion")], ["utilisation", L("Mode d'emploi", "How to use")], ["avis", L("Avis / témoignage", "Reviews")], ["objection", L("Objection", "Objection")], ["livraison", L("Livraison", "Delivery")], ["paiement", L("Paiement", "Payment")], ["commande", L("Commande", "Order")], ["autre", L("Autre", "Other")]];\n  function editItem(b, kind) {\n    var fields = kind === "media"\n      ? [{ name: "description", label: L("Description (lue par l'agent pour choisir le fichier)", "Description (read by the agent to pick the file)"), type: "textarea", rows: 4, value: b.dataset.desc }]\n      : [{ name: "content", label: L("Texte de la connaissance", "Knowledge text"), type: "textarea", rows: 6, value: b.dataset.content }];\n    fields.push({ name: "topic", label: L("Sujet", "Topic"), type: "select", options: TOPIC_OPTS(), value: b.dataset.topic || "autre" });\n    fields.push({ name: "when", label: L("Quand l'agent doit l'utiliser", "When the agent should use it"), type: "textarea", rows: 2, value: b.dataset.when, help: L("Ex : quand le client demande le prix", "E.g. when the customer asks the price") });\n    if (kind === "media") fields.push({ name: "order", label: L("Position d'envoi (1 = en premier)", "Send position (1 = first)"), type: "number", inputmode: "numeric", value: b.dataset.order });\n    return cobForm(kind === "media" ? L("Modifier le fichier", "Edit file") : L("Modifier la connaissance", "Edit knowledge"), fields, {\n      validate: function (v) { var t = (v.description || v.content || "").trim(); return t.length < 5 ? L("Écrivez au moins 5 caractères.", "Write at least 5 characters.") : ""; }\n    });\n  }\n  function clickAll(sel, handler, root) {\n    if (!root) { (window.__cobCA = window.__cobCA || []).push([sel, handler]); window.__cobClickAll = clickAll; }\n    (root || document).querySelectorAll(sel).forEach(b => b.addEventListener("click", async () => {\n      if (b.getAttribute("aria-disabled") === "true") return; // grisé : rien\n      const req = await handler(b); if (!req) return;\n      b.disabled = true;\n      const d = await post(req[0], req[1]);\n      if (d.success && b.classList.contains("switch") && b.dataset.val !== undefined) { flip(b); b.disabled = false; return; }\n      // Réponse à une question : l'erreur s'affiche sous la zone de réponse, pas dans une fenêtre.\n      const qe = !d.success && b.dataset.qsave ? document.querySelector('[data-qerr="' + b.dataset.qsave + '"]') : null;\n      if (qe) { qe.textContent = d.error || L("Action impossible.", "Action failed."); b.disabled = false; return; }\n      if (d.success) done(); else { await cobAlert(d.error || L("Action impossible.", "Action failed.")); b.disabled = false; }\n    }));\n  }\n  clickAll("[data-stock-del]", async b => (await cobConfirm(L("Retirer cette ville (stock de nouveau disponible) ?", "Remove this city (back in stock)?"))) ? ["/api/stock-delete", { product: b.dataset.stockDel, city_key: b.dataset.city }] : null);\n  clickAll("[data-mail]", b => ["/api/emails/" + b.dataset.mail + "/active", { active: b.dataset.val === "1" }]);\n  clickAll("[data-pay]", b => ["/api/payments/" + b.dataset.pay + "/active", { active: b.dataset.val === "1" }]);\n  clickAll("[data-rel]", async b => (b.dataset.act === "delete" && !(await cobConfirm(L("Supprimer cette relance ?", "Delete this follow-up?"), { danger: true, ok: L("Supprimer", "Delete") }))) ? null : ["/api/relances/" + b.dataset.rel, { action: b.dataset.act }]);\n  clickAll("[data-media]", async b => {\n    const act = b.dataset.act; const body = {};\n    if (act === "status") body.status = b.dataset.val;\n    if (act === "active") body.active = b.dataset.val === "1";\n    if (act === "auto") body.auto = b.dataset.val === "1";\n    if (act === "edit") { const v = await editItem(b, "media"); if (!v) return null; Object.assign(body, v); }\n    return ["/api/media/" + b.dataset.media + "/" + act, body];\n  });\n  // Effacer (vraie suppression) : confirmation, puis la ligne disparaît sans recharger la page.\n  const DEL = {\n    media: [id => "/api/media/" + id + "/delete", b => b.dataset.all ? L("Ce fichier sert à TOUS les produits : il disparaît partout, avec le fichier stocké.", "This file is used by ALL products: it disappears everywhere, with the stored file.") : L("Le fichier stocké est supprimé aussi.", "The stored file is removed too.")],\n    note: [id => "/api/notes/" + id + "/delete", () => L("L'agent IA ne l'utilise plus.", "The AI agent no longer uses it.")],\n    sit: [id => "/api/situations/" + id + "/delete", b => L("Situation ", "Situation ") + b.dataset.id + L(" : retirée de la bibliothèque.", ": removed from the library.")],\n    pay: [id => "/api/payments/" + id + "/delete", () => L("L'agent IA ne le propose plus aux clients.", "The AI agent no longer offers it to customers.")],\n    mail: [id => "/api/emails/" + id + "/delete", () => L("Cette adresse ne reçoit plus les e-mails de l'agent.", "This address no longer receives the agent's e-mails.")],\n    q: [id => "/api/questions/" + id, () => L("La question disparaît de la liste.", "The question disappears from the list."), { action: "delete" }],\n    sug: [id => "/api/suggestions/" + id + "/delete", () => L("La suggestion disparaît de la liste.", "The suggestion disappears from the list.")],\n    prod: [() => "/api/product-sheet", () => L("Sa fiche et ses réglages (pays, remises, voix) sont effacés. Possible seulement si aucun numéro WhatsApp ne vend ce produit.", "Its sheet and settings (country, discounts, voice) are erased. Only possible when no WhatsApp number sells this product."), b => ({ product: b.dataset.id, delete: true })]\n  };\n  // Nom montré dans la fenêtre de suppression : data-name, sinon le premier texte en gras de la ligne, sinon sa première cellule.\n  const delName = b => { if (b.dataset.name) return b.dataset.name; const row = b.closest("tr, li, .qcard, .card") || b.parentNode; const x = row && (row.querySelector("td b, td strong, b, strong") || row.querySelector("td")); return String(x ? x.textContent : "").replace(/\\s+/g, " ").trim().slice(0, 70) || "#" + b.dataset.id; };\n  function dropRows(kind, id) {\n    document.querySelectorAll('[data-del="' + kind + '"][data-id="' + id + '"]').forEach(b => {\n      const row = b.closest("tr, li"); if (!row) return;\n      const tb = row.parentNode, pane = row.closest(".tabpane");\n      row.remove();\n      if (tb && tb.tagName === "TBODY" && !tb.querySelector("tr")) {\n        tb.innerHTML = '<tr><td colspan="9" class="muted">' + L("Liste vide.", "Empty list.") + "</td></tr>";\n        const w = tb.closest(".table-wrap"); if (w) w.scrollLeft = 0;\n      }\n      // Compteur de l'onglet (pastille grise) : un de moins.\n      const pill = pane && pane.parentNode.querySelector(':scope > nav [data-tab="' + pane.dataset.pane + '"] .pill');\n      if (pill && /^[0-9]+$/.test(pill.textContent.trim())) pill.textContent = Math.max(0, Number(pill.textContent) - 1);\n    });\n  }\n  /* COB_DELETE_DELEGATED_20261112 */ document.addEventListener("click", async e => { const b = e.target.closest("[data-del]"); if (!b) return;\n    const d = DEL[b.dataset.del]; if (!d || b.disabled) return;\n    if (!(await cobDelete(delName(b), d[1](b)))) return;\n    b.disabled = true;\n    const r = await post(d[0](b.dataset.id), typeof d[2] === "function" ? d[2](b) : d[2] || {});\n    if (r.success) { if (b.dataset.reload) return location.reload(); dropRows(b.dataset.del, b.dataset.id); } else { await cobAlert(r.error || L("Action impossible.", "Action failed.")); b.disabled = false; }\n  });\n  clickAll("[data-sug]", async b => {\n    const act = b.dataset.act;\n    const msg = act === "approve" ? L("Approuver la suggestion n°", "Approve suggestion no. ") : act === "refuse" ? L("Refuser la suggestion n°", "Reject suggestion no. ") : L("Marquer faite la suggestion n°", "Mark done suggestion no. ");\n    if (act === "refuse" && !(await cobConfirm(msg + b.dataset.sug + " ?", { danger: true, ok: L("Refuser", "Reject") }))) return null;\n    return ["/api/suggestions/" + b.dataset.sug, { action: act }];\n  });\n  clickAll("[data-fmode]", async b => {\n    const on = b.dataset.fmode === "on";\n    if (on && !(await cobConfirm(L("Activer les relances automatiques ? L'agent écrira de lui-même aux prospects.", "Turn automatic follow-ups on? The agent will write to prospects by itself."), { ok: L("Activer", "Turn on") }))) return null;\n    return ["/api/relance-settings", { followup_mode: b.dataset.fmode }];\n  });\n  clickAll("[data-qclose]", async b => (await cobConfirm(L("Confirmer le classement de cette intervention ? Aucun message ne sera envoyé et aucune connaissance ne sera ajoutée.", "Confirm closing this handoff? No message or knowledge will be saved."), {ok:L("Confirmer","Confirm")})) ? ["/api/questions/" + b.dataset.qid, {action:b.dataset.qclose,confirm:true}] : null);\n  clickAll("[data-note]", async b => {\n    if (b.dataset.act === "edit") { const v = await editItem(b, "note"); return v ? ["/api/notes/" + b.dataset.note + "/edit", v] : null; }\n    return ["/api/notes/" + b.dataset.note + "/" + b.dataset.act, b.dataset.act === "status" ? { status: b.dataset.val } : { active: b.dataset.val === "1" }];\n  });\n\n  /* COB-STAFF-MEDIA-MANDATORY-AI-20261118 : l'ajout manuel disparaît de la page.
     La restriction réelle reste imposée au serveur dans cob-admin. */
  document.querySelectorAll("form.upload-form").forEach(function(form){
    var explanation=document.createElement("div");
    explanation.className="msg cob-ai-media-only";
    explanation.style.cssText="border:1px solid var(--hair,#d7dce2);border-radius:12px;padding:12px;line-height:1.5;font-size:13px";
    explanation.textContent=L("Les médias commerciaux s'ajoutent exclusivement avec l'assistante IA COB. Ouvre l'assistante, envoie le fichier, vérifie sa description et confirme l'enregistrement. Les médias existants restent consultables et supprimables selon tes autorisations.",
    "Commercial media can only be added through the COB AI assistant. Open the assistant, send your file, review the description, and confirm. Existing media remains viewable and removable according to your permissions.");
    form.replaceWith(explanation);
  });
  // L'ancien formulaire d'ajout manuel n'est plus présent dans le DOM.\n  document.querySelectorAll(".upload-form").forEach(form => form.addEventListener("submit", async (e) => {\n    e.preventDefault();\n    const msg = form.querySelector(".msg"); msg.className = "msg"; msg.textContent = "";\n    const file = form.file.files[0];\n    const description = form.description.value.trim();\n    if (!file) { msg.textContent = L("Choisissez un fichier.", "Choose a file."); msg.className = "msg err"; return; }\n    if (description.length < 5) { msg.textContent = L("Décrivez le fichier (5 caractères minimum).", "Describe the file (5 characters minimum)."); msg.className = "msg err"; return; }\n    const max = file.type.startsWith("video/") ? 24 * 1024 * 1024 : 1.9 * 1024 * 1024;\n    if (file.size > max) { msg.textContent = L("Fichier trop lourd.", "File too large."); msg.className = "msg err"; return; }\n    const btn = form.querySelector("button[type=submit]"); btn.disabled = true;\n    msg.textContent = L("Envoi...", "Uploading...");\n    try {\n      const d = await sendFile("/api/media/upload", file, { product: form.dataset.product, mime: file.type, description, auto: form.auto.value === "1" });\n      if (d.success) { msg.textContent = L("Fichier ajouté.", "File added."); msg.className = "msg ok"; setTimeout(done, 800); return; }\n      msg.textContent = d.error || L("Envoi impossible.", "Upload failed."); msg.className = "msg err";\n    } catch { msg.textContent = L("Erreur de connexion.", "Connection error."); msg.className = "msg err"; }\n    finally { btn.disabled = false; }\n  }));\n<\/script>\n<script>
(function(){
  document.querySelectorAll("[data-prod]").forEach(function(product){
    var top=Array.from(product.children).find(function(el){return el.matches&&el.matches("nav.subtabs")&&el.querySelector('[data-in="fiche"]')});
    var sheet=Array.from(product.children).find(function(el){return el.dataset&&el.dataset.inpanel==="fiche"});
    if(!top||!sheet)return;
    var ts=sheet.querySelector('.tabset[data-tabs^="fiche-"]'),bar=ts&&ts.querySelector(".tabbar");
    if(!ts||!bar)return;
    var keys=["medias"];
    var targets=keys.map(function(k){return {key:k,btn:top.querySelector('[data-in="'+k+'"]'),panel:Array.from(product.children).find(function(el){return el.dataset&&el.dataset.inpanel===k})}});
    if(targets.some(function(e){return !e.btn||!e.panel})||ts.dataset.grouped==="1")return;
    // COB_PRODUCT_3: three tabs, three expandable content areas.
    var contentButton=document.createElement("button");contentButton.type="button";contentButton.dataset.tab="contenu";
    contentButton.innerHTML='<span data-en="Content">Contenus</span>';bar.appendChild(contentButton);
    var contents=document.createElement("div");contents.className="tabpane";contents.dataset.pane="contenu";
    targets.forEach(function(item){
      var fold=document.createElement("details");fold.className="cob-agent-fold cob-agent-content";fold.dataset.agentContent=item.key;
      var summary=document.createElement("summary");summary.innerHTML=item.btn.innerHTML;
      item.btn.remove();fold.appendChild(summary);
      item.panel.removeAttribute("data-inpanel");item.panel.classList.remove("panel","cur");item.panel.classList.add("cob-agent-content-body");
      fold.appendChild(item.panel);
      var contentKey="cob-agent:content:"+product.dataset.prod+":"+item.key;
      try{if(sessionStorage.getItem(contentKey)==="1")fold.open=true;}catch(e){}
      fold.addEventListener("toggle",function(){try{sessionStorage.setItem(contentKey,fold.open?"1":"0");}catch(e){}});
      contents.appendChild(fold);
    });
    ts.appendChild(contents);
    function rename(k,fr,en){var el=bar.querySelector('[data-tab="'+k+'"] span[data-en]');if(el){el.textContent=fr;el.dataset.en=en;}}
    rename("pays","Offre","Offer");rename("fiche","Fiche","Product sheet");
    try{var k="cob-tab:"+location.pathname+":"+ts.dataset.tabs,saved=sessionStorage.getItem(k);
      if(keys.indexOf(saved)>=0){var fold=contents.querySelector('.cob-agent-content[data-agent-content="'+saved+'"]');if(fold)fold.open=true;sessionStorage.setItem(k,"contenu");}
    }catch(e){}
    // Premiers messages: keep original tab visible, regardless of active variants.
    try{var k="cob-tab:"+location.pathname+":"+ts.dataset.tabs;if(sessionStorage.getItem(k)==="offre")sessionStorage.setItem(k,"pays")}catch(e){}
    ts.classList.add("agent-sheet-tabs");ts.dataset.grouped="1";
    top.remove();
  });
})();
<\/script>
${UI_JS}${UI_LIST_JS}${extra.relFrag?extra.relFrag.js:""}
<script>
(function(){
"use strict";
// CONTRAT PERMANENT AGENT IA : les formulaires éditables s’ouvrent dans une pop-up.
// Pas de clone ni de déplacement : le formulaire original reste lié à tous ses gestionnaires.
if(location.pathname!=="/agent")return;
var root=document.getElementById("main");
if(!root||typeof HTMLElement.prototype.showPopover!=="function")return;
var active=null,scheduled=false;
function tr(fr,en){return document.documentElement.lang.startsWith("en")?en:fr;}
function title(el){
var id=el.id||"";
if(id.indexOf("country-form-")===0)return tr("Pays, prix et voix","Country, prices & voice");
if(id.indexOf("prod-form-")===0)return tr("Fiche produit","Product sheet");
if(id==="playbook-form")return tr("Méthode de vente","Sales method");
if(id==="set-form")return tr("Réglages de l’IA","AI settings");

if(id.indexOf("round-form-")===0)return tr("Arrondi des prix","Price rounding");
if(id==="dest-form")return tr("Notifications","Notifications");
if(id==="hook-form")return tr("Envoi des e-mails","Email sending");
if(id==="mail-form")return tr("Adresse e-mail","Email address");
if(id==="pay-form")return tr("Moyen de paiement","Payment method");
if(id==="sit-form")return tr("Situation","Situation");
if(el.classList.contains("lim-form"))return tr("Limites de l’agent","Agent limits");
var pane=el.closest(".tabpane"),key=pane&&pane.dataset.pane;
var bar=pane&&pane.parentElement&&pane.parentElement.querySelector(":scope>nav.tabbar");
var btn=key&&bar&&Array.from(bar.querySelectorAll("[data-tab]")).find(function(x){return x.dataset.tab===key;});
return (btn&&btn.textContent.trim())||tr("Configurer","Configure");
}
function close(refocus){
if(!active)return;var p=active;active=null;
try{if(p.el.matches(":popover-open"))p.el.hidePopover();}catch(e){}
try{if(p.shade.matches(":popover-open"))p.shade.hidePopover();}catch(e){}
p.shade.remove();document.documentElement.classList.remove("cob-form-lock");
if(refocus&&p.button.isConnected)p.button.focus({preventScroll:true});
}
function open(el,button){
if(active)close(false);
var shade=document.createElement("div");shade.className="cob-form-shade";
shade.setAttribute("popover","manual");shade.addEventListener("click",function(){close(true);});
document.body.appendChild(shade);
try{shade.showPopover();el.showPopover();}catch(err){
try{if(shade.matches(":popover-open"))shade.hidePopover();}catch(e){}shade.remove();return;
}
active={el:el,button:button,shade:shade};
document.documentElement.classList.add("cob-form-lock");
var x=el.querySelector(".cob-form-modal-x");(x||el).focus({preventScroll:true});
}
function prepare(el){
if(el.dataset.cobDialogInit||el.hidden||el.hasAttribute("popover")||el.closest(".popform,.modal-back,dialog,[data-cob-no-dialog]"))return;
var block=el.classList.contains("lim-form");
if(block && el.closest("form")?.dataset.cobDialogInit)return;
if(!block&&!el.matches("form"))return;
if(!block&&el.closest("form")!==el)return;
if(!el.querySelector("input:not([type=hidden]),select,textarea,button[type=submit],button[form]"))return;
el.dataset.cobDialogInit="1";
var name=title(el),dialogId=el.id||"cob-dialog-"+(++prepare.count);
var openButton=document.createElement("button");openButton.type="button";
openButton.className="cob-form-launch";openButton.setAttribute("aria-haspopup","dialog");
openButton.setAttribute("aria-controls",dialogId);
openButton.textContent=name;
openButton.setAttribute("aria-label",tr("Ouvrir : ","Open: ")+name);
el.parentNode.insertBefore(openButton,el);
var header=document.createElement("div");header.className="cob-form-modal-head";
var heading=document.createElement("strong");heading.textContent=name;
var x=document.createElement("button");x.type="button";x.className="cob-form-modal-x";
x.setAttribute("aria-label",tr("Fermer","Close"));x.textContent="×";
header.appendChild(heading);header.appendChild(x);el.insertBefore(header,el.firstChild);
el.id=dialogId;el.setAttribute("popover","manual");
el.setAttribute("role","dialog");el.setAttribute("aria-modal","true");
el.setAttribute("aria-label",name);el.setAttribute("tabindex","-1");
el.classList.add("cob-form-modal");

openButton.addEventListener("click",function(){open(el,openButton);});
x.addEventListener("click",function(){close(true);});
el.addEventListener("keydown",function(e){
if(e.key!=="Tab"||!active||active.el!==el)return;
var f=Array.from(el.querySelectorAll("button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]")).filter(function(a){return a.getClientRects().length&&!a.hidden&&a.tabIndex>=0;});
if(!f.length)return;
if(e.shiftKey&&document.activeElement===f[0]){e.preventDefault();f[f.length-1].focus();}
else if(!e.shiftKey&&document.activeElement===f[f.length-1]){e.preventDefault();f[0].focus();}
});
}
prepare.count=0;
function scan(){if(active&&!active.el.isConnected)close(false);root.querySelectorAll("form,.lim-form[data-for]").forEach(prepare);}
document.addEventListener("keydown",function(e){
if(e.key!=="Escape"||!active)return;
if(document.querySelector(".pk-pop.pk-center"))return;
e.preventDefault();close(true);
},true);
window.addEventListener("hashchange",function(){if(active)close(false);});
scan();
new MutationObserver(function(){if(scheduled)return;scheduled=true;queueMicrotask(function(){scheduled=false;scan();});}).observe(root,{childList:true,subtree:true});
})();
</script>

<script>
(function(){
"use strict";
if(location.pathname!=="/agent")return;
var root=document.getElementById("main");if(!root)return;
document.body.classList.add("cob-agent-simple");
function sync(){
var panels=Array.from(root.querySelectorAll(":scope>section.panel[data-panel]"));
var folds=Array.from(root.querySelectorAll(":scope>details.cob-agent-fold[data-agent-extra]"));
var available={};
panels.forEach(function(p){available[p.dataset.panel]=true;});
folds.forEach(function(d){available[d.dataset.agentExtra==="relances"?"questions":"vendeur"]=true;});
var raw=(location.hash||"").replace(/^#/,"").split("/")[0]||"";
var name=raw==="relances"?"questions":raw==="reglages"?"vendeur":raw;
if(!available[name])name=available.produits?"produits":available.questions?"questions":available.vendeur?"vendeur":available.paiements?"paiements":Object.keys(available)[0]||"";
panels.forEach(function(p){p.classList.toggle("cur",p.dataset.panel===name);});
folds.forEach(function(d){d.hidden=!((name==="questions"&&d.dataset.agentExtra==="relances")||(name==="vendeur"&&d.dataset.agentExtra==="reglages"));});
document.querySelectorAll("nav.subtabs [data-go]").forEach(function(b){if(["produits","questions","vendeur","paiements"].includes(b.dataset.go))b.classList.toggle("cur",b.dataset.go===name);});
}
window.addEventListener("hashchange",sync);sync();
})();
</script>

<script>(function(){
 if(location.pathname!=="/agent"||new URLSearchParams(location.search).get("nouveau")!=="1")return;
 var button=document.querySelector("[data-prodnew]");if(!button)return;
 var u=new URL(location.href);u.searchParams.delete("nouveau");
 history.replaceState(null,"",u.pathname+u.search+u.hash);
 setTimeout(function(){button.click();},0);
})();<\/script>\n</body>\n</html>`
;page=page.replace("</body>","<script>(function(){\n\"use strict\";\nvar busy=false;\nwindow.addEventListener(\"click\",async function(e){\n var target=e.target&&e.target.closest?e.target.closest(\"[data-prodnew]\"):null;\n if(!target||!target.closest('[data-panel=\"produits\"]'))return;\n e.preventDefault();e.stopImmediatePropagation();\n if(busy)return;\n busy=true;\n try{\n  if(typeof window.cobForm!==\"function\")throw Error(\"Formulaire indisponible. Rechargez la page.\");\n  var template=document.getElementById(\"country-opts\"),select=document.createElement(\"select\");\n  select.innerHTML=template?template.innerHTML:\"\";\n  var options=[[\"\",\"Choisir un pays\"]].concat(Array.from(select.options).filter(function(x){return x.value;}).map(function(x){return [x.value,x.textContent];}));\n  var result=await window.cobForm(\"Nouveau produit\",[\n   {name:\"product\",label:\"Nom du produit\"},\n   {name:\"country\",label:\"Pays de vente\",type:\"select\",options:options},\n   {name:\"type\",label:\"Type de produit\",type:\"select\",value:\"physical\",options:[[\"physical\",\"Produit physique\"],[\"digital\",\"Produit numérique\"],[\"service\",\"Service\"]],help:\"La fiche IA et les prix sont configurés séparément. Créer un produit n’active pas l’agent.\"}\n  ],{ok:\"Créer le produit\",validate:function(v){return !v.product.trim()?\"Indiquez un nom.\":!v.country?\"Choisissez un pays.\":\"\";}});\n  if(!result)return;\n  var response=await fetch(\"/api/product-create\",{method:\"POST\",headers:{\"Content-Type\":\"application/json\"},body:JSON.stringify({product:result.product,country:result.country,type:result.type})});\n  var data=await response.json().catch(function(){return{};});\n  if(!response.ok||!data.success){if(typeof window.cobAlert===\"function\")await window.cobAlert(data.error||\"Création impossible.\");else alert(data.error||\"Création impossible.\");return;}\n  location.reload();\n }catch(error){\n  console.error(\"COB product modal\",error);\n  if(typeof window.cobAlert===\"function\")await window.cobAlert(\"Impossible d’ouvrir ou d’enregistrer le produit. Actualisez la page et réessayez.\");\n  else alert(\"Impossible d’ouvrir ou d’enregistrer le produit.\");\n }finally{busy=false;}\n},true);\n})();</script>"+"</body>");return cutBlocks(page,'<section class="card panel" data-panel="paiements">');}
function levelOf(who,section){if(section==="employes")section="equipe"
;if(PLAN_OFF[planOf()]?.has(section))return 0;if(who.full)return 2;return who.perms[section]||0}
function cutBlocks(html,openTag){let out=html,from=0;for(;;){
const start=out.indexOf(openTag,from);if(start<0)return out;let depth=0,i=start,end=-1;const re=/<section\b|<\/section>/g;re.lastIndex=start;let m;while(m=re.exec(out)){depth+=m[0]==="</section>"?-1:1;if(depth===0){end=m.index+m[0].length;break}}if(end<0)return out;out=out.slice(0,start)+out.slice(end);from=start}}
const RETENTION_KEYS=["retention_conversations_days","retention_orders_days","retention_logs_days","retention_leads_days"];
const NUM_SETTINGS={
limites:[["quota_replies_hour",1,1e3,30],["quota_replies_day",1,1e4,150],["quota_voice_day",0,1e3,20],["max_messages",3,10,4],["reply_delay_s",3,300,25],["unanswered_check_min",1,120,2],["human_pause_minutes",1,1440,5],["voice_max_s",5,300,45],["reply_delay_quick_s",3,300,10],["client_mode_minutes",1,1440,30]],pin:[["pin_max_tries",1,10,3],["pin_lock_minutes",1,1440,60]],
auto:[["auto_answer_after_min",1,1440,2],["auto_media_max",0,20,8],["reply_media_max",0,20,3],["ship_proofs_max",0,20,2]],preuves:[["proof_ttl_days",1,365,14]],retention:RETENTION_KEYS.map((k=>[k,0,3650,0])),capi:[]};
const DEST_TYPES=[["rapports","Rapports de l'agent","Agent reports","resp","0"],["supprime","Message supprimé ou modifié","Deleted or edited message","resp","1"],["sans_reponse","Client sans réponse","Unanswered customer","resp","1"],["question","Questions de l'agent à l'équipe","Agent's questions to the team","all","1"],["alerte","Alertes système","System alerts","resp","1"],["pin","Alertes code PIN","PIN code alerts","none","1"],["commande","Bons de commande (doublons : responsables)","Order forms (duplicates: managers)","none","1"],["apprentissage","Résumé d'apprentissage","Learning summary","none","1"]]
;
function settingValue(settings,[k,,,def]){const v=settings[k];return v===undefined||v===null||v===""?String(def):String(v)}
async function listCobNumbers(env){const r=await env.DB.prepare(`\n    SELECT x.n AS number, (SELECT MAX(a.matricule) FROM cob_meta_accounts a WHERE a.whatsapp_number = x.n) AS mat\n    FROM (SELECT whatsapp_number AS n FROM agent_numbers UNION SELECT whatsapp_number FROM cob_meta_accounts) x\n    WHERE x.n IS NOT NULL AND x.n <> ''`).all().catch((()=>({results:[]})))
;const seen=new Map;for(const x of r.results||[]){const n=String(x.number).replace(/\D/g,"");if(n&&!seen.has(n))seen.set(n,String(x.mat||""))}return[...seen].map((([number,mat])=>({number:number,mat:mat}))).sort(((a,b)=>(a.mat?0:1)-(b.mat?0:1)||a.mat.localeCompare(b.mat,"fr",{numeric:true})||a.number.localeCompare(b.number)))}

const COBX=(n,a)=>"\u27e6COBX:"+n+(a?":"+btoa(unescape(encodeURIComponent(JSON.stringify(a)))):"")+"\u27e7";
function brandHead(...a){return COBX("brandHead",a)}
function brandTop(...a){return COBX("brandTop",a)}
const UI_JS=COBX("UI_JS"),UI_LIST_JS=COBX("UI_LIST_JS");
function applyAccess(html){return html}
function htmlResponse(html){return html}
/* Corps de la page, recopié tel quel de l'aiguillage de cob-admin (route GET /agent) */
async function cobAgentRender(env,who,RF,notifyOnly,view,sitLazy){;const[shipping,cobNums,firstSeqs,relcob,suggestions,employees,emails,notes,media,playbook,products,settings,agentNumbers,questions,payments,stock,relances,situations]=await Promise.all([[],[],[],null,[],[],[],[],[],getPlaybook(env),[],getAgentSettings(env),[],listQuestions(env,who),[],[],[],[]]);if(sitLazy===true)situations.lazy=true
;const gaps=view||notifyOnly?[]:await listKnowledgeGaps(env,who);const agentHtml=applyAccess(renderAgentPage(employees,emails,notes,media,playbook,products,settings,agentNumbers,questions,payments,stock,relances,situations,firstSeqs,relcob,{rel:levelOf(who,"relances"),cob:levelOf(who,"relcob"),full:who.full,vendeur:levelOf(who,"vendeur"),produits:Math.max(levelOf(who,"produits"),canSeeProducts(who)?1:0),cat:Math.max(levelOf(who,"cmd_listes"),levelOf(who,"cmd_commandes"))},suggestions,{
notifyOnly:notifyOnly,relFrag:RF,shipping:shipping,cobNums:cobNums,places:[],gaps,view:view,cat:view?await loadCatalog(env,settings):null}),who,view?"prod":"agent");return htmlResponse(agentHtml)}
const cobHex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("");
async function cobSign(key,text){const e=new TextEncoder();const k=await crypto.subtle.importKey("raw",e.encode(key),{name:"HMAC",hash:"SHA-256"},false,["sign"]);return cobHex(await crypto.subtle.sign("HMAC",k,e.encode(text)))}
const PMARK="<!--COB-PRODUITS-PANEL-->";
async function cobProduitsFetch(env,who){try{if(!env.PRODUITS)throw new Error("liaison absente");const key=String(env.COB_PRODUITS_HMAC||"");if(key.length<32)throw new Error("cle absente");const text=JSON.stringify({who:who,ts:Date.now()});const r=await env.PRODUITS.fetch(new Request("https://cob-produits/page/produits",{method:"POST",headers:{"Content-Type":"application/json","X-Cob-Sig":await cobSign(key,text)},body:text}));const j=await r.json().catch(()=>null);if(j&&j.success&&typeof j.html==="string"&&j.html.indexOf('data-panel="produits"')>=0)return j.html;throw new Error("reponse "+r.status+" "+(j&&j.error||""))}catch(e){console.error("cob-produits indisponible",String(e&&e.message||e).slice(0,300));globalThis.__cobProdErr=String(e&&e.message||e).replace(/--/g,"-").slice(0,200);return null}}
function cobProduitsDown(){return '<section class="card panel" data-panel="produits"><h2>'+t("Configuration par produit","Per-product configuration")+'</h2><p>'+t("Les fiches produits sont momentanément indisponibles. Le reste de la page fonctionne normalement.","Product sheets are temporarily unavailable. The rest of the page works normally.")+'</p><p><button type="button" class="btn" onclick="location.reload()">'+t("Réessayer","Retry")+'</button></p><!-- '+String(globalThis.__cobProdErr||'')+' --></section>'}
const COB_ONF_SNIPPET="<script>\nif(!window.cobOnfAsk){(function(){var st=document.createElement(\"style\");st.textContent='.cob-onf{appearance:none;border:0;background:none;box-shadow:none;cursor:pointer;display:inline-flex;align-items:center;gap:7px;padding:4px 0;min-height:28px;font:inherit;color:var(--text,inherit)}.cob-onf::after{content:\"\";width:6px;height:6px;border-right:1.5px solid var(--muted,#8e8e93);border-bottom:1.5px solid var(--muted,#8e8e93);transform:rotate(45deg);margin-top:-4px;flex:none}.cob-onf:not(.on):not([aria-checked=true]){color:var(--muted,#8e8e93)}.cob-onf:focus{outline:none}.cob-onf:disabled{cursor:default}.cob-onf:disabled::after{display:none}.cob-onf-pop{position:fixed;z-index:9000;min-width:170px;background:var(--card,#fff);border:1px solid var(--hair,var(--line,#e5e5ea));border-radius:14px;box-shadow:0 18px 50px rgba(0,0,0,.22);padding:6px}.cob-onf-pop button{appearance:none;border:0;background:none;box-shadow:none;display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;text-align:left;padding:9px 11px;min-height:38px;border-radius:9px;color:var(--text,inherit);font:500 14px/1.25 var(--font,inherit);cursor:pointer}.cob-onf-pop button:hover{background:var(--fill,rgba(127,127,127,.12))}.cob-onf-pop button.cur{font-weight:650}.cob-onf-pop button.cur::after{content:\"\";width:5px;height:10px;border-right:2px solid var(--orange,#F49F23);border-bottom:2px solid var(--orange,#F49F23);transform:rotate(45deg);margin:-3px 3px 0 0}';document.head.appendChild(st);var pop=null;function close(v){if(!pop)return;var p=pop;pop=null;p.remove();document.removeEventListener(\"pointerdown\",out,true);p._r(v)}function out(e){if(pop&&!pop.contains(e.target)&&e.target!==pop._b)close(false)}window.cobOnfAsk=function(btn,cur,lab){if(pop){var same=pop._b===btn;close(false);if(same)return Promise.resolve(false)}return new Promise(function(res){var p=document.createElement(\"div\");p.className=\"cob-onf-pop\";p.setAttribute(\"role\",\"listbox\");p._b=btn;p._r=res;[[true,lab[0]],[false,lab[1]]].forEach(function(o){var b=document.createElement(\"button\");b.type=\"button\";b.textContent=o[1];if(o[0]===!!cur)b.className=\"cur\";b.onclick=function(e){e.stopPropagation();close(o[0]!==!!cur)};p.appendChild(b)});document.body.appendChild(p);pop=p;var r=btn.getBoundingClientRect(),w=p.offsetWidth,h=p.offsetHeight,l=Math.max(8,Math.min(r.left,innerWidth-w-8)),t=r.top-h-6;if(t<8)t=r.bottom+6;p.style.left=l+\"px\";p.style.top=t+\"px\";setTimeout(function(){document.addEventListener(\"pointerdown\",out,true)},0)})};addEventListener(\"scroll\",function(e){if(pop&&!(e.target&&e.target.closest&&e.target.closest(\".cob-onf-pop\")))close(false)},true);document.addEventListener(\"keydown\",function(e){if(e.key===\"Escape\"&&pop)close(false)});var F=[\"Activée\",\"Désactivée\"];try{if(document.documentElement.getAttribute(\"data-lang\")===\"en\")F=[\"On\",\"Off\"]}catch(e){}window.cobOnfWrap=function(b,lab){lab=lab||F;var on=function(){return b.getAttribute(\"aria-checked\")===\"true\"};var paint=function(){b.textContent=on()?lab[0]:lab[1]};paint();try{new MutationObserver(paint).observe(b,{attributes:true,attributeFilter:[\"aria-checked\"]})}catch(e){}b.addEventListener(\"click\",function(e){e.stopImmediatePropagation();e.preventDefault();e.stopPropagation();if(b.disabled)return;window.cobOnfAsk(b,on(),lab).then(function(ch){if(ch&&b.onclick)b.onclick.call(b,{stopPropagation:function(){},preventDefault:function(){},target:b,currentTarget:b})})})};document.addEventListener(\"click\",function(e){var b=e.target&&e.target.closest&&e.target.closest(\"[data-onf-in]\");if(!b||b.disabled)return;e.preventDefault();var inp=b.previousElementSibling;if(!inp)return;var lab=[b.getAttribute(\"data-l1\"),b.getAttribute(\"data-l0\")];window.cobOnfAsk(b,inp.checked,lab).then(function(ch){if(!ch)return;inp.checked=!inp.checked;b.classList.toggle(\"on\",inp.checked);b.textContent=inp.checked?lab[0]:lab[1];inp.dispatchEvent(new Event(\"change\",{bubbles:true}))})},true)})()}\n/* CLAUDE-20261120-SWITCH-AGENT : interrupteurs remplacés par le choix Activé/Désactivé (outil commun cobOnfAsk) */\n(function(){var ID=\"AGENT\";if(window[\"__cobOnfAuto_\"+ID]||!window.cobOnfAsk)return;window[\"__cobOnfAuto_\"+ID]=1;\nvar SEL='button.switch[role=\"switch\"]';\nvar css=document.createElement(\"style\");css.textContent='html body .cob-onf-x.cob-onf-x.cob-onf-x::before,html body .cob-onf-x.cob-onf-x.cob-onf-x::after{content:none!important;display:none!important}.cob-onf-chev{display:inline-block;width:6px;height:6px;border-right:1.5px solid var(--muted,#8e8e93);border-bottom:1.5px solid var(--muted,#8e8e93);transform:rotate(45deg);margin:-4px 0 0 7px;flex:none}.cob-onf-x:disabled .cob-onf-chev{display:none}.cob-onf-x:focus,.cob-onf-mi:focus{outline:none}.cob-onf-mv{margin-left:auto;padding-left:14px;display:inline-flex;align-items:center;color:var(--muted,#8e8e93);font-weight:500;white-space:nowrap}.cob-onf-mi.on .cob-onf-mv{color:var(--text,inherit)}';document.head.appendChild(css);\nvar ST={width:\"auto\",\"min-width\":\"0\",\"max-width\":\"none\",height:\"auto\",\"min-height\":\"28px\",padding:\"4px 0\",margin:\"0\",border:\"0\",\"border-radius\":\"0\",background:\"none\",\"box-shadow\":\"none\",\"font-size\":\"13px\",\"font-weight\":\"500\",\"line-height\":\"1.3\",display:\"inline-flex\",\"align-items\":\"center\",flex:\"none\",overflow:\"visible\",\"white-space\":\"nowrap\",\"text-indent\":\"0\",opacity:\"1\"};\nvar en=false;try{en=document.documentElement.getAttribute(\"data-lang\")===\"en\"}catch(e){}\nfunction isOn(b){if(b._onfMi||b.classList.contains(\"switch\"))return b.classList.contains(\"on\");return b.getAttribute(\"aria-checked\")===\"true\"||b.getAttribute(\"aria-pressed\")===\"true\"}\nfunction labs(b){if(en)return[\"On\",\"Off\"];var lo=b.querySelector(\".lon\"),lf=b.querySelector(\".loff\");if(lo&&lf){var a=lo.textContent.trim(),z=lf.textContent.trim();if(/^(Activée?|Oui)$/.test(a)&&/^(Désactivée?|Non)$/.test(z))return[a,z]}if(b.hasAttribute(\"data-dmail\"))return[\"Oui\",\"Non\"];if(b.hasAttribute(\"data-mail\"))return[\"Activée\",\"Désactivée\"];\n if(b._onfMi){var t=b.textContent||\"\";if(/présentation/i.test(t))return[\"Oui\",\"Non\"];if(/\\(active\\)|Variante/i.test(t))return[\"Activée\",\"Désactivée\"]}return[\"Activé\",\"Désactivé\"]}\nfunction chev(b){var c=b.querySelector(\".cob-onf-chev\");if(!c){c=document.createElement(\"i\");c.className=\"cob-onf-chev\"}if(b.lastChild!==c)b.appendChild(c);return c}\nfunction paintMi(b){var L=b._onfL,t=isOn(b)?L[0]:L[1],sw=b.querySelector(\":scope>.sw\");if(sw)sw.remove();var v=b.querySelector(\":scope>.cob-onf-mv\");if(!v){v=document.createElement(\"span\");v.className=\"cob-onf-mv\";b.appendChild(v)}\n if(b.lastChild!==v)b.appendChild(v);var f=v.firstChild;if(v.childNodes.length!==2||!f||f.nodeType!==3||f.nodeValue!==t||!v.querySelector(\".cob-onf-chev\")){v.textContent=t;chev(v)}}\nfunction paint(b){if(b._onfMi)return paintMi(b);var L=b._onfL,on=isOn(b),t=on?L[0]:L[1];\n b.style.setProperty(\"color\",on?\"var(--text,inherit)\":\"var(--muted,#8e8e93)\",\"important\");\n var lon=b.querySelector(\".lon\"),loff=b.querySelector(\".loff\");\n if(lon&&loff){var sw=b.querySelector(\".sw\");if(sw)sw.remove();var sl=b.querySelector(\".sw-l\");if(sl){var SP={display:\"inline\",position:\"static\",width:\"auto\",height:\"auto\",margin:\"0\",overflow:\"visible\",clip:\"auto\",\"clip-path\":\"none\",\"font-size\":\"inherit\"};for(var q in SP)sl.style.setProperty(q,SP[q],\"important\")}\n  if(lon.textContent!==L[0])lon.textContent=L[0];if(loff.textContent!==L[1])loff.textContent=L[1];if(lon.hidden!==!on)lon.hidden=!on;if(loff.hidden!==on)loff.hidden=on;chev(b);return}\n var f=b.firstChild;if(b.childNodes.length!==2||!f||f.nodeType!==3||f.nodeValue!==t||!b.querySelector(\".cob-onf-chev\")){b.textContent=t;chev(b)}}\nfunction conv(b){if(b._onfL)return;b._onfBy=ID;b._onfL=labs(b);b.classList.add(\"cob-onf-x\");for(var k in ST)b.style.setProperty(k,ST[k],\"important\");b.setAttribute(\"role\",\"button\");b.setAttribute(\"aria-haspopup\",\"listbox\");paint(b)}\nfunction convMi(b){if(b._onfL)return;b._onfBy=ID;b._onfMi=1;b._onfL=labs(b);b.classList.add(\"cob-onf-mi\");b.setAttribute(\"aria-haspopup\",\"listbox\");paint(b)}\nfunction scan(n){if(n.nodeType!==1)return;if(n.matches&&n.matches(SEL))conv(n);if(n.querySelectorAll){n.querySelectorAll(SEL).forEach(conv);n.querySelectorAll(\".mi>.sw\").forEach(function(s){convMi(s.parentNode)})}if(n.classList&&n.classList.contains(\"sw\")&&n.parentNode&&n.parentNode.classList&&n.parentNode.classList.contains(\"mi\"))convMi(n.parentNode)}\nnew MutationObserver(function(ms){var dirty=new Set();for(var i=0;i<ms.length;i++){var m=ms[i],t=m.target;if(m.type===\"attributes\"){if(t._onfBy===ID)dirty.add(t);continue}var b=t.closest&&t.closest(\".cob-onf-x,.cob-onf-mi\");if(b&&b._onfBy===ID)dirty.add(b);for(var j=0;j<m.addedNodes.length;j++)if(m.addedNodes[j].isConnected)scan(m.addedNodes[j])}dirty.forEach(function(b){if(b.isConnected&&b._onfBy===ID)paint(b)})}).observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:[\"aria-checked\",\"aria-pressed\",\"class\"]});\nscan(document.documentElement);\nwindow.addEventListener(\"click\",function(e){var b=e.target&&e.target.closest&&e.target.closest(\".cob-onf-x,.cob-onf-mi\");if(!b||b._onfBy!==ID||b._onfPass)return;e.preventDefault();e.stopImmediatePropagation();if(b.disabled||b.getAttribute(\"aria-disabled\")===\"true\")return;window.cobOnfAsk(b,isOn(b),b._onfL).then(function(ch){if(!ch||b.disabled)return;b._onfPass=1;try{b.click()}finally{b._onfPass=0}})},true);\n})();\n</script>\n";
function cobOnfInject(h){if(typeof h!=="string")return h;var i=h.lastIndexOf("</body>");return i<0?h:h.slice(0,i)+COB_ONF_SNIPPET+h.slice(i)}
export default{async fetch(request,env){
 const url=new URL(request.url);
 if(request.method!=="POST"||url.pathname!=="/page/agent")return new Response("Not found",{status:404});
 const key=String(env.COB_AGENTADMIN_HMAC||"");if(key.length<32)return Response.json({success:false,error:"cle absente"},{status:503});
 const text=await request.text();if((request.headers.get("X-Cob-Sig")||"")!==await cobSign(key,text))return Response.json({success:false,error:"signature"},{status:403});
 let b=null;try{b=JSON.parse(text)}catch{}
 if(!b||!b.who||typeof b.who!=="object"||Math.abs(Date.now()-Number(b.ts))>60000)return Response.json({success:false,error:"demande invalide ou expiree"},{status:403});
 /* 14/11/2026 : l onglet Produits a quitte la page Agent IA (gere dans Parametres > Produits) ; cob-produits ne sert plus que la vue produits. */
 const prodP=(b.view==="produits"&&b.notifyOnly!==true)?cobProduitsFetch(env,b.who):null;
 try{await loadBrand(env);
 if(b.view==="sitrows")return Response.json({success:true,html:""});
 const lazy=b.sitLazy===true;let html=cobOnfInject(await cobAgentRender(env,b.who,b.rf||null,b.notifyOnly===true,String(b.view||""),lazy));
 
 if(html.indexOf(PMARK)>=0){const frag=prodP?await prodP:null;html=html.replace(PMARK,()=>frag||(prodP?cobProduitsDown():""))}
 return Response.json({success:true,html})}
 catch(e){console.error("cob-agent-admin rendu",String(e&&e.stack||e).slice(0,500));return Response.json({success:false,error:"rendu"},{status:500})}
}};
