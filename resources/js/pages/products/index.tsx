
import ProductGrid from '@/components/products/products-grid';

interface Product {
    id: number;
    name: string;
    slug: string;
    price: string;
    image: string;
}

interface ProductsIndexProps {
    products: Product[];
}

export default function ProductsIndex({
    products,
}: ProductsIndexProps) {
    return (
        <div className="space-y-8">

            {/* Cabeçalho do catálogo */}
            <section>
                <p className="mb-2 text-[10px] uppercase tracking-wider text-neutral-500">
                    Loja / Todas as peças
                </p>

                <h1 className="text-3xl font-bold tracking-tight">
                    CATÁLOGO
                </h1>

                <p className="mt-2 text-sm text-neutral-500">
                    Descubra as nossas peças essenciais para o dia a dia.
                </p>
            </section>

            {/* Informação sobre os produtos */}
            <div className="flex items-center justify-between border-y border-neutral-200 py-4">
                <p className="text-xs text-neutral-500">
                    {products.length} artigos
                </p>

                <p className="text-xs text-neutral-500">
                    Coleção atual
                </p>
            </div>

            {/* Grelha de produtos */}
            {products.length > 0 ? (
                <ProductGrid products={products} />
            ) : (
                <div className="py-20 text-center">
                    <p className="text-sm text-neutral-500">
                        Ainda não existem produtos disponíveis.
                    </p>
                </div>
            )}

        </div>
    );
}
