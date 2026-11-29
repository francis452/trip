import { z } from 'zod';

/* ------------------------------------------------------------------ */
/* 枚举                                                               */
/* ------------------------------------------------------------------ */

export const attractionTypeSchema = z.enum(['historical', 'natural', 'mountain']);
export const seasonSchema = z.enum(['spring', 'summer', 'autumn', 'winter']);
export const suitabilityLevelSchema = z.union([
  z.literal(1),
  z.literal(2),
  z.literal(3),
  z.literal(4),
  z.literal(5),
]);
export const crowdSchema = z.enum(['low', 'medium', 'high']);
export const transportModeSchema = z.enum([
  'train',
  'flight',
  'car',
  'bus',
  'metro',
  'shuttle',
  'ropeway',
]);
export const tipCategorySchema = z.enum([
  'gear',
  'weather',
  'safety',
  'etiquette',
  'avoid-pitfall',
]);

/* ------------------------------------------------------------------ */
/* 子结构                                                             */
/* ------------------------------------------------------------------ */

export const imageAssetSchema = z.object({
  src: z.string().min(1),
  alt: z.string().min(1, '图片必须提供 alt 文本'),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  credit: z
    .object({
      source: z.string().min(1),
      author: z.string().optional(),
      url: z.string().optional(),
      title: z.string().optional(),
      license: z.string().optional(),
      licenseUrl: z.string().optional(),
      changes: z.string().optional(),
    })
    .optional(),
});

export const monthlyRatingSchema = z.object({
  month: z.number().int().min(1).max(12),
  level: suitabilityLevelSchema,
  note: z.string().min(1),
});

export const seasonGuideSchema = z.object({
  season: seasonSchema,
  temperature: z.string().min(1),
  weather: z.string().min(1),
  crowd: crowdSchema,
  description: z.string().min(1),
  tips: z.array(z.string().min(1)).min(1),
});

export const transportOptionSchema = z.object({
  mode: transportModeSchema,
  from: z.string().optional(),
  duration: z.string().min(1),
  frequency: z.string().optional(),
  cost: z.string().min(1),
  steps: z.array(z.string().min(1)).min(1),
  notes: z.string().optional(),
});

export const ticketTypeSchema = z.object({
  name: z.string().min(1),
  audience: z.string().min(1),
  price: z.string().min(1),
  note: z.string().optional(),
});

export const itineraryStopSchema = z.object({
  time: z.string().min(1),
  name: z.string().min(1),
  duration: z.string().min(1),
  transport: z.string().optional(),
  highlight: z.string().optional(),
  meal: z.string().optional(),
});

export const itineraryDaySchema = z.object({
  day: z.number().int().positive(),
  title: z.string().min(1),
  summary: z.string().min(1),
  stops: z.array(itineraryStopSchema).min(1),
});

export const itinerarySchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  days: z.number().int().positive(),
  suitableFor: z.string().min(1),
  totalCost: z.string().min(1),
  dayPlans: z.array(itineraryDaySchema).min(1),
});

export const checkpointSchema = z.object({
  name: z.string().min(1),
  location: z.string().min(1),
  stayDuration: z.string().min(1),
  description: z.string().min(1),
  photoTip: z.string().optional(),
  crowdTip: z.string().optional(),
});

export const foodRecommendationSchema = z.object({
  area: z.string().min(1),
  name: z.string().min(1),
  cuisine: z.string().min(1),
  recommendedDishes: z.array(z.string().min(1)).min(1),
  pricePerPerson: z.string().min(1),
  openingHours: z.string().optional(),
  isAvoid: z.boolean().optional(),
  reason: z.string().optional(),
});

export const hotelSuggestionSchema = z.object({
  area: z.string().min(1),
  pros: z.string().min(1),
  cons: z.string().min(1),
  tiers: z
    .array(
      z.object({
        tier: z.enum(['budget', 'comfort', 'premium']),
        priceRange: z.string().min(1),
        note: z.string().optional(),
      }),
    )
    .min(1),
  bookingTip: z.string().optional(),
});

export const tipSchema = z.object({
  category: tipCategorySchema,
  title: z.string().min(1),
  content: z.string().min(1),
});

