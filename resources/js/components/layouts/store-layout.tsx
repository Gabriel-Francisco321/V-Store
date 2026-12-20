import type { ReactNode } from "react";

import Header from "./header";
import Footer from "./footer";

interface StoreLayoutProps {
    children: ReactNode;
}

export default function StoreLayout ({
    children,
}: StoreLayoutProps){
    return (
        <div className="min-h-screen bg-white text-neutral-950">
            <Header />

            <main className="mx-auto w-full max-w-7xl px-6 py-8">
                {children}
            </main>

            <Footer />
        </div>
    )
}