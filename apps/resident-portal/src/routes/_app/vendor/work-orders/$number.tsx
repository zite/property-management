import { createFileRoute } from '@tanstack/react-router';
import { RequireArea, VendorWorkOrderPage } from '../../../../App';

export const Route = createFileRoute('/_app/vendor/work-orders/$number')({ component: () => <RequireArea area="vendor"><VendorWorkOrderPage /></RequireArea> });
