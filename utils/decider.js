// Decision logic module

/**
 * Picks a random restaurant from the given array
 */
export function pickRandomRestaurant(restaurants) {
    if (!restaurants || restaurants.length === 0) {
        return null;
    }
    const randomIndex = Math.floor(Math.random() * restaurants.length);
    return restaurants[randomIndex];
}

/**
 * Validates if filters are applied
 */
export function hasFilters(filters) {
    return filters.cuisine || filters.price || filters.distance;
}

/**
 * Creates a filter object from form inputs
 */
export function createFilters(cuisineValue, priceValue, distanceValue) {
    const filters = {};

    if (cuisineValue) {
        filters.cuisine = cuisineValue;
    }
    if (priceValue) {
        filters.price = priceValue;
    }
    if (distanceValue) {
        filters.distance = distanceValue;
    }

    return filters;
}

/**
 * Formats distance for display
 */
export function formatDistance(distance) {
    const distanceMap = {
        'near': 'Within 5 min walk',
        'medium': 'Within 10 min walk',
        'far': 'Within 15 min walk'
    };
    return distanceMap[distance] || distance;
}
