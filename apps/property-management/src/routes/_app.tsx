import { createFileRoute } from '@tanstack/react-router';
import App from '../App';

export const Route = createFileRoute('/_app')({ ssr: 'data-only', component: App });
