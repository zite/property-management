import { createFileRoute } from '@tanstack/react-router';
import { RequireArea, OwnerPropertyPage } from '../../../../App';

export const Route = createFileRoute('/_app/owner/properties/$id')({ component: () => <RequireArea area="owner"><OwnerPropertyPage /></RequireArea> });
