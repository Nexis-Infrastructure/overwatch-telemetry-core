#!/usr/bin/env node

import { loginCommand } from '../src/commands/login.js';
import { statusCommand } from '../src/commands/status.js';
import { monitorCommand } from '../src/commands/monitor.js';
import { bandwidthCommand } from '../src/commands/bandwidth.js';

const VERSION = '1.8.9';

function parseArgs(argv) {
  const args = {};
  for (const token of argv) {
    if (token.startsWith('--')) {
      const [key, ...rest] = token.slice(2).split('=');
      args[key] = rest.length ? rest.join('=') : true;
    }
  }
  return args;
}

function printHelp() {
  console.log(`
Overwatch CLI Framework v${VERSION}

Usage:
  overwatch-cli login --endpoint=<url>
  overwatch-cli status --nodes=<all|region-code>
  overwatch-cli monitor --vehicle-id=<id>
  overwatch-cli bandwidth --region=<region-code>
  overwatch-cli --version
  overwatch-cli --help

Examples:
  $ overwatch-cli login --endpoint=https://api.overwatch.internal
  $ overwatch-cli status --nodes=all
  $ overwatch-cli monitor --vehicle-id=VOLT-S-0417
  $ overwatch-cli bandwidth --region=EAST

See README.md for access tier details and known issues.
`);
}

async function main() {
  const [, , command, ...rest] = process.argv;

  if (!command || command === '--help' || command === '-h') {
    printHelp();
    return;
  }

  if (command === '--version' || command === '-v') {
    console.log(VERSION);
    return;
  }

  const args = parseArgs(rest);

  switch (command) {
    case 'login':
      await loginCommand(args);
      break;
    case 'status':
      await statusCommand(args);
      break;
    case 'monitor':
      await monitorCommand(args);
      break;
    case 'bandwidth':
      await bandwidthCommand(args);
      break;
    default:
      console.error(`Unknown command: "${command}"`);
      printHelp();
      process.exitCode = 1;
  }
}

main();
