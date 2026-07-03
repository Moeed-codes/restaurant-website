import { restaurantInfo, menuItems, faqs } from "@/lib/constants";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

function matchIntent(input: string): string {
  const lower = input.toLowerCase();

  if (/\b(hi|hello|hey|good morning|good evening)\b/.test(lower)) return "greeting";
  if (/\b(bye|goodbye|see you|thanks|thank you)\b/.test(lower)) return "farewell";
  if (/\b(vegetarian|vegan|halal|gluten.?free|diet|allerg)\b/.test(lower)) return "dietary";
  if (/\b(spicy|spice|hot|mild)\b/.test(lower)) return "spice";
  if (/\b(hours|open|close|timing|when)\b/.test(lower)) return "hours";
  if (/\b(book|reserve|reservation|table|booking)\b/.test(lower)) return "reservation";
  if (/\b(recommend|suggest|best|favorite|popular|what.*good|what.*have)\b/.test(lower)) return "recommend";
  if (/\b(menu|food|eat|dish|dishes|meal)\b/.test(lower)) return "menu";
  if (/\b(parking|park|car|valet)\b/.test(lower)) return "parking";
  if (/\b(delivery|takeout|take.?away|deliver)\b/.test(lower)) return "delivery";
  if (/\b(cancel|refund|policy|cancellation)\b/.test(lower)) return "policy";
  if (/\b(catering|event|private|party|birthday|anniversary)\b/.test(lower)) return "events";
  if (/\b(price|cost|\$|how much)\b/.test(lower)) return "price";
  if (/\b(location|address|where|direction|map)\b/.test(lower)) return "location";
  if (/\b(phone|call|contact|email)\b/.test(lower)) return "contact";
  if (/\b(today.?special|special|offer|promotion|deal)\b/.test(lower)) return "specials";
  if (/\b(kids|child|children|family)\b/.test(lower)) return "kids";

  return "unknown";
}

function getDietaryRecommendations(restriction: string): string {
  const tag = restriction === "vegetarian" ? "vegetarian"
    : restriction === "vegan" ? "vegan"
    : restriction === "halal" ? ""
    : "gluten-free";

  const filtered = menuItems.filter(
    (item) => item.dietaryTags.includes(tag) && item.isAvailable
  );

  if (filtered.length === 0) {
    return "I'll connect you with our team who can discuss specific dietary accommodations.";
  }

  const items = filtered.slice(0, 4);
  return `Here are some ${restriction} options:\n\n${items
    .map((i) => `• **${i.name}** — $${i.price}`)
    .join("\n")}\n\nWould you like to know more about any of these dishes?`;
}

function getSpicyRecommendations(): string {
  const spicyItems = menuItems.filter((i) => i.spiceLevel >= 2 && i.isAvailable);
  const items = spicyItems.slice(0, 5);
  return `For spice lovers, I recommend:\n\n${items
    .map(
      (i) =>
        `• **${i.name}** — $${i.price} ${"🌶️".repeat(i.spiceLevel)}`
    )
    .join("\n")}\n\nWould you like to add any of these to your order?`;
}

function getRecommendations(category?: string): string {
  if (category) {
    const filtered = menuItems.filter(
      (i) => i.category.toLowerCase() === category.toLowerCase() && i.isAvailable
    );
    if (filtered.length > 0) {
      const top = filtered.slice(0, 3);
      return `Our best in ${category}:\n\n${top
        .map((i) => `• **${i.name}** — $${i.price} — ${i.description}`)
        .join("\n")}`;
    }
  }

  const specials = menuItems.filter((i) => i.isSpecial && i.isAvailable);
  const items = specials.slice(0, 3);
  return `Our most popular dishes right now:\n\n${items
    .map((i) => `• **${i.name}** — $${i.price}\n  ${i.description}`)
    .join("\n")}\n\nWhat sounds good to you?`;
}

function getSpecials(): string {
  const specials = menuItems.filter((i) => i.isSpecial && i.isAvailable);
  return `Today's specials:\n\n${specials
    .slice(0, 4)
    .map((i) => `✨ **${i.name}** — $${i.price}\n  ${i.description}`)
    .join("\n")}`;
}

function handleReservation(input: string): string {
  const guestMatch = input.match(/(\d+)\s*(people|person|guest)/i);
  const guests = guestMatch ? guestMatch[1] : "some";
  return `I'd be happy to help book a table for ${guests}! Could you please provide me with:\n\n1. Your preferred date and time\n2. Your name and phone number\n3. Any special occasion or requests\n\nYou can also use our online reservation form for instant booking.`;
}

function generateUpsell(itemName: string): string {
  const item = menuItems.find(
    (i) => i.name.toLowerCase().includes(itemName.toLowerCase())
  );
  if (!item) return "";

  if (item.category === "Pizza") {
    return `Great choice! Would you like to add some garlic bread ($8) or a refreshing Coke ($4) to go with that? Or perhaps finish with our ${menuItems.filter(i => i.category === "Desserts").map(i => i.name).slice(0, 2).join(" or ")}?`;
  }
  if (item.category === "Steaks" || item.category === "Burgers") {
    return `Excellent choice! Would you like to add a side of truffle fries ($10) or a glass of our recommended red wine pairing?`;
  }
  return "";
}

