import Product from "./Product";

function Products({ products }) {
  return (
    <>
      <h3>Our Products</h3>
      <div className="row">
        {products.map((product) => (
          <Product
            key={product.id}
            title={product.title}
            price={product.price}
            thumbnail={product.thumbnail}
          />
        ))}
      </div>
    </>
  );
}

export default Products;
