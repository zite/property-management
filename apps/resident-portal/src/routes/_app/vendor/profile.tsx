import { createFileRoute } from '@tanstack/react-router';
import { RequireArea, VendorProfilePage } from '../../../App';

export const Route = createFileRoute('/_app/vendor/profile')({ component: () => <RequireArea area="vendor"><VendorProfilePage /></RequireArea> });
