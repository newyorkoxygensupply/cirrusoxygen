/** Hand-written local guides. A city page is only open to search engines when it
 * has an entry here (see isIndexedCity). Airport elevations come from the FAA-derived
 * airportsdata set. No entry may imply a local office, CIRRUS has none. */
export type CityGuide = {
  name?: string;
  headline: string;
  intro: string;
  power: string;
  airports: { code: string; name: string; elevationFt: number }[];
  sections: { title: string; body: string }[];
  question: { q: string; a: string };
};

export const CITY_GUIDES: Record<string, CityGuide> = {
  "new-york-new-york": {
    "airports": [
      {
        "code": "JFK",
        "name": "John F. Kennedy International",
        "elevationFt": 13
      },
      {
        "code": "LGA",
        "name": "LaGuardia",
        "elevationFt": 21
      }
    ],
    "power": "Con Edison in most of the city; PSEG Long Island in the Rockaways",
    "headline": "Oxygen and CPAP for walk-ups, subways and small apartments",
    "intro": "A fifth-floor walk-up asks more of an oxygen setup than a house with a garage does. In New York the useful questions are how much the portable unit weighs on the stairs, how loud the home unit is in a studio, and who will be there to sign for the box.",
    "sections": [
      {
        "title": "Stairs and subway days",
        "body": "Not every subway station has an elevator, so plan on carrying the unit for part of a trip. A concentrator under 3 pounds is easier on stairs but usually tops out at a lower pulse setting than a 5 pound model. Confirm the setting you need while climbing, not just while seated."
      },
      {
        "title": "One-room living",
        "body": "In a studio, the bed and the concentrator share a room. Compare the decibel figures on each product page, keep the intake away from curtains and never run oxygen near a gas stove that is lit."
      }
    ],
    "question": {
      "q": "Can a delivery be left with my doorman?",
      "a": "Orders need a signature. If your building accepts packages at the desk, tell your concierge specialist when you order so the delivery notes say so."
    }
  },
  "los-angeles-california": {
    "airports": [
      {
        "code": "LAX",
        "name": "Los Angeles International",
        "elevationFt": 128
      },
      {
        "code": "BUR",
        "name": "Hollywood Burbank",
        "elevationFt": 778
      }
    ],
    "power": "LADWP",
    "headline": "Oxygen and CPAP for long drives and smoky weeks",
    "intro": "Los Angeles is a car city, so a portable concentrator spends much of its life on a passenger seat. That makes the DC car adapter, and the heat inside a parked car, as important as the battery rating.",
    "sections": [
      {
        "title": "Never leave it in a hot car",
        "body": "A closed car in the San Fernando Valley can go well past 104°F, the upper operating limit many concentrator manuals list. Take the unit and spare batteries with you, even for a short stop."
      },
      {
        "title": "When there is wildfire smoke",
        "body": "The January 2025 fires showed how fast air can turn bad here. A concentrator filters particles for the machine and does not clean the room, so close windows, run a separate air purifier and check the intake filter more often."
      }
    ],
    "question": {
      "q": "Will a portable unit run from my car?",
      "a": "Most portable concentrators come with or accept a DC adapter. Check that model's manual for whether it also charges the battery while running at your setting."
    }
  },
  "chicago-illinois": {
    "airports": [
      {
        "code": "ORD",
        "name": "O'Hare International",
        "elevationFt": 680
      },
      {
        "code": "MDW",
        "name": "Midway International",
        "elevationFt": 620
      }
    ],
    "power": "ComEd",
    "headline": "Oxygen and CPAP for lake winters and two busy airports",
    "intro": "January is the real test of a portable concentrator in Chicago. Batteries lose run time in the cold, tubing stiffens, and a bus stop wait by the lake lasts longer than planned.",
    "sections": [
      {
        "title": "Cold weather habits",
        "body": "Many portable units are rated to run at 41°F and above. Carry yours close to your body but never cover the vents, keep the spare battery in an inside pocket, and let a cold unit warm up indoors before you start it."
      },
      {
        "title": "Dry radiators, wet hoses",
        "body": "Steam heat dries out bedrooms, so CPAP users tend to turn humidity up. If the room then cools overnight, water collects in the hose. A heated tube or a hose cover usually fixes that."
      }
    ],
    "question": {
      "q": "Does cold weather damage a concentrator?",
      "a": "Storage limits differ from operating limits. Check both in the manual, and don't leave the unit in a parked car overnight in winter."
    }
  },
  "houston-texas": {
    "airports": [
      {
        "code": "IAH",
        "name": "George Bush Intercontinental",
        "elevationFt": 96
      },
      {
        "code": "HOU",
        "name": "William P. Hobby",
        "elevationFt": 46
      }
    ],
    "power": "CenterPoint Energy runs the lines; your retail provider sends the bill",
    "headline": "Oxygen and CPAP for a city that loses power in storms",
    "intro": "In 2024 Houston lost power widely twice, in the May windstorm and again with Hurricane Beryl in July. If you depend on oxygen here, the backup plan belongs in the same order as the machine.",
    "sections": [
      {
        "title": "Plan for days, not hours",
        "body": "A home concentrator stops the moment the power does. Ask your doctor what backup you should keep, such as a portable unit with extra batteries or cylinders, and work out how many hours it covers at your setting."
      },
      {
        "title": "Two companies, two calls",
        "body": "CenterPoint restores the lines, but you buy electricity from a retail provider. Texas has critical care and chronic condition status for homes with medical equipment. Your doctor completes part of the form and sends it to CenterPoint. Neither status guarantees power, so keep your own backup."
      }
    ],
    "question": {
      "q": "Can I run a concentrator on a generator?",
      "a": "Often yes, if its output suits the machine. Check the manual, and keep any fuel generator outdoors, well away from doors, windows and your oxygen."
    }
  },
  "philadelphia-pennsylvania": {
    "airports": [
      {
        "code": "PHL",
        "name": "Philadelphia International",
        "elevationFt": 36
      }
    ],
    "power": "PECO",
    "headline": "Oxygen and CPAP for rowhouse living",
    "intro": "Many Philadelphia rowhouses put the living room, kitchen, bathroom and bedroom on different floors. One stationary concentrator can serve them all, but only with some thought about where it sits and how the tubing runs.",
    "sections": [
      {
        "title": "One machine, three floors",
        "body": "Moving a 30 pound concentrator up narrow stairs every night isn't realistic. Pick a central spot, ask what tubing length your model allows, and keep the hose along the wall side of the stairs so nobody trips."
      },
      {
        "title": "Older wiring",
        "body": "Give the concentrator its own wall outlet. Don't use an extension cord or share the circuit with a window air conditioner, which matters during a humid July when both run all night."
      }
    ],
    "question": {
      "q": "How long can my oxygen tubing be?",
      "a": "It depends on the model and your flow rate. Follow the maximum in the manual, and ask your doctor or respiratory therapist to check your levels after any change."
    }
  },
  "phoenix-arizona": {
    "airports": [
      {
        "code": "PHX",
        "name": "Phoenix Sky Harbor International",
        "elevationFt": 1135
      }
    ],
    "power": "APS or SRP, depending on your address",
    "headline": "Oxygen and CPAP in extreme desert heat",
    "intro": "Phoenix had 31 straight days at 110°F or hotter in summer 2023. Many portable concentrators are only rated to run up to 104°F, so here the weather can switch your machine off.",
    "sections": [
      {
        "title": "Working around 110 degrees",
        "body": "Run errands early, keep the unit out of direct sun and carry it in and out of the car with you. If it shows a high temperature alarm, move somewhere cool and let it recover before restarting. Have another oxygen source ready if you can't be without it."
      },
      {
        "title": "Dust and dry air",
        "body": "Monsoon dust storms load intake filters quickly, so check yours after each one. Desert air also makes heated CPAP humidity worthwhile, and distilled water keeps Phoenix's hard water scale out of the chamber."
      }
    ],
    "question": {
      "q": "Is it safe to take a portable concentrator outside in summer?",
      "a": "Check the operating range in your manual first. Above that range, keep trips short, stay in air conditioning where possible and ask your doctor about a backup."
    }
  },
  "san-antonio-texas": {
    "airports": [
      {
        "code": "SAT",
        "name": "San Antonio International",
        "elevationFt": 809
      }
    ],
    "power": "CPS Energy, owned by the city",
    "headline": "Oxygen and CPAP for hot summers and hard water",
    "intro": "San Antonio draws much of its water from the Edwards Aquifer, and the limestone it passes through makes it hard. CPAP owners see that as white crust in the humidifier within weeks if they use tap water.",
    "sections": [
      {
        "title": "Keep scale out of the humidifier",
        "body": "Use distilled water, empty the chamber each morning and let it air dry. If scale has already formed, follow the cleaning steps in the manual instead of scraping it."
      },
      {
        "title": "One utility to call",
        "body": "CPS Energy is city owned and handles both delivery and billing, so there is a single number for outages and medical questions. Ask what it offers customers with home medical equipment, and remember February 2021 when planning backup."
      }
    ],
    "question": {
      "q": "Can I use bottled drinking water in my CPAP?",
      "a": "Spring and mineral water still contain minerals. Manufacturers generally recommend distilled water, which most grocery stores sell by the gallon."
    }
  },
  "san-diego-california": {
    "airports": [
      {
        "code": "SAN",
        "name": "San Diego International",
        "elevationFt": 17
      }
    ],
    "power": "SDG&E",
    "headline": "Oxygen and CPAP from the coast to the mountains",
    "intro": "San Diego's weather is easy on equipment at the beach and much harder an hour inland. The same week can bring marine layer damp in Point Loma, 100 degree heat in the valleys and cold nights in Julian.",
    "sections": [
      {
        "title": "Safety shutoffs in the backcountry",
        "body": "SDG&E can cut power in high fire risk areas during strong, dry winds. Ask about its Medical Baseline program, which can add extra shutoff notices, and keep a charged battery ready each fall."
      },
      {
        "title": "Going up to Julian",
        "body": "Julian sits above 4,000 feet, compared with sea level downtown. Oxygen levels can fall on the drive up, so ask your doctor whether your setting should change and take an oximeter along."
      }
    ],
    "question": {
      "q": "Does Medical Baseline guarantee my power stays on?",
      "a": "No. It can lower your bill and add outage notices, but power can still go out. You need your own backup."
    }
  },
  "dallas-texas": {
    "airports": [
      {
        "code": "DAL",
        "name": "Dallas Love Field",
        "elevationFt": 487
      },
      {
        "code": "DFW",
        "name": "Dallas Fort Worth International",
        "elevationFt": 606
      }
    ],
    "power": "Oncor runs the lines; your retail provider sends the bill",
    "headline": "Oxygen and CPAP for frequent flyers",
    "intro": "With Love Field in the city and DFW just west, Dallas travelers have two airports and a lot of nonstop flights. That makes an FAA-accepted portable concentrator the most useful piece of equipment for many people here.",
    "sections": [
      {
        "title": "Planning a flight",
        "body": "Airlines can ask for enough battery to cover one and a half times the expected flight, delays included. Work that out at your own setting, not setting 1, and tell the airline before travel day."
      },
      {
        "title": "Severe weather season",
        "body": "The storms of May 28, 2024 cut power to hundreds of thousands of North Texas homes. Charge batteries when a watch is issued, and keep the backup oxygen where you would shelter."
      }
    ],
    "question": {
      "q": "Can I bring my own oxygen tank on a plane?",
      "a": "No. Passengers can't carry their own compressed or liquid oxygen aboard. A portable concentrator that meets FAA requirements is the usual answer."
    }
  },
  "san-jose-california": {
    "airports": [
      {
        "code": "SJC",
        "name": "San José Mineta International",
        "elevationFt": 62
      }
    ],
    "power": "PG&E delivers power; San José Clean Energy is the default supplier",
    "headline": "Quiet oxygen and CPAP for home offices",
    "intro": "Plenty of San Jose residents work from home, and a stationary concentrator humming beside a video call is a real complaint. Noise deserves as much attention as liters per minute.",
    "sections": [
      {
        "title": "Making it quieter",
        "body": "Place the machine in a hallway or next room with clear space around it and run approved tubing to your desk. Never put it in a closed closet, where it can overheat and lose performance."
      },
      {
        "title": "Heat waves without air conditioning",
        "body": "Many older valley homes were built without cooling. A concentrator adds warmth to a small room, so ventilate well on hot days and move it to the coolest space you have."
      }
    ],
    "question": {
      "q": "What is a quiet noise level for a concentrator?",
      "a": "Several portable units are listed around 38 to 40 decibels at a low setting. Stationary units are usually louder, and every machine gets louder as the setting goes up."
    }
  },
  "austin-texas": {
    "airports": [
      {
        "code": "AUS",
        "name": "Austin-Bergstrom International",
        "elevationFt": 542
      }
    ],
    "power": "Austin Energy, owned by the city",
    "headline": "Oxygen and CPAP for active days and allergy season",
    "intro": "Austin's cedar pollen peaks in winter, when most cities get a break. A blocked nose makes nasal pillows leak and can leave a pulse dose concentrator missing breaths.",
    "sections": [
      {
        "title": "Getting through cedar fever",
        "body": "Keep a full face mask as a second option for congested weeks, and replace CPAP filters sooner than usual. If a portable unit alarms because it can't sense your breath, switch to your backup and ask your doctor about continuous flow."
      },
      {
        "title": "Ice takes the trees down",
        "body": "The February 2023 ice storm brought limbs onto lines across the city and left some homes dark for days. Austin Energy runs a medical registry you can ask about, but plan to cover yourself for several days."
      }
    ],
    "question": {
      "q": "Will a pulse dose concentrator work if I breathe through my mouth?",
      "a": "It may not trigger reliably, because it senses airflow at the nose. Ask your doctor to test you on it awake and asleep."
    }
  },
  "indianapolis-indiana": {
    "airports": [
      {
        "code": "IND",
        "name": "Indianapolis International",
        "elevationFt": 796
      }
    ],
    "power": "AES Indiana",
    "headline": "Oxygen and CPAP for a four-season Midwest home",
    "intro": "Indianapolis homes run a furnace for months and air conditioning for months more. Both move a lot of dust, and dust is what quietly wears out a home concentrator.",
    "sections": [
      {
        "title": "A filter routine that lasts",
        "body": "Check the cabinet filter weekly while the furnace is running, and keep the machine a foot or so from walls and floor vents. Pets make weekly checks more important, not less."
      },
      {
        "title": "Hard water here too",
        "body": "Much of central Indiana has hard water. Use distilled water in a CPAP humidifier, or you'll be cleaning mineral scale off the heater plate by spring."
      }
    ],
    "question": {
      "q": "How often should concentrator filters be cleaned?",
      "a": "Weekly is a common instruction for washable cabinet filters, but models differ and some have no user filter at all. Follow the manual for yours."
    }
  },
  "jacksonville-florida": {
    "airports": [
      {
        "code": "JAX",
        "name": "Jacksonville International",
        "elevationFt": 30
      }
    ],
    "power": "JEA, owned by the city",
    "headline": "Oxygen and CPAP for a spread-out river city",
    "intro": "Jacksonville covers more land than any other city in the lower 48 states. A drive from the Westside to the Beaches can use up a small battery by itself, before the appointment starts.",
    "sections": [
      {
        "title": "Budget for the round trip",
        "body": "Add the drive out, the visit and the drive home, then add a margin for a bridge delay. If the total is more than half your battery rating, bring a second battery or the car adapter."
      },
      {
        "title": "River flooding",
        "body": "Hurricane Irma pushed the St. Johns into downtown streets in 2017. Store backup oxygen and chargers off the floor, and know which bag you'd grab if your zone is told to leave."
      }
    ],
    "question": {
      "q": "Should I evacuate earlier if I use oxygen?",
      "a": "It is wise to leave early. Traffic and heat drain batteries, and shelters differ in the medical support they offer, so call Duval County's emergency management office ahead of storm season."
    }
  },
  "san-francisco-california": {
    "airports": [
      {
        "code": "SFO",
        "name": "San Francisco International",
        "elevationFt": 13
      }
    ],
    "power": "PG&E delivers power; your supplier is CleanPowerSF or PG&E",
    "headline": "Oxygen and CPAP for hills and fog",
    "intro": "A walk of three blocks in San Francisco can include a climb most cities would build an elevator for. Oxygen needs often rise with effort, so the hill matters more than the distance.",
    "sections": [
      {
        "title": "Test it on your own block",
        "body": "Ask your doctor for an exercise reading, not only a resting one. Then walk your usual route with an oximeter and note where the number dips. That tells you more about the setting you need than a spec sheet."
      },
      {
        "title": "Damp bedrooms",
        "body": "Fog keeps many western neighborhoods humid all year. Some CPAP users there need little added humidity, and drying the hose and mask fully each morning helps prevent mold and odor."
      }
    ],
    "question": {
      "q": "Do higher settings shorten battery life?",
      "a": "Yes, often sharply. Published battery times are usually for setting 1, so check the figure for the setting you use on hills."
    }
  },
  "columbus-ohio": {
    "airports": [
      {
        "code": "CMH",
        "name": "John Glenn Columbus International",
        "elevationFt": 815
      }
    ],
    "power": "AEP Ohio; the city's Division of Power serves some addresses",
    "headline": "Oxygen and CPAP for students, families and commuters",
    "intro": "Columbus has a young population, and sleep apnea isn't only an older person's condition. A CPAP that fits a small apartment, travels home for the holidays and survives a move is worth choosing on purpose.",
    "sections": [
      {
        "title": "Moving with a CPAP",
        "body": "Empty the water chamber before you pack, since a tipped chamber can flood the motor. Keep the prescription and serial number on your phone so replacement parts don't stall after a move."
      },
      {
        "title": "Heat and outages together",
        "body": "In June 2022, storms followed by extreme heat left parts of Columbus without power on some of the hottest days of the year. A CPAP battery can cover a night or more, depending on its size, your pressure and whether the humidifier is on."
      }
    ],
    "question": {
      "q": "Can I run a CPAP without the humidifier?",
      "a": "Most models allow it, and turning off heat stretches battery life. The manual shows the correct way to run yours without the water chamber."
    }
  },
  "charlotte-north-carolina": {
    "airports": [
      {
        "code": "CLT",
        "name": "Charlotte Douglas International",
        "elevationFt": 748
      }
    ],
    "power": "Duke Energy",
    "headline": "Oxygen and CPAP for hub flyers and tree-lined streets",
    "intro": "Charlotte is a major connecting airport, so trips from here often start nonstop. The same mature tree canopy that shades its neighborhoods is also what brings lines down in a storm.",
    "sections": [
      {
        "title": "At a big connecting hub",
        "body": "CLT's concourses are long. Ask for wheelchair help when you book if walking raises your oxygen need, and charge at the gate so you board with full batteries."
      },
      {
        "title": "Wind and trees",
        "body": "Hurricane Hugo reached this far inland in 1989 and people still talk about it. Keep enough backup for more than one night, and store it somewhere you can reach in the dark."
      }
    ],
    "question": {
      "q": "Can I use my portable concentrator during takeoff?",
      "a": "Units that meet FAA requirements can generally be used through all phases of flight. Tell the airline in advance, because each has its own notice and paperwork rules."
    }
  },
  "fort-worth-texas": {
    "airports": [
      {
        "code": "DFW",
        "name": "Dallas Fort Worth International",
        "elevationFt": 606
      }
    ],
    "power": "Oncor runs the lines in most of the city; your retail provider sends the bill",
    "headline": "Oxygen and CPAP for outdoor heat and big venues",
    "intro": "Between the Stockyards, the stock show and a long summer, a day out in Fort Worth means heat, dust and a lot of walking. Pick a portable unit for that day, not for the sofa.",
    "sections": [
      {
        "title": "Dust and livestock barns",
        "body": "Dirt floors and hay put fine dust in the air. Keep the unit in its ventilated carry bag, wipe it down afterwards and check the intake filter before the next outing."
      },
      {
        "title": "Stay clear of the grill",
        "body": "Oxygen makes fires start faster and burn hotter. While you use it, stay well away from smokers, pits, campfires and anyone smoking, and remember that clothing holds extra oxygen for a while."
      }
    ],
    "question": {
      "q": "How far should oxygen be kept from open flame?",
      "a": "Manuals commonly say at least 6 to 10 feet. Follow the distance in yours, and never smoke while using oxygen."
    }
  },
  "detroit-michigan": {
    "airports": [
      {
        "code": "DTW",
        "name": "Detroit Metropolitan",
        "elevationFt": 645
      }
    ],
    "power": "DTE Energy",
    "headline": "Oxygen and CPAP for ice storms and basements",
    "intro": "An ice storm in February 2023 knocked out power to hundreds of thousands of DTE customers, some for days. For a Detroit household on oxygen, winter outages are the case to plan for.",
    "sections": [
      {
        "title": "Heat and oxygen at the same time",
        "body": "When the furnace is off, people reach for candles and gas heaters. Both are dangerous around oxygen. Use battery lights, layer up and go somewhere with power if your backup is running down."
      },
      {
        "title": "Keep it out of the basement",
        "body": "Basements here are damp and sometimes flood. Set a stationary concentrator on a main floor with airflow, where you'll hear an alarm."
      }
    ],
    "question": {
      "q": "What should I do first when the power goes out?",
      "a": "Switch to your backup oxygen, then report the outage. Call your doctor or 911 if you're short of breath or your backup won't last."
    }
  },
  "el-paso-texas": {
    "airports": [
      {
        "code": "ELP",
        "name": "El Paso International",
        "elevationFt": 3962
      }
    ],
    "power": "El Paso Electric",
    "headline": "Oxygen and CPAP for high desert living",
    "intro": "El Paso is higher than people expect. Its airport sits at 3,962 feet, and the mountains nearby go much higher, so altitude belongs in the conversation about oxygen settings.",
    "sections": [
      {
        "title": "Day trips to Cloudcroft",
        "body": "Cloudcroft, New Mexico is above 8,600 feet. Someone comfortable at home can need more oxygen there. Ask your doctor before going, and check that your portable unit is rated for that height."
      },
      {
        "title": "Dust season",
        "body": "Spring winds carry desert dust into everything. Shut the windows, keep a spare intake filter in the drawer and use heated CPAP humidity to offset very dry nights."
      }
    ],
    "question": {
      "q": "Does altitude change my oxygen setting?",
      "a": "It can. The air has less oxygen pressure as you go up, so your doctor may give you a different setting for higher places. Don't change it on your own."
    }
  },
  "memphis-tennessee": {
    "airports": [
      {
        "code": "MEM",
        "name": "Frederick W. Smith International",
        "elevationFt": 341
      }
    ],
    "power": "MLGW, owned by the city",
    "headline": "Oxygen and CPAP for humid summers and ice",
    "intro": "Memphis nights stay warm and sticky well into September. That affects CPAP comfort more than most settings do, and it affects the backup plan when the air conditioning goes with the power.",
    "sections": [
      {
        "title": "Humidity settings for the Delta",
        "body": "Try a lower humidifier level in summer if water gathers in the mask or hose. Raise it again when the heat comes on in winter. Auto settings help, but small manual changes often work better."
      },
      {
        "title": "One of the harder grids for storms",
        "body": "Ice in February 2022 and strong storms in summer 2023 each left many MLGW customers waiting days. Plan your backup around a multi-day outage and a cool place to go."
      }
    ],
    "question": {
      "q": "Why is there water in my CPAP hose?",
      "a": "Warm, moist air is cooling inside the tube. Lower the humidity, use a heated or covered hose, and keep the machine below the level of your bed."
    }
  },
  "seattle-washington": {
    "airports": [
      {
        "code": "SEA",
        "name": "Seattle-Tacoma International",
        "elevationFt": 432
      }
    ],
    "power": "Seattle City Light, owned by the city",
    "headline": "Oxygen and CPAP for damp winters and smoky Augusts",
    "intro": "Seattle's gray months are gentle on batteries but not on anything that needs to dry. Late summer now brings the opposite problem, with wildfire smoke drifting in from the east and north.",
    "sections": [
      {
        "title": "Drying CPAP parts in winter",
        "body": "A mask washed at breakfast may still be wet at bedtime. Hang the hose over a rod in a heated room and keep a second cushion so you can rotate them."
      },
      {
        "title": "Smoke days in older homes",
        "body": "Many homes here rely on open windows for cooling. On smoky days, set up one clean room with a purifier, put the concentrator there and stay in it as much as you can."
      }
    ],
    "question": {
      "q": "Does my oxygen concentrator protect me from smoke?",
      "a": "No. It supplies oxygen, but you still breathe the room's air around the cannula. Reduce smoke indoors and follow your doctor's plan for bad air days."
    }
  },
  "denver-colorado": {
    "airports": [
      {
        "code": "DEN",
        "name": "Denver International",
        "elevationFt": 5434
      }
    ],
    "power": "Xcel Energy",
    "headline": "Oxygen and CPAP at a mile high",
    "intro": "At 5,280 feet, each breath in Denver delivers noticeably less oxygen than at sea level. Some people need oxygen here who didn't where they used to live, and a setting from another city may not be enough.",
    "sections": [
      {
        "title": "Arriving from lower ground",
        "body": "If you're moving or visiting, ask your doctor about testing after you arrive, including asleep and walking. A setting measured in Florida shouldn't be assumed to work here."
      },
      {
        "title": "Up Interstate 70",
        "body": "The Eisenhower Tunnel is above 11,000 feet, higher than the 10,000 foot limit listed for many portable concentrators. Check your model before a ski trip and ask about cylinders for the mountains."
      }
    ],
    "question": {
      "q": "Does a CPAP need adjusting for Denver?",
      "a": "Most current machines compensate for altitude automatically up to a stated limit. Older ones may have a manual setting, so check the manual for yours."
    }
  },
  "washington-district-of-columbia": {
    "airports": [
      {
        "code": "DCA",
        "name": "Reagan National",
        "elevationFt": 14
      },
      {
        "code": "IAD",
        "name": "Dulles International",
        "elevationFt": 312
      }
    ],
    "power": "Pepco",
    "headline": "Oxygen and CPAP for security lines and long museum days",
    "intro": "A day in Washington can mean Metro escalators, bag checks at three buildings and miles of marble floor. A portable concentrator is allowed in most places, but having the paperwork handy saves time.",
    "sections": [
      {
        "title": "Getting through screening",
        "body": "Carry a copy of your prescription and the manual's page on X-ray safety. Tell the officer it's medical equipment before it goes on the belt, and say whether you can safely disconnect. If you can't, TSA tests it for traces of explosives instead."
      },
      {
        "title": "Storm outages",
        "body": "The June 2012 derecho cut power across the region in the middle of a heat wave. Apartment dwellers should ask whether the building's generator covers outlets, since many only run elevators and hallway lights."
      }
    ],
    "question": {
      "q": "Can a portable concentrator go through an X-ray?",
      "a": "The device usually can, but you may need oxygen while it's scanned. Ask your doctor beforehand whether a short break is safe, and tell the officer if it isn't."
    }
  },
  "boston-massachusetts": {
    "airports": [
      {
        "code": "BOS",
        "name": "Logan International",
        "elevationFt": 19
      }
    ],
    "power": "Eversource",
    "headline": "Oxygen and CPAP for old buildings and snow",
    "intro": "Triple-deckers, brownstones and steep stairs make weight and tubing real decisions in Boston. So does a snowbank between the front door and the curb.",
    "sections": [
      {
        "title": "Two setups beat one",
        "body": "Many people do best with a stationary unit upstairs for sleep and a light portable by the door. Carrying one machine up and down every day is how falls and damage happen."
      },
      {
        "title": "Before a nor'easter",
        "body": "Order filters and cannulas a week ahead of a forecast storm. Shovel or arrange a clear path, because a carrier can't get a signature from someone who can't reach the door."
      }
    ],
    "question": {
      "q": "Can my landlord refuse an oxygen concentrator?",
      "a": "It's medical equipment, and disability housing rules may protect you. Talk to a local fair housing or legal aid office about your situation. This isn't legal advice."
    }
  },
  "nashville-tennessee": {
    "airports": [
      {
        "code": "BNA",
        "name": "Nashville International",
        "elevationFt": 599
      }
    ],
    "power": "Nashville Electric Service",
    "headline": "Oxygen and CPAP for musicians, shift workers and storms",
    "intro": "Nashville works late. Shows, hospitality and hospital shifts leave many people sleeping in daylight, and CPAP only helps in the hours you actually wear it.",
    "sections": [
      {
        "title": "CPAP on a night schedule",
        "body": "Use it for every sleep, naps included. Black out the room, set the ramp time short if you're already tired, and pack a travel CPAP if you sleep on a tour bus."
      },
      {
        "title": "Fast-moving tornadoes",
        "body": "The March 2020 tornado hit after midnight, when phones were silenced. Keep a weather radio on and a charged portable unit near your shelter spot, not across the house."
      }
    ],
    "question": {
      "q": "Can I use a CPAP on a tour bus?",
      "a": "Yes, if there's reliable power. Many machines run from an inverter or a DC adapter. Ask which adapter fits your model before you leave."
    }
  },
  "baltimore-maryland": {
    "airports": [
      {
        "code": "BWI",
        "name": "Baltimore/Washington International",
        "elevationFt": 143
      }
    ],
    "power": "BGE",
    "headline": "Oxygen and CPAP for rowhomes and cruise trips",
    "intro": "Baltimore has something most cities don't: a cruise terminal beside the interstate. If you use oxygen, that means a vacation without a flight, but it still takes planning.",
    "sections": [
      {
        "title": "Sailing from Baltimore",
        "body": "Cruise lines ask for advance notice of oxygen equipment. Bring your own concentrator, extra tubing and an approved cord if the line allows one, and ask how you'd charge batteries on shore days."
      },
      {
        "title": "Marble steps and narrow halls",
        "body": "Rowhome entries are tight. Measure the stairs before choosing a larger stationary unit, and look for one with a top handle and four good casters."
      }
    ],
    "question": {
      "q": "Can I bring an oxygen concentrator on a cruise?",
      "a": "Usually, with notice. Contact the line's accessibility desk when you book and get the approval in writing."
    }
  },
  "oklahoma-city-oklahoma": {
    "airports": [
      {
        "code": "OKC",
        "name": "Will Rogers International",
        "elevationFt": 1296
      }
    ],
    "power": "OG&E",
    "headline": "Oxygen and CPAP for tornado country",
    "intro": "Most places plan for an outage. Oklahoma City also has to plan for ten minutes' notice to get to shelter, with the oxygen.",
    "sections": [
      {
        "title": "A shelter bag for oxygen",
        "body": "Keep a cannula, a charged battery, your medication list and a flashlight in one bag by the shelter door. If your shelter is small or sealed, ask your doctor what oxygen source is suitable inside it."
      },
      {
        "title": "October ice",
        "body": "An ice storm in October 2020 brought down trees that still had leaves, and some homes waited more than a week for power. Have a friend outside your area whose home you could go to."
      }
    ],
    "question": {
      "q": "Can I use oxygen in a storm shelter?",
      "a": "Yes with care. Keep it away from flames, candles and smoking, allow ventilation and secure any cylinder so it can't fall."
    }
  },
  "louisville-kentucky": {
    "airports": [
      {
        "code": "SDF",
        "name": "Louisville Muhammad Ali International",
        "elevationFt": 501
      }
    ],
    "power": "LG&E",
    "headline": "Oxygen and CPAP for Ohio Valley allergies",
    "intro": "The Ohio Valley traps pollen and humid air, and Louisville residents know it by their sinuses. Congestion is one of the most common reasons people here give up on a CPAP mask that used to work.",
    "sections": [
      {
        "title": "Keep a second mask style",
        "body": "Nasal pillows are comfortable until spring. A full face mask in the drawer means you don't skip therapy for two weeks when your nose is blocked."
      },
      {
        "title": "Wind and ice history",
        "body": "The remnants of Hurricane Ike in 2008 and the ice storm of January 2009 each caused very long outages here. It isn't a coastal city, but the backup plan should look like one."
      }
    ],
    "question": {
      "q": "Is a full face mask better for allergies?",
      "a": "It lets you breathe through your mouth when your nose is blocked. It has more surface to seal, so fit matters. Ask for sizing help before you switch."
    }
  },
  "portland-oregon": {
    "airports": [
      {
        "code": "PDX",
        "name": "Portland International",
        "elevationFt": 31
      }
    ],
    "power": "Portland General Electric or Pacific Power, depending on your address",
    "headline": "Oxygen and CPAP for ice, heat and wildfire smoke",
    "intro": "Portland's mild reputation has taken some hits: record heat in June 2021, heavy smoke in September 2020 and a damaging ice storm in January 2024. Each one asks something different of your equipment.",
    "sections": [
      {
        "title": "Three plans, not one",
        "body": "For heat, find the coolest room and move the concentrator there. For smoke, seal that same room and run a purifier. For ice, have enough battery or cylinders to stay put, because the roads will be shut."
      },
      {
        "title": "Know which utility you have",
        "body": "Two power companies split the city, sometimes street by street. Look at your bill now so you know which outage line to call."
      }
    ],
    "question": {
      "q": "Can I put a concentrator in the same room as an air purifier?",
      "a": "Yes. Leave space around both, and use separate wall outlets where possible."
    }
  },
  "las-vegas-nevada": {
    "airports": [
      {
        "code": "LAS",
        "name": "Harry Reid International",
        "elevationFt": 2183
      }
    ],
    "power": "NV Energy",
    "headline": "Oxygen and CPAP for dry air, heat and hotel stays",
    "intro": "Las Vegas has some of the driest air of any large American city. Cannula users get sore noses, CPAP users wake with a dry mouth, and visitors notice both on the first night.",
    "sections": [
      {
        "title": "Fighting the dryness",
        "body": "Ask your doctor whether a humidifier bottle suits your oxygen flow. Use only water-based nasal gel, because petroleum products are a fire risk with oxygen. For CPAP, heated humidity and a chin strap or full face mask help."
      },
      {
        "title": "Staying on the Strip",
        "body": "Hotels are large and some casino floors still allow smoking. Ask for a non-smoking room near the elevator, and keep oxygen well away from anyone with a lit cigarette."
      }
    ],
    "question": {
      "q": "Can I have equipment sent to my hotel?",
      "a": "We ship to addresses across the country. Give concierge the hotel name, your booking name and arrival date, and check that the front desk will sign."
    }
  },
  "milwaukee-wisconsin": {
    "airports": [
      {
        "code": "MKE",
        "name": "Milwaukee Mitchell International",
        "elevationFt": 728
      }
    ],
    "power": "We Energies",
    "headline": "Oxygen and CPAP for long heating seasons",
    "intro": "Milwaukee homes run the heat from October into April. Months of warm dry air change how CPAP feels, and static and dust build up around home concentrators.",
    "sections": [
      {
        "title": "Winter CPAP comfort",
        "body": "Raise the humidifier a step at a time until your nose is no longer dry. If the bedroom is kept cold, add a heated hose so the moisture reaches you instead of settling in the tube."
      },
      {
        "title": "Lake Michigan cold",
        "body": "Wind off the lake makes a mild forecast feel much colder. Warm the portable unit indoors before use, and carry a spare battery inside your coat."
      }
    ],
    "question": {
      "q": "Why does my nose feel dry on oxygen in winter?",
      "a": "Heated indoor air and steady flow both dry the nose. A humidifier bottle or water-based gel may help, so ask your doctor or respiratory therapist."
    }
  },
  "albuquerque-new-mexico": {
    "airports": [
      {
        "code": "ABQ",
        "name": "Albuquerque International Sunport",
        "elevationFt": 5355
      }
    ],
    "power": "PNM",
    "headline": "Oxygen and CPAP between the valley and the Sandias",
    "intro": "Albuquerque's airport is at 5,355 feet and the top of the Sandias is above 10,000. You can gain most of a mile on a single tram ride, which is a big change for anyone on oxygen.",
    "sections": [
      {
        "title": "Before you ride the tram",
        "body": "Ask your doctor whether the crest is safe for you, and what setting to use. Many portable concentrators list 10,000 feet as their maximum, and Sandia Crest is higher than that."
      },
      {
        "title": "Santa Fe is higher still",
        "body": "Santa Fe is around 7,000 feet, so even an hour's drive for lunch can change your readings. Keep an oximeter in the car and note your numbers at both ends."
      }
    ],
    "question": {
      "q": "Do I need more oxygen in Albuquerque than at sea level?",
      "a": "Many people do, but it's individual. Ask to be tested here, at rest, walking and asleep."
    }
  },
  "tucson-arizona": {
    "airports": [
      {
        "code": "TUS",
        "name": "Tucson International",
        "elevationFt": 2643
      }
    ],
    "power": "Tucson Electric Power",
    "headline": "Oxygen and CPAP for winter visitors and sky islands",
    "intro": "Tucson's population swells every winter with people who bring a prescription from somewhere colder and lower. The city sits at about 2,400 feet, and Mount Lemmon climbs past 9,000 within an hour.",
    "sections": [
      {
        "title": "For seasonal residents",
        "body": "Bring your prescription, the device manual and your doctor's phone number. If you keep a second CPAP or concentrator here, run it for a night before you rely on it after a summer in storage."
      },
      {
        "title": "Mount Lemmon drives",
        "body": "The road gains well over a mile of height. Go slowly, watch your oximeter and turn around if your numbers fall below the limit your doctor set."
      }
    ],
    "question": {
      "q": "How should I store a concentrator over the summer?",
      "a": "Indoors, clean and dry, within the storage temperatures in the manual. Don't leave it in a closed garage or trailer. Check whether the battery needs topping up."
    }
  },
  "fresno-california": {
    "airports": [
      {
        "code": "FAT",
        "name": "Fresno Yosemite International",
        "elevationFt": 336
      }
    ],
    "power": "PG&E",
    "headline": "Oxygen and CPAP for Central Valley air",
    "intro": "Fresno regularly ranks among the most polluted cities in the country for fine particles. For people with lung disease, air quality here is part of the daily routine, like checking the weather.",
    "sections": [
      {
        "title": "Filters work harder here",
        "body": "Farm dust, winter smoke and summer wildfires all end up in the intake. Look at concentrator and CPAP filters weekly and keep spares, because the replacement schedule on the box assumes cleaner air."
      },
      {
        "title": "A trip to Yosemite",
        "body": "The valley floor is about 4,000 feet and Glacier Point is above 7,000. Ask your doctor about both heights, and pack batteries for the whole day because charging spots are limited."
      }
    ],
    "question": {
      "q": "Should I use more oxygen on bad air days?",
      "a": "Only if your doctor has told you to. Stay indoors with filtered air, and call if you're more breathless than usual."
    }
  },
  "sacramento-california": {
    "airports": [
      {
        "code": "SMF",
        "name": "Sacramento International",
        "elevationFt": 27
      }
    ],
    "power": "SMUD, owned by its customers",
    "headline": "Oxygen and CPAP for hot afternoons and Delta breezes",
    "intro": "Sacramento bakes in the afternoon and often cools quickly after dark when the Delta breeze arrives. That swing is good for sleeping and slightly tricky for CPAP humidity.",
    "sections": [
      {
        "title": "Windows open at night",
        "body": "As the bedroom cools, moisture can condense in the hose. If you sleep with windows open, use a heated tube or lower the humidity a notch, and close up on smoky nights."
      },
      {
        "title": "Tahoe and the Sierra",
        "body": "Lake Tahoe is over 6,200 feet, two hours from a city near sea level. Ask your doctor about a setting for the lake before a weekend away, including one for sleep."
      }
    ],
    "question": {
      "q": "Do I need oxygen at Lake Tahoe if I don't at home?",
      "a": "Some people with lung or heart conditions do. Ask your doctor about altitude testing before your trip."
    }
  },
  "long-beach-california": {
    "airports": [
      {
        "code": "LGB",
        "name": "Long Beach",
        "elevationFt": 60
      },
      {
        "code": "LAX",
        "name": "Los Angeles International",
        "elevationFt": 128
      }
    ],
    "power": "Southern California Edison",
    "headline": "Oxygen and CPAP for harbor living and cruises",
    "intro": "Long Beach has its own small airport and its own cruise terminal, which makes it one of the easier places in Southern California to travel from with oxygen.",
    "sections": [
      {
        "title": "A smaller airport helps",
        "body": "Long Beach's walk from curb to gate is short compared with LAX. If long concourses leave you breathless, that may be worth a higher fare or a connection."
      },
      {
        "title": "Port air",
        "body": "Neighborhoods near the harbor and the 710 freeway deal with truck and ship exhaust. Keep the concentrator away from street-facing windows, and check filters more often than the manual's minimum."
      }
    ],
    "question": {
      "q": "Does Edison offer help for medical equipment users?",
      "a": "Southern California Edison has a Medical Baseline program for qualifying equipment. Apply directly, and ask your doctor to complete the medical section."
    }
  },
  "kansas-city-missouri": {
    "airports": [
      {
        "code": "MCI",
        "name": "Kansas City International",
        "elevationFt": 1027
      }
    ],
    "power": "Evergy",
    "headline": "Oxygen and CPAP for barbecue, ball games and storms",
    "intro": "Kansas City's best days out involve smoke pits and stadium crowds. Both are fine with oxygen as long as you keep a sensible distance from the first and enough battery for the second.",
    "sections": [
      {
        "title": "Game day battery math",
        "body": "Count parking, the walk in, extra innings and the drive home. Check the venue's rules for medical bags, and sit near an aisle on a level with no stairs."
      },
      {
        "title": "Around the smoker",
        "body": "Keep oxygen well away from pits, grills and lighter fluid. Sit upwind, let someone else tend the fire, and change out of clothes that have soaked up oxygen before going near flame."
      }
    ],
    "question": {
      "q": "Can I take a portable concentrator into a stadium?",
      "a": "Venues generally allow medical devices, but may inspect the bag. Call guest services first and bring a copy of your prescription."
    }
  },
  "mesa-arizona": {
    "airports": [
      {
        "code": "AZA",
        "name": "Phoenix-Mesa Gateway",
        "elevationFt": 1384
      },
      {
        "code": "PHX",
        "name": "Phoenix Sky Harbor International",
        "elevationFt": 1135
      }
    ],
    "power": "SRP for most homes; the City of Mesa serves part of downtown",
    "headline": "Oxygen and CPAP for snowbirds and RV parks",
    "intro": "Thousands of winter residents settle into Mesa's RV and 55-plus communities each year. Running a concentrator or CPAP in a trailer is common here, and it's worth getting the power right.",
    "sections": [
      {
        "title": "Power in an RV",
        "body": "Find out whether your site is 30 or 50 amp, and add up the air conditioner, microwave and concentrator. A home unit that shares an overloaded circuit will trip in the middle of the night."
      },
      {
        "title": "Smaller airport, shorter walk",
        "body": "Phoenix-Mesa Gateway is much smaller than Sky Harbor. Its airlines have their own oxygen rules, so call the one you're flying before you book."
      }
    ],
    "question": {
      "q": "Can I run a home concentrator in an RV?",
      "a": "Yes on suitable shore power. On batteries you'll need a properly sized inverter, or a portable unit that runs on DC."
    }
  },
  "virginia-beach-virginia": {
    "airports": [
      {
        "code": "ORF",
        "name": "Norfolk International",
        "elevationFt": 26
      }
    ],
    "power": "Dominion Energy",
    "headline": "Oxygen and CPAP by the ocean",
    "intro": "Salt air, sand and summer guests are part of life in Virginia Beach. None of them is good for a machine that pulls room air through a filter all day.",
    "sections": [
      {
        "title": "Sand and salt",
        "body": "Keep a portable unit in its bag at the beach and off the towel. Wipe the case with a slightly damp cloth afterwards, and never rinse it. Indoors, set the home unit away from an open balcony door."
      },
      {
        "title": "Know your evacuation zone",
        "body": "Virginia assigns lettered zones, and low-lying areas go first. Look yours up before hurricane season and decide where you'd plug in if told to leave."
      }
    ],
    "question": {
      "q": "Can I use a portable concentrator on the beach?",
      "a": "Yes, within its temperature limits and kept dry. Sit in the shade, protect it from sand and bring a charged spare."
    }
  },
  "atlanta-georgia": {
    "airports": [
      {
        "code": "ATL",
        "name": "Hartsfield-Jackson Atlanta International",
        "elevationFt": 1026
      }
    ],
    "power": "Georgia Power",
    "headline": "Oxygen and CPAP for the world's busiest airport",
    "intro": "Hartsfield-Jackson is enormous, and even people who fly often underestimate how far they'll walk. For an oxygen user in Atlanta, the airport can take more effort than the flight.",
    "sections": [
      {
        "title": "From curb to gate",
        "body": "Book wheelchair assistance even if you don't use one at home. Take the Plane Train, not the walkway, and don't let battery one run out before you've boarded."
      },
      {
        "title": "Pollen you can see",
        "body": "Every spring a yellow film covers the city. Close bedroom windows, rinse CPAP cushions daily and replace disposable filters early during those weeks."
      }
    ],
    "question": {
      "q": "How early should I tell my airline about oxygen?",
      "a": "At least 48 hours ahead is a common requirement. Some ask for a doctor's statement on their own form, so check when you book."
    }
  },
  "colorado-springs-colorado": {
    "airports": [
      {
        "code": "COS",
        "name": "Colorado Springs",
        "elevationFt": 6187
      }
    ],
    "power": "Colorado Springs Utilities, owned by the city",
    "headline": "Oxygen and CPAP above 6,000 feet",
    "intro": "Colorado Springs is higher than Denver, with an airport at 6,187 feet. Visitors with lung conditions often feel it on the first day, and residents feel it as they age.",
    "sections": [
      {
        "title": "Pikes Peak is another world",
        "body": "The summit is above 14,000 feet, far beyond what most portable concentrators are rated for. Get your doctor's advice before driving or riding up, and don't rely on a concentrator there."
      },
      {
        "title": "Nights matter most",
        "body": "Oxygen levels often drop during sleep, more so at altitude. If you wake with headaches, ask about an overnight oximetry test instead of guessing at a setting."
      }
    ],
    "question": {
      "q": "Why was I prescribed oxygen only at night?",
      "a": "Breathing slows during sleep, and at this elevation that can be enough to drop your levels. Your doctor can explain your results."
    }
  },
  "omaha-nebraska": {
    "airports": [
      {
        "code": "OMA",
        "name": "Eppley Airfield",
        "elevationFt": 984
      }
    ],
    "power": "OPPD, a public power district",
    "headline": "Oxygen and CPAP for summer storms on the plains",
    "intro": "A storm on July 31, 2024 caused the largest outage in OPPD's history. For Omaha households on oxygen, summer wind has turned out to be as serious as winter ice.",
    "sections": [
      {
        "title": "When it's dark and hot",
        "body": "Outages here often come with heat. Choose a backup location with air conditioning, and leave while your battery is still above half."
      },
      {
        "title": "Cottonwood season",
        "body": "Late spring fluff can cover a filter in days. If your concentrator sits near a window or patio door, check it more often in May and June."
      }
    ],
    "question": {
      "q": "How do I know how long my backup oxygen will last?",
      "a": "Use the run time at your prescribed setting for batteries, or a cylinder chart for tanks. Your concierge specialist can help you read either one."
    }
  },
  "raleigh-north-carolina": {
    "airports": [
      {
        "code": "RDU",
        "name": "Raleigh-Durham International",
        "elevationFt": 435
      }
    ],
    "power": "Duke Energy Progress",
    "headline": "Oxygen and CPAP for pine pollen and patient planning",
    "intro": "Pine pollen turns Raleigh yellow for a few weeks each spring. The grains are large and mostly a nuisance, but they arrive with the oak pollen that really does cause trouble.",
    "sections": [
      {
        "title": "Spring settings",
        "body": "Keep the bedroom closed up, shower before bed and rinse your mask cushion daily. If congestion makes nasal CPAP hard, call your doctor early so you don't stop therapy."
      },
      {
        "title": "The storm that set the standard",
        "body": "The December 2002 ice storm left parts of the Triangle dark for over a week. Pine limbs haven't changed. Prepare for days without power, not an evening."
      }
    ],
    "question": {
      "q": "Can I keep using CPAP with a cold or allergies?",
      "a": "Often yes, and a full face mask can help. Ask your doctor if you have a fever, ear pain or a sinus infection."
    }
  },
  "miami-florida": {
    "airports": [
      {
        "code": "MIA",
        "name": "Miami International",
        "elevationFt": 9
      }
    ],
    "power": "FPL",
    "headline": "Oxygen and CPAP for heat, high-rises and cruises",
    "intro": "In Miami the obvious risk is a hurricane. The one people miss is the elevator: when a high-rise loses power, a twentieth-floor apartment becomes hard to leave with oxygen.",
    "sections": [
      {
        "title": "Living above the tenth floor",
        "body": "Ask building management what the generator runs and for how long. Some power one elevator and the hallways but not your outlets. Decide early whether to stay or go."
      },
      {
        "title": "From PortMiami",
        "body": "This is one of the world's largest cruise ports. Send the oxygen form to your cruise line weeks ahead, and pack equipment in your hand luggage, not the bags you leave with porters."
      }
    ],
    "question": {
      "q": "Does Miami-Dade have help for people who need electricity for medical equipment?",
      "a": "The county runs an Emergency and Evacuation Assistance Program. Register before the season, not when a storm is on the way."
    }
  },
  "oakland-california": {
    "airports": [
      {
        "code": "OAK",
        "name": "Oakland San Francisco Bay",
        "elevationFt": 9
      }
    ],
    "power": "PG&E delivers power; Ava Community Energy supplies most homes",
    "headline": "Oxygen and CPAP from the flats to the hills",
    "intro": "Oakland's hills and flats have different weather, different air and different outage risks. Where you live in the city should shape your setup.",
    "sections": [
      {
        "title": "In the hills",
        "body": "Hill neighborhoods can lose power in planned fire safety shutoffs. Sign up for alerts, ask PG&E about Medical Baseline and charge batteries whenever a warning is posted."
      },
      {
        "title": "In the flats",
        "body": "Homes near the port and Interstate 880 get more diesel exhaust. Put the concentrator on the side of the home away from traffic, and check the filter often."
      }
    ],
    "question": {
      "q": "What is a Public Safety Power Shutoff?",
      "a": "It's when the utility cuts power on purpose because wind could start a wildfire. You may get a warning, but plan for it to last more than a day."
    }
  },
  "minneapolis-minnesota": {
    "airports": [
      {
        "code": "MSP",
        "name": "Minneapolis-St. Paul International",
        "elevationFt": 842
      }
    ],
    "power": "Xcel Energy",
    "headline": "Oxygen and CPAP for deep winter",
    "intro": "Minneapolis can stay below zero for days. No common portable concentrator is meant to run in that, so getting from door to car to door takes a bit of choreography.",
    "sections": [
      {
        "title": "The skyway advantage",
        "body": "Downtown's skyways let you walk between buildings without going outside. Park in a connected ramp, keep the unit under your coat between doors, and warm it up before switching on if it has been in a cold trunk."
      },
      {
        "title": "Condensation when you come in",
        "body": "A cold machine in a warm, humid room collects moisture. Let it reach room temperature in its bag first. The same goes for a CPAP that traveled in the car."
      }
    ],
    "question": {
      "q": "Can I use my concentrator below freezing?",
      "a": "Many are rated only down to 41°F. Ask your doctor about cylinders for longer outdoor time in winter."
    }
  },
  "tulsa-oklahoma": {
    "airports": [
      {
        "code": "TUL",
        "name": "Tulsa International",
        "elevationFt": 678
      }
    ],
    "power": "PSO",
    "headline": "Oxygen and CPAP for summer outages",
    "intro": "Over Father's Day weekend in 2023, storms with winds near 100 mph left much of Tulsa without power for days in high heat. It wasn't a tornado, and it still upended life for people on home oxygen.",
    "sections": [
      {
        "title": "Learn from 2023",
        "body": "The trouble was less the first night than the fourth. Backup batteries need somewhere to recharge, so line up a car adapter, a friend across town and a charged power bank for your phone."
      },
      {
        "title": "Allergy months",
        "body": "Ragweed peaks in early fall here. Swap CPAP filters at the start of the season, and keep a mask style that works when your nose doesn't."
      }
    ],
    "question": {
      "q": "Can I charge a concentrator battery in my car?",
      "a": "Many models allow it with the right adapter. Run the engine outdoors only, never in a garage, because of carbon monoxide."
    }
  },
  "cleveland-ohio": {
    "airports": [
      {
        "code": "CLE",
        "name": "Cleveland Hopkins International",
        "elevationFt": 800
      }
    ],
    "power": "The Illuminating Company or Cleveland Public Power, depending on your address",
    "headline": "Oxygen and CPAP for lake effect winters",
    "intro": "Lake effect snow can bury the east side while the west side stays clear. If you live in the snowbelt, treat every November forecast as a reason to check your supplies.",
    "sections": [
      {
        "title": "Keep two weeks on the shelf",
        "body": "Cannulas, tubing, filters and distilled water are cheap to store and annoying to run out of when the roads are bad. Reorder when you open the last pack, not when you finish it."
      },
      {
        "title": "Two power companies",
        "body": "Cleveland Public Power and The Illuminating Company both serve city addresses. Storms in August 2024 caused very long outages in the area, so know which number is yours."
      }
    ],
    "question": {
      "q": "How often should I replace a nasal cannula?",
      "a": "Every two to four weeks is common, and sooner if it's stiff, discolored or after an illness. Follow your doctor's or supplier's guidance."
    }
  },
  "wichita-kansas": {
    "airports": [
      {
        "code": "ICT",
        "name": "Wichita Dwight D. Eisenhower National",
        "elevationFt": 1333
      }
    ],
    "power": "Evergy",
    "headline": "Oxygen and CPAP for wind, dust and aviation workers",
    "intro": "Wichita builds airplanes, and many of its people fly them or fly in them. If your job depends on a medical certificate, treating sleep apnea and keeping the usage records is part of staying at work.",
    "sections": [
      {
        "title": "Records that matter",
        "body": "Modern CPAP machines log your hours. Learn how to export a report before you need one, and take the data card or app login to your appointment."
      },
      {
        "title": "Kansas wind",
        "body": "Spring dust and harvest season fill filters quickly. Place the concentrator away from exterior doors and check it after a windy day."
      }
    ],
    "question": {
      "q": "Can a pilot use CPAP?",
      "a": "The FAA has a process for pilots with treated sleep apnea, and it looks at usage data. Talk to an aviation medical examiner about your case."
    }
  },
  "arlington-texas": {
    "airports": [
      {
        "code": "DFW",
        "name": "Dallas Fort Worth International",
        "elevationFt": 606
      },
      {
        "code": "DAL",
        "name": "Dallas Love Field",
        "elevationFt": 487
      }
    ],
    "power": "Oncor runs the lines; your retail provider sends the bill",
    "headline": "Oxygen and CPAP for stadium and theme park days",
    "intro": "Arlington is built around big days out, with two pro stadiums and a major theme park. Texas heat and long lines make those days harder on oxygen users than the walking distance suggests.",
    "sections": [
      {
        "title": "Ask about access first",
        "body": "Theme parks and stadiums have guest services teams for medical needs. Ask about shorter waits, places to cool down and where you can charge, then plan the day around air conditioning."
      },
      {
        "title": "No citywide bus network",
        "body": "Arlington relies on on-demand rides more than fixed routes. Allow battery time for the wait as well as the trip, and tell the driver you're traveling with medical equipment."
      }
    ],
    "question": {
      "q": "Can I wear a portable concentrator on theme park rides?",
      "a": "Often not on faster rides. Check the park's accessibility guide, and don't go without oxygen for a ride unless your doctor says that's fine."
    }
  },
  "new-orleans-louisiana": {
    "airports": [
      {
        "code": "MSY",
        "name": "Louis Armstrong New Orleans International",
        "elevationFt": 3
      }
    ],
    "power": "Entergy New Orleans",
    "headline": "Oxygen and CPAP for hurricane season",
    "intro": "After Hurricane Ida in August 2021, most of New Orleans had no power for days in late-summer heat. If you rely on oxygen here, leaving early is often a medical decision.",
    "sections": [
      {
        "title": "Decide before the storm has a name",
        "body": "Write down who drives, where you'll go and how many hours of oxygen the trip needs, assuming traffic doubles it. Call ahead to confirm that your destination has power and space for a concentrator."
      },
      {
        "title": "Humidity all year",
        "body": "Damp air grows mold in anything left wet. Empty and dry the CPAP chamber every morning, and store spare tubing sealed and dry."
      }
    ],
    "question": {
      "q": "What should be in an oxygen evacuation bag?",
      "a": "Your prescription, charger, car adapter, spare cannulas, batteries, the manual, a medication list and phone numbers for your doctor and supplier."
    }
  },
  "bakersfield-california": {
    "airports": [
      {
        "code": "BFL",
        "name": "Meadows Field",
        "elevationFt": 510
      }
    ],
    "power": "PG&E for most of the city",
    "headline": "Oxygen and CPAP for valley dust and heat",
    "intro": "Bakersfield combines three things that wear on lungs and machines: summer heat, farm and oilfield dust, and winter air that sits still in the valley for weeks.",
    "sections": [
      {
        "title": "Know about Valley fever",
        "body": "The fungus behind it lives in local soil and spreads in dust. A concentrator filter isn't protection. Stay indoors when it's windy and ask your doctor about a cough that won't go away."
      },
      {
        "title": "Over the Tehachapis or the Grapevine",
        "body": "Both mountain routes south and east climb past 4,000 feet. It's a short time at height, but if you run low at home, ask whether you should turn up your oxygen for the pass."
      }
    ],
    "question": {
      "q": "Do Bakersfield dust storms damage concentrators?",
      "a": "Fine dust clogs filters and shortens a machine's life. Keep doors shut in high wind and clean or replace filters straight after."
    }
  },
  "tampa-florida": {
    "airports": [
      {
        "code": "TPA",
        "name": "Tampa International",
        "elevationFt": 26
      }
    ],
    "power": "Tampa Electric (TECO)",
    "headline": "Oxygen and CPAP for storm surge country",
    "intro": "Hurricanes Helene and Milton arrived within two weeks of each other in the fall of 2024. Tampa Bay households learned that one backup plan may have to work twice, with little time to restock.",
    "sections": [
      {
        "title": "Refill as soon as it passes",
        "body": "Recharge batteries, replace used cylinders and reorder cannulas right after a storm. Don't wait for the season to end."
      },
      {
        "title": "Lightning every afternoon",
        "body": "Summer storms bring frequent lightning and short power cuts. A surge protector approved by your equipment's manual is a small cost next to a concentrator's circuit board."
      }
    ],
    "question": {
      "q": "Should I plug a concentrator into a surge protector?",
      "a": "Some manuals require a direct wall outlet and warn against power strips. Check yours, or ask an electrician about whole-home surge protection."
    }
  },
  "honolulu-hawaii": {
    "airports": [
      {
        "code": "HNL",
        "name": "Daniel K. Inouye International",
        "elevationFt": 14
      }
    ],
    "power": "Hawaiian Electric",
    "headline": "Oxygen and CPAP for long flights over water",
    "intro": "Every trip off Oahu is a flight. Reaching the West Coast takes roughly five to six hours, so Honolulu residents need more battery than almost any other American traveler.",
    "sections": [
      {
        "title": "The one and a half times rule",
        "body": "Airlines can require batteries for 150 percent of the flight. For a six-hour trip that's nine hours at your setting, which usually means an extended battery plus a spare."
      },
      {
        "title": "Volcanic haze and salt",
        "body": "Vog can drift up from the Big Island when the trade winds stop. Keep windows shut on hazy days, and wipe salt film off cases and plugs regularly."
      }
    ],
    "question": {
      "q": "Do you really deliver to Honolulu?",
      "a": "Yes. We ship to all 50 states, Hawaii included. Your concierge specialist will confirm the delivery date once your prescription is verified."
    }
  },
  "aurora-colorado": {
    "airports": [
      {
        "code": "DEN",
        "name": "Denver International",
        "elevationFt": 5434
      }
    ],
    "power": "Xcel Energy",
    "headline": "Oxygen and CPAP on the high plains",
    "intro": "Aurora spreads east from Denver onto open plains at more than 5,400 feet in many neighborhoods. You're a little higher than the mile-high marker, and hail and wind are a bigger part of life.",
    "sections": [
      {
        "title": "Set for your address",
        "body": "If your oxygen test was done at a clinic lower down or in another state, tell your doctor. A small drop in pressure matters most when you're walking or asleep."
      },
      {
        "title": "Closest to the airport",
        "body": "Denver International is next door, which is handy until security lines run long. Charge at home, and use the airport's outlets to top up, not to start."
      }
    ],
    "question": {
      "q": "Will the airplane cabin feel higher than Aurora?",
      "a": "Cabins are usually kept at the equivalent of 8,000 feet or lower, so it can be a step up. Ask your doctor about an in-flight setting."
    }
  },
  "anaheim-california": {
    "airports": [
      {
        "code": "SNA",
        "name": "John Wayne (Orange County)",
        "elevationFt": 56
      }
    ],
    "power": "Anaheim Public Utilities, owned by the city",
    "headline": "Oxygen and CPAP for resort visits and city living",
    "intro": "Many people looking for oxygen in Anaheim are visiting, not living here. A family trip can go wrong fast if a concentrator fails or a CPAP power supply is left at home.",
    "sections": [
      {
        "title": "For visitors",
        "body": "Order before you travel, not after you land, because a prescription has to be verified first. Send it to an address where someone can sign, and label it with your hotel booking name."
      },
      {
        "title": "For residents",
        "body": "Anaheim runs its own electric utility, unlike most of Orange County. Ask it, and not Edison, about programs for medical equipment."
      }
    ],
    "question": {
      "q": "Can I rent oxygen for a trip to Anaheim?",
      "a": "We offer concentrator rentals by the week and month. Contact concierge with your dates and prescription as early as you can."
    }
  },
  "santa-ana-california": {
    "airports": [
      {
        "code": "SNA",
        "name": "John Wayne (Orange County)",
        "elevationFt": 56
      }
    ],
    "power": "Southern California Edison",
    "headline": "Oxygen and CPAP for full households",
    "intro": "Santa Ana has larger households than most of the state. When several people share a bedroom or living room, noise, tubing and safety affect everyone, not just the patient.",
    "sections": [
      {
        "title": "Sharing the room",
        "body": "Run tubing along the wall, not across the floor where children play. Choose a quieter model for shared bedrooms, and teach everyone where the alarm silence button is."
      },
      {
        "title": "Santa Ana winds",
        "body": "The famous dry winds arrive in fall and winter. Expect drier nights, more dust and possible fire safety outages, so check your filter and batteries when a wind warning is posted."
      }
    ],
    "question": {
      "q": "Is it safe to have children around home oxygen?",
      "a": "Yes with rules. No toys on the machine, no flames, candles or smoking in the home, and secure any cylinder upright."
    }
  },
  "st--louis-missouri": {
    "airports": [
      {
        "code": "STL",
        "name": "St. Louis Lambert International",
        "elevationFt": 617
      }
    ],
    "power": "Ameren Missouri",
    "headline": "Oxygen and CPAP for brick homes and big swings",
    "intro": "St. Louis can go from freezing to seventy degrees and back within a week. Old brick homes hold on to each change, so bedrooms rarely match the thermostat.",
    "sections": [
      {
        "title": "Match humidity to the room",
        "body": "Put a cheap thermometer by the bed. A cool bedroom needs a warmer hose or less moisture, and a hot upstairs may need neither. Adjust by the room, not by the season."
      },
      {
        "title": "After the 2025 tornado",
        "body": "The tornado of May 16, 2025 damaged thousands of buildings in the city. Keep a printed copy of your prescription and serial numbers away from home in case you need to replace equipment."
      }
    ],
    "question": {
      "q": "What do I need to replace equipment lost in a disaster?",
      "a": "A valid prescription for prescription devices, plus the model and settings. Photograph the labels now and save them online."
    }
  },
  "riverside-california": {
    "airports": [
      {
        "code": "ONT",
        "name": "Ontario International",
        "elevationFt": 944
      }
    ],
    "power": "Riverside Public Utilities, owned by the city",
    "headline": "Oxygen and CPAP for Inland Empire smog",
    "intro": "Smog from the coast blows inland and piles up against the mountains, which is why Riverside's summer ozone is among the worst in the country. Mornings are usually the better time to be out.",
    "sections": [
      {
        "title": "Plan by the air quality index",
        "body": "Ozone builds through the afternoon. Schedule walks and appointments early, and remember that filters don't remove ozone, so indoor time matters more than equipment."
      },
      {
        "title": "Easier flying from Ontario",
        "body": "Ontario airport is closer and calmer than LAX. Shorter lines mean less time standing and less battery used before takeoff."
      }
    ],
    "question": {
      "q": "Does ozone affect people on oxygen?",
      "a": "Ozone irritates the airways, and people with COPD or asthma tend to feel it more. Follow your action plan and call your doctor if symptoms increase."
    }
  },
  "corpus-christi-texas": {
    "airports": [
      {
        "code": "CRP",
        "name": "Corpus Christi International",
        "elevationFt": 46
      }
    ],
    "power": "AEP Texas runs the lines; your retail provider sends the bill",
    "headline": "Oxygen and CPAP for Gulf wind and salt",
    "intro": "Corpus Christi is one of the windiest cities in the country, and the wind comes off salt water. Metal contacts, fans and filters age faster here than they do inland.",
    "sections": [
      {
        "title": "Protect the electronics",
        "body": "Keep equipment indoors and away from open bay-side windows. Look at battery contacts and power plugs monthly for a white or green film, and ask before cleaning them."
      },
      {
        "title": "Harvey's lesson",
        "body": "Hurricane Harvey came ashore just up the coast near Rockport in 2017. A small shift would have changed everything here, so treat each season as if it were your turn."
      }
    ],
    "question": {
      "q": "How does Texas help people with medical needs evacuate?",
      "a": "The state keeps an emergency assistance registry through 2-1-1 Texas. Registering helps planners but doesn't guarantee a ride, so have your own plan too."
    }
  },
  "lexington-fayette-kentucky": {
    "airports": [
      {
        "code": "LEX",
        "name": "Blue Grass",
        "elevationFt": 980
      }
    ],
    "power": "Kentucky Utilities",
    "headline": "Oxygen and CPAP for horse country",
    "intro": "Life around Lexington's barns means hay, dander and dust, all things that bother lungs and clog filters. Oxygen users who still work with horses need a clear routine.",
    "sections": [
      {
        "title": "In and out of the barn",
        "body": "Leave the home concentrator at the house. Take a portable for short visits, keep it off the straw and never use oxygen near hay with any flame or smoking around. Clean the filter when you're back."
      },
      {
        "title": "Limestone water",
        "body": "The Bluegrass sits on limestone, and local water carries minerals from it. Use distilled water in humidifiers."
      }
    ],
    "question": {
      "q": "Is hay dust bad for a concentrator?",
      "a": "Yes, fine dust blocks airflow and makes the machine run hot. Limit its time in the barn and check the filter after each visit."
    },
    "name": "Lexington"
  },
  "pittsburgh-pennsylvania": {
    "airports": [
      {
        "code": "PIT",
        "name": "Pittsburgh International",
        "elevationFt": 1203
      }
    ],
    "power": "Duquesne Light",
    "headline": "Oxygen and CPAP for hills, steps and river air",
    "intro": "Pittsburgh has hundreds of public stairways, and plenty of homes sit a full flight above the street. A portable that feels light in the shop can feel heavy by the third landing.",
    "sections": [
      {
        "title": "Steps to the front door",
        "body": "Consider a backpack carrier to keep both hands free for the railing. Rest before you're breathless, and ask your doctor for a stair-specific setting if your levels drop."
      },
      {
        "title": "Still-air mornings",
        "body": "Cool mornings can trap pollution in the river valleys. Check the local air quality forecast before opening windows, and have a purifier in the bedroom."
      }
    ],
    "question": {
      "q": "What size cylinder or concentrator is easiest on stairs?",
      "a": "The lightest one that meets your prescription. Units under 3 pounds exist, but check that the top setting is enough when you're climbing."
    }
  },
  "anchorage-alaska": {
    "airports": [
      {
        "code": "ANC",
        "name": "Ted Stevens Anchorage International",
        "elevationFt": 151
      }
    ],
    "power": "Chugach Electric Association",
    "headline": "Oxygen and CPAP for Alaska distances",
    "intro": "In Anchorage, help can be close while family is a flight away. Many patients here also travel to and from villages with limited power and no nearby supplier.",
    "sections": [
      {
        "title": "Traveling to a village",
        "body": "Small planes have their own rules about oxygen, weight and batteries. Call the carrier directly, take double the supplies you think you need and ask about power at the other end."
      },
      {
        "title": "Cold and earthquakes",
        "body": "Secure cylinders and heavy machines so they can't topple; the November 2018 earthquake was a reminder. Keep the portable indoors, since a cold car will drop it below its working range."
      }
    ],
    "question": {
      "q": "How quickly can you ship to Anchorage?",
      "a": "Orders ship within 24 hours of prescription verification, with next-business-day delivery that includes Alaska. For addresses beyond Anchorage, ask concierge to confirm."
    }
  },
  "stockton-california": {
    "airports": [
      {
        "code": "SMF",
        "name": "Sacramento International",
        "elevationFt": 27
      },
      {
        "code": "OAK",
        "name": "Oakland San Francisco Bay",
        "elevationFt": 9
      }
    ],
    "power": "PG&E delivers the power",
    "headline": "Oxygen and CPAP for Delta fog and valley smoke",
    "intro": "Stockton gets thick tule fog in winter and wildfire smoke in summer. In both, the air sits still, and anyone with lung disease feels it before the forecast mentions it.",
    "sections": [
      {
        "title": "A clean air bedroom",
        "body": "Choose one room, seal the gaps, run a purifier and sleep there with your concentrator. It costs less than treating the whole house, and it covers eight hours of breathing."
      },
      {
        "title": "Getting to flights",
        "body": "Most trips start with a drive to Sacramento or Oakland. Use the car adapter on the way so you arrive with a full battery."
      }
    ],
    "question": {
      "q": "Are wood fires a problem with home oxygen?",
      "a": "Yes, twice over. Oxygen near flame is a fire hazard, and wood smoke irritates lungs. Don't use a fireplace in a home with oxygen in use."
    }
  },
  "cincinnati-ohio": {
    "airports": [
      {
        "code": "CVG",
        "name": "Cincinnati/Northern Kentucky International",
        "elevationFt": 896
      }
    ],
    "power": "Duke Energy Ohio",
    "headline": "Oxygen and CPAP for a hilly river city",
    "intro": "Cincinnati's airport is actually in Kentucky, its neighborhoods sit on steep hills and its river valley holds humidity and pollen. All three affect the choice between a lighter machine and a stronger one.",
    "sections": [
      {
        "title": "Lighter or stronger",
        "body": "List your hardest regular task, whether that's the hill to the bus or the steps at church. Buy for that. A stronger 5 pound unit you'll use beats a light one that can't keep up."
      },
      {
        "title": "Inland wind",
        "body": "The leftover winds of Hurricane Ike in September 2008 caused record outages here under blue skies. Backup is worth having even without a storm warning."
      }
    ],
    "question": {
      "q": "What's the difference between pulse and continuous flow?",
      "a": "Pulse sends a puff as you breathe in, so machines can be smaller. Continuous flow never stops and is often needed for sleep. Your prescription says which one you need."
    }
  },
  "st--paul-minnesota": {
    "airports": [
      {
        "code": "MSP",
        "name": "Minneapolis-St. Paul International",
        "elevationFt": 842
      }
    ],
    "power": "Xcel Energy",
    "headline": "Oxygen and CPAP for older homes in a cold city",
    "intro": "St. Paul's older houses have character, drafts and bedrooms far from the thermostat. CPAP users here often wake to a wet mask in January and blame the machine.",
    "sections": [
      {
        "title": "Fixing a cold bedroom",
        "body": "Run the hose under the blankets, use a heated tube and place the machine lower than your pillow. If the room falls below about 60°F, turn down humidity as well."
      },
      {
        "title": "Radiators and oxygen",
        "body": "Keep the concentrator and tubing off radiators, and away from gas space heaters. Heat softens tubing and the machine needs cool air to work well."
      }
    ],
    "question": {
      "q": "Can I put my CPAP on the floor?",
      "a": "Lower than the bed is good, but the floor collects dust. A low nightstand or a small stand is better."
    }
  },
  "toledo-ohio": {
    "airports": [
      {
        "code": "TOL",
        "name": "Toledo Express",
        "elevationFt": 684
      },
      {
        "code": "DTW",
        "name": "Detroit Metropolitan",
        "elevationFt": 645
      }
    ],
    "power": "Toledo Edison",
    "headline": "Oxygen and CPAP for flat land and lake weather",
    "intro": "Toledo travelers often drive to Detroit for a flight, about an hour up the road. That extra leg is easy to forget when you're counting batteries.",
    "sections": [
      {
        "title": "Count the whole trip",
        "body": "Home to Detroit, check-in, flight, connection and the ride at the far end can easily double the flight time. Use the car adapter on the drive and keep every battery for the terminal."
      },
      {
        "title": "Shift work and sleep",
        "body": "Auto and glass plants keep many people here on rotating shifts. Use CPAP for whatever hours you sleep, and tell your doctor if a shift change wrecks your numbers."
      }
    ],
    "question": {
      "q": "Do CPAP hours count if I sleep during the day?",
      "a": "Yes. The machine records use at any time, and your body benefits either way. Use it for naps too."
    }
  },
  "greensboro-north-carolina": {
    "airports": [
      {
        "code": "GSO",
        "name": "Piedmont Triad International",
        "elevationFt": 926
      }
    ],
    "power": "Duke Energy",
    "headline": "Oxygen and CPAP for an easy airport and a wooded city",
    "intro": "Greensboro has a small, walkable airport between the Triad's cities. For someone on oxygen, that can be worth a connection through a bigger hub.",
    "sections": [
      {
        "title": "Make the connection work",
        "body": "The catch is the layover. Ask for at least 90 minutes, request a wheelchair at the hub and find an outlet near your next gate."
      },
      {
        "title": "Trees and ice",
        "body": "Freezing rain is this area's signature winter problem. Charge everything when it's forecast, and park the car where a limb won't land on it, since it's also your charger."
      }
    ],
    "question": {
      "q": "Are short layovers a problem with oxygen?",
      "a": "They can be. Rushing raises your oxygen need just when your battery is lowest. Book a longer connection."
    }
  },
  "newark-new-jersey": {
    "airports": [
      {
        "code": "EWR",
        "name": "Newark Liberty International",
        "elevationFt": 18
      }
    ],
    "power": "PSE&G",
    "headline": "Oxygen and CPAP beside a global airport",
    "intro": "Newark Liberty sends travelers from this city around the world, and long international flights need far more planning than a hop to Florida.",
    "sections": [
      {
        "title": "Flying overseas",
        "body": "Foreign airlines set their own rules on concentrators, so get written approval. Check the voltage and plug at your destination, and carry the prescription in your hand luggage."
      },
      {
        "title": "Air near the port",
        "body": "Trucks, planes and highways all add to local pollution, and asthma is common here. Keep windows on the traffic side shut and look after filters."
      }
    ],
    "question": {
      "q": "Will my CPAP or concentrator work overseas?",
      "a": "Many power supplies accept 100 to 240 volts and only need a plug adapter. Check the label on yours, as some home concentrators don't."
    }
  },
  "plano-texas": {
    "airports": [
      {
        "code": "DAL",
        "name": "Dallas Love Field",
        "elevationFt": 487
      },
      {
        "code": "DFW",
        "name": "Dallas Fort Worth International",
        "elevationFt": 606
      }
    ],
    "power": "Oncor for most homes, with a retail provider sending the bill; CoServ serves some",
    "headline": "CPAP and oxygen for business travelers",
    "intro": "Plano is full of corporate headquarters, and with them people who sleep in hotels several nights a month. A CPAP that stays home because it's a hassle to pack isn't treating anything.",
    "sections": [
      {
        "title": "Building a travel kit",
        "body": "Keep a second hose, mask and power cord packed permanently so you never strip the bedroom setup. A small travel CPAP makes sense if you're away more than a few nights a month."
      },
      {
        "title": "Hail and hot attics",
        "body": "Spring hail is routine in Collin County, and summer attics get dangerously hot. Never store batteries, spare machines or cylinders up there."
      }
    ],
    "question": {
      "q": "Does a CPAP count as a carry-on?",
      "a": "On US airlines, medical devices such as CPAP machines generally don't count toward your bag limit. Keep it in its own bag, separate from other items."
    }
  },
  "henderson-nevada": {
    "airports": [
      {
        "code": "LAS",
        "name": "Harry Reid International",
        "elevationFt": 2183
      }
    ],
    "power": "NV Energy",
    "headline": "Oxygen and CPAP for desert retirement",
    "intro": "Many people come to Henderson to retire, often from places with wetter air and cooler summers. It takes a season to learn what the desert does to noses, batteries and tubing.",
    "sections": [
      {
        "title": "Your first summer",
        "body": "Dry heat hides how hot it is. Keep equipment inside, run errands before ten and drink plenty unless your doctor limits fluids. Replace tubing when it feels stiff, which happens sooner here."
      },
      {
        "title": "Up to Mount Charleston",
        "body": "The village is above 7,000 feet, while Henderson is around 2,000. Going up for cool air is lovely, but ask your doctor about oxygen at that height first."
      }
    ],
    "question": {
      "q": "Do I need a new prescription after moving to Nevada?",
      "a": "A valid prescription from your doctor may still work, but you'll want a local doctor for testing and renewals. Concierge can tell you what we need on file."
    }
  },
  "lincoln-nebraska": {
    "airports": [
      {
        "code": "LNK",
        "name": "Lincoln",
        "elevationFt": 1219
      }
    ],
    "power": "Lincoln Electric System, owned by the city",
    "headline": "Oxygen and CPAP for game days and prairie winters",
    "intro": "On fall Saturdays, Memorial Stadium holds more people than most Nebraska cities. If you use oxygen, seats, stairs and the walk from parking all need a little advance thought.",
    "sections": [
      {
        "title": "Saturday planning",
        "body": "Request accessible seating early, bring twice the battery you expect to use and carry a cannula spare. In late November, treat it as a cold weather outing and keep the unit under a blanket with vents clear."
      },
      {
        "title": "Prairie cold and static",
        "body": "Very dry winter air causes static shocks, which can upset electronics. Touch a metal lamp before handling your machine and add some humidity to the room."
      }
    ],
    "question": {
      "q": "Can static electricity harm my machine?",
      "a": "A shock can occasionally cause a fault or reset. Raising room humidity to a comfortable level helps, and avoids dry noses too."
    }
  },
  "buffalo-new-york": {
    "airports": [
      {
        "code": "BUF",
        "name": "Buffalo Niagara International",
        "elevationFt": 727
      }
    ],
    "power": "National Grid",
    "headline": "Oxygen and CPAP for blizzards",
    "intro": "The December 2022 blizzard trapped people in their homes for days, and emergency crews couldn't reach many of them. In Buffalo, being able to manage alone for a few days is part of using oxygen safely.",
    "sections": [
      {
        "title": "Three days on your own",
        "body": "Ask your doctor what backup covers 72 hours at your setting. Keep it full from November to April, with food, medicine and a charged phone, and don't count on a refill once a travel ban starts."
      },
      {
        "title": "Keep vents clear",
        "body": "Snow can block furnace and dryer vents and let carbon monoxide build up. Use battery alarms, and remember a concentrator does nothing to protect you from it."
      }
    ],
    "question": {
      "q": "What if I run low on oxygen in a blizzard?",
      "a": "Call 911 early, before you're in distress, and say you depend on oxygen. Also tell a neighbor. Ask your doctor now what to do if you have to stretch your supply."
    }
  },
  "jersey-city-new-jersey": {
    "airports": [
      {
        "code": "EWR",
        "name": "Newark Liberty International",
        "elevationFt": 18
      }
    ],
    "power": "PSE&G",
    "headline": "Oxygen and CPAP for high-rise commuters",
    "intro": "Jersey City life runs on elevators, the PATH train and small apartments with a view. That suits a light portable for the commute and a quiet machine for the night.",
    "sections": [
      {
        "title": "Commuting with a concentrator",
        "body": "Not every PATH station is accessible, so check the map for elevators. Travel outside rush hour if you can, and wear the unit on your front in a crowd so the vents stay clear."
      },
      {
        "title": "Cruises from next door",
        "body": "Cape Liberty in Bayonne is minutes away. You can bring your own concentrator to most lines without flying anywhere, provided you've sent the medical form."
      }
    ],
    "question": {
      "q": "Is it rude or risky to use oxygen on a crowded train?",
      "a": "It's neither. Keep the vents uncovered, stay away from anyone smoking or vaping on the platform, and sit when you can."
    }
  },
  "chula-vista-california": {
    "airports": [
      {
        "code": "SAN",
        "name": "San Diego International",
        "elevationFt": 17
      }
    ],
    "power": "SDG&E",
    "headline": "Oxygen and CPAP for families on both sides of the border",
    "intro": "Some Chula Vista residents regularly cross into Tijuana for family, dentists or dinner. Doing that with oxygen is possible, but the return line can take longer than the visit.",
    "sections": [
      {
        "title": "Crossing with a concentrator",
        "body": "Bring your prescription, a car adapter and enough battery for a wait of several hours. Travelers with medical needs can ask about priority options before they go."
      },
      {
        "title": "East side heat",
        "body": "Otay Ranch and Eastlake can be much hotter than the bayfront. Keep equipment out of the garage and off west-facing windowsills."
      }
    ],
    "question": {
      "q": "Can I take my concentrator into Mexico?",
      "a": "People commonly travel with personal medical devices. Carry proof it's yours and prescribed, and check current customs rules before you cross."
    }
  },
  "fort-wayne-indiana": {
    "airports": [
      {
        "code": "FWA",
        "name": "Fort Wayne International",
        "elevationFt": 814
      }
    ],
    "power": "Indiana Michigan Power",
    "headline": "Oxygen and CPAP for wind storms and small-city ease",
    "intro": "A line of storms in June 2022 brought a gust of 98 mph at Fort Wayne's airport. Before that, many people here hadn't given backup oxygen much thought.",
    "sections": [
      {
        "title": "Make it boring",
        "body": "On the first of each month, run the portable for ten minutes on battery, check the gauge on any cylinder and put it all back. A backup you've tested is the only kind worth having."
      },
      {
        "title": "Short airport walks",
        "body": "Fort Wayne's terminal is small, with quick security. The hard part is the connection, so spend your energy and battery there."
      }
    ],
    "question": {
      "q": "How often should I test my backup oxygen?",
      "a": "Monthly is a sensible habit, plus whenever severe weather is forecast. Check the battery's age too, since run time falls as it gets older."
    }
  },
  "orlando-florida": {
    "airports": [
      {
        "code": "MCO",
        "name": "Orlando International",
        "elevationFt": 96
      }
    ],
    "power": "Orlando Utilities Commission, owned by the city; Duke Energy serves some addresses",
    "headline": "Oxygen and CPAP for theme parks and visitors",
    "intro": "Orlando hosts more visitors than almost anywhere in the country, and many arrive with lung conditions, hot-weather plans and one small battery. A park day here can be ten hours long.",
    "sections": [
      {
        "title": "A ten-hour day",
        "body": "Bring two batteries as a minimum and find out where you can charge at lunch. A wheelchair or scooter cuts your oxygen use as well as tired legs. Take the hottest hours indoors."
      },
      {
        "title": "For people who live here",
        "body": "Inland doesn't mean safe from hurricanes, as Charley showed in 2004. Summer lightning also causes frequent short outages, so keep the portable charged from May onward."
      }
    ],
    "question": {
      "q": "Can I have oxygen delivered to a vacation rental?",
      "a": "Yes, if someone can sign for it. Order early so your prescription is verified before you travel, and give concierge your check-in date."
    }
  },
  "st--petersburg-florida": {
    "airports": [
      {
        "code": "PIE",
        "name": "St. Pete-Clearwater International",
        "elevationFt": 11
      },
      {
        "code": "TPA",
        "name": "Tampa International",
        "elevationFt": 26
      }
    ],
    "power": "Duke Energy Florida",
    "headline": "Oxygen and CPAP on a low-lying peninsula",
    "intro": "St. Petersburg has water on three sides and only a few ways out. In 2024, Hurricane Helene's surge flooded homes, and Milton followed less than two weeks later.",
    "sections": [
      {
        "title": "Leave ahead of the bridges",
        "body": "Bridges close when winds get high. If you're on oxygen, go at the first order for your zone, with your concentrator running from the car adapter."
      },
      {
        "title": "After the flood",
        "body": "Don't switch on any machine that has been wet, even if it looks dry. Floodwater and salt get into the electronics. Replace it, and throw out tubing and masks that touched the water."
      }
    ],
    "question": {
      "q": "Can a flooded concentrator be repaired?",
      "a": "Assume it isn't safe to use. Contact the manufacturer, take photos for your insurance claim and use your backup in the meantime."
    }
  },
  "chandler-arizona": {
    "airports": [
      {
        "code": "PHX",
        "name": "Phoenix Sky Harbor International",
        "elevationFt": 1135
      }
    ],
    "power": "SRP or APS, depending on your address",
    "headline": "CPAP and oxygen for tech shifts and desert nights",
    "intro": "Chandler's chip plants run around the clock, and twelve-hour shifts don't leave much time for sleep. If you have apnea, the hours you do get need to count.",
    "sections": [
      {
        "title": "Sleeping while it's 112 outside",
        "body": "Daytime sleepers face the hottest part of the day. Darken the room, cool it early and use heated humidity, since air conditioning dries out already dry air."
      },
      {
        "title": "Backyard pools",
        "body": "Many homes have one. Portable concentrators aren't waterproof, so keep yours well back from the edge and ask your doctor before swimming with a long cannula."
      }
    ],
    "question": {
      "q": "Can I get a portable concentrator wet?",
      "a": "No. Light splashes may be tolerated by some cases, but water can ruin it and create a shock risk. Use a cover if it rains, and keep the vents open."
    }
  },
  "laredo-texas": {
    "airports": [
      {
        "code": "LRD",
        "name": "Laredo International",
        "elevationFt": 508
      }
    ],
    "power": "AEP Texas runs the lines; your retail provider sends the bill",
    "headline": "Oxygen and CPAP for border heat",
    "intro": "Laredo is among the hottest cities in Texas, with triple digits from spring into fall. It's also a long drive to a bigger medical center, so most care trips are road trips.",
    "sections": [
      {
        "title": "The drive to San Antonio",
        "body": "It's about two and a half hours on Interstate 35, with long gaps between stops. Leave with a full battery, use the car adapter and carry a cylinder or spare battery in the cooled cabin."
      },
      {
        "title": "Help in your language",
        "body": "Ask your doctor for written instructions in the language your caregiver reads best. Settings and alarm steps are the parts people most often get wrong."
      }
    ],
    "question": {
      "q": "Can I leave oxygen cylinders in the car in Laredo?",
      "a": "Don't. Heat raises the pressure inside. Take them with you, secure them upright while driving and leave a window slightly open."
    }
  },
  "norfolk-virginia": {
    "airports": [
      {
        "code": "ORF",
        "name": "Norfolk International",
        "elevationFt": 26
      }
    ],
    "power": "Dominion Energy",
    "headline": "Oxygen and CPAP for navy families and high tides",
    "intro": "Norfolk floods on sunny days now, when a high tide pushes up through the storm drains. That can block a street for hours, with no storm in the forecast.",
    "sections": [
      {
        "title": "Check the tide as well as the weather",
        "body": "Move appointments and deliveries away from predicted high tides if your street floods. Keep the concentrator, spare batteries and outlets you rely on above the first step."
      },
      {
        "title": "Moving on orders",
        "body": "Military families relocate often. Hand-carry CPAP and oxygen equipment instead of packing it with household goods, and get copies of sleep study results before you leave."
      }
    ],
    "question": {
      "q": "Should I ship my CPAP with the movers?",
      "a": "No. Carry it with you. You'll need it the first night, and household goods can take weeks."
    }
  },
  "durham-north-carolina": {
    "airports": [
      {
        "code": "RDU",
        "name": "Raleigh-Durham International",
        "elevationFt": 435
      }
    ],
    "power": "Duke Energy",
    "headline": "Oxygen and CPAP for patients at research hospitals",
    "intro": "People come to Durham from across the region for specialist lung and sleep care. Many go home with a new prescription and a lot of unfamiliar words.",
    "sections": [
      {
        "title": "Reading your prescription",
        "body": "Look for four things: the flow or pressure, the type of delivery, when to use it and how long it's valid. If \"pulse\" or \"continuous\" isn't written, ask before you leave the clinic."
      },
      {
        "title": "For out-of-town patients",
        "body": "If you're staying nearby during treatment, a weekly or monthly rental may cost less than buying. Ask concierge to compare both for your length of stay."
      }
    ],
    "question": {
      "q": "What should an oxygen prescription include?",
      "a": "Usually the flow rate, whether it's pulse or continuous, when to use it, the diagnosis and a doctor's signature. We'll tell you if anything is missing."
    }
  },
  "madison-wisconsin": {
    "airports": [
      {
        "code": "MSN",
        "name": "Dane County Regional",
        "elevationFt": 887
      }
    ],
    "power": "Madison Gas and Electric",
    "headline": "Oxygen and CPAP for an outdoor city with real winters",
    "intro": "Madison people bike, paddle and ski, and don't care to stop because of a cannula. The aim here is equipment that supports being outside for as much of the year as is sensible.",
    "sections": [
      {
        "title": "On the lake path",
        "body": "Attach a portable to your body, not to the bike's rack, where vibration and falls do damage. Start with short loops, watch your oximeter and leave paddling to days when someone else is along."
      },
      {
        "title": "January is different",
        "body": "Once it's below about 40°F, most portables are outside their range. Walk indoors instead, and save the lake for spring."
      }
    ],
    "question": {
      "q": "Can I exercise with a portable concentrator?",
      "a": "Many people do, and pulmonary rehab programs teach it. Ask your doctor for an exercise setting and a safe lower limit for your oxygen level."
    }
  },
  "lubbock-texas": {
    "airports": [
      {
        "code": "LBB",
        "name": "Lubbock Preston Smith International",
        "elevationFt": 3282
      }
    ],
    "power": "Lubbock Power & Light runs the lines; your retail provider sends the bill",
    "headline": "Oxygen and CPAP for dust storms",
    "intro": "When a haboob rolls into Lubbock the sky turns brown and grit gets through closed windows. The city also sits above 3,000 feet, which most Texans don't think of as altitude.",
    "sections": [
      {
        "title": "When the dust arrives",
        "body": "Turn off the evaporative cooler, which pulls outside air in. Move to an inner room with a purifier, and check the concentrator filter once it passes."
      },
      {
        "title": "New power choices",
        "body": "Lubbock opened to retail electric providers in 2024. If you switched, tell your new company about home medical equipment, because the old notes on your account may not have moved with you."
      }
    ],
    "question": {
      "q": "Does a swamp cooler affect my oxygen equipment?",
      "a": "It adds moisture and outdoor dust to the room. Place the concentrator away from its airflow and check filters more often."
    }
  },
  "irvine-california": {
    "airports": [
      {
        "code": "SNA",
        "name": "John Wayne (Orange County)",
        "elevationFt": 56
      }
    ],
    "power": "Southern California Edison delivers power",
    "headline": "Quiet CPAP and oxygen for planned communities",
    "intro": "Irvine homes are close together and well insulated, so indoor sound carries more than street noise. People here ask about decibels before they ask about price.",
    "sections": [
      {
        "title": "Night noise",
        "body": "A leaking mask is often louder than the machine. Fix the seal first by adjusting the straps lying down at pressure, then put the CPAP on a soft mat so it doesn't buzz on the nightstand."
      },
      {
        "title": "Fire season",
        "body": "Fires in the nearby hills have forced large evacuations, including in October 2020. Keep the car above half a tank and the oxygen bag near the door in fall."
      }
    ],
    "question": {
      "q": "Why is my CPAP suddenly loud?",
      "a": "Common causes are a mask leak, a blocked filter or a loose hose. If those are fine and it whines or grinds, contact the manufacturer."
    }
  },
  "winston-salem-north-carolina": {
    "airports": [
      {
        "code": "GSO",
        "name": "Piedmont Triad International",
        "elevationFt": 926
      }
    ],
    "power": "Duke Energy",
    "headline": "Oxygen, CPAP and COPD in a tobacco city",
    "intro": "Tobacco built Winston-Salem, and many families here have someone with COPD. If that person, or anyone else at home, still smokes, that comes before any choice of machine.",
    "sections": [
      {
        "title": "Oxygen and cigarettes don't mix",
        "body": "Home oxygen fires cause severe facial burns and deaths every year, and smoking is the leading cause. E-cigarettes can also ignite. Nobody should smoke or vape in a home where oxygen is in use."
      },
      {
        "title": "Help to stop",
        "body": "Call 1-800-QUIT-NOW for free coaching. Tell your doctor too, because medicines improve the odds, and stopping helps at any stage of COPD."
      }
    ],
    "question": {
      "q": "Can I turn my oxygen off to smoke?",
      "a": "It isn't safe. Oxygen stays in clothes, hair and bedding after you turn it off. Talk to your doctor honestly so they can help."
    }
  },
  "glendale-arizona": {
    "airports": [
      {
        "code": "PHX",
        "name": "Phoenix Sky Harbor International",
        "elevationFt": 1135
      }
    ],
    "power": "APS or SRP, depending on your address",
    "headline": "Oxygen and CPAP for West Valley summers",
    "intro": "Glendale is on the warm side of an already hot metro area, and nights often stay above 85°F in July. A failed air conditioner is an equipment emergency as well as a personal one.",
    "sections": [
      {
        "title": "When the cooling fails",
        "body": "A home concentrator gives off heat and may alarm in a hot room. Go to a cooling center or a relative's home, and bring the charger, not just the machine."
      },
      {
        "title": "Event traffic",
        "body": "Big games and concerts at the stadium fill the roads for hours. Avoid scheduling a delivery signature or an appointment across town on those evenings."
      }
    ],
    "question": {
      "q": "How hot is too hot for a home concentrator?",
      "a": "Many are rated to about 95 to 104°F room temperature. Look up yours, and treat repeated alarms on hot days as a reason to call."
    }
  },
  "garland-texas": {
    "airports": [
      {
        "code": "DAL",
        "name": "Dallas Love Field",
        "elevationFt": 487
      },
      {
        "code": "DFW",
        "name": "Dallas Fort Worth International",
        "elevationFt": 606
      }
    ],
    "power": "Garland Power & Light, or a retail provider at some addresses",
    "headline": "Oxygen and CPAP for homes with a city power company",
    "intro": "Garland has run its own electric utility for about a century, while most of its neighbors shop for providers. That changes who you call when you depend on a machine.",
    "sections": [
      {
        "title": "One call or two",
        "body": "If GP&L serves you, it handles both the lines and the bill. If your address is with another company, you may have separate numbers. Write the right one on the concentrator."
      },
      {
        "title": "Lakes and humidity",
        "body": "Homes near Lake Ray Hubbard see more moisture. Lower the CPAP humidity in summer, and dry the hose completely before storing a spare."
      }
    ],
    "question": {
      "q": "Whom do I tell that I use life-support equipment at home?",
      "a": "The company that bills you for electricity. Ask for its medical or critical care form, then ask your doctor to sign it."
    }
  },
  "hialeah-florida": {
    "airports": [
      {
        "code": "MIA",
        "name": "Miami International",
        "elevationFt": 9
      }
    ],
    "power": "FPL",
    "headline": "Oxygen and CPAP for families who care at home",
    "intro": "When an older relative lives with you, the person who runs the concentrator often isn't the patient. For Hialeah households in that position, clear instructions matter as much as the equipment.",
    "sections": [
      {
        "title": "Teach two people",
        "body": "Show at least two relatives how to change to backup oxygen, read the flow and respond to an alarm. Put the steps on the wall in Spanish, English or both."
      },
      {
        "title": "Before a hurricane",
        "body": "Hurricane Irma in 2017 left many here in the heat without power. Decide which relative's home has a generator and practice getting there once."
      }
    ],
    "question": {
      "q": "Can I get instructions in Spanish?",
      "a": "Many manufacturers publish manuals in Spanish on their websites. Ask concierge to point you to the one for your model."
    }
  },
  "reno-nevada": {
    "airports": [
      {
        "code": "RNO",
        "name": "Reno-Tahoe International",
        "elevationFt": 4415
      }
    ],
    "power": "NV Energy",
    "headline": "Oxygen and CPAP for high desert and Tahoe trips",
    "intro": "Reno's airport is at 4,415 feet, and the road to Lake Tahoe over Mount Rose tops out above 8,900. People on oxygen can go through three different needs in a single afternoon.",
    "sections": [
      {
        "title": "Choose the lower road",
        "body": "Going to Tahoe by Interstate 80 or through Carson City avoids the highest pass. Whichever you take, ask your doctor for a mountain setting and use it on the way up."
      },
      {
        "title": "Dry air and smoke",
        "body": "Sierra wildfires can fill the valley with smoke for weeks. Combine a purifier with heated humidity at night, because dry air makes irritated airways feel worse."
      }
    ],
    "question": {
      "q": "Is Reno too high for someone with COPD?",
      "a": "Many people with COPD live here. Some need oxygen they didn't need lower down, so ask to be tested after you arrive."
    }
  },
  "chesapeake-virginia": {
    "airports": [
      {
        "code": "ORF",
        "name": "Norfolk International",
        "elevationFt": 26
      }
    ],
    "power": "Dominion Energy",
    "headline": "Oxygen and CPAP for waterways and wide spaces",
    "intro": "Chesapeake is large and partly rural, crossed by canals and drawbridges. An ambulance or a carrier can take longer to reach the southern end than a map suggests.",
    "sections": [
      {
        "title": "Build in extra time",
        "body": "If you live toward the North Carolina line, keep a larger reserve of oxygen than someone near a hospital would. Tell the fire department that oxygen is in use at your address."
      },
      {
        "title": "Smoke from the swamp",
        "body": "Fires in the Great Dismal Swamp have smoldered for months, including in 2008 and 2011. Peat smoke hugs the ground, so keep a purifier ready even though this isn't the West."
      }
    ],
    "question": {
      "q": "Should firefighters know I have oxygen at home?",
      "a": "Yes. Call the non-emergency number and ask about noting it. A \"no smoking, oxygen in use\" sign on the door helps too."
    }
  },
  "gilbert-arizona": {
    "airports": [
      {
        "code": "AZA",
        "name": "Phoenix-Mesa Gateway",
        "elevationFt": 1384
      },
      {
        "code": "PHX",
        "name": "Phoenix Sky Harbor International",
        "elevationFt": 1135
      }
    ],
    "power": "SRP",
    "headline": "CPAP and oxygen for young families",
    "intro": "Gilbert is one of the younger cities in the Phoenix area. Here CPAP often belongs to a parent with small children, interrupted nights and very little patience for complicated cleaning.",
    "sections": [
      {
        "title": "A two-minute routine",
        "body": "Empty the water, wipe the cushion, hang the hose. Do a proper wash once a week. A simple habit you keep beats a perfect one you abandon."
      },
      {
        "title": "Up and down all night",
        "body": "Look for a mask with a quick-release hose so you can get to a crying child without taking off the headgear. A short ramp time helps you fall back asleep."
      }
    ],
    "question": {
      "q": "How do I clean a CPAP quickly?",
      "a": "Wipe the cushion daily and wash the mask, hose and chamber weekly in warm, mild soapy water. Rinse well and air dry out of the sun."
    }
  },
  "baton-rouge-louisiana": {
    "airports": [
      {
        "code": "BTR",
        "name": "Baton Rouge Metropolitan",
        "elevationFt": 70
      }
    ],
    "power": "Entergy Louisiana or DEMCO, depending on your address",
    "headline": "Oxygen and CPAP for floods and evacuees",
    "intro": "Baton Rouge is where people go when New Orleans evacuates, and then it gets storms of its own. The August 2016 flood reached homes that had never taken water before.",
    "sections": [
      {
        "title": "When family comes to stay",
        "body": "Extra guests mean extra load. Don't put a visitor's concentrator, the freezer and a window unit on one circuit. Find a separate outlet for each machine."
      },
      {
        "title": "Keep it high",
        "body": "Store backup equipment on an upper shelf inside the house, not in a garage or shed. Put your prescription in a waterproof bag with your insurance papers."
      }
    ],
    "question": {
      "q": "Can two concentrators run in one house?",
      "a": "Yes. Use separate circuits where possible, give each space to breathe and label the tubing so nobody mixes them up."
    }
  },
  "irving-texas": {
    "airports": [
      {
        "code": "DFW",
        "name": "Dallas Fort Worth International",
        "elevationFt": 606
      },
      {
        "code": "DAL",
        "name": "Dallas Love Field",
        "elevationFt": 487
      }
    ],
    "power": "Oncor runs the lines; your retail provider sends the bill",
    "headline": "Oxygen and CPAP next to DFW Airport",
    "intro": "Irving borders one of the largest airports in the world. Flight crews, hotel guests and frequent travelers all sleep here, often with a machine that has to fit in a bag.",
    "sections": [
      {
        "title": "For flight crews",
        "body": "Pilots and cabin crew treated for sleep apnea need equipment they'll use on every layover. Keep a complete travel set, and download usage data regularly for your records."
      },
      {
        "title": "For hotel guests",
        "body": "If you've arrived without your power cord or mask, tell concierge which model you have. Parts often solve it faster than replacing the machine."
      }
    ],
    "question": {
      "q": "Can I use any power cord with my CPAP?",
      "a": "No. Voltage and connectors differ, and the wrong one can damage the machine. Match the model number exactly."
    }
  },
  "scottsdale-arizona": {
    "airports": [
      {
        "code": "PHX",
        "name": "Phoenix Sky Harbor International",
        "elevationFt": 1135
      }
    ],
    "power": "APS or SRP, depending on your address",
    "headline": "Oxygen and CPAP for golf, resorts and winter guests",
    "intro": "A round of golf takes four hours or more, which is longer than the smallest portable battery lasts at many settings. In Scottsdale, that's a practical way to choose a machine.",
    "sections": [
      {
        "title": "Eighteen holes",
        "body": "Take a cart, strap the unit upright in the shade and bring a second battery. Book an early tee time from April to October. Turn oxygen off and step away from anyone with a cigar."
      },
      {
        "title": "High country weekends",
        "body": "Flagstaff is nearly 7,000 feet and only a couple of hours away. Ask your doctor about a setting for it before a summer escape from the heat."
      }
    ],
    "question": {
      "q": "Which portable concentrator lasts a full round of golf?",
      "a": "Compare battery times at your own setting, not setting 1. Many people need an extended battery or a spare for four to five hours."
    }
  },
  "north-las-vegas-nevada": {
    "airports": [
      {
        "code": "LAS",
        "name": "Harry Reid International",
        "elevationFt": 2183
      }
    ],
    "power": "NV Energy",
    "headline": "Oxygen and CPAP for warehouse shifts and desert dust",
    "intro": "North Las Vegas has grown fast, with new warehouses, new housing and a lot of open dirt between them. Construction dust is a year-round fact here.",
    "sections": [
      {
        "title": "New home, dusty air",
        "body": "Building sites keep dust in the air for months. Change your air conditioner filter often, check your concentrator filter weekly and keep doors shut on windy afternoons."
      },
      {
        "title": "Working nights",
        "body": "Truck and warehouse drivers with untreated apnea are at higher risk of crashes. CPAP before a night shift is a safety step for everyone on the road."
      }
    ],
    "question": {
      "q": "Do truck drivers have to treat sleep apnea?",
      "a": "Medical examiners can ask for testing and treatment before certifying a driver. Ask yours what proof of CPAP use they need."
    }
  },
  "fremont-california": {
    "airports": [
      {
        "code": "SJC",
        "name": "San José Mineta International",
        "elevationFt": 62
      },
      {
        "code": "OAK",
        "name": "Oakland San Francisco Bay",
        "elevationFt": 9
      }
    ],
    "power": "PG&E delivers power; Ava Community Energy supplies most homes",
    "headline": "Oxygen and CPAP for multigenerational homes",
    "intro": "A long visit from a parent who lives abroad is a common reason to need equipment for just a few months. If they use oxygen or CPAP, that brings questions about prescriptions, plugs and doctors.",
    "sections": [
      {
        "title": "Visiting parents",
        "body": "A prescription device sold here needs a valid prescription. Bring recent test results, and book a doctor's visit soon after arrival if they'll need equipment. For a long stay, compare rental with buying."
      },
      {
        "title": "Voltage and plugs",
        "body": "A home concentrator bought abroad for 220 volts won't run safely from a standard US outlet. Most CPAP power supplies handle both, but read the label."
      }
    ],
    "question": {
      "q": "Can I rent a concentrator for a visiting parent?",
      "a": "Yes, with a valid prescription. We have weekly and monthly rentals. Ask concierge what the prescription must show before you book the flight."
    }
  },
  "boise-city-idaho": {
    "airports": [
      {
        "code": "BOI",
        "name": "Boise",
        "elevationFt": 2872
      }
    ],
    "power": "Idaho Power",
    "headline": "Oxygen and CPAP for inversions and mountain roads",
    "intro": "Boise's winters can trap cold, dirty air in the valley for days, while the mountains above sit in sunshine. Going up for cleaner air also means going up in altitude.",
    "sections": [
      {
        "title": "Inversion days",
        "body": "Limit outdoor effort, keep windows shut and avoid wood burning. If you're tempted to head above the smog, ask your doctor whether the height suits you."
      },
      {
        "title": "A long way between towns",
        "body": "Drives to McCall, Stanley or Sun Valley have few services and little cell signal. Carry a full spare battery or cylinder, tell someone your route and keep the car adapter plugged in."
      }
    ],
    "question": {
      "q": "How do I prepare for a mountain drive with oxygen?",
      "a": "Know the highest point on the route, get a setting for it, bring twice the oxygen you expect to use and check your levels when you stop."
    },
    "name": "Boise"
  },
  "richmond-virginia": {
    "airports": [
      {
        "code": "RIC",
        "name": "Richmond International",
        "elevationFt": 168
      }
    ],
    "power": "Dominion Energy",
    "headline": "Oxygen and CPAP for old houses and hot summers",
    "intro": "Richmond's historic districts have tall ceilings, thick plaster and wiring from another era. They're lovely homes that weren't designed for a machine that runs all day and night.",
    "sections": [
      {
        "title": "Check the outlet first",
        "body": "Two-prong outlets are still found in older houses. A concentrator needs a grounded one. Have an electrician look at it, and don't use a cheater plug."
      },
      {
        "title": "Isabel and Gaston",
        "body": "Hurricane Isabel in 2003 took out power across the city, and Gaston flooded Shockoe Bottom a year later. Being inland hasn't spared Richmond, so keep a backup."
      }
    ],
    "question": {
      "q": "Can I plug a concentrator into a two-prong outlet?",
      "a": "No. Use a properly grounded outlet as the manual requires. An electrician can usually upgrade one without rewiring the house."
    }
  },
  "san-bernardino-california": {
    "airports": [
      {
        "code": "ONT",
        "name": "Ontario International",
        "elevationFt": 944
      },
      {
        "code": "SBD",
        "name": "San Bernardino International",
        "elevationFt": 1159
      }
    ],
    "power": "Southern California Edison",
    "headline": "Oxygen and CPAP at the foot of the mountains",
    "intro": "San Bernardino gets heat, smog and strong winds through the Cajon Pass, with Big Bear just up the hill at about 6,750 feet. It's a hard spot for lungs, and planning helps.",
    "sections": [
      {
        "title": "Before you drive up to Big Bear",
        "body": "You'll climb more than a mile in under two hours. Ask your doctor for a mountain setting, take spare batteries and expect to feel it most on the first night."
      },
      {
        "title": "Wind and shutoffs",
        "body": "Fall winds can bring fires and planned outages. Apply for Edison's Medical Baseline program, sign up for alerts and keep a packed bag if you're near the foothills."
      }
    ],
    "question": {
      "q": "Will my CPAP work in Big Bear?",
      "a": "Most current machines adjust themselves to that height. Check the altitude limit in your manual, and bring water for the humidifier because mountain air is dry."
    }
  }
};
