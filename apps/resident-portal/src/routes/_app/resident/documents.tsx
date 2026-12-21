import { createFileRoute } from '@tanstack/react-router';
import { RequireArea, DocumentsPage } from '../../../App';

export const Route = createFileRoute('/_app/resident/documents')({ component: () => <RequireArea area="resident"><DocumentsPage /></RequireArea> });
