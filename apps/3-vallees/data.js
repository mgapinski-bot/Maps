// Coordinates are approximate sector landmarks, not surveyed piste geometry.
export const places=[
{id:'brides',name:'Brides-les-Bains',h:600,lat:45.452,long:6.566},
{id:'allues',name:'Les Allues',h:1100,lat:45.432,long:6.556},
{id:'raffort',name:'Le Raffort',h:1330,lat:45.411,long:6.558},
{id:'meribel',name:'Méribel Centre / Olympe',h:1450,lat:45.39448,long:6.56559},
{id:'mottaret',name:'Méribel-Mottaret',h:1750,lat:45.371,long:6.58},
{id:'saulire',name:'Saulire',h:2740,lat:45.387,long:6.614},
{id:'courchevel',name:'Courchevel 1850',h:1850,lat:45.414,long:6.634},
{id:'tougnete',name:'Tougnète',h:2437,lat:45.383,long:6.548},
{id:'martin',name:'Saint-Martin-de-Belleville',h:1450,lat:45.378,long:6.505},
{id:'menuires',name:'Les Menuires',h:1850,lat:45.323,long:6.537},
{id:'thorens',name:'Val Thorens',h:2300,lat:45.298,long:6.582},
{id:'vallon',name:'Mont Vallon',h:2952,lat:45.335,long:6.605},
{id:'chambre',name:'Col de la Chambre',h:2850,lat:45.318,long:6.592},
{id:'roc',name:'Roc des 3 Marches',h:2704,lat:45.34,long:6.575},
{id:'caron',name:'Cime Caron',h:3200,lat:45.269,long:6.579},
{id:'orelle',name:'Orelle / Plan Bouchet',h:2350,lat:45.248,long:6.61},
{id:'loze',name:'Col de la Loze',h:2304,lat:45.411,long:6.596}
];
export const runs=[{from:'chambre',to:'meribel',name:'Col de la Chambre → Méribel',length:'ok. 11 km',note:'Sprawdź połączenie przez Mottaret i Truite.'},{from:'vallon',to:'meribel',name:'Mont Vallon → Méribel',length:'ok. 10 km',note:'Combe du Vallon, następnie połączenia do Mottaret i Méribel.'},{from:'roc',to:'martin',name:'Roc des 3 Marches → Saint-Martin',length:'ok. 8,8 km',note:'Sprawdź oficjalny wariant przez sektor Saint-Martin.'},{from:'caron',to:'thorens',name:'Cime Caron – sektor Val Thorens',length:'warianty',note:'Sprawdź oficjalne warianty zejścia ze szczytu.'}];
// Sector-level itinerary suggestions only. No turn-by-turn or precise line.
export const edges=[
['brides','allues','Olympe 1'],['allues','raffort','Olympe 2'],['raffort','meribel','Olympe 3'],['meribel','raffort','Olympe w dół'],['raffort','allues','Olympe w dół'],['allues','brides','Olympe w dół'],
['meribel','saulire','Saulire Express 1 i 2'],['saulire','meribel','Zjazd do Méribel – wybierz otwartą trasę'],['saulire','courchevel','Zjazd do Courchevel'],['courchevel','saulire','Wyciągi sektora Saulire'],
['meribel','tougnete','Tougnète 1 i 2'],['tougnete','meribel','Zjazd do Méribel'],['tougnete','martin','Zjazd w kierunku Saint-Martin'],['martin','tougnete','Saint Martin 1 i Express'],['tougnete','mottaret','Zjazd w kierunku Mottaret'],
['mottaret','meribel','Truite'],['mottaret','vallon','Połączenia do Mont Vallon'],['vallon','mottaret','Combe du Vallon i połączenia'],['mottaret','chambre','Połączenie przez Côte Brune'],['chambre','mottaret','Lac de la Chambre i połączenia'],
['thorens','chambre','Połączenia w kierunku Col de la Chambre'],['chambre','thorens','Zjazd w kierunku Val Thorens'],['menuires','roc','Połączenia Roc 1 i 2'],['roc','menuires','Zjazd do Les Menuires'],['roc','mottaret','Połączenie między sektorami – zweryfikuj'],['mottaret','roc','Połączenie między sektorami – zweryfikuj'],['menuires','thorens','Połączenia doliny Belleville – zweryfikuj'],['thorens','menuires','Połączenia doliny Belleville – zweryfikuj'],['thorens','caron','Wyciągi sektora Cime Caron'],['caron','thorens','Zjazd do sektora Val Thorens'],['orelle','caron','Orelle-Caron'],['caron','orelle','Połączenie Orelle – zweryfikuj'],['courchevel','loze','Wyciągi sektora Loze'],['loze','meribel','Połączenie do Méribel'],['meribel','loze','Wyciągi w kierunku Loze']
];