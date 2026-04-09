import { type Product } from "../types";
import ProductCard from "./ProductCard";

interface Props {
    products: Product[];
}

const ProductList = ({ products }: Props) => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
            {products.map((product) => (
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
    );
};

export default ProductList;