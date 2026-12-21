import { createFileRoute } from '@tanstack/react-router';
import { RequireArea, LeasePage } from '../../../App';

export const Route = createFileRoute('/_app/resident/lease')({ component: () => <RequireArea area="resident"><LeasePage /></RequireArea> });
