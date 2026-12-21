import { createFileRoute } from '@tanstack/react-router';
import { RequireArea, VendorPaymentsPage } from '../../../App';

export const Route = createFileRoute('/_app/vendor/payments')({ component: () => <RequireArea area="vendor"><VendorPaymentsPage /></RequireArea> });
