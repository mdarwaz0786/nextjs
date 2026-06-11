import ProductCard from "./ProductCard";

function ProductGrid({ products, onAddToCart }) {
  return (
    <div className="grid grid-cols-4 gap-5">
      {products?.map((item) => (
        <ProductCard
          key={item?.id}
          product={item}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
};

export default ProductGrid;

