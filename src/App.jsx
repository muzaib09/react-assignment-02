import ProductList from "./components/ProductList";
import "./App.css";

const products = [
  { id: 1, name: "iPhone 15", price: 180000 },
  { id: 2, name: "Samsung Galaxy S24", price: 165000 },
  { id: 3, name: "AirPods Pro", price: 65000 },
  { id: 4, name: "Apple Watch SE", price: 85000 },
  { id: 5, name: "Dell Laptop", price: 140000 },
  { id: 6, name: "HP Monitor", price: 35000 },
  { id: 7, name: "Asus Keyboard", price: 12000 },
  { id: 8, name: "Sony Headphones", price: 45000 },
  { id: 9, name: "Acer Laptop", price: 110000 },
  { id: 10, name: "Logitech Mouse", price: 8000 },
  { id: 11, name: "Apple iPad", price: 95000 },
  { id: 12, name: "Samsung Tablet", price: 55000 },
];

export default function App() {
  // Question 1
  const question1 = [...products].sort((a, b) => a.price - b.price);

  // Question 2
  const question2 = products
    .filter((product) => product.price > 45000)
    .sort((a, b) => b.price - a.price);

  // Question 3
  const question3 = products.map((product) => ({
    ...product,
    price: Math.round(product.price * 1.1),
  }));

  // Question 4
  const question4 = products.filter((product) =>
    product.name.toLowerCase().startsWith("a"),
  );

  // Question 5
  const question5 = [...products].sort((a, b) => b.price - a.price).slice(0, 3);

  // Question 6
  const averagePrice =
    products.reduce((total, product) => total + product.price, 0) /
    products.length;

  const question6 = products.map((product) => ({
    ...product,
    label:
      product.price > averagePrice
        ? "Above average"
        : product.price < averagePrice
          ? "Below average"
          : "Average",
  }));

  return (
    <main className="app">
      <h1>Products</h1>

      <ProductList
        title="1) Sorted by Price (Low to High)"
        products={question1}
      />

      <ProductList
        title="2) Price Greater Than 45000 (High to Low)"
        products={question2}
      />

      <ProductList title="3) Prices Increased by 10%" products={question3} />

      <ProductList title="4) Names Starting With A" products={question4} />

      <ProductList
        title="5) Top 3 Most Expensive Products"
        products={question5}
      />

      <p>Average Price: Rs. {Math.round(averagePrice).toLocaleString()}</p>

      <ProductList
        title="6) Below Average / Above Average"
        products={question6}
      />
    </main>
  );
}
