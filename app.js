// Main application file
import { getAllRestaurants, getRestaurantsByFilter } from './data/restaurants.js';
import { pickRandomRestaurant, createFilters, formatDistance } from './utils/decider.js';

// Get DOM elements
const cuisineFilter = document.getElementById('cuisine-filter');
const priceFilter = document.getElementById('price-filter');
const distanceFilter = document.getElementById('distance-filter');
const decideButton = document.getElementById('decide-btn');
const surpriseButton = document.getElementById('surprise-btn');
const resultDiv = document.getElementById('result');

// Result display elements
const restaurantName = document.getElementById('restaurant-name');
const restaurantCuisine = document.getElementById('restaurant-cuisine');
const restaurantPrice = document.getElementById('restaurant-price');
const restaurantDistance = document.getElementById('restaurant-distance');
const restaurantDescription = document.getElementById('restaurant-description');

/**
 * Displays a restaurant in the result card
 */
function displayRestaurant(restaurant) {
    if (!restaurant) {
        alert('No restaurants match your criteria. Please try different filters!');
        return;
    }

    restaurantName.textContent = restaurant.name;
    restaurantCuisine.textContent = restaurant.cuisine.charAt(0).toUpperCase() + restaurant.cuisine.slice(1);
    restaurantPrice.textContent = restaurant.price;
    restaurantDistance.textContent = formatDistance(restaurant.distance);
    restaurantDescription.textContent = restaurant.description;

    resultDiv.classList.remove('hidden');
}

/**
 * Gets current filter values from the form
 */
function getCurrentFilters() {
    return createFilters(
        cuisineFilter.value,
        priceFilter.value,
        distanceFilter.value
    );
}

/**
 * Handles the "Decide for Me" button click
 * Uses filters to narrow down choices
 */
function handleDecide() {
    const filters = getCurrentFilters();
    const filteredRestaurants = getRestaurantsByFilter(filters);
    const chosenRestaurant = pickRandomRestaurant(filteredRestaurants);
    displayRestaurant(chosenRestaurant);
}

/**
 * Handles the "Surprise Me" button click
 * Ignores all filters and picks from all restaurants
 */
function handleSurprise() {
    const allRestaurants = getAllRestaurants();
    const chosenRestaurant = pickRandomRestaurant(allRestaurants);
    displayRestaurant(chosenRestaurant);
}

// Event listeners
decideButton.addEventListener('click', handleDecide);
surpriseButton.addEventListener('click', handleSurprise);