export const practicalInfoSchema = z.object({
  openingHours: z.string().min(1),
  contact: z.string().min(1),
  address: z.string().min(1),
  emergency: z.string().optional(),
  officialSite: z.string().optional(),
  wechatOfficial: z.string().optional(),
  transportToSite: z.string().optional(),
});

export const relatedAttractionSchema = z.object({
  slug: z.string().min(1),
  reason: z.string().min(1),
});

export const regionSchema = z.object({
  province: z.string().min(1),
  city: z.string().min(1),
  address: z.string().min(1),
});

export const statsSchema = z.object({
  suggestedDays: z.number().int().positive(),
  ticketPriceRange: z.string().min(1),
  bestSeason: seasonSchema,
  openHours: z.string().min(1),
  rating: z.number().min(1).max(5),
});

export const bestTimeSchema = z.object({
  monthly: z.array(monthlyRatingSchema),
  seasons: z.array(seasonGuideSchema),
  recommendedWindows: z.array(z.string().min(1)).min(1),
});

export const ticketsSchema = z.object({
  types: z.array(ticketTypeSchema).min(1),
  booking: z.object({
    channels: z.array(z.string().min(1)).min(1),
    advanceDays: z.string().min(1),
    releaseTime: z.string().optional(),
    quotaNote: z.string().optional(),
  }),
  freePolicy: z.array(z.string().min(1)).min(1),
  notes: z.array(z.string().min(1)).min(1),
});

export const transportSchema = z.object({
  arrival: z.array(transportOptionSchema).min(1),
  local: z.array(transportOptionSchema).min(1),
});

/* ------------------------------------------------------------------ */
/* 主实体                                                             */
/* ------------------------------------------------------------------ */

export const attractionSchema = z.object({
  order: z.number().int().positive(),
  slug: z.string().min(1),
  name: z.string().min(1),
  shortName: z.string().min(1),
  tagline: z.string().min(1),
  intro: z.string().min(80, '导语至少 80 字'),
  type: attractionTypeSchema,
  region: regionSchema,
  geo: z.object({
    lat: z.number().min(-90).max(90),
    lng: z.number().min(-180).max(180),
  }),
  cover: imageAssetSchema,
  gallery: z.array(imageAssetSchema),
  highlights: z.array(z.string().min(1)),
  stats: statsSchema,
  bestTime: bestTimeSchema,
  transport: transportSchema,
  tickets: ticketsSchema,
  itineraries: z.array(itinerarySchema),
  checkpoints: z.array(checkpointSchema),
  food: z.array(foodRecommendationSchema),
  hotels: z.array(hotelSuggestionSchema),
  tips: z.array(tipSchema),
  practical: practicalInfoSchema,
  related: z.array(relatedAttractionSchema),
  body: z.string().default(''),
  lastVerified: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'lastVerified 必须为 YYYY-MM-DD'),
});

export const attractionListSchema = z.array(attractionSchema);

/* ------------------------------------------------------------------ */
/* 推断出的 TS 类型                                                   */
/* ------------------------------------------------------------------ */

export type AttractionType = z.infer<typeof attractionTypeSchema>;
export type Season = z.infer<typeof seasonSchema>;
export type SuitabilityLevel = z.infer<typeof suitabilityLevelSchema>;
export type TransportMode = z.infer<typeof transportModeSchema>;
export type TipCategory = z.infer<typeof tipCategorySchema>;
export type ImageAsset = z.infer<typeof imageAssetSchema>;
export type MonthlyRating = z.infer<typeof monthlyRatingSchema>;
export type SeasonGuide = z.infer<typeof seasonGuideSchema>;
export type TransportOption = z.infer<typeof transportOptionSchema>;
export type TicketType = z.infer<typeof ticketTypeSchema>;
export type Itinerary = z.infer<typeof itinerarySchema>;
export type ItineraryDay = z.infer<typeof itineraryDaySchema>;
export type ItineraryStop = z.infer<typeof itineraryStopSchema>;
export type Checkpoint = z.infer<typeof checkpointSchema>;
export type FoodRecommendation = z.infer<typeof foodRecommendationSchema>;
export type HotelSuggestion = z.infer<typeof hotelSuggestionSchema>;
export type Tip = z.infer<typeof tipSchema>;
export type PracticalInfo = z.infer<typeof practicalInfoSchema>;
export type RelatedAttraction = z.infer<typeof relatedAttractionSchema>;
export type Attraction = z.infer<typeof attractionSchema>;
