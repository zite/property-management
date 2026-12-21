import { createFileRoute } from '@tanstack/react-router';
import { RequireArea, MaintenancePage } from '../../../../App';

export const Route = createFileRoute('/_app/resident/maintenance/')({ component: () => <RequireArea area="resident"><MaintenancePage /></RequireArea> });
