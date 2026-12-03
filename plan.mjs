export const models = [
  "openai/gpt-4.1-mini",
  "anthropic/claude-haiku-4.5",
  "google/gemini-3.1-flash-lite",
];

export const bands = [
  { min: 120, max: 219, target: 170 },
  { min: 220, max: 349, target: 285 },
  { min: 350, max: 500, target: 420 },
];

const topics = {
  "academic-essay": [
    ["Library access and demand", "Evaluate a library pilot with no control branch. Discuss selection effects.", ["North Quay Library", "48 weeks", "17%"]],
    ["Pedestrian counts and shade", "Interpret an observational comparison of two crossings. Discuss time-of-day confounding.", ["Iris Passage", "34 crossings", "6 p.m."]],
    ["Reuse in shared workshops", "Discuss the limits of using repair logs to estimate waste diverted.", ["Marlow Workshop", "73 items", "11 kilograms"]],
    ["Night-route attendance and weather", "Explain a plausible alternative cause for a fall in attendance.", ["Alder Loop", "23 sessions", "14 cancellations"]],
    ["Stream monitoring and missing observations", "Assess how two broken sensors affect a narrow environmental conclusion.", ["Fern Archive", "41 observations", "9 readings"]],
  ],
  "application-essay": [
    ["Repair-café apprenticeship", "Write a first-person application about learning to explain repair decisions to visitors.", ["Pineglass Repair Café", "13 Saturdays", "27 visitors"]],
    ["Museum digitization placement", "Write a first-person application about noticing and correcting cataloging inconsistencies.", ["Kindlewick Museum", "62 labels", "3 folders"]],
    ["Neighborhood choir travel grant", "Write a personal statement about improving participation by reducing the cost of travel.", ["Bracken Choir", "18 singers", "46 rehearsals"]],
    ["Cartography fellowship", "Write a first-person application about revising a map after collecting feedback.", ["Juniper Cartography Lab", "29 sketches", "8 interviews"]],
    ["Theater captioning internship", "Write an application about balancing timing, readability, and audience feedback.", ["Lantern Shelf Theatre", "12 captions", "7 minutes"]],
  ],
  "blog-post": [
    ["Community tool inventory", "Offer practical, low-stakes advice on tracking tools in a volunteer shed.", ["Ashwell Tool Shed", "36 tools", "Tuesday"]],
    ["Keeping a window light diary", "Explain how a reader can record everyday differences in indoor light.", ["Larch Court", "15 minutes", "7 days"]],
    ["Planning a swap morning", "Walk readers through a low-waste neighborhood book swap with a clear return rule.", ["Grove Table", "24 books", "10 a.m."]],
    ["Indexing a family recipe box", "Share a simple workflow for sorting recipe cards, duplicates, and uncertain dates.", ["Moss Street", "83 cards", "October"]],
    ["Organizing a printed walking map", "Explain how to make a two-sided walking map legible for newcomers.", ["Pebble Reach", "4 landmarks", "2 routes"]],
  ],
  "discussion-board": [
    ["Evening study room hours", "Write a discussion response that acknowledges a counterargument and asks a focused question.", ["Ashline Seminar", "9 p.m.", "16 students"]],
    ["Refundable deposits at a swap", "Reply to a peer about a deposit policy and propose a fair trial.", ["Willow Exchange", "$7", "21 attendees"]],
    ["Outdoor rehearsal noise", "Respond to a peer by weighing predictable quiet hours and booking flexibility.", ["Sable Lane", "5 rehearsals", "8 p.m."]],
    ["Rainwater observation journal", "Discuss whether uneven measurements justify changing a class data-collection plan.", ["Fable Academy", "14 measurements", "2 weeks"]],
    ["Sharing the queue at a repair desk", "Respond to a peer by weighing fairness and the time needed for complex jobs.", ["Granite Repair Desk", "32 tickets", "20 minutes"]],
  ],
  "marketing-copy": [
    ["Portable book stand", "Write landing-page copy for a fictional fold-flat stand. State an honest size limit.", ["Maplefold Stand", "640 grams", "$31"]],
    ["Volunteer shift calendar", "Write a short product page for an organizer tool without guaranteed outcomes.", ["Tandem Grid", "28 shifts", "14 days"]],
    ["Monthly print workshop", "Write signup copy that clarifies which materials are included and who the session suits.", ["Sparrowprint Studio", "18 seats", "$42"]],
    ["Refillable sketch folio", "Write product copy that distinguishes the folio from optional refill packs.", ["Dapple Folio", "40 sheets", "$26"]],
    ["Local museum audio walks", "Write an invitation that explains start times, route choice, and a practical accessibility detail.", ["Cinderwalk Audio", "3 routes", "45 minutes"]],
  ],
  "news-article": [
    ["Trial opening for a reading room", "Report facts about a fictional opening, who can visit, and when the trial will be assessed.", ["Bramble Reading Room", "11 January", "52 seats"]],
    ["Board delays weekend shuttle vote", "Report the cause of the delay and distinguish a proposal from an approved decision.", ["Merrow Transit Board", "6 months", "$19,400"]],
    ["Second collection point for scrap fabric", "Report the expansion and identify how staff will judge the trial.", ["Harbor Loom", "87 bags", "5 March"]],
    ["Market relocation while roof is repaired", "Report how the temporary move will affect vendors and visitors.", ["Rowan Hall Market", "26 stalls", "17 July"]],
    ["Archive welcomes audio donations", "Describe eligibility, the first submission window, and how donated items will be selected.", ["Vale Sound Archive", "38 recordings", "22 April"]],
  ],
};

export const plan = Object.entries(topics).flatMap(([category, entries], genreIndex) =>
  entries.map(([title, brief, anchors], topicIndex) => {
    const index = genreIndex * 5 + topicIndex;
    return {
      id: `hm-pilot-${String(index + 1).padStart(2, "0")}`,
      category, title, brief, anchors,
      model: models[index % models.length],
      band: bands[(Math.floor(index / models.length) + index % models.length) % bands.length],
    };
  }),
);

export function makePrompt(item) {
  return [
    `Write an original English draft in the style of a ${item.category.replaceAll("-", " ")}.`,
    `The topic is "${item.title}". ${item.brief}`,
    `Aim for ${item.band.target} words in ${item.band.min}–${item.band.max} words inclusive.`,
    `Include all three benchmark details verbatim: ${item.anchors.map((anchor) => JSON.stringify(anchor)).join(", ")}.`,
    "The scenario and all named entities are fictional. Keep the factual details consistent and show one clear caveat or qualification. Use plain paragraphs and return only the draft body, without a heading, preamble, footnotes, or markdown fences.",
  ].join("\n");
}
