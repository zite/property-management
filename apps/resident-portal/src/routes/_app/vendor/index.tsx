import { createFileRoute } from '@tanstack/react-router';
import { RequireArea, VendorHomePage } from '../../../App';

export const Route = createFileRoute('/_app/vendor/')({ component: () => <RequireArea area="vendor"><VendorHomePage /></RequireArea> });
