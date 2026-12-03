/**
 * Private Circle member register (admin).
 *
 *   npm run members -- list
 *   npm run members -- approve someone@example.com ["Full name"]
 *   npm run members -- revoke someone@example.com
 *
 * Approving a member lets them request a sign-in link at /members/sign-in.
 * Revoking takes effect on their next page load. Uses the same DATA_DIR as the site.
 */
import { listMembers, setMemberStatus } from '../lib/store.ts';

const [cmd, email, name] = process.argv.slice(2);

async function main() {
  if (cmd === 'list') {
    const members = await listMembers();
    if (members.length === 0) return console.log('No members or requests yet.');
    for (const m of members.sort((a, b) => a.requestedAt.localeCompare(b.requestedAt))) {
      console.log(`${m.status.padEnd(9)} ${m.email.padEnd(36)} ${m.name}  (requested ${m.requestedAt.slice(0, 10)})`);
    }
    return;
  }
  if ((cmd === 'approve' || cmd === 'revoke') && email) {
    const m = await setMemberStatus(email, cmd === 'approve' ? 'approved' : 'revoked', name);
    return console.log(`${m.email} is now ${m.status}.`);
  }
  console.log('Usage: npm run members -- list | approve <email> [name] | revoke <email>');
  process.exitCode = 1;
}

main();
