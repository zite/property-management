import { createFileRoute } from '@tanstack/react-router';
import { Redirect } from '../../App';

export const Route = createFileRoute('/_app/$')({ component: () => <Redirect to="/home" /> });
