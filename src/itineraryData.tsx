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
      "Jamaica AirTrain (Terminal 8 -> Jamaica Station)",
      "LIRR / Long Island Rail Road (Jamaica Station -> PENN Station)"
    ]
  },
  "days": [
    {
      "day": 1,
      "date": "2026-11-30",
      "dayOfWeek": "Monday",
      "title": "Arrival & Easy First Evening",
      "schedule": [
        { "time": "21:00", "activity": "Travel & Bag Drop off / reach hotel (approx. 9:00 PM)", "type": "logistics" },
        { "time": "21:30", "activity": "Quick Refresh at Hotel", "type": "break" },
        { "time": "22:00", "activity": "Dinner / Casual pizza slice", "type": "dining" },
        { "time": "23:00", "activity": "Drinks / Bar (Obvio if energy permits)", "type": "drinks" }
      ],
      "lateNightFoodOptions": [
        { "name": "Ichiran", "closes": "22:30" },
        { "name": "Dos Toros", "closes": "21:00" },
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
      "title": "Central Park / Bryant Park & Rockefeller Lighting Night",
      "notes": "Wander through West Village (Bleecker St, Perry St, W 11th St, Washington Sq Park).",
      "schedule": [
        { "time": "09:00", "activity": "Head to Apollo Bagels & Fellini Coffee (73 Greenwich Ave) for breakfast", "type": "breakfast" },
        { "time": "10:00", "activity": "Short wander around West Village, then travel uptown", "type": "sightseeing" },
        { "time": "11:00", "activity": "Saks Fifth Avenue window displays & St. Patrick's Cathedral (Alt: Emlilos)", "type": "sightseeing" },
        { "time": "12:00", "activity": "Papillon Bar (Alt: Sushi Saikou)", "type": "drinks" },
        { "time": "13:00", "activity": "Steakhouse lunch at Smith & Wollensky (BOOKED) (Alt: Shiki Omakase)", "type": "dining" },
        { "time": "14:00", "activity": "Elf Experience ($55) / SUMMIT (Timed ticket at HERO, 19 W 49th St)", "type": "activity" },
        { "time": "15:00", "activity": "See Rockefeller Tree & Ice Skating Rink", "type": "sightseeing" },
        { "time": "16:00", "activity": "Grand Central Holiday Fair (Vanderbilt Hall & Main Concourse)", "type": "sightseeing" },
        { "time": "17:00", "activity": "Bryant Park Christmas Market & Ice Skating", "type": "activity" },
        { "time": "18:00", "activity": "Shopping on Fifth Ave / Macy's Herald Square (Saks Lights 5-11pm every 10 mins)", "type": "shopping" },
        { "time": "19:30", "activity": "Dinner at Boucherie West Village (19:30)", "type": "dining" },
        { "time": "20:00", "activity": "Bars: Katana Kitten / Dante West Village / Angel's Share / Employees Only", "type": "drinks" },
        { "time": "21:00", "activity": "Live Music: Arthur's Tavern & Nublu", "type": "nightlife" },
        { "time": "22:00", "activity": "Mama's Too Pizza (Angry Nona slice)", "type": "dining" }
      ],
      "extraIdeas": [
        "Levain Upper East Side",
        "Bloomingdale's Outlet",
        "Brunch at Sarabeth's",
        "Central Park Bike Rental",
        "Night Ferry",
        "Summit One Vanderbilt",
        "Roosevelt Island Tram"
      ]
    },
    {
      "day": 3,
      "date": "2026-12-02",
      "dayOfWeek": "Wednesday",
      "title": "East Village, Chinatown & Tokyo Record Bar",
      "schedule": [
        { "time": "09:00", "activity": "Buddies Coffee / Sunday Morning Bagel (Alt: Leon's Bagels, Golden Diner)", "type": "breakfast" },
        {
          "time": "10:00",
          "activity": "Chinatown Food Crawl",
          "type": "food_tour",
          "highlights": [
            "Mei Lai Wah (Pork Buns)",
            "Super Taste / Deluxe Green Bo / Joe's Ginger (Dumplings)",
            "Shu Jiao Fu Zhou ($3.50 dumplings, $5 peanut noodles)",
            "Hay Hay Roasted (Pork & Rice)",
            "New Kim Tuong (Duck & Rice)"
          ]
        },
        { "time": "11:00", "activity": "Walk north into Nolita & SoHo for shopping", "type": "shopping" },
        { "time": "12:00", "activity": "Stroll towards Washington Square Park & West Village", "type": "sightseeing" },
        { "time": "14:00", "activity": "Lunch at Prince Street Pizza (27 Prince St) or L'Industrie Pizzeria (197 Grand St)", "type": "dining" },
        { "time": "15:00", "activity": "Artful Posters & local browsing", "type": "shopping" },
        { "time": "18:00", "activity": "Explore West Village evening atmosphere", "type": "sightseeing" },
        { "time": "20:00", "activity": "Tokyo Record Bar (127 MacDougal St) - RESERVED for 2 guests @ 8:00 PM", "type": "dining" }
      ]
    },
    {
      "day": 4,
      "date": "2026-12-03",
      "dayOfWeek": "Thursday",
      "title": "Brooklyn, DUMBO & Dyker Heights",
      "schedule": [
        { "time": "09:00", "activity": "Travel to DUMBO & take Brooklyn / Manhattan Bridge photos (Optional: Baby Blues Luncheonette)", "type": "sightseeing" },
        { "time": "11:00", "activity": "Win Son Bakery", "type": "bakery" },
        { "time": "12:00", "activity": "Peter Pan Doughnuts / Doughnut Plant", "type": "bakery" },
        { "time": "13:00", "activity": "Williamsburg Winter Village / Domino Park Ice Skating / Artists & Fleas", "type": "activity" },
        { "time": "14:00", "activity": "Afternoon Snack (Renowned Taco Truck)", "type": "dining" },
        { "time": "16:00", "activity": "DUMBO Washington St view, Brooklyn Bridge Park sunset", "type": "sightseeing" },
        { "time": "17:00", "activity": "DUMBO Tree-Lighting Event (Tree lit at 5:30 PM)", "type": "event" },
        { "time": "19:00", "activity": "Dinner: Fiaschetteria Pistoia (to be confirmed)", "type": "dining" },
        { "time": "20:00", "activity": "Dyker Heights Christmas Lights (11th-13th Aves, 83rd-86th Sts)", "type": "sightseeing" },
        { "time": "22:00", "activity": "Return to Hotel", "type": "logistics" }
      ]
    },
    {
      "day": 5,
      "date": "2026-12-04",
      "dayOfWeek": "Friday",
      "title": "Bubby's, Central Park & Rockefeller 🎄",
      "schedule": [
        { "time": "09:00", "activity": "Conwell Coffee Hall (French toast & latte) or Bubby's", "type": "breakfast" },
        { "time": "11:00", "activity": "Illuminated Wall Street / NYSE Christmas Tree & Trinity Church", "type": "sightseeing" },
        { "time": "12:00", "activity": "9/11 Memorial & Oculus, then head uptown", "type": "sightseeing" },
        { "time": "14:00", "activity": "Explore Central Park & ice skating at Wollman Rink", "type": "activity" },
        { "time": "15:00", "activity": "Top of the Rock Observatory", "type": "sightseeing" },
        { "time": "16:00", "activity": "Rockefeller Christmas Tree", "type": "sightseeing" },
        { "time": "17:00", "activity": "Walk down Fifth Avenue festive windows & shops", "type": "sightseeing" },
        { "time": "20:00", "activity": "Special Dinner: Sushi Nakazawa / Raoul's / Fiaschetteria Pistoia / Thai Diner", "type": "dining" }
      ]
    },
    {
      "day": 6,
      "date": "2026-12-05",
      "dayOfWeek": "Saturday",
      "title": "Relaxed Chelsea Morning & Departure",
      "schedule": [
        { "time": "09:00", "activity": "Pack bags & check out of hotel", "type": "logistics" },
        { "time": "10:00", "activity": "Chelsea wander & brunch at Commerce Inn", "type": "dining" },
        { "time": "11:00", "activity": "Sunday Morning NYC stroll", "type": "sightseeing" },
        { "time": "12:00", "activity": "Collect bags from hotel & transfer to JFK Airport", "type": "logistics" },
        { "time": "18:10", "activity": "Flight BA112 home to LHR", "type": "flight" }
      ]
    }
  ],
  "highlightsAndLists": {
    "bakeriesAndEats": [
      "Peter Pan Doughnut",
      "Levain Bakery",
      "Bubby's",
      "Mama's Too (Angry Nona)",
      "Los Tacos No. 1",
      "Apollo Bagels",
      "Obvio",
      "Baby Blues Luncheonette"
    ],
    "christmasTrees": [
      "Plaza Hotel Lobby Tree",
      "NYSE / Wall Street Tree",
      "Washington Square Park Tree",
      "Rockefeller Center Tree"
    ],
    "holidayMarkets": [
      "Grand Central Holiday Fair",
      "Union Square Holiday Market",
      "Bryant Park Winter Village",
      "Williamsburg Winter Village"
    ],
    "barsAndSpecialty": [
      "The Dead Rabbit",
      "The Lavaux Fondue",
      "Glace (Frozen Hot Chocolate)",
      "No Chewing Allowed (Bryant Park)"
    ]
  }
};