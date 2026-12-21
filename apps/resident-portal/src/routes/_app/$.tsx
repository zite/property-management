import { createFileRoute } from '@tanstack/react-router';
import { Fallback } from '../../App';

export const Route = createFileRoute('/_app/$')({ component: Fallback });
