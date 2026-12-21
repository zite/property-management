import { createFileRoute } from '@tanstack/react-router';
import { RequireArea, ResidentHomePage } from '../../../App';

export const Route = createFileRoute('/_app/resident/')({ component: () => <RequireArea area="resident"><ResidentHomePage /></RequireArea> });
