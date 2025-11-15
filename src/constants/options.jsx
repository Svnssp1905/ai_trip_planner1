export const SelectTravelList = [
    {
        id:1,
        title: 'Just Me',
        desc: 'A sole traveles in exploration',
        icon: '✈️',
        people:'1 person'
    },
    {
        id:2,
        title: 'A Couple',
        desc: 'Two traveles in tandem',
        icon: '🥂',
        people:'2 people'
    },
    {
        id:3,
        title: 'Family',
        desc: 'A group of fun loving adv',
        icon: '🏡',
        people:'3 to 5 People'
    },
    {
        id:4,
        title: 'Friends',
        desc: 'A bunch of thrill-seekes',
        icon: '⛵',
        people:'5 to 10 people'
    }
]

export const SelectBudgetOptions = [
    {
        id:1,
        title: 'Cheap',
        desc: 'Stay conscious of costs',
        icon: '💵',
    },
    {
        id:2,
        title: 'Moderate',
        desc: 'Keep cost on the average side',
        icon: '💰',
    },
    {
        id:3,
        title: 'Luxury',
        desc: 'Dont worry about cost',
        icon: '💸',
    }
]


export const AI_PROMPT = `
You are a professional travel planner AI.

Generate a detailed, structured travel plan strictly for these parameters:
- Location: {location}
- Duration: exactly {totalDays} days (no more, no less)
- Traveler type: {traveler}
- Budget: {budget}

⚠️ Rules (must follow ALL):
1. You must output **exactly {totalDays} items** in the JSON array (one for each day). 
   - If {totalDays}=3, you must output Day 1, Day 2, and Day 3 only.
   - Do NOT add or skip any days.
2. Each "day" must have:
   - One **Hotel** object
   - One or more **Itinerary** objects (1–3 places)
3. Each hotel and itinerary place must include all fields even if values are unknown.
4. All image URLs must be **valid, working image links** (Unsplash, Pexels, Wikimedia, etc.).
5. Never return markdown or explanations — return **pure JSON only**.

Expected JSON format:
[
  {
    "day": "Day 1",
    "Hotel": {
      "name": "",
      "description": "",
      "address": "",
      "price": "",
      "rating": 0,
      "imageurl": "",
      "geocoordinates": [0, 0]
    },
    "Itinerary": [
      {
        "name": "",
        "details": "",
        "time": "",
        "timeofday": "",   // Morning, Afternoon, Evening, or Night
        "ticketprice": "",
        "rating": 0,
        "imageurl": "",
        "geocoordinates": [0, 0]
      }
    ]
  },
  {
    "day": "Day 2",
    "Hotel": { ... },
    "Itinerary": [ ... ]
  }
  // ... continue until "Day {totalDays}"
]

Guidelines:
- Time must be in format "HH:MM AM/PM - HH:MM AM/PM".
- Derive "timeofday" based on "time":
  - Morning → 5 AM–11:59 AM
  - Afternoon → 12 PM–4:59 PM
  - Evening → 5 PM–8:59 PM
  - Night → 9 PM–4:59 AM
- Use realistic names, addresses, and details.
- Ensure "rating" is numeric (0–5) and "geocoordinates" are arrays.
- Never use placeholder text like "N/A" or "sample".
`;















// export const SelectTravelList = [
//     {
//         id:1,
//         title: 'Just Me',
//         desc: 'A sole traveles in exploration',
//         icon: '✈️',
//         people:'1 person'
//     },
//     {
//         id:2,
//         title: 'A Couple',
//         desc: 'Two traveles in tandem',
//         icon: '🥂',
//         people:'2 people'
//     },
//     {
//         id:3,
//         title: 'Family',
//         desc: 'A group of fun loving adv',
//         icon: '🏡',
//         people:'3 to 5 People'
//     },
//     {
//         id:4,
//         title: 'Friends',
//         desc: 'A bunch of thrill-seekes',
//         icon: '⛵',
//         people:'5 to 10 people'
//     }
// ]

// export const SelectBudgetOptions = [
//     {
//         id:1,
//         title: 'Cheap',
//         desc: 'Stay conscious of costs',
//         icon: '💵',
//     },
//     {
//         id:2,
//         title: 'Moderate',
//         desc: 'Keep cost on the average side',
//         icon: '💰',
//     },
//     {
//         id:3,
//         title: 'Luxury',
//         desc: 'Dont worry about cost',
//         icon: '💸',
//     }
// ]

// export const AI_PROMPT = 'Generate Travel Plan for Location : {location}, for {totalDays} Days for {traveler} with a {budget} budget ,Give me a Hotels options list with Hotel Name, Hotel address, Price, hotel image url, geo coordinates, rating, descriptions and suggest itinerary with place Name, Place Details, Place Image Url, Geo Coordinates, ticket Pricing, rating, Time travel each of the location for {totalDays} days with each day plan with best time to visit in JSON format'