import { createFileRoute } from '@tanstack/react-router';
import { RequireArea, StatementsPage } from '../../../App';

export const Route = createFileRoute('/_app/owner/statements')({ component: () => <RequireArea area="owner"><StatementsPage /></RequireArea> });
