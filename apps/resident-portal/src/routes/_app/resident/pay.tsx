import { createFileRoute } from '@tanstack/react-router';
import { RequireArea, PayPage } from '../../../App';

export const Route = createFileRoute('/_app/resident/pay')({ component: () => <RequireArea area="resident"><PayPage /></RequireArea> });
