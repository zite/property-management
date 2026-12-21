import { createFileRoute } from '@tanstack/react-router';
import { RequireArea, NewRequestPage } from '../../../../App';

export const Route = createFileRoute('/_app/resident/maintenance/new')({ component: () => <RequireArea area="resident"><NewRequestPage /></RequireArea> });
