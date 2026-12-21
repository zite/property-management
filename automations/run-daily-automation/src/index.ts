import { createAutomation } from 'zitejs/start';
import { runAutomation } from '@project/shared/server/automation';

/**
 * The daily run: recurring charges, late fees, rent reminders, renewal and
 * move-out tasks, preventive maintenance, vendor insurance and management
 * fees. Every step is idempotent, so a manual run from Settings never double-posts.
 */
export default createAutomation({
  description: 'Run the daily automation at 6am Mountain',
  on: { type: 'schedule', frequency: 'daily', interval: 1, times: ['06:00'], timezone: 'America/Denver' },
  run: () => runAutomation(),
});
