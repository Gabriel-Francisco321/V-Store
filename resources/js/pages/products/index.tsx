import { Link, router } from '@inertiajs/react';

import ProductGrid from '@/components/products/products-grid';

import type { PaginatedProducts } from '@/types/product';

interface ProductsIndexProps {
    products: PaginatedProducts;
    filters: {
        sort: string;
    };
}

export default function ProductsIndex({
    products,
    filters,
}: ProductsIndexProps) {

    function handleSortChange(value: string) {
        router.get(
            '/products',
            { sort: value },
            {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            },
        );
    }

    return (
        <div className="space-y-8">

            {/* Cabeçalho */}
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

            {/* Ordenação e quantidade */}
            <div className="flex items-center justify-between border-y border-neutral-200 py-4">

                <p className="text-xs text-neutral-500">
                    {products.total} artigos
                </p>

                <div className="flex items-center gap-2">
                    <label
                        htmlFor="sort"
                        className="text-xs text-neutral-500"
                    >
                        Ordenar:
                    </label>

                    <select
                        id="sort"
                        value={filters.sort}
                        onChange={(event) =>
                            handleSortChange(event.target.value)
                        }
                        className="bg-transparent text-xs outline-none"
                    >
                        <option value="latest">
                            Mais recentes
                        </option>

                        <option value="price_asc">
                            Menor preço
                        </option>

                        <option value="price_desc">
                            Maior preço
                        </option>
                    </select>
                </div>

            </div>

            {/* Produtos */}
            {products.data.length > 0 ? (
                <ProductGrid products={products.data} />
            ) : (
                <div className="py-20 text-center">
                    <p className="text-sm text-neutral-500">
                        Ainda não existem produtos disponíveis.
                    </p>
                </div>
            )}

            {/* Paginação */}
            {products.last_page > 1 && (
                <div className="flex items-center justify-center gap-2 pt-8">

                    {products.links.map((link, index) => (
                        <Link
                            key={index}
                            href={link.url ?? '#'}
                            preserveScroll
                            className={`flex h-9 min-w-9 items-center justify-center border px-3 text-xs ${
                                link.active
                                    ? 'border-neutral-950 bg-neutral-950 text-white'
                                    : 'border-neutral-200 text-neutral-600 hover:border-neutral-950'
                            } ${
                                !link.url
                                    ? 'pointer-events-none opacity-40'
                                    : ''
                            }`}
                            dangerouslySetInnerHTML={{
                                __html: link.label,
                            }}
                        />
                    ))}

                </div>
            )}

        </div>
    );
}
