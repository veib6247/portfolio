import type { ExtensionAPI } from '@earendil-works/pi-coding-agent';

const localVercel = new Set(['build', 'dev', 'inspect', 'list', 'ls', 'logs', 'whoami', 'help', '--help', '--version']);

// Literal command matching, not a shell parser. See ../README.md for limits.
function needsApproval(command: string): boolean {
  const text = command.replace(/\\\r?\n/g, '').replace(/['"`]/g, '');
  return text.split(/[;&|()\n]/).some((part) => {
    const words = part.trim().split(/\s+/);
    return words.some((word, i) => {
      const bin = word.split('/').pop();
      const next = words[i + 1];
      if (bin === 'git') {
        // Global flags such as -C and -c can precede the subcommand.
        return next === 'push' || (next?.startsWith('-') && words.includes('push', i + 2));
      }
      if (bin === 'gh') return next === 'pr' && words[i + 2] === 'merge';
      if (bin === 'vercel' || bin === 'vc' || bin?.startsWith('vercel@')) {
        // Bare CLI, flags alone and directory arguments can all deploy.
        return !localVercel.has(next);
      }
      return false;
    });
  });
}

export default function releaseGuard(pi: ExtensionAPI) {
  pi.on('tool_call', async (event, ctx) => {
    if (event.toolName !== 'bash') return;
    const command = event.input.command;
    if (typeof command !== 'string' || !needsApproval(command)) return;

    if (ctx.hasUI) {
      try {
        const approved = await ctx.ui.confirm('Allow this release command once?', command, { timeout: 60_000 });
        if (approved === true) return;
      } catch {
        // A failed dialog is not approval.
      }
    }
    return { block: true, reason: 'Release command requires explicit approval.' };
  });
}
