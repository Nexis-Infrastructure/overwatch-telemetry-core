import { loadConfig } from '../config.js';

const MOCK_NODES = [
  { id: 'NODE-EAST-01', region: 'Vanderhoof-Downtown', status: 'online', uptimePct: 99.982 },
  { id: 'NODE-EAST-02', region: 'Vanderhoof-Westside', status: 'online', uptimePct: 99.941 },
  { id: 'NODE-EAST-03', region: 'Vanderhoof-Rail-Corridor', status: 'degraded', uptimePct: 97.204 },
  { id: 'NODE-EAST-04', region: 'Vanderhoof-Downtown', status: 'online', uptimePct: 99.998 }
];

export async function statusCommand(args) {
  const config = loadConfig();
  if (!config) {
    console.error('Not logged in. Run `overwatch-cli login --endpoint=<url>` first.');
    process.exitCode = 1;
    return;
  }

  const filterNodes = args.nodes || 'all';
  console.log(`Fetching node status (filter: ${filterNodes}) from ${config.endpoint} ...`);
  await new Promise((resolve) => setTimeout(resolve, 200));

  console.log('');
  console.log('NODE ID           REGION                       STATUS     UPTIME%');
  console.log('---------------------------------------------------------------------');
  for (const node of MOCK_NODES) {
    console.log(
      node.id.padEnd(18) +
      node.region.padEnd(29) +
      node.status.padEnd(11) +
      node.uptimePct.toFixed(3)
    );
  }
  console.log('');

  const degraded = MOCK_NODES.filter((n) => n.status === 'degraded');
  if (degraded.length > 0) {
    console.log(`⚠ ${degraded.length} node(s) reporting degraded status.`);
  }
}
