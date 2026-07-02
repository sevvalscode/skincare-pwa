import type {
  AnalysisFinding,
  CommunityPost,
  CommunityUser,
  Ingredient,
  Product,
  Routine,
  SkinProfile,
  UserProfile,
} from "./types";

export const currentUser: UserProfile = {
  name: "Maya",
  username: "maya-ritual",
  avatarInitials: "MS",
};

export const skinProfile: SkinProfile = {
  skinType: "Combination",
  sensitivity: "Sometimes sensitive",
  concerns: ["Redness", "Texture", "Oiliness", "Enlarged pores"],
  goals: ["Hydration", "Barrier support", "Smoother texture", "Oil balance"],
  avoidIngredients: ["High fragrance", "Harsh scrubs"],
  fragrancePreference: "Low fragrance preferred",
  experienceLevel: "Comfortable with a simple routine",
};

const niacinamide: Ingredient = {
  name: "Niacinamide",
  role: "Barrier support",
  category: "Barrier support",
  explanation:
    "A vitamin B3 derivative that may support the skin barrier and help balance the look of oiliness.",
  status: "positive",
};

const glycerin: Ingredient = {
  name: "Glycerin",
  role: "Humectant",
  category: "Hydration",
  explanation:
    "A water-binding ingredient that helps the skin feel more comfortable and hydrated.",
  status: "positive",
};

const panthenol: Ingredient = {
  name: "Panthenol",
  role: "Soothing support",
  category: "Barrier support",
  explanation:
    "A calming-feeling ingredient often used to support comfort in barrier-focused formulas.",
  status: "positive",
};

const ceramides: Ingredient = {
  name: "Ceramides",
  role: "Barrier lipids",
  category: "Barrier support",
  explanation:
    "Skin-identical lipids that may help reinforce the look and feel of a healthy barrier.",
  status: "positive",
};

const hyaluronic: Ingredient = {
  name: "Hyaluronic Acid",
  role: "Hydration",
  category: "Hydration",
  explanation:
    "A humectant that can help the surface of skin look plumper when paired with moisturizer.",
  status: "positive",
};

const squalane: Ingredient = {
  name: "Squalane",
  role: "Emollient",
  category: "Moisture support",
  explanation:
    "A lightweight emollient that helps soften the feel of skin without a heavy finish.",
  status: "positive",
};

const retinol: Ingredient = {
  name: "Retinol",
  role: "Renewal active",
  category: "Active ingredient",
  explanation:
    "A vitamin A derivative that may support smoother-looking texture, but can be irritating if introduced too quickly.",
  status: "caution",
};

const salicylic: Ingredient = {
  name: "Salicylic Acid",
  role: "Exfoliating active",
  category: "Exfoliation",
  explanation:
    "An oil-soluble exfoliant that may help congestion, but frequency and tolerance matter.",
  status: "caution",
};

const fragrance: Ingredient = {
  name: "Fragrance",
  role: "Scent",
  category: "Potential sensitivity",
  explanation:
    "A scent blend. It may be fine for some users, but can be a sensitivity consideration.",
  status: "caution",
};

const mineralFilters: Ingredient = {
  name: "Zinc Oxide",
  role: "Mineral UV filter",
  category: "Sun protection",
  explanation:
    "A mineral sunscreen filter that helps protect skin from UV exposure when used properly.",
  status: "positive",
};

