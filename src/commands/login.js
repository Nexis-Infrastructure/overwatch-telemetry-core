import { saveConfig } from '../config.js';

export async function loginCommand(args) {
  const endpoint = args.endpoint || 'https://api.overwatch.internal';

  console.log(`Authenticating against ${endpoint} ...`);

  // Stub auth flow — real deployments would hit a token exchange endpoint.
  // This generates a locally-scoped, low-privilege session token only.
  await new Promise((resolve) => setTimeout(resolve, 250));

  const session = {
    endpoint,
    authLevel: 'Default_User_0',
    sessionToken: `sess_${Math.random().toString(36).slice(2, 12)}`,
    issuedAt: new Date().toISOString()
  };

  saveConfig(session);

  console.log('✓ Logged in successfully.');
  console.log(`  Auth level: ${session.authLevel}`);
  console.log(`  Session:    ${session.sessionToken}`);
  console.log('');
  console.log('Note: Default_User_0 sessions are read-only and rate-limited.');
  console.log('Higher tiers require a hardware-bound key — see README.');
}
