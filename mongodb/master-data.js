db = db.getSiblingDB('cities');

db.createCollection('cities');

db.cities.insertMany([
    {
        name: "Bangalore",
        country: "India"
    },
    {
        name: "Hyderabad",
        country: "India"
    }
]);
