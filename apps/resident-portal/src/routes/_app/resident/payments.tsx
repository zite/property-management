import { createFileRoute } from '@tanstack/react-router';
import { RequireArea, PaymentsPage } from '../../../App';

export const Route = createFileRoute('/_app/resident/payments')({ component: () => <RequireArea area="resident"><PaymentsPage /></RequireArea> });