export const chatbotEngine = {
  generateResponse(input: string): string {
    const intent = matchIntent(input);
    const lower = input.toLowerCase();

    switch (intent) {
      case "greeting":
        return "Welcome to Lumina! 🌟 I'm your AI dining assistant. How can I help you today? I can recommend dishes, check our menu, tell you about our hours, or help with reservations!";

      case "farewell":
        return "Thank you for visiting Lumina! We look forward to serving you again. Have a wonderful day! 🌟";

      case "dietary":
        if (/\bvegetarian\b/.test(lower)) return getDietaryRecommendations("vegetarian");
        if (/\bvegan\b/.test(lower)) return getDietaryRecommendations("vegan");
        if (/\bhalal\b/.test(lower)) return getDietaryRecommendations("halal");
        if (/\bgluten.?free\b/.test(lower)) return getDietaryRecommendations("gluten-free");
        return "We accommodate vegetarian, vegan, halal, and gluten-free diets. What are you looking for?";

      case "spice":
        return getSpicyRecommendations();

      case "hours":
        return `Our hours are:\n\n${Object.entries(restaurantInfo.hours)
          .map(([day, h]) => `• **${day.charAt(0).toUpperCase() + day.slice(1)}**: ${h}`)
          .join("\n")}\n\nWe look forward to your visit!`;

      case "reservation":
        return handleReservation(input);

      case "recommend":
        if (/\b(burger|steak|pizza|pasta|dessert|seafood|breakfast|lunch|dinner|drink)\b/.test(lower)) {
          const match = lower.match(/\b(burger|steak|pizza|pasta|dessert|seafood|breakfast|lunch|dinner|drink)\b/);
          const cat = match ? match[0] : "";
          const mapped: Record<string, string> = {
            burger: "Burgers",
            steak: "Steaks",
            pizza: "Pizza",
            pasta: "Pasta",
            dessert: "Desserts",
            seafood: "Seafood",
            breakfast: "Breakfast",
            lunch: "Lunch",
            dinner: "Dinner",
            drink: "Drinks",
          };
          const rec = getRecommendations(mapped[cat]);
          const upsell = cat ? generateUpsell(cat) : "";
          return rec + (upsell ? "\n\n" + upsell : "");
        }
        return getRecommendations();

      case "menu":
        return "Here's our menu! We serve Breakfast, Lunch, Dinner, Pizza, Burgers, Steaks, Seafood, Pasta, Desserts, Drinks, and a Kids Menu. What are you in the mood for?";

      case "parking":
        return restaurantInfo.parkingInfo;

      case "delivery":
        return "We offer delivery through our partners UberEats, DoorDash, and GrubHub. You can also order takeout directly by calling us at " + restaurantInfo.phone + ".";

      case "policy":
        return "We require 24-hour notice for cancellations. Late cancellations may incur a $25 per person fee. For large parties (8+), a deposit may be required.";

      case "events":
        if (/\bbirthday\b/.test(lower)) {
          return "We offer birthday packages including a complimentary dessert, special menu options, and our celebration song! Contact our events team for more details.";
        }
        if (/\banniversary\b/.test(lower)) {
          return "Celebrate your anniversary with us! We offer a special anniversary menu, Champagne toast, and a private corner table. Contact us for reservations.";
        }
        return "We host private events for 10-80 guests. Our private dining rooms are perfect for birthdays, anniversaries, business meetings, and corporate events. Contact our events team for custom packages.";

      case "price":
        return "Our menu prices range from $7 for drinks to $98 for our Porterhouse for Two. Is there a specific dish or category you'd like pricing for?";

      case "location":
        return `We're located at ${restaurantInfo.address}. You can find us on Google Maps for directions. Valet parking is available.`;

      case "contact":
        return `You can reach us at:\n📞 ${restaurantInfo.phone}\n📧 ${restaurantInfo.email}\n📍 ${restaurantInfo.address}`;

      case "specials":
        return getSpecials();

      case "kids":
        const kidsItems = menuItems.filter(
          (i) => i.category === "Kids Menu" && i.isAvailable
        );
        return `We have a wonderful kids menu! Here are the options:\n\n${kidsItems
          .map((i) => `• **${i.name}** — $${i.price}`)
          .join("\n")}\n\nAll kids meals come with a choice of drink and a small dessert.`;

      default: {
        // Check FAQ
        const faq = faqs.find((f) =>
          f.q.toLowerCase().includes(lower.split(" ").slice(0, 3).join(" "))
        );
        if (faq) return faq.a;

        return "I'm not sure I understood that. Could you rephrase? You can ask me about our menu, hours, reservations, parking, or dietary options. Or I can connect you with our team for more specific questions!";
      }
    }
  },
};
