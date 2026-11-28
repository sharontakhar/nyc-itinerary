export const itineraryData = {
  "trip": {
    "title": "New York City Trip 2026",
    "startDate": "2026-11-30",
    "endDate": "2026-12-05",
    "travelDates": "30th Nov 2026 – 5th Dec 2026",
    "accommodation": {
      "name": "SpringHill Suites By Marriott Manhattan & Chelsea",
      "address": "140 W 28th St, New York, NY 10001, United States",
      "checkIn": "30th Nov 2026",
      "checkOut": "5th Dec 2026"
    },
    "flights": {
      "departure": {
        "route": "LHR -> JFK",
        "departs": "16:40",
        "arrives": "19:50",
        "flightNumber": "BA113",
        "baggage": "1 Cabin & 23KG"
      },
      "return": {
        "route": "JFK -> LHR",
        "departs": "18:10",
        "arrives": "06:15 (+1)",
        "flightNumber": "BA112",
        "baggage": "1 Cabin & 23KG"
      }
    },
    "transfers": [
      "Jamaica AirTrain (T8 -> Jamaica Station)",
      "LIRR / Long Island Rail Road (Jamaica Station -> PENN Station)"
    ]
  },
  "days": [
    {
      "day": 1,
      "date": "2026-11-30",
      "dayOfWeek": "Monday",
      "title": "Arrival & Oscar Wilde Christmas Nightcap",
      "schedule": [
        { "time": "21:00", "activity": "Arrive at SpringHill Suites Chelsea & drop bags", "type": "logistics" },
        { "time": "21:30", "activity": "Quick Refresh at Hotel", "type": "break" },
        { "time": "22:00", "activity": "Late-night bite: Los Tacos No. 1 or Ichiran", "type": "dining" },
        { "time": "23:00", "activity": "Christmas nightcap 1 block from hotel: Oscar Wilde (45 W 27th St) or Patent Pending", "type": "drinks" }
      ],
      "lateNightFoodOptions": [
        { "name": "Ichiran", "closes": "22:30" },
        { "name": "Los Tacos No. 1", "closes": "00:00" },
        { "name": "Black Iron Burger", "closes": "00:00" },
        { "name": "Fat Boy", "closes": "01:00" },
        { "name": "Skinny Louis", "closes": "03:00" }
      ]
    },
    {
      "day": 2,
      "date": "2026-12-01",
      "dayOfWeek": "Tuesday",
      "title": "Midtown Holiday Markets, SUMMIT & West Village Jazz",
      "notes": "Papillon Bistro is closed in 2026; use The Lodge at Bryant Park for afternoon holiday drinks instead.",
      "schedule": [
        { "time": "09:00", "activity": "Apollo Bagels & Fellini Coffee (73 Greenwich Ave)", "type": "breakfast" },
        { "time": "10:30", "activity": "Stroll Washington Square Park, Bleecker St & Perry St (Magnolia Bakery banana pudding)", "type": "sightseeing" },
        { "time": "13:00", "activity": "Steakhouse lunch at Smith & Wollensky (BOOKED)", "type": "dining" },
        { "time": "15:00", "activity": "SUMMIT One Vanderbilt (golden hour/sunset views)", "type": "activity" },
        { "time": "16:30", "activity": "Grand Central Holiday Fair, Whispering Gallery & Transit Museum Holiday Train Show", "type": "sightseeing" },
        { "time": "17:30", "activity": "Bryant Park Winter Village: Ice Skating, No Chewing Allowed Hot Chocolate & mulled wine at The Lodge", "type": "activity" },
        { "time": "19:30", "activity": "Dinner at Boucherie West Village (TBC) or Emmett's", "type": "dining" },
        { "time": "21:00", "activity": "Cocktails at Dante West Village / Employees Only, then live music at Arthur's Tavern & Nublu", "type": "nightlife" }
      ]
    },
    {
      "day": 3,
      "date": "2026-12-02",
      "dayOfWeek": "Wednesday",
      "title": "Union Square Xmas Bars, Chinatown Crawl, SoHo & Tokyo Record Bar",
      "notes": "Breakfast alternatives: Leon's Bagels (1235 Broadway) or Golden Diner.",
      "schedule": [
        { "time": "09:00", "activity": "Breakfast at Sunday Morning (11 W 25th St)", "type": "breakfast" },
        { "time": "10:15", "activity": "Union Square Holiday Market + festive daytime drink at Pete's Tavern (129 E 18th St) or Lillie's Victorian (13 E 17th St)", "type": "sightseeing" },
        {
          "time": "11:30",
          "activity": "Chinatown Food Crawl",
          "type": "food_tour",
          "highlights": [
            "Pork Bun - Mei Lai Wah",
            "Peanut Noodles & Dumplings - Shu Jiao Fu Zhou",
            "Dumplings - Super Taste / Deluxe Green Bo",
            "Roast Pork & Duck - Hay Hay Roasted / New Kim Tuong"
          ]
        },
        { "time": "13:15", "activity": "Walk north into Nolita & SoHo: Prince Street Pizza (or L'Industrie) + Dominique Ansel Bakery (Cronut)", "type": "dining" },
        { "time": "14:45", "activity": "SoHo shopping & cast-iron architecture stroll (Optional festive pitstop: Loreley Beer Garden heated winter garden)", "type": "shopping" },
        { "time": "16:30", "activity": "Walk the High Line at dusk & warm up inside Chelsea Market", "type": "sightseeing" },
        { "time": "18:30", "activity": "Pre-dinner aperitivo in Greenwich Village (Bar Pisellino)", "type": "drinks" },
        { "time": "20:00", "activity": "Tokyo Record Bar (127 MacDougal St) - RESERVED for 2 guests @ 8:00 PM", "type": "dining" }
      ]
    },
    {
      "day": 4,
      "date": "2026-12-03",
      "dayOfWeek": "Thursday",
      "title": "North Brooklyn Vinyl & Vintage, DUMBO Tree Lighting & Miracle on 9th St",
      "notes": "Call Fiaschetteria Pistoia (+1 212-777-3355) between 4:30–5:00 PM to confirm your 7:00 PM table. Book Miracle on 9th Street on Resy.",
      "schedule": [
        { "time": "09:00", "activity": "Peter Pan Donut & Pastry Shop (Greenpoint, cash only)", "type": "bakery" },
        { "time": "09:45", "activity": "Coffee & Vinyl at For The Record (1107 Manhattan Ave) + Greenpoint Vintage (Seven Wonders, Beacon's Closet, Dobbin St Vintage)", "type": "shopping" },
        { "time": "11:30", "activity": "Early lunch at Win Son Bakery (Williamsburg, 164 Graham Ave - scallion pancake BEC & fan tuan)", "type": "dining" },
        { "time": "13:00", "activity": "Williamsburg Vinyl, Vintage & Coffee (Rough Trade, Earwax Records, Awoke Vintage, L Train Vintage, Devoción)", "type": "shopping" },
        { "time": "15:30", "activity": "Taco Truck Snack: Taqueria Ramirez (Greenpoint) or Birria-Landia (491 Metropolitan Ave, opens 4 PM)", "type": "dining" },
        { "time": "16:30", "activity": "NYC Ferry from North Williamsburg to DUMBO (15 mins) & Washington St Manhattan Bridge view", "type": "sightseeing" },
        { "time": "17:30", "activity": "DUMBO Archway Holiday Tree Lighting Ceremony (tree lit at 5:30 PM)", "type": "event" },
        { "time": "18:15", "activity": "F train from York St to 2nd Ave (East Village)", "type": "logistics" },
        { "time": "19:00", "activity": "Dinner at Fiaschetteria Pistoia (647 E 11th St - Confirm via phone)", "type": "dining" },
        { "time": "20:45", "activity": "Miracle on 9th Street Christmas Pop-Up Bar (649 E 9th St) + Veniero's cannoli & live music at Rue B or Nublu", "type": "nightlife" }
      ]
    },
    {
      "day": 5,
      "date": "2026-12-04",
      "dayOfWeek": "Friday",
      "title": "Wall Street, Central Park, Radio City Rockettes & Fifth Ave Lights 🎄",
      "notes": "Book the 4:00 PM Radio City Christmas Spectacular show (90 mins, no intermission) so you walk out right into the lit Rockefeller Tree & Saks Light Show.",
      "schedule": [
        { "time": "09:00", "activity": "Conwell Coffee Hall (Financial District - French toast & latte in historic bank lobby)", "type": "breakfast" },
        { "time": "10:30", "activity": "NYSE / Wall Street Christmas Tree, Trinity Church, 9/11 Memorial, Oculus Holiday Market & festive drink at The Dead Rabbit", "type": "sightseeing" },
        { "time": "12:15", "activity": "Uptown to Central Park: Levain Bakery cookie (or Mama's Too Angry Nona slice)", "type": "dining" },
        { "time": "13:00", "activity": "Central Park stroll, Wollman Rink ice skating & Glace Frozen Hot Chocolate", "type": "activity" },
        { "time": "14:45", "activity": "The Plaza Hotel Lobby Christmas Tree & Palm Court decorations", "type": "sightseeing" },
        { "time": "16:00", "activity": "Radio City Christmas Spectacular Starring The Rockettes (1260 6th Ave - arrive by 3:25 PM)", "type": "event" },
        { "time": "17:30", "activity": "Fifth Avenue Holiday Lights Walk: Illuminated Rockefeller Center Tree, St. Patrick's Cathedral, Saks Light Show (5–11 PM) & Cartier Red Ribbon", "type": "sightseeing" },
        { "time": "20:30", "activity": "Farewell NYC Dinner: Thai Diner or Raoul's (SoHo)", "type": "dining" }
      ]
    },
    {
      "day": 6,
      "date": "2026-12-05",
      "dayOfWeek": "Saturday",
      "title": "Relaxed Chelsea / Tribeca Brunch & JFK Departure ☕",
      "schedule": [
        { "time": "09:00", "activity": "Pack bags and store with hotel concierge", "type": "logistics" },
        { "time": "10:00", "activity": "Farewell Brunch at Bubby's (Tribeca - pancake flight) or The Commerce Inn (West Village)", "type": "dining" },
        { "time": "12:00", "activity": "Last-minute treats & gifts at Eataly Flatiron or Chelsea Market", "type": "shopping" },
        { "time": "14:00", "activity": "Collect bags at SpringHill Suites & take LIRR from Penn Station + AirTrain to JFK T8", "type": "logistics" },
        { "time": "18:10", "activity": "Flight home (BA112 departs 18:10)", "type": "flight" }
      ]
    }
  ],
  "highlightsAndLists": {
    "bakeriesAndEats": [
      "Peter Pan Doughnut",
      "Win Son Bakery",
      "Dominique Ansel Bakery (Cronut)",
      "Magnolia Bakery (Banana Pudding)",
      "Veniero's Pasticceria (Cannoli)",
      "Levain Bakery",
      "Bubby's",
      "Mama's Too (Angry Nona slice)",
      "Los Tacos No. 1",
      "Apollo Bagels",
      "Smith & Wollensky",
      "Tokyo Record Bar",
      "Fiaschetteria Pistoia",
      "Raoul's",
      "Thai Diner"
    ],
    "christmasShowsAndLandmarks": [
      "Radio City Christmas Spectacular (Rockettes - Fri Dec 4 @ 4:00 PM)",
      "Rockefeller Center Tree (Lit Dec 2)",
      "Saks Fifth Avenue Light Show",
      "Cartier Fifth Ave Red Ribbon",
      "Plaza Hotel Lobby Tree",
      "DUMBO Archway Tree Lighting (Dec 3 @ 5:30 PM)",
      "NYSE / Wall Street Tree",
      "Washington Square Park Tree"
    ],
    "christmasBars": [
      "Miracle on 9th Street at The Cabinet (East Village)",
      "Oscar Wilde (NoMad / 1 block from hotel)",
      "Pete's Tavern (Gramercy)",
      "Lillie's Victorian Establishment (Union Square)",
      "The Dead Rabbit (Financial District)",
      "The Lodge at Bryant Park",
      "Loreley Beer Garden Heated Winter Wonderland (LES)",
      "A Christmas Parlor at Starchild Rooftop (Midtown)"
    ],
    "holidayMarkets": [
      "Bryant Park Winter Village (Skating & No Chewing Allowed)",
      "Grand Central Holiday Fair & Transit Museum Train Show",
      "Union Square Holiday Market",
      "Oculus Holiday Market"
    ]
  }
};