import { createFileRoute } from '@tanstack/react-router';
import { RequireArea, OwnerHomePage } from '../../../App';

export const Route = createFileRoute('/_app/owner/')({ component: () => <RequireArea area="owner"><OwnerHomePage /></RequireArea> });
