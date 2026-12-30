export const occasionArtPath = name => `/assets/art/occasion-planners/${name}.webp`;

const option = (name, art, details = {}) => ({ name, art: occasionArtPath(art), ...details });

export const occasionPlanners = {
  "corporate-events": {
    name: "Corporate Events", accent: "corporate event", step: "Meal breaks", heading: "Plan your meal breaks",
    intro: "Choose the breaks you’d like to plan. Timings are suggestions.",
    mode: "multiple", counter: ["meal break", "meal breaks"], summaryLabel: "Meal breaks (suggested times)",
    options: [
      option("Welcome breakfast", "corporate-breakfast", { note: "9:00 AM", description: "A light vegetarian breakfast to welcome guests before the day’s sessions." }),
      option("Tea break", "corporate-tea-break", { note: "11:00 AM", description: "Tea and light refreshments between meetings or sessions." }),
      option("Working lunch", "corporate-working-lunch", { note: "1:00 PM", description: "A vegetarian lunch planned around the event schedule." }),
      option("Evening snacks", "corporate-evening-snacks", { note: "4:00 PM", description: "Light refreshments towards the end of the working day." }),
    ],
  },
  birthdays: {
    name: "Birthdays", accent: "birthday", step: "Celebration", heading: "Let’s plan your celebration", mode: "counts",
    options: [option("Children", "birthday-children"), option("Adults", "birthday-adults")],
  },
  anniversaries: {
    name: "Anniversaries", accent: "anniversary", step: "Your memory", heading: "Celebrate a beautiful memory", mode: "writing",
    writing: { label: "A dish or a memory", art: occasionArtPath("anniversary-memory"), placeholder: "A favourite dish from our wedding or a family recipe we would love to share again." },
  },
  "private-parties": {
    name: "Private Parties", accent: "private party", step: "Your setting", heading: "Choose your setting",
    mode: "single", summaryLabel: "Setting",
    options: [
      option("Home", "private-home", { heading: "A compact spread", description: "Keep the main table free for conversation. Arrange a small buffet and a separate drinks corner." }),
      option("Garden", "private-garden", { heading: "Gather around the counter", description: "An outdoor Dhaba counter and shared tables, with a second station for drinks." }),
      option("Rooftop", "private-rooftop", { heading: "Light plates at sunset", description: "Pass around small plates and coolers. Confirm lift access and cooking restrictions with the venue." }),
    ],
  },
  "religious-events": {
    name: "Religious Events", accent: "religious event", step: "Food preferences", heading: "Choose your food preferences",
    intro: "The catering team will confirm your dietary and preparation requirements.",
    mode: "multiple", summaryLabel: "Dietary preferences to confirm",
    options: [
      option("No onion or garlic", "religious-no-onion-garlic"),
      option("Jain preparation", "religious-jain"),
      option("Satvik menu", "religious-satvik"),
      option("Fasting menu", "religious-fasting"),
    ],
    writing: { label: "Preparation details", art: "writing-tray", placeholder: "Tell us about any specific ingredients, dietary restrictions or traditional preparation requirements." },
  },
  "other-occasion": {
    name: "Another Occasion", accent: "occasion", step: "Your occasion", heading: "What are you celebrating?", mode: "writing",
    writing: { label: "What are you celebrating?", art: occasionArtPath("other-occasion"), placeholder: "Tell us about your upcoming celebration." },
  },
  "catering-partnership": {
    name: "Catering Partnership", lead: "Work with", accent: "our team", step: "Your requirements", heading: "What would you like our team to handle?", mode: "writing",
    writing: { label: "What would you like our team to handle?", art: occasionArtPath("catering-partnership"), placeholder: "A Rajasthani live counter at an upcoming reception." },
  },
};
