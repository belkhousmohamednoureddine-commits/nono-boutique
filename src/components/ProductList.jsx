import ProductCard from "./ProductCard";

const ProductList = ({ produits }) => {
  return (
    <div className="product-list">
      {produits.map((produit) => (
        <ProductCard
          key={produit.id}
          titre={produit.title}
          prix={produit.price}
          image={produit.thumbnail}
        />
      ))}
    </div>
  );
};

export default ProductList;