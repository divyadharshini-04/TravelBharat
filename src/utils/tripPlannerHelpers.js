import { getDestinationExtras } from '../data/destinationExtrasData.js';

export const PLANNER_SLOTS = [
  { id: 'morning', label: 'Morning' },
  { id: 'afternoon', label: 'Afternoon' },
  { id: 'evening', label: 'Evening' },
  { id: 'culinary', label: 'Meal / Food' }
];

export const DEFAULT_PLANNER_CHECKLIST = [
  // Clothing
  { id: 'cloth-weather', category: 'Clothing', text: 'Breathable cottons & region-appropriate layers (windproof / woollen for hills)', checked: false, custom: false },
  { id: 'cloth-modest', category: 'Clothing', text: 'Modest temple/monastery attire covering shoulders & knees + removable slip-on footwear', checked: false, custom: false },
  // Travel Documents
  { id: 'doc-id', category: 'Travel Documents', text: 'Government photo ID (Aadhaar/Passport) & printed + offline digital copies', checked: true, custom: false },
  { id: 'doc-visa', category: 'Travel Documents', text: 'e-Visa / Inner Line Permit (ILP/PAP if visiting border regions)', checked: false, custom: false },
  // Medicines & Personal Essentials
  { id: 'med-kit', category: 'Medicines & Personal Essentials', text: 'Personal prescriptions, ORS hydration salts, motion-sickness & basic first-aid kit', checked: false, custom: false },
  { id: 'med-sun', category: 'Medicines & Personal Essentials', text: 'Sunscreen, insect repellent, reusable water bottle & hand sanitizer', checked: false, custom: false },
  // Electronics
  { id: 'elec-adapter', category: 'Electronics', text: 'India Type D/M power adapter, portable power bank & offline maps downloaded', checked: false, custom: false },
  { id: 'elec-sim', category: 'Electronics', text: 'Active local 4G/5G SIM / eSIM & emergency helpline numbers saved (112, 1363)', checked: false, custom: false },
  // Booking Confirmations
  { id: 'book-stay', category: 'Booking Confirmations', text: 'Hotel check-in vouchers & rail/flight e-tickets saved offline', checked: false, custom: false },
  { id: 'book-monument', category: 'Booking Confirmations', text: 'ASI monument passes & safari / permit confirmations', checked: false, custom: false }
];

export const CHECKLIST_CATEGORY_ORDER = [
  'Clothing',
  'Travel Documents',
  'Medicines & Personal Essentials',
  'Electronics',
  'Booking Confirmations',
  'Custom Items'
];

export function parseDestinationsParam(paramDest, savedItems = []) {
  if (paramDest && typeof paramDest === 'string') {
    const parsed = Array.from(
      new Set(
        paramDest
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean)
      )
    );
    if (parsed.length > 0) return parsed;
  }
  if (Array.isArray(savedItems) && savedItems.length > 0 && savedItems[0]?.name) {
    return [savedItems[0].name];
  }
  return ['Jaipur'];
}

export function findDestinationMeta(destName, destinationsData = []) {
  if (!destName) return null;
  const target = destName.trim().toLowerCase();
  return (
    destinationsData.find((d) => d.name.toLowerCase() === target) ||
    destinationsData.find(
      (d) =>
        d.name.toLowerCase().includes(target) ||
        d.state.toLowerCase() === target ||
        d.slug.toLowerCase() === target
    ) ||
    null
  );
}

export function getPresetDailyRates(destName, destinationsData = []) {
  const matched = findDestinationMeta(destName, destinationsData);
  const extras = matched ? getDestinationExtras(matched) : null;
  if (extras?.budgetBreakdown) {
    return {
      sourceName: matched.name,
      sourceSlug: matched.slug,
      transport: extras.budgetBreakdown.transport,
      stay: extras.budgetBreakdown.stay,
      food: extras.budgetBreakdown.food,
      activities: extras.budgetBreakdown.activities
    };
  }
  return {
    sourceName: destName || 'Mid-Range India Average',
    sourceSlug: '',
    transport: 950,
    stay: 1850,
    food: 800,
    activities: 600
  };
}

