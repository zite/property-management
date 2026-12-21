import { createFileRoute } from '@tanstack/react-router';
import { RequireArea, ApprovalsPage } from '../../../App';

export const Route = createFileRoute('/_app/owner/approvals')({ component: () => <RequireArea area="owner"><ApprovalsPage /></RequireArea> });
