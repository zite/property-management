import { createFileRoute } from '@tanstack/react-router';
import { RequireArea, MessagesPage } from '../../../App';

export const Route = createFileRoute('/_app/resident/messages')({ component: () => <RequireArea area="resident"><MessagesPage /></RequireArea> });
