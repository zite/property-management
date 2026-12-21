import { createZiteRouter } from 'zitejs/start';
import { routeTree } from './routeTree.gen';

export function getRouter() {
  return createZiteRouter({ routeTree, defaultPreload: 'intent' });
}
