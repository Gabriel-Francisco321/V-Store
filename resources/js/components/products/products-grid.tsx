
import ProductCard from "./products-card";

interface Product {
    id: number;
    name: string;
    slug: string;
    price: string;
    image: string;
}

interface ProductGridProps {
    products: Product[];
}

export default function ProductGrid({
    products,
}: ProductGridProps) {
    return (
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4">

            {products.map((product) => (
                <ProductCard
                    key={product.id}
                    name={product.name}
                    price={product.price}
                    image={product.image}
                    slug={product.slug}
                />
            ))}

        </div>
    );
}
