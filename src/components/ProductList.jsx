export default function ProductList({ title, products }) {
  return (
    <section className="product-section">
      <h2>{title}</h2>

      <ul className="product-list">
        {products.map((product) => (
          <li key={product.id} className="product-item">
            <span>
              {product.name}
              {product.label ? ` (${product.label})` : ""}
            </span>
            <strong>Rs. {product.price.toLocaleString()}</strong>
          </li>
        ))}
      </ul>
    </section>
  );
}