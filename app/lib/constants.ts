export const EVENT_CATEGORIES = [
  'Music & Concerts',
  'Sports & Fitness',
  'Arts & Culture',
  'Food & Drink',
  'Technology',
  'Business & Networking',
  'Health & Wellness',
  'Travel & Outdoor',
  'Education & Workshops',
  'Games & Entertainment',
  'Community & Social',
  'Other',
] as const;

export const INTERESTS = [
  'Music',
  'Sports',
  'Art',
  'Technology',
  'Food',
  'Travel',
  'Fitness',
  'Gaming',
  'Reading',
  'Photography',
  'Dancing',
  'Cooking',
  'Hiking',
  'Movies',
  'Theater',
  'Volunteering',
] as const;

export const DEFAULT_PAGINATION = {
  page: 1,
  limit: 10,
  maxLimit: 100,
};

export const MAX_FILE_SIZE = 5 * 1024 * 1024;
export const ALLOWED_FILE_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
];
