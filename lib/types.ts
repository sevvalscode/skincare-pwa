export type StatusTone = "positive" | "neutral" | "caution" | "info";

export type ProductCategory =
  | "Cleanser"
  | "Essence"
  | "Serum"
  | "Treatment"
  | "Moisturizer"
  | "Sunscreen";

export type RoutineTime = "morning" | "evening";

export type UserProfile = {
  name: string;
  username: string;
  avatarInitials: string;
};

export type SkinProfile = {
  skinType: string;
  sensitivity: string;
  concerns: string[];
  goals: string[];
  avoidIngredients: string[];
  fragrancePreference: string;
  experienceLevel: string;
};

export type Ingredient = {
  name: string;
  role: string;
  category: string;
  explanation: string;
  status: StatusTone;
};

export type Product = {
  slug: string;
  name: string;
  brand: string;
  category: ProductCategory;
  shortDescription: string;
  routinePlacement: RoutineTime[] | "not assigned";
  keyIngredients: string[];
  ingredients: Ingredient[];
  status: StatusTone;
  color: string;
  usage: {
    position: string;
    suitability: string;
    frequency: string;
    cautions: string;
  };
};

export type RoutineStep = {
  id: string;
  productSlug: string;
  productName: string;
  category: ProductCategory;
  notes: string;
  status: StatusTone;
};

export type Routine = {
  time: RoutineTime;
  steps: RoutineStep[];
};

export type AnalysisFinding = {
  title: string;
  summary: string;
  status: StatusTone;
  value: string;
};

export type CommunityUser = {
  username: string;
  displayName: string;
  avatarInitials: string;
  skinType: string;
  mainConcern: string;
  goals: string[];
  bio: string;
  sharedProducts: string[];
  routineDescription: string;
};

export type Comment = {
  id: string;
  author: string;
  body: string;
};

export type CommunityPost = {
  id: string;
  username: string;
  type: "product experience" | "routine update" | "ingredient question";
  title: string;
  body: string;
  productSlugs: string[];
  likes: number;
  comments: Comment[];
};
