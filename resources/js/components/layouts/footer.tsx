import { Link } from "lucide-react";

export default function Footer() {
    return (
        <footer className="mt-16 border-t border-neutral-200 bg-white">
            <div className="mx-auto max-w-7xl px-6 py-8">

                <div className="flex flex-col gap-5 sm:items-center sm:justify-between">
                    <div>
                        <Link
                            href="/"
                            className="text-lg font-black tracking-tight"
                        >
                            V-Store
                        </Link>
                        <p className="mt-2 text-[10px] text-neutral-500">
                            © 2026 VERÁN. Todos os direitos reservados.
                        </p>
                    </div>
                    
                    <nav className="flex flex-wrap gap-5 text-[10px] text-neutral-500">
                        <Link href="/contact">Contactos</Link>
                        <Link href="/shipping">Envios e devoluções</Link>
                        <Link href="/privacy">Privacidade</Link>
                    </nav>
                </div>
            </div>

        </footer>
    )
}