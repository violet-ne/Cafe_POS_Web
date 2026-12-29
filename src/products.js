// Product catalog - in memory arrays
// Prices in cents to avoid float rounding issues

export const products = [
  // Coffee
  { id: 1, name: "Latte", price: 250, category: "Coffee", image: "☕" },
  { id: 2, name: "Americano", price: 200, category: "Coffee", image: "☕" },
  { id: 3, name: "Espresso", price: 180, category: "Coffee", image: "☕" },
  { id: 4, name: "Cappuccino", price: 260, category: "Coffee", image: "☕" },
  { id: 5, name: "Flat White", price: 270, category: "Coffee", image: "☕" },
  // Tea
  { id: 6, name: "Green Tea", price: 200, category: "Tea", image: "🍵" },
  { id: 7, name: "Black Tea", price: 180, category: "Tea", image: "🍵" },
  { id: 8, name: "Earl Grey", price: 210, category: "Tea", image: "🍵" },
  { id: 9, name: "Chamomile", price: 190, category: "Tea", image: "🍵" },
  // Food
  { id: 10, name: "Croissant", price: 175, category: "Food", image: "🥐" },
  { id: 11, name: "Muffin", price: 150, category: "Food", image: "🧁" },
  { id: 12, name: "Sandwich", price: 350, category: "Food", image: "🥪" },
  { id: 13, name: "Cookies", price: 125, category: "Food", image: "🍪" },
  // Juice
  { id: 14, name: "Orange Juice", price: 300, category: "Juice", image: "🍊" },
  { id: 15, name: "Apple Juice", price: 280, category: "Juice", image: "🍎" },
  { id: 16, name: "Smoothie", price: 400, category: "Juice", image: "🥤" },
];

// Format cents to dollar string
export const money = (cents) => `$${(cents / 100).toFixed(2)}`;