export function calculateBudgetSummary({
  travelers = 1,
  days = 1,
  transport = 0,
  stay = 0,
  food = 0,
  activities = 0
}) {
  const safeTravelers = Math.max(1, Math.floor(Number(travelers) || 1));
  const safeDays = Math.max(1, Math.floor(Number(days) || 1));
  const cleanRate = (val) => Math.max(0, Math.round(Number(val) || 0));

  const rates = {
    transport: cleanRate(transport),
    stay: cleanRate(stay),
    food: cleanRate(food),
    activities: cleanRate(activities)
  };

  const multiplier = safeTravelers * safeDays;
  const totals = {
    transport: rates.transport * multiplier,
    stay: rates.stay * multiplier,
    food: rates.food * multiplier,
    activities: rates.activities * multiplier
  };

  const totalCost = totals.transport + totals.stay + totals.food + totals.activities;
  const perPersonCost = Math.round(totalCost / safeTravelers);
  const perDayGroupCost = Math.round(totalCost / safeDays);

  const safeDiv = totalCost > 0 ? totalCost : 1;
  const breakdown = [
    { key: 'stay', label: 'Accommodation', dailyRate: rates.stay, total: totals.stay, sharePercent: Math.round((totals.stay / safeDiv) * 100) },
    { key: 'transport', label: 'Transport', dailyRate: rates.transport, total: totals.transport, sharePercent: Math.round((totals.transport / safeDiv) * 100) },
    { key: 'food', label: 'Food & Dining', dailyRate: rates.food, total: totals.food, sharePercent: Math.round((totals.food / safeDiv) * 100) },
    { key: 'activities', label: 'Activities & Entry', dailyRate: rates.activities, total: totals.activities, sharePercent: Math.round((totals.activities / safeDiv) * 100) }
  ];

  return {
    travelers: safeTravelers,
    days: safeDays,
    totalCost,
    perPersonCost,
    perDayGroupCost,
    breakdown
  };
}

export function normalizeDayActivities(dayObj, dayIdx = 0) {
  if (Array.isArray(dayObj.activities)) {
    return {
      ...dayObj,
      notes: typeof dayObj.notes === 'string' ? dayObj.notes : '',
      activities: dayObj.activities.map((a, idx) => ({
        id: a.id || `act-${dayObj.day || dayIdx + 1}-${idx}`,
        slot: a.slot || 'morning',
        text: a.text || ''
      }))
    };
  }

  const converted = [];
  if (dayObj.morning) converted.push({ id: `act-${dayObj.day}-m`, slot: 'morning', text: dayObj.morning });
  if (dayObj.afternoon) converted.push({ id: `act-${dayObj.day}-a`, slot: 'afternoon', text: dayObj.afternoon });
  if (dayObj.evening) converted.push({ id: `act-${dayObj.day}-e`, slot: 'evening', text: dayObj.evening });
  if (dayObj.culinary) converted.push({ id: `act-${dayObj.day}-c`, slot: 'culinary', text: dayObj.culinary });

  return {
    day: dayObj.day || dayIdx + 1,
    title: dayObj.title || `Day ${dayIdx + 1}`,
    notes: typeof dayObj.notes === 'string' ? dayObj.notes : '',
    activities: converted
  };
}

export function normalizeItinerary(plan) {
  if (!plan) return null;
  return {
    ...plan,
    days: Array.isArray(plan.days) ? plan.days.map((d, idx) => normalizeDayActivities(d, idx)) : []
  };
}

