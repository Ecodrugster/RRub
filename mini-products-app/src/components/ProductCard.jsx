function ProductCard({ product }) {
  return (
    <div className="card">
      <h2>{product.name}</h2>

      <p>Price: ${product.price}</p>

      <p>Category: {product.category}</p>

      <button>Подробнее</button>
    </div>
  )
}

export default ProductCard