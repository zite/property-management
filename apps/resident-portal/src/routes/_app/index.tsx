import { createFileRoute } from '@tanstack/react-router';
import { Landing } from '../../App';

export const Route = createFileRoute('/_app/')({ component: Landing });
