import { createFileRoute } from '@tanstack/react-router';
import { P, Page } from '../../../App';

export const Route = createFileRoute('/_app/messages/$thread')({ component: () => <Page page={P.messages} need="communications.send" /> });
