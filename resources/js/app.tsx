import { createInertiaApp } from '@inertiajs/react';

import StoreLayout from './components/layouts/store-layout';

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

void createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),
    layout: () => StoreLayout,
    progress: {
        color: '#4B5563',
    },
});