export const products: Product[] = [
  {
    slug: "luminous-barrier-serum",
    name: "Luminous Barrier Serum",
    brand: "Lumiere Lab",
    category: "Serum",
    shortDescription:
      "A silky daily serum focused on hydration, tone balance, and barrier support.",
    routinePlacement: ["morning"],
    keyIngredients: ["Niacinamide", "Panthenol", "Hyaluronic Acid"],
    ingredients: [niacinamide, panthenol, hyaluronic, glycerin],
    status: "positive",
    color: "from-[#f6dcc2] via-[#d7ab73] to-[#6f5136]",
    usage: {
      position: "After essence, before moisturizer",
      suitability: "Morning or evening, depending on tolerance",
      frequency: "Once daily to start",
      cautions: "Patch test if your skin is currently reactive.",
    },
  },
  {
    slug: "cloud-cream-moisturizer",
    name: "Cloud Cream Moisturizer",
    brand: "Aster & Milk",
    category: "Moisturizer",
    shortDescription:
      "A soft cushion cream that seals in hydration without a greasy finish.",
    routinePlacement: ["morning", "evening"],
    keyIngredients: ["Ceramides", "Squalane", "Glycerin"],
    ingredients: [ceramides, squalane, glycerin, panthenol],
    status: "positive",
    color: "from-[#fff7ee] via-[#e7d8c8] to-[#9d8b72]",
    usage: {
      position: "After serums and treatments",
      suitability: "Morning and evening",
      frequency: "Daily",
      cautions: "Use enough to reduce tightness after cleansing.",
    },
  },
  {
    slug: "gentle-milk-cleanser",
    name: "Gentle Milk Cleanser",
    brand: "Quiet Ritual",
    category: "Cleanser",
    shortDescription:
      "A low-foam cleansing milk for everyday use and sensitive-feeling days.",
    routinePlacement: ["morning", "evening"],
    keyIngredients: ["Glycerin", "Panthenol"],
    ingredients: [glycerin, panthenol],
    status: "neutral",
    color: "from-[#f7efe5] via-[#d8c2a6] to-[#796957]",
    usage: {
      position: "First step",
      suitability: "Morning and evening",
      frequency: "Daily",
      cautions: "Avoid over-cleansing if skin feels tight.",
    },
  },
  {
    slug: "mineral-veil-spf-50",
    name: "Mineral Veil SPF 50",
    brand: "Solar Poise",
    category: "Sunscreen",
    shortDescription:
      "A mineral sunscreen with a soft veil finish for the last morning step.",
    routinePlacement: ["morning"],
    keyIngredients: ["Zinc Oxide", "Squalane"],
    ingredients: [mineralFilters, squalane],
    status: "positive",
    color: "from-[#fff4d7] via-[#e6bd70] to-[#7a6134]",
    usage: {
      position: "Final morning step",
      suitability: "Morning only",
      frequency: "Every morning, reapply with sun exposure",
      cautions: "Use a generous amount for labeled protection.",
    },
  },
  {
    slug: "evening-renewal-treatment",
    name: "Evening Renewal Treatment",
    brand: "Nocturne Skin",
    category: "Treatment",
    shortDescription:
      "A measured evening active for smoother-looking texture over time.",
    routinePlacement: ["evening"],
    keyIngredients: ["Retinol", "Panthenol", "Salicylic Acid"],
    ingredients: [retinol, salicylic, panthenol, glycerin],
    status: "caution",
    color: "from-[#4a332d] via-[#9a6a45] to-[#e6c59e]",
    usage: {
      position: "After cleansing, before moisturizer",
      suitability: "Evening only",
      frequency: "One to two nights weekly to start",
      cautions: "Avoid pairing with exfoliating acids until tolerance is clear.",
    },
  },
  {
    slug: "calm-water-essence",
    name: "Calm Water Essence",
    brand: "Still Current",
    category: "Essence",
    shortDescription:
      "A light hydrating layer that helps skin feel calm before serum.",
    routinePlacement: ["morning"],
    keyIngredients: ["Hyaluronic Acid", "Glycerin", "Fragrance"],
    ingredients: [hyaluronic, glycerin, fragrance],
    status: "info",
    color: "from-[#dce8df] via-[#a8b89f] to-[#48543d]",
    usage: {
      position: "After cleansing",
      suitability: "Morning or evening",
      frequency: "Daily if tolerated",
      cautions: "Contains fragrance, so monitor if skin is reactive.",
    },
  },
];

export const routines: Routine[] = [
  {
    time: "morning",
    steps: [
      {
        id: "m-cleanse",
        productSlug: "gentle-milk-cleanser",
        productName: "Gentle Milk Cleanser",
        category: "Cleanser",
        notes: "Low-foam cleanse to keep the routine gentle.",
        status: "neutral",
      },
      {
        id: "m-essence",
        productSlug: "calm-water-essence",
        productName: "Calm Water Essence",
        category: "Essence",
        notes: "Hydrating layer before serum.",
        status: "info",
      },
      {
        id: "m-serum",
        productSlug: "luminous-barrier-serum",
        productName: "Luminous Barrier Serum",
        category: "Serum",
        notes: "Barrier and oil-balance support.",
        status: "positive",
      },
      {
        id: "m-cream",
        productSlug: "cloud-cream-moisturizer",
        productName: "Cloud Cream Moisturizer",
        category: "Moisturizer",
        notes: "Seals hydration before SPF.",
        status: "positive",
      },
      {
        id: "m-spf",
        productSlug: "mineral-veil-spf-50",
        productName: "Mineral Veil SPF 50",
        category: "Sunscreen",
        notes: "Final morning protection step.",
        status: "positive",
      },
    ],
  },
  {
    time: "evening",
    steps: [
      {
        id: "e-cleanse",
        productSlug: "gentle-milk-cleanser",
        productName: "Gentle Milk Cleanser",
        category: "Cleanser",
        notes: "Removes the day without stripping.",
        status: "neutral",
      },
      {
        id: "e-treatment",
        productSlug: "evening-renewal-treatment",
        productName: "Evening Renewal Treatment",
        category: "Treatment",
        notes: "Use slowly while monitoring dryness.",
        status: "caution",
      },
      {
        id: "e-cream",
        productSlug: "cloud-cream-moisturizer",
        productName: "Cloud Cream Moisturizer",
        category: "Moisturizer",
        notes: "Comforting final layer.",
        status: "positive",
      },
    ],
  },
];

