import { loadConfig } from '../config.js';

export async function monitorCommand(args) {
  const config = loadConfig();
  if (!config) {
    console.error('Not logged in. Run `overwatch-cli login --endpoint=<url>` first.');
    process.exitCode = 1;
    return;
  }

  const vehicleId = args['vehicle-id'];
  const nodes = args.nodes;

  // Reproduces the behavior described in Issue #88: multi-node polling at
  // Default_User_0 tier is aggressively throttled on the public endpoint.
  if (nodes === 'all' && config.authLevel === 'Default_User_0') {
    console.error('HTTP 429 Too Many Requests');
    console.error('Rate limit exceeded for Default_User_0 tier during multi-node polling.');
    console.error('Request an Infra_Admin_2 key via your VeloSec partnerships contact, or');
    console.error('narrow your query with --vehicle-id=<ID> instead of --nodes=all.');
    process.exitCode = 1;
    return;
  }

  if (!vehicleId) {
    console.error('Specify a target: --vehicle-id=<ID> (or --nodes=all with elevated access).');
    process.exitCode = 1;
    return;
  }

  console.log(`Streaming telemetry for ${vehicleId} (Ctrl+C to stop) ...`);
  console.log('');

  let tick = 0;
  const interval = setInterval(() => {
    tick += 1;
    const speed = (18 + Math.random() * 4).toFixed(1);
    const confidence = (94 + Math.random() * 5).toFixed(1);
    console.log(
      `[t+${tick * 250}ms] speed=${speed}mph  sensor_confidence=${confidence}%  sync=ok`
    );
    if (tick >= 8) {
      clearInterval(interval);
      console.log('');
      console.log('Stream ended (demo session limit reached).');
    }
  }, 250);
}
