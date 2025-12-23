function Product({ title, price, thumbnail }) {
  return (
    <div className="col">
      <div className="card d-flex flex-column h-100 shadow-sm">
        <img
          height={200}
          className="card-img-top object-fit-cover"
          src={thumbnail}
          alt={title}
        />
        <div className="card-body d-flex flex-column flex-grow-1">
          <p className="card-title">{title}</p>
          <p className="card-text">{price}</p>
          <div className="d-flex justify-content-between align-items-center mt-auto">
            <div className="btn-group">
              <button
                type="button"
                className="btn btn-sm btn-outline-secondary">
                Ajouter au panier
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Product;