export const analysisFindings: AnalysisFinding[] = [
  {
    title: "Hydration support",
    summary: "Humectants appear across several products in the routine.",
    status: "positive",
    value: "Strong",
  },
  {
    title: "Barrier care",
    summary: "Ceramides, panthenol, and niacinamide support a gentle routine.",
    status: "positive",
    value: "Strong",
  },
  {
    title: "Active overlap",
    summary: "Retinol and exfoliating acids should be spaced carefully.",
    status: "caution",
    value: "Moderate",
  },
  {
    title: "Usage frequency",
    summary: "Frequency details are needed for a more precise recommendation.",
    status: "info",
    value: "Needed",
  },
];

export const communityUsers: CommunityUser[] = [
  {
    username: "sofia-barrier",
    displayName: "Sofia Lane",
    avatarInitials: "SL",
    skinType: "Dry",
    mainConcern: "Barrier repair",
    goals: ["Hydration", "Comfort", "Gentle routine"],
    bio: "Sharing calm, barrier-first routines for winter skin.",
    sharedProducts: ["cloud-cream-moisturizer", "gentle-milk-cleanser"],
    routineDescription: "Milky cleanse, essence, rich moisturizer, and steady SPF.",
  },
  {
    username: "noor-glow",
    displayName: "Noor Vale",
    avatarInitials: "NV",
    skinType: "Combination",
    mainConcern: "Texture",
    goals: ["Smoother texture", "Oil balance"],
    bio: "Testing slow active introductions and simple morning layers.",
    sharedProducts: ["luminous-barrier-serum", "mineral-veil-spf-50"],
    routineDescription: "Hydration in the morning, measured renewal at night.",
  },
  {
    username: "elin-calm",
    displayName: "Elin Rowe",
    avatarInitials: "ER",
    skinType: "Sensitive",
    mainConcern: "Redness",
    goals: ["Calm look", "Fragrance awareness"],
    bio: "Prefers short routines and notes possible sensitivity triggers.",
    sharedProducts: ["gentle-milk-cleanser", "calm-water-essence"],
    routineDescription: "Gentle cleansing, a single hydrating step, then moisturizer.",
  },
];

export const communityPosts: CommunityPost[] = [
  {
    id: "post-barrier-week",
    username: "sofia-barrier",
    type: "routine update",
    title: "A quieter barrier week",
    body: "Keeping the routine simple helped my skin feel less tight. I paused actives and focused on cleanser, cream, and SPF.",
    productSlugs: ["gentle-milk-cleanser", "cloud-cream-moisturizer"],
    likes: 18,
    comments: [
      { id: "c1", author: "Maya", body: "This is the kind of reset I need." },
    ],
  },
  {
    id: "post-serum-note",
    username: "noor-glow",
    type: "product experience",
    title: "Niacinamide felt easiest in the morning",
    body: "The Luminous Barrier Serum sits well under sunscreen for me. I still avoid stacking too many actives.",
    productSlugs: ["luminous-barrier-serum", "mineral-veil-spf-50"],
    likes: 24,
    comments: [
      { id: "c2", author: "Sofia", body: "Love the slow approach." },
      { id: "c3", author: "Maya", body: "The SPF pairing is helpful." },
    ],
  },
  {
    id: "post-fragrance-question",
    username: "elin-calm",
    type: "ingredient question",
    title: "How do you track fragrance sensitivity?",
    body: "I am trying to separate dryness from possible fragrance sensitivity. Notes from anyone with reactive skin would help.",
    productSlugs: ["calm-water-essence"],
    likes: 11,
    comments: [
      { id: "c4", author: "Noor", body: "I compare one product at a time." },
    ],
  },
];

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getCommunityUser(username: string) {
  return communityUsers.find((user) => user.username === username);
}
