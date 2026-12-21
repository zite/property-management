import { createFileRoute } from '@tanstack/react-router';
import { RequireArea, RequestPage } from '../../../../App';

export const Route = createFileRoute('/_app/resident/maintenance/$number')({ component: () => <RequireArea area="resident"><RequestPage /></RequireArea> });
