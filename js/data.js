/*
  Trip content. Edit this file to change what the site shows; no build step needed.

  Each day has a title and a list of items, in the order we did them:

  - A place needs: id, name, cat, town, lat, lng. Optional:
      label   short tag shown instead of the category name ("Lunch", "Museum")
      addr    street address (shown on the card, used for the map links)
      desc    one line about the place
      note    what we did there
      tip     practical advice
      links   { web, tickets, wiki } plus optional webLabel / ticketsLabel / wikiLabel
      nights  for places we stayed
      alt     marks a backup option, e.g. "Backup" (dashed card, left off the route line)
      q       custom search text for the Apple Maps / Google Maps links
      by      how we got there ("car", "walk", "transit") when no travel leg comes right before it
  - A travel leg:  { leg: "car" | "train" | "bus" | "boat" | "plane", text, via: [[lat, lng, "label"], ...] }
  - A sub-heading: { heading: "Dinner options" }
  - A day's optional  from: [lat, lng]  is where its route line starts (usually the night's stay).

  Each "Good to know" tip has a title and text. Optional: link { href, label } or links [ ... ];
  signs [{ sign: "telepass" | "cards" | "cash", text }] to draw toll-lane signs with what each means;
  more, a second paragraph shown after the signs.
*/
window.TRIP = {
  footnote: "Place details were last checked in December 2026. Hours, prices and rules change, so confirm before you go.",

  // Apple Maps-style category colours: color = pin, ink = text on the page, on = number on the pin
  categories: {
    stay:    { label: "Stay",                short: "Stays",   color: "#5856D6", ink: "#5856D6", on: "#FFFFFF" },
    sight:   { label: "Sights & activities", short: "Sights",  color: "#FF2D55", ink: "#D0103A", on: "#FFFFFF" },
    food:    { label: "Food",                short: "Food",    color: "#FF9500", ink: "#A85700", on: "#3A2000" },
    wine:    { label: "Wine",                short: "Wine",    color: "#AF52DE", ink: "#8E3FB8", on: "#FFFFFF" },
    shop:    { label: "Shopping",            short: "Shops",   color: "#FFCC00", ink: "#8A6A00", on: "#3A2E00" },
    parking: { label: "Parking",             short: "Parking", color: "#1F6FEB", ink: "#0F5BD0", on: "#FFFFFF" }
  },

  bases: [
    { name: "Florence",     meta: "3 nights", anchor: "day-1" },
    { name: "Lucca & Pisa", meta: "day trip", anchor: "day-4", dayTrip: true },
    { name: "Chianti",      meta: "2 nights", anchor: "p-c-casa-ercole" },
    { name: "Siena",        meta: "1 night",  anchor: "p-s-mastacchi" },
    { name: "Val d'Orcia",  meta: "3 nights", anchor: "p-v-carbonaia" },
    { name: "Rome",         meta: "1 night",  anchor: "day-10" }
  ],

  days: [
    {
      n: 1, where: "Rome → Florence", title: "Land in Rome, train to Florence",
      items: [
        { leg: "plane", text: "Fly from New York (JFK) into Rome Fiumicino (FCO) on Norse Atlantic.",
          via: [[41.8003, 12.2389, "Rome Fiumicino airport (FCO)"]] },
        { leg: "train", text: "Leonardo Express to Roma Termini (about 30 min), then a high-speed train to Firenze Santa Maria Novella (about 1½ hrs).",
          via: [[41.9012, 12.5017, "Roma Termini"], [43.7776, 11.2474, "Firenze Santa Maria Novella station"]] },
        { id: "f-stay", by: "walk", name: "Home Boutique Santa Maria Novella", cat: "stay", nights: 3,
          town: "Florence", addr: "Via della Scala 67", lat: 43.775259, lng: 11.245893,
          desc: "Guesthouse on Via della Scala, a few minutes' walk from Santa Maria Novella station.",
          links: { web: "https://www.bed-and-breakfast.it/en/tuscany/home-boutique-santa-maria-novella-firenze/52127", webLabel: "Listing" } }
      ]
    },

    {
      from: [43.775259, 11.245893],
      n: 2, where: "Florence", title: "David, the Uffizi and two wine windows",
      items: [
        { id: "f-accademia", name: "Galleria dell'Accademia", cat: "sight", label: "Museum",
          town: "Florence", addr: "Via Ricasoli 58/60", lat: 43.776815, lng: 11.258642,
          desc: "The museum built around Michelangelo's David, with his unfinished Prisoners lining the hall that leads to it.",
          tip: "Book a timed entry online; walk-up lines can be long. We collected our pre-booked tickets at the box office.",
          links: { web: "https://www.galleriaaccademiafirenze.it/en/", tickets: "https://www.galleriaaccademiafirenze.it/en/tickets/" } },
        { id: "f-tosca-nino", name: "Tosca & Nino", cat: "food", label: "Lunch",
          town: "Florence", addr: "La Rinascente, Piazza della Repubblica 4", lat: 43.7711, lng: 11.253708,
          q: "Tosca & Nino, Piazza della Repubblica, Florence",
          desc: "Restaurant, café and bakery at the top of the La Rinascente department store, with a rooftop terrace looking across to the Duomo.",
          tip: "Go in through La Rinascente and follow the signs up to the rooftop.",
          links: { web: "https://rinascente.it/en/store-firenze-piazza-della-repubblica", webLabel: "La Rinascente" } },
        { id: "f-signoria", name: "Piazza della Signoria", cat: "sight", label: "Square",
          town: "Florence", lat: 43.769686, lng: 11.255642,
          desc: "Florence's civic heart: Palazzo Vecchio, a copy of David, and the open-air sculpture gallery of the Loggia dei Lanzi.",
          note: "It sits right in front of the Uffizi. Get some gelato here!",
          links: { wiki: "https://en.wikipedia.org/wiki/Piazza_della_Signoria" } },
        { id: "f-uffizi", name: "Uffizi Galleries", cat: "sight", label: "Museum",
          town: "Florence", addr: "Piazzale degli Uffizi 6", lat: 43.768313, lng: 11.255801,
          desc: "Florence's great Renaissance collection: Botticelli's Birth of Venus and Primavera, plus Leonardo, Michelangelo, Raphael and Caravaggio.",
          tip: "Timed entry. Booking ahead costs a few euros more than buying on the day but skips the ticket line.",
          links: { web: "https://www.uffizi.it/en/the-uffizi", tickets: "https://www.uffizi.it/en/tickets" } },
        { id: "f-babae", name: "Babae", cat: "wine", label: "Wine window",
          town: "Florence", addr: "Via di Santo Spirito 21r", lat: 43.768782, lng: 11.247407,
          desc: "Oltrarno restaurant and wine bar that revived one of Florence's historic wine windows (buchette del vino), pouring glasses through a little door in the wall.",
          note: "About a 10-minute walk from the Uffizi. On the way, cross the Arno on the Ponte Vecchio, the bridge lined on both sides with gold jewelry shops.",
          tip: "The window keeps odd hours (it usually pours in the early evening), so check before you go.",
          links: { web: "https://www.babaefirenze.it" } },
        { id: "f-belle-donne", name: "Buchetta del Vino Belle Donne", cat: "wine", label: "Wine window",
          town: "Florence", addr: "Via delle Belle Donne 16r", lat: 43.772835, lng: 11.250524,
          desc: "A historic wine window (buchetta del vino) on a little street near Santa Maria Novella. It was restored in 2022 and pours wine through the wall again.",
          links: { wiki: "https://en.wikipedia.org/wiki/Wine_window", wikiLabel: "About wine windows" } },
        { id: "f-santa-croce", name: "Basilica di Santa Croce", cat: "sight", label: "Church",
          town: "Florence", addr: "Piazza di Santa Croce 16", lat: 43.768365, lng: 11.26302,
          desc: "Florence's great Franciscan basilica, with Giotto frescoes and the tombs of Michelangelo, Galileo and Machiavelli.",
          note: "About an 8-minute walk from the Uffizi. We didn't go in, just admired it from outside.",
          links: { web: "https://www.santacroceopera.it/en/", tickets: "https://ticket.santacroceopera.it/en/" } },
        { id: "f-zaza", name: "Trattoria Zà Zà", cat: "food", label: "Dinner",
          town: "Florence", addr: "Piazza del Mercato Centrale 26r", lat: 43.776355, lng: 11.254449,
          desc: "Tuscan trattoria facing the Mercato Centrale since 1977, known for ribollita, wild-boar pappardelle and bistecca alla fiorentina.",
          note: "We reserved ahead. Get the Florentine steak.",
          links: { web: "https://trattoriazaza.it" } }
      ]
    },

    {
      from: [43.775259, 11.245893],
      n: 3, where: "Florence", title: "The Duomo and the San Lorenzo markets",
      items: [
        { id: "f-duomo", name: "Florence Cathedral (the Duomo)", cat: "sight", label: "Cathedral",
          town: "Florence", addr: "Piazza del Duomo", lat: 43.773102, lng: 11.256574,
          q: "Cattedrale di Santa Maria del Fiore, Florence",
          desc: "Santa Maria del Fiore and Brunelleschi's dome, with Giotto's bell tower and the Baptistery beside it.",
          note: "We didn't climb the dome, but the cathedral is still worth going inside.",
          tip: "Get in line before it opens; it moves fast once the doors open. Shoulders must be covered. Climbing the dome needs a timed slot, booked with the Brunelleschi Pass (which also covers the bell tower, Baptistery and museum).",
          links: { web: "https://duomo.firenze.it/en/home/" } },
        { id: "f-repubblica", name: "Piazza della Repubblica", cat: "sight", label: "Square",
          town: "Florence", lat: 43.771519, lng: 11.254011,
          desc: "Grand square on the site of the Roman forum, lined with historic cafés and home to an old-fashioned carousel.",
          note: "5 minutes' walk from the Duomo.",
          links: { wiki: "https://en.wikipedia.org/wiki/Piazza_della_Repubblica,_Florence" } },
        { id: "f-mercato", name: "San Lorenzo Market & Mercato Centrale", cat: "shop", label: "Markets",
          town: "Florence", addr: "Piazza del Mercato Centrale", lat: 43.776585, lng: 11.253209,
          q: "Mercato Centrale, Florence",
          desc: "Leather and souvenir stalls fill the streets around the 19th-century market hall. Inside: fresh-food stalls downstairs, a food hall upstairs.",
          tip: "The downstairs food market closes mid-afternoon and on Sundays; the upstairs food hall stays open into the evening.",
          links: { web: "https://www.mercatocentrale.it/firenze/", webLabel: "Mercato Centrale" } },
        { id: "f-omidimo", name: "Omidimo", cat: "shop", label: "Leather shop",
          town: "Florence", addr: "Via dell'Ariento 22/24r", lat: 43.775945, lng: 11.25327,
          desc: "Leather shop on the San Lorenzo market street, selling leather jackets, bags and accessories.",
          note: "Matt bought a great jacket here." },
        { id: "f-pastella", name: "Osteria Pastella", cat: "food", label: "Dinner",
          town: "Florence", addr: "Via della Scala 17r", lat: 43.773888, lng: 11.247796,
          desc: "Fresh-pasta osteria near Santa Maria Novella. They bring a wheel of Parmesan to your table and finish the pasta in it.",
          note: "We reserved ahead, and you should too: it's very popular.",
          links: { web: "https://www.osteriapastella.it" } },
        { heading: "Also on our Florence list" },
        { id: "f-farmaceutica", name: "Officina Profumo-Farmaceutica di Santa Maria Novella", cat: "shop", label: "Shop",
          town: "Florence", addr: "Via della Scala 16", lat: 43.774139, lng: 11.247779,
          desc: "Historic apothecary that grew out of the Dominican friars' pharmacy at Santa Maria Novella: perfumes, soaps and herbal remedies.",
          note: "A few minutes' walk from where we stayed.",
          links: { web: "https://uk.smnovella.com/pages/store/via-della-scala-16" } },
        { id: "f-fotoautomatica", name: "Fotoautomatica", cat: "sight", label: "Photo booth",
          town: "Florence", addr: "Via dell'Agnolo 117 (corner of Via Giuseppe Verdi)", lat: 43.770626, lng: 11.262246,
          q: "Fotoautomatica, Via dell'Agnolo, Florence",
          desc: "A restored 1960s analog photo booth that prints a strip of four black-and-white photos; one of several around Florence.",
          tip: "Bring coins. It's a vintage machine, so it's sometimes out of order." }
      ]
    },

    {
      n: 4, where: "Lucca · Pisa · Chianti", title: "Road trip: Lucca and Pisa, then into Chianti",
      intro: "We picked up a rental car in Florence for the Tuscan part of the trip and returned it in Rome.",
      items: [
        { leg: "car", text: "Pick up the car near Santa Maria Novella station and drive to Lucca (about 1 hr).",
          via: [[43.7779, 11.2464, "Car rental pickup near Santa Maria Novella station"]] },
        { id: "l-park-carducci", name: "Parcheggio Carducci", cat: "parking",
          town: "Lucca", addr: "Viale Giosuè Carducci 187", lat: 43.838364, lng: 10.497472,
          desc: "Large paid car park just outside Lucca's walls, so you never have to drive into the ZTL." },
        { id: "l-park-palatucci", name: "Parcheggio Palatucci", cat: "parking", alt: "Backup",
          town: "Lucca", addr: "Via delle Tagliate di Sant'Anna", lat: 43.846165, lng: 10.494862,
          desc: "Multistorey car park, also outside the old town." },
        { id: "l-angolo-tondo", name: "Trattoria L'Angolo Tondo", cat: "food", label: "Lunch",
          town: "Lucca", addr: "Piazza dell'Anfiteatro 51", lat: 43.845317, lng: 10.505695,
          desc: "Trattoria on the oval Piazza dell'Anfiteatro, which follows the outline of a Roman amphitheatre. Lucchese dishes such as tordelli.",
          note: "Good, but there are lots of other places to eat on the same square." },
        { leg: "car", text: "Drive to Pisa (about 20 min)." },
        { id: "p-park-tower", name: "Pisa Tower Parking", cat: "parking",
          town: "Pisa", addr: "Via Andrea Pisano 17", lat: 43.722641, lng: 10.390567,
          desc: "Small private car park a short walk from Piazza dei Miracoli. We picked it to stay outside the ZTL.",
          tip: "Pisa's ZTL cameras run around the clock, so check the boundary before you turn in." },
        { id: "p-park-backup", name: "Parcheggio Cammeo", cat: "parking", alt: "Backup",
          town: "Pisa", addr: "Via Carlo Salomone Cammeo 57", lat: 43.723785, lng: 10.390749,
          desc: "Larger multistorey car park nearby." },
        { id: "p-miracoli", name: "Leaning Tower & Pisa Cathedral", cat: "sight", label: "Landmark",
          town: "Pisa", addr: "Piazza del Duomo", lat: 43.723016, lng: 10.396632,
          q: "Leaning Tower of Pisa",
          desc: "The Leaning Tower, Cathedral, Baptistery and Camposanto on the lawns of Piazza dei Miracoli.",
          note: "We didn't climb the tower. There isn't much else going on around it, but it was still fun to see.",
          tip: "Climbing the tower's 273 steps takes a timed ticket. Buy online.",
          links: { web: "https://www.opapisa.it/en/", tickets: "https://www.opapisa.it/en/tickets/buy/" } },
        { leg: "car", text: "Drive into Chianti (about 1½ hrs)." },
        { id: "c-casa-ercole", name: "Casa Ercole", cat: "stay", nights: 2,
          town: "Greve in Chianti", addr: "Località Sillano", lat: 43.586445, lng: 11.272086,
          q: "Casa Ercole, Sillano, Greve in Chianti",
          desc: "Small family-run organic farm stay in the hills outside Greve in Chianti.",
          note: "A beautiful farmhouse right on a hilltop, with incredible sunsets." },
        { id: "c-locanda", by: "car", name: "Locanda di Poggio al Sole", cat: "food", label: "Dinner",
          town: "Greve in Chianti", addr: "Località Sillano 11", lat: 43.578913, lng: 11.27368,
          desc: "The Poggio al Sole wine estate's restaurant and wine bar, just down the road from Casa Ercole, serving Tuscan dishes on a panoramic terrace.",
          note: "Amazing views and food, and an incredible balsamic vinegar. You can stay here too.",
          tip: "It's not at the estate's winery near Badia a Passignano, so use the Sillano address.",
          links: { web: "https://poggioalsole.com/en/locanda/" } }
      ]
    },

    {
      from: [43.586445, 11.272086],
      n: 5, where: "Chianti", title: "A winery lunch, then dinner in Greve",
      items: [
        { id: "c-poggio-amorelli", by: "car", name: "Poggio Amorelli", cat: "wine", label: "Winery",
          town: "Castellina in Chianti", addr: "Località Poggio Amorelli", lat: 43.47846, lng: 11.29607,
          desc: "Family-run Chianti Classico estate outside Castellina in Chianti, with cellar visits and a terrace looking over the hills.",
          note: "We loved this place. We booked the tasting with lunch and a tour, and got a great big lunch and lots of wine. They even tried to convince Matt to buy 600 bottles as an “investment”.",
          links: { web: "https://famigliamazzarrini.it/en/the-winery/", tickets: "https://famigliamazzarrini.it/en/experiences/", ticketsLabel: "Experiences" } },
        { heading: "Dinner in Greve" },
        { id: "c-falorni", by: "car", name: "Antica Macelleria Falorni", cat: "food", label: "Butcher & bistro",
          town: "Greve in Chianti", addr: "Piazza Giacomo Matteotti 66", lat: 43.582327, lng: 11.316885,
          desc: "Historic butcher and salumeria on Greve's main square, with a bistro for tasting Tuscan cured meats.",
          note: "A tiny, old-fashioned shop, with cheese caves downstairs.",
          tip: "Closes at 7 pm, so go early.",
          links: { web: "https://falorni.it/" } }
      ]
    },

    {
      from: [43.586445, 11.272086],
      n: 6, where: "Chianti · Siena", title: "Two more wineries, then Siena",
      items: [
        { id: "c-terreno", by: "car", name: "Terreno", cat: "wine", label: "Winery",
          town: "Greve in Chianti", addr: "Via Citille 4", lat: 43.607412, lng: 11.320379,
          q: "Terreno winery, Via Citille, Greve in Chianti",
          desc: "Organic winery near Greve with tastings, cellar tours and seasonal lunches.",
          note: "Our favorite winery. We did the tasting with lunch, and the food and the tour were both great.",
          tip: "Lunches run April to November, by reservation.",
          links: { web: "https://terreno.eu", tickets: "https://terreno.eu/visit/", ticketsLabel: "Visits" } },
        { id: "c-antinori", by: "car", name: "Antinori nel Chianti Classico", cat: "wine", label: "Winery",
          town: "Bargino", addr: "Via Cassia per Siena 133", lat: 43.612389, lng: 11.191616,
          desc: "The Antinori family's winery, built into the hillside beneath its own vineyards, with cellar tours, tastings and the Rinuccio 1180 restaurant.",
          note: "The architecture is stunning, but our visit was just okay. The longer tours or the restaurant may be better.",
          tip: "Book a tour ahead; entry isn't guaranteed without one.",
          links: { web: "https://www.antinori.it/en/tenuta/estates-antinori/antinori-nel-chianti-classico-estate/" } },
        { leg: "car", text: "Drive to Siena (about 50 min)." },
        { id: "s-mastacchi", name: "A Casa Mastacchi", cat: "stay", nights: 1,
          town: "Siena", addr: "Via Camollia 52", lat: 43.32471, lng: 11.32787,
          desc: "Five-room B&B in a historic building in Siena's old town, about 10 minutes' walk from Piazza del Campo.",
          tip: "It's inside Siena's ZTL. Cars can only pull in briefly to unload, and you give your plate number at check-in.",
          links: { web: "https://www.acasamastacchi.it/en/" } },
        { id: "s-da-divo", name: "Antica Osteria Da Divo", cat: "food", label: "Dinner",
          town: "Siena", addr: "Via Franciosa 25/29", lat: 43.318068, lng: 11.328169,
          desc: "Tuscan restaurant in the old town, a few steps from the Duomo. Below its medieval dining room, steps lead down into cave-like underground rooms from Etruscan times, with niches that once held funerary urns.",
          note: "We reserved ahead. Eating in the cavernous underground rooms, with their medieval feel, was really cool. It's another place to get a Florentine steak (bistecca alla fiorentina).",
          links: { web: "https://www.osteriadadivo.com/" } }
      ]
    },

    {
      from: [43.32471, 11.32787],
      n: 7, where: "Siena · Val d'Orcia", title: "Siena, then on to Pienza",
      items: [
        { id: "s-campo", name: "Piazza del Campo", cat: "sight", label: "Square",
          town: "Siena", lat: 43.317967, lng: 11.331291,
          desc: "Siena's shell-shaped main square, ringed by medieval palazzi. The Palio horse race is run here twice each summer.",
          note: "We started the day with breakfast on the Campo.",
          links: { wiki: "https://en.wikipedia.org/wiki/Piazza_del_Campo" } },
        { id: "s-san-domenico", name: "Basilica of San Domenico", cat: "sight", label: "Church",
          town: "Siena", addr: "Piazza San Domenico", lat: 43.319799, lng: 11.326923,
          desc: "Brick Gothic basilica that holds relics of St. Catherine of Siena.",
          note: "Our guided walking tour met in front of the church and finished at the Duomo.",
          links: { wiki: "https://en.wikipedia.org/wiki/Basilica_of_San_Domenico,_Siena" } },
        { id: "s-duomo", name: "Siena Cathedral", cat: "sight", label: "Cathedral",
          town: "Siena", addr: "Piazza del Duomo", lat: 43.317795, lng: 11.32909,
          q: "Duomo di Siena",
          desc: "Striped marble cathedral with an inlaid marble floor and the frescoed Piccolomini Library.",
          note: "If you're in Siena, don't miss this. Our walking tour included tickets.",
          tip: "If a tour doesn't include them, buy skip-the-line tickets ahead. The OPA SI pass covers the cathedral, library, museum, crypt, Baptistery and the Facciatone viewpoint.",
          links: { web: "https://operaduomo.siena.it/en/", wiki: "https://en.wikipedia.org/wiki/Siena_Cathedral" } },
        { id: "s-baptistery", name: "Baptistery of San Giovanni", cat: "sight", label: "Baptistery",
          town: "Siena", addr: "Piazza San Giovanni", lat: 43.318081, lng: 11.329265,
          q: "Battistero di San Giovanni, Siena",
          desc: "Frescoed baptistery tucked under the cathedral's apse, with a Renaissance font by Jacopo della Quercia, Ghiberti and Donatello.",
          links: { wiki: "https://en.wikipedia.org/wiki/Siena_Baptistery" } },
        { heading: "Shopping" },
        { id: "s-banchi-di-sopra", name: "Via Banchi di Sopra", cat: "shop", label: "Shopping street",
          town: "Siena", lat: 43.320644, lng: 11.330821,
          desc: "Siena's main shopping street, running north from the Campo past grand palazzi." },
        { id: "s-via-di-citta", name: "Via di Città", cat: "shop", label: "Shopping street",
          town: "Siena", lat: 43.318966, lng: 11.331009,
          desc: "Medieval street of palaces and small shops, curving along the ridge just above the Campo." },
        { leg: "car", text: "Drive to Pienza (about 1 hr)." },
        { id: "v-park-archi", name: "Parking on Via degli Archi", cat: "parking",
          town: "Pienza", addr: "Via degli Archi", lat: 43.079228, lng: 11.678037,
          desc: "Paid car park just outside the old town, which is a 24-hour ZTL." },
        { id: "v-park-mencattelli", name: "Parking on Viale Mencattelli", cat: "parking", alt: "Alternative",
          town: "Pienza", addr: "Viale Mario Mencattelli", lat: 43.077194, lng: 11.680625,
          desc: "Street parking along the edge of the old town, outside the ZTL gates." },
        { id: "v-carbonaia", name: "Camere La Carbonaia", cat: "stay", nights: 3,
          town: "Pienza", addr: "Via dell'Apparita 3/5", lat: 43.076822, lng: 11.680458,
          q: "La Carbonaia, Via dell'Apparita, Pienza",
          desc: "Guest rooms a short walk from the center of Pienza.",
          tip: "There's no parking on site, so use one of the car parks above." },
        { id: "v-casello", name: "Bar Il Casello", cat: "food", label: "Bar",
          town: "Pienza", addr: "Via del Casello 3", lat: 43.076213, lng: 11.68012,
          desc: "Casual bar on Via del Casello, with views across the Val d'Orcia. A good spot at sunset.",
          note: "The best Hugo spritz we've ever had. Lots of locals, cheap drinks and incredible views." }
      ]
    },

    {
      n: 8, where: "Montepulciano", title: "Montepulciano: old cellars and a wine bar",
      items: [
        { leg: "car", text: "Drive to Montepulciano (about 20 min).",
          via: [[43.0768, 11.6805, "Pienza"]] },
        { id: "v-dericci", name: "De' Ricci Cantine Storiche", cat: "wine", label: "Wine tasting",
          town: "Montepulciano", addr: "Via Ricci 11", lat: 43.093532, lng: 11.780802,
          desc: "Historic cellars beneath Palazzo Ricci, with visits and tastings of Vino Nobile di Montepulciano.",
          note: "This winery has a wild history involving hedgehogs and the pope.",
          links: { web: "https://www.cantinadericci.it/en/" } },
        { id: "v-piazza-grande", name: "Piazza Grande", cat: "sight", label: "Square",
          town: "Montepulciano", lat: 43.092592, lng: 11.780896,
          desc: "The square at the top of the hill town, framed by the cathedral and Michelozzo's Palazzo Comunale.",
          links: { wiki: "https://en.wikipedia.org/wiki/Montepulciano", wikiLabel: "About Montepulciano" } },
        { id: "v-fortezza", name: "Fortezza Medicea", cat: "sight", label: "Fortress",
          town: "Montepulciano", addr: "Via di San Donato 21", lat: 43.090755, lng: 11.779707,
          desc: "Medici-era fortress at the top of the town, now used for exhibitions and events.",
          tip: "Opening hours depend on what's on, so check locally." },
        { id: "v-opificio", name: "Opificio 16", cat: "wine", label: "Wine bar",
          town: "Montepulciano", addr: "Via di San Donato 16", lat: 43.092091, lng: 11.780297,
          q: "Opificio 16, Via di San Donato, Montepulciano",
          desc: "Small enoteca and wine bar near the fortress, with local wines and cured-meat boards." },
        { leg: "car", text: "Drive back to Pienza.",
          via: [[43.0768, 11.6805, "Pienza"]] }
      ]
    },

    {
      from: [43.076822, 11.680458],
      n: 9, where: "Pienza", title: "Pienza and a farm cooking class",
      items: [
        { id: "v-pio-ii", name: "Piazza Pio II", cat: "sight", label: "Square",
          town: "Pienza", lat: 43.07653, lng: 11.678884,
          desc: "Pienza's Renaissance square, laid out from 1459 for Pope Pius II and framed by the cathedral and Palazzo Piccolomini.",
          note: "Pienza was our favorite stop of the trip.",
          links: { wiki: "https://en.wikipedia.org/wiki/Pienza", wikiLabel: "About Pienza" } },
        { id: "v-chiocciola", name: "Trattoria La Chiocciola", cat: "food", label: "Lunch",
          town: "Pienza", addr: "Viale Mario Mencattelli 2", lat: 43.077561, lng: 11.680936,
          desc: "Family-run trattoria serving traditional Tuscan cooking.",
          tip: "Closed Mondays." },
        { id: "v-rossellino", name: "Corso il Rossellino", cat: "shop", label: "Main street",
          town: "Pienza", lat: 43.07628, lng: 11.68085,
          desc: "Pienza's main street, named for Bernardo Rossellino, the architect who rebuilt the town for Pius II. Lined with pecorino shops." },
        { id: "v-casale", by: "car", name: "Podere Il Casale", cat: "sight", label: "Cooking class",
          town: "Pienza", addr: "Via Podere Il Casale 64", lat: 43.080835, lng: 11.711667,
          desc: "Organic farm and agriturismo with its own dairy making pecorino. It runs pasta, pizza and cooking classes.",
          note: "We took a cooking class here, followed by dinner: one of the best things we did. It's about a 15-minute drive from town.",
          links: { web: "https://podereilcasale.com/en/activities/", tickets: "https://podereilcasale.com/it/cooking-classes/", ticketsLabel: "Classes (Italian)" } }
      ]
    },

    {
      n: 10, where: "Rome", title: "To Rome: Trevi, the Spanish Steps and the Colosseum",
      items: [
        { leg: "car", text: "Drive to Rome (about 2½ hrs) and return the car at Roma Termini.",
          via: [[43.0768, 11.6805, "Pienza"], [41.9027, 12.5035, "Car return at Roma Termini"]] },
        { id: "r-arco-gallieno", by: "walk", name: "B&B Arco di Gallieno", cat: "stay", nights: 1,
          town: "Rome", addr: "Via Pellegrino Rossi 14", lat: 41.895138, lng: 12.501615,
          desc: "B&B in the Esquilino neighborhood, about 600 m from Termini station." },
        { id: "r-trevi", name: "Trevi Fountain", cat: "sight", label: "Fountain",
          town: "Rome", lat: 41.900978, lng: 12.483285,
          desc: "Rome's great Baroque fountain. Tradition says a coin tossed over your shoulder means you'll come back.",
          tip: "Since February 2026, going down to the basin costs €2 (card only at the gate). Viewing from the piazza is still free.",
          links: { web: "https://www.turismoroma.it/en/news/trevi-fountain-new-entry-fee-one-romes-symbols", webLabel: "Ticket info", wiki: "https://en.wikipedia.org/wiki/Trevi_Fountain" } },
        { id: "r-spanish-steps", name: "Spanish Steps", cat: "sight", label: "Landmark",
          town: "Rome", lat: 41.906391, lng: 12.483082,
          desc: "The 135 Baroque steps linking Piazza di Spagna with the Trinità dei Monti church.",
          tip: "Sitting on the steps can get you fined.",
          links: { wiki: "https://en.wikipedia.org/wiki/Spanish_Steps" } },
        { id: "r-colosseum", name: "Colosseum", cat: "sight", label: "Guided tour",
          town: "Rome", addr: "Piazza del Colosseo", lat: 41.890257, lng: 12.492384,
          desc: "The Flavian Amphitheatre, inaugurated in 80 AD, at the edge of the Roman Forum.",
          note: "We took a guided tour, which met on Via dei Fori Imperiali and also took us through the ruins nearby.",
          tip: "Tickets are timed, issued in your name and on sale 30 days ahead. Bring ID, and buy only from the official site.",
          links: { web: "https://colosseo.it/en/", tickets: "https://ticketing.colosseo.it/en" } },
        { id: "r-maestro", name: "Maestro Bistrot & Cocktail Bar", cat: "food", label: "Cocktails",
          town: "Rome", addr: "Via del Viminale 23", lat: 41.900656, lng: 12.496235,
          desc: "All-day bistro and cocktail bar by the Teatro dell'Opera, a short walk from Termini.",
          tip: "Open every day from 11:30 am to 1:30 am.",
          links: { web: "https://www.maestrobistrot.it/" } }
      ]
    },

    {
      n: 11, where: "Rome → home", title: "The Vatican, then home",
      items: [
        { id: "r-vatican", name: "Vatican Museums & Sistine Chapel", cat: "sight", label: "Museum",
          town: "Vatican City", addr: "Viale Vaticano", lat: 41.906488, lng: 12.453641,
          q: "Vatican Museums",
          desc: "The popes' vast art collection, with the Sistine Chapel near the end of the route.",
          note: "We had skip-the-line tickets.",
          tip: "Buy from the official site only; look-alike sites charge more. Closed most Sundays, with free entry on the last Sunday of the month.",
          links: { web: "https://www.museivaticani.va/content/museivaticani/en.html", tickets: "https://tickets.museivaticani.va/home" } },
        { leg: "plane", text: "Back to Fiumicino for the Norse flight home to New York (JFK). The Leonardo Express from Termini takes about 30 minutes.",
          via: [[41.8003, 12.2389, "Rome Fiumicino airport (FCO)"]] }
      ]
    }
  ],

  tips: [
    { title: "Bid for an upgrade on Norse",
      text: "We flew Norse Atlantic between New York (JFK) and Rome, both ways, and used its bid-to-upgrade option. Both times we bid the lowest amount allowed, and both times we got the upgrade. It was definitely worth it: more room, better service and meals, and much easier to rest on the flight.",
      more: "Norse now calls it SkyBid. Economy passengers can bid for its Biz Premium cabin from 15 days before departure until check-in opens (travel-agency bookings may not qualify). Your card is charged when you bid and refunded in full if the bid isn't accepted.",
      link: { href: "https://help.flynorse.com/articles/upgrades-skybid", label: "How SkyBid works" } },
    { title: "Book the big sights ahead",
      text: "The Accademia, the Uffizi, the Duomo's dome, the Leaning Tower climb, the Colosseum and the Vatican Museums all sell timed tickets. We booked the Accademia, the Uffizi, a Colosseum tour and the Vatican before the trip." },
    { title: "Trains for the cities, a car for the countryside",
      text: "From Fiumicino, the Leonardo Express reaches Roma Termini in about 30 minutes, and high-speed trains get you to Florence in about 1½ hours. For Tuscany we rented a car in Florence and returned it in Rome. Most rental cars in Italy are manual, so reserve early if you need an automatic.",
      link: { href: "https://www.trenitalia.com/en/connections/leonardo-express.html", label: "Leonardo Express" } },
    { title: "Watch out for ZTLs",
      text: "Most historic centers are camera-enforced limited traffic zones (ZTL), and driving into one means a fine in the mail. Park outside: we've included the car parks we used in Lucca, Pisa and Pienza. If your hotel is inside a ZTL, as ours in Siena was, ask them to register your plate." },
    { title: "Know your toll lanes",
      text: "Most autostrade are toll roads: you take a ticket when you get on and pay when you get off. We weren't sure which lane to use with our rental car, so here's what the signs over the toll booths mean.",
      signs: [
        { sign: "telepass", text: "Telepass only, for cars with an electronic toll box. Unless your rental comes with one (ask at pickup), stay out." },
        { sign: "cards", text: "Cards only, contactless included. A small yellow T on the sign means Telepass cars can use it too." },
        { sign: "cash", text: "Cash, paid at a machine that gives change or to an attendant. Card logos on the sign mean cards work there too." }
      ],
      more: "Getting on, take a ticket from any lane that isn't yellow and keep it: lose it and you're charged from the farthest entrance. If you end up in a Telepass lane anyway, don't reverse. Press the help button, and if you're given an unpaid-toll slip (“mancato pagamento”), pay it online within 15 days to avoid extra fees. Unpaid tolls are billed to the car's owner, so a rental company passes them on to you with its own fee, even years later.",
      links: [
        { href: "https://www.autostrade.it/en/servizi-al-cliente/pedaggio/metodi-di-pagamento", label: "How to pay tolls" },
        { href: "https://www.autostrade.it/en/servizi-al-cliente/pedaggio/mancato-pagamento/paga-online", label: "Pay an unpaid toll" }
      ] },
    { title: "Reserve winery visits",
      text: "Tastings, tours and lunches at the Chianti and Montepulciano wineries are mostly by reservation." }
  ]
};
