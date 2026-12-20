import { Link } from '@inertiajs/react';
import { Search, UserRound, ShoppingBag } from 'lucide-react';

const navigation = [
    {label: 'LOJA', href: '/'},
    {label: 'CATEGORIAS', href: '/categories'},
    {label: 'SOBRE NÓS', href: '/about'},
    {label: 'CONTACTO', href: '/contact'},
];

export default function Header() {
    return (
        <header className='w-full border-b border-neutral-100 bg-white'>
            <div className='mx-auto flex h-16 max-w-7xl items-center justify-between px-6'>
                <Link 
                    href="/"
                    className='text-x1 font-black tracking-tight'
                >
                    V-Store
                </Link>

                <nav className='hidden items-center gap-8 md:flex'>
                    {navigation.map((item) => (
                        <Link
                            key={item.label}
                            href={item.href}
                            className='text-[10px] font-semibold tracking-wide text-neutral-800 transition-colors houver:text-neutral-400'
                        >
                            {item.label}
                        </Link>
                    ))}

                </nav>

                <div className='flex items-center gap-4'>
                    <button aria-label='Pesquisar'>
                        <Search size={15} strokeWidth={1.5}/>
                    </button>

                    <button aria-label='Minha conta'>
                        <UserRound size={15} strokeWidth={1.5}/>
                    </button>

                    <Link href='/cart' aria-label='Carrinho'>
                        <ShoppingBag size={15} strokeWidth={1.5}/>
                    </Link>
                </div>
            </div>
        </header>
    );
}