import { createFileRoute } from '@tanstack/react-router';
import { RequireArea, OwnerMessagesPage } from '../../../App';

export const Route = createFileRoute('/_app/owner/messages')({ component: () => <RequireArea area="owner"><OwnerMessagesPage /></RequireArea> });
