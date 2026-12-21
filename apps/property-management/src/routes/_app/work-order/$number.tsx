import { createFileRoute } from '@tanstack/react-router';
import { LegacyWorkOrder } from '../../../App';

export const Route = createFileRoute('/_app/work-order/$number')({ component: LegacyWorkOrder });
