import { type Product } from "../types";

interface Props {
    product: Product;
}

const ProductCard = ({ product }: Props) => {
    return (
        <div className="bg-white p-4 rounded-2xl shadow-md hover:shadow-lg transition">
            <h3 className="text-lg font-semibold">{product.name}</h3>
            <p className="text-gray-500">Category: {product.category}</p>
            <p className="text-blue-600 font-bold mt-2"> ₹ {product.price}</p>
        </div>
    );
};

export default ProductCard;