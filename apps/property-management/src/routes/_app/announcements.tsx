import { createFileRoute } from '@tanstack/react-router';
import { P, Page } from '../../App';

export const Route = createFileRoute('/_app/announcements')({ component: () => <Page page={P.announcements} need="announcements.send" /> });
