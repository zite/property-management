import { createFileRoute } from '@tanstack/react-router';
import { SettingsRedirect } from '../../../App';

export const Route = createFileRoute('/_app/settings/')({ component: SettingsRedirect });
