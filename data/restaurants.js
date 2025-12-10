// Restaurant data module
export const restaurants = [
    {
        name: "Bella Italia",
        cuisine: "italian",
        price: "$$",
        distance: "near",
        description: "Authentic Italian pasta and pizza with a cozy atmosphere."
    },
    {
        name: "Taco Fiesta",
        cuisine: "mexican",
        price: "$",
        distance: "near",
        description: "Fresh tacos and burritos made daily with vibrant flavors."
    },
    {
        name: "Dragon Wok",
        cuisine: "asian",
        price: "$$",
        distance: "medium",
        description: "Pan-Asian cuisine featuring stir-fries and noodle dishes."
    },
    {
        name: "The Burger Joint",
        cuisine: "american",
        price: "$",
        distance: "near",
        description: "Classic American burgers with all the fixings."
    },
    {
        name: "Café Lumière",
        cuisine: "cafe",
        price: "$$",
        distance: "medium",
        description: "Charming café with salads, sandwiches, and fresh pastries."
    },
    {
        name: "Sushi Palace",
        cuisine: "asian",
        price: "$$$",
        distance: "far",
        description: "Premium sushi and sashimi in an elegant setting."
    },
    {
        name: "La Trattoria",
        cuisine: "italian",
        price: "$$$",
        distance: "medium",
        description: "Upscale Italian dining with wine pairings."
    },
    {
        name: "El Pueblo",
        cuisine: "mexican",
        price: "$$",
        distance: "far",
        description: "Traditional Mexican dishes with live mariachi music."
    },
    {
        name: "Downtown Diner",
        cuisine: "american",
        price: "$",
        distance: "medium",
        description: "Classic diner food with all-day breakfast."
    },
    {
        name: "The Coffee House",
        cuisine: "cafe",
        price: "$",
        distance: "near",
        description: "Cozy spot for coffee, pastries, and light meals."
    },
    {
        name: "Steakhouse Supreme",
        cuisine: "american",
        price: "$$$",
        distance: "far",
        description: "Premium steaks and fine dining experience."
    },
    {
        name: "Noodle Bar",
        cuisine: "asian",
        price: "$",
        distance: "near",
        description: "Quick and delicious ramen and noodle bowls."
    }
];

export function getAllRestaurants() {
    return [...restaurants];
}

export function getRestaurantsByFilter(filters) {
    return restaurants.filter(restaurant => {
        if (filters.cuisine && restaurant.cuisine !== filters.cuisine) {
            return false;
        }
        if (filters.price && restaurant.price !== filters.price) {
            return false;
        }
        if (filters.distance && restaurant.distance !== filters.distance) {
            return false;
        }
        return true;
    });
}