export function buildGeneratedItinerary({
  destinations,
  durationDays,
  travelersType,
  travelersCount,
  startDate,
  interests = [],
  destinationsData = []
}) {
  const safeDests = Array.isArray(destinations) && destinations.length > 0 ? destinations : ['Jaipur'];
  const safeDays = Math.max(1, Math.min(30, Number(durationDays) || 4));
  const safeTravelers = Math.max(1, Math.min(50, Number(travelersCount) || 2));

  const days = [];
  for (let dayNum = 1; dayNum <= safeDays; dayNum++) {
    const destIndex = Math.min(
      safeDests.length - 1,
      Math.floor(((dayNum - 1) * safeDests.length) / safeDays)
    );
    const activeDest = safeDests[destIndex];
    const destMeta = findDestinationMeta(activeDest, destinationsData);
    const localDayOffset = dayNum - 1;

    let morning = '';
    let afternoon = '';
    let evening = '';
    let culinary = '';

    if (dayNum === 1) {
      morning = `Arrive in ${activeDest}, check in to your stay, and orient yourself around the central neighbourhood.`;
      afternoon = destMeta?.keyAttractions?.[0]?.title
        ? `Explore ${destMeta.keyAttractions[0].title}: ${destMeta.keyAttractions[0].desc}`
        : `Visit the primary landmarks and old quarters of ${activeDest} with a licensed guide.`;
      evening = interests.includes('Arts & Culture')
        ? `Walk through artisan bazaars and catch a regional cultural showcase in ${activeDest}.`
        : `Catch sunset from a scenic viewpoint and stroll through the evening market.`;
      culinary = destMeta?.localCuisine?.[0] || `Regional thali and freshly prepared local specialities in ${activeDest}.`;
    } else if (dayNum === safeDays) {
      morning = `Morning walk or heritage visit around ${activeDest} before check-out.`;
      afternoon = `Browse cooperative craft stores for textiles, spices, and locally made keepsakes.`;
      evening = `Conclude your trip with a relaxed farewell meal before onward transit.`;
      culinary = destMeta?.localCuisine?.[destMeta.localCuisine.length - 1] || 'Seasonal sweets, regional tea/coffee, and evening snacks.';
    } else {
      const attraction = destMeta?.keyAttractions?.[localDayOffset % Math.max(1, destMeta?.keyAttractions?.length || 1)];
      const exp = destMeta?.thingsToExperience?.[localDayOffset % Math.max(1, destMeta?.thingsToExperience?.length || 1)];
      morning = exp || `Early morning visit to a scenic landmark or nature trail in ${activeDest}.`;
      afternoon = attraction?.title
        ? `Visit ${attraction.title}: ${attraction.desc}`
        : `Discover local temples, museums, or countryside trails around ${activeDest}.`;
      evening = interests.includes('Wellness & Ayurveda')
        ? `Unwind with a traditional evening wellness therapy or quiet lakeside walk.`
        : `Relax at a heritage cafe, riverfront promenade, or sunset overlook in ${activeDest}.`;
      culinary =
        destMeta?.localCuisine?.[localDayOffset % Math.max(1, destMeta?.localCuisine?.length || 1)] ||
        'Regional street eats, slow-cooked curries, and local beverages.';
    }

    const subtitle =
      dayNum === 1
        ? `Arrival & Orientation (${activeDest})`
        : dayNum === safeDays
          ? `Markets & Departure (${activeDest})`
          : `${activeDest} Highlights`;

    days.push({
      day: dayNum,
      title: `Day ${dayNum}: ${subtitle}`,
      notes: '',
      activities: [
        { id: `d${dayNum}-m-${Date.now()}`, slot: 'morning', text: morning },
        { id: `d${dayNum}-a-${Date.now()}`, slot: 'afternoon', text: afternoon },
        { id: `d${dayNum}-e-${Date.now()}`, slot: 'evening', text: evening },
        { id: `d${dayNum}-c-${Date.now()}`, slot: 'culinary', text: culinary }
      ]
    });
  }

  return {
    id: Date.now().toString(),
    destinations: safeDests,
    durationDays: safeDays,
    travelersType,
    travelersCount: safeTravelers,
    startDate,
    interests,
    days,
    createdAt: new Date().toLocaleDateString('en-GB')
  };
}
