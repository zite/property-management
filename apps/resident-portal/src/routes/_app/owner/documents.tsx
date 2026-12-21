import { createFileRoute } from '@tanstack/react-router';
import { RequireArea, OwnerDocumentsPage } from '../../../App';

export const Route = createFileRoute('/_app/owner/documents')({ component: () => <RequireArea area="owner"><OwnerDocumentsPage /></RequireArea> });
