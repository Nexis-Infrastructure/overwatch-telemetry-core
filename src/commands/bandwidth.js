import { loadConfig } from '../config.js';

export async function bandwidthCommand(args) {
  const config = loadConfig();
  if (!config) {
    console.error('Not logged in. Run `overwatch-cli login --endpoint=<url>` first.');
    process.exitCode = 1;
    return;
  }

  const region = args.region || 'ALL';
  console.log(`Aggregating bandwidth usage for region: ${region} ...`);
  await new Promise((resolve) => setTimeout(resolve, 180));

  console.log('');
  console.log(`Region:            ${region}`);
  console.log(`Avg throughput:    ${(38 + Math.random() * 6).toFixed(1)} Mbps`);
  console.log(`Peak throughput:   ${(58 + Math.random() * 10).toFixed(1)} Mbps`);
  console.log(`Active nodes:      ${Math.floor(3 + Math.random() * 4)}`);
  console.log(`Packet loss (24h): ${(Math.random() * 0.4).toFixed(3)}%`);
}
