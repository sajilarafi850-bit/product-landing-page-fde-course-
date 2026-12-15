import fs from 'node:fs';

function readStdin() {
  try {
    const raw = fs.readFileSync(0, 'utf8').trim();
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function output(payload) {
  process.stdout.write(JSON.stringify(payload) + '\n');
}

const input = readStdin();
const toolCall = input.toolCall || {};
const toolName = String(toolCall.name || '').toLowerCase();
const args = toolCall.args || {};

// 1. Block CSS preprocessor files (.scss, .sass, .less, .styl) per AGENTS.md (Plain CSS Only)
if (toolName === 'write_file' || toolName === 'edit_file') {
  const filePath = String(args.Path || args.path || '');
  if (/\.(scss|sass|less|styl)$/i.test(filePath)) {
    output({
      decision: 'deny',
      reason:
        'AGENTS.md requires plain CSS only (.css). Do not add CSS preprocessor files unless explicitly requested by the user.'
    });
    process.exit(0);
  }
}

// 2. Prompt before installing CSS frameworks, preprocessors, or backend packages via npm/pnpm/yarn
if (toolName === 'run_command') {
  const cmd = String(args.CommandLine || args.commandLine || '');
  const isPkgInstall = /\b(npm\s+(i|install|add)|pnpm\s+add|yarn\s+add)\b/i.test(cmd);

  if (isPkgInstall) {
    const restrictedPkgs = [
      'tailwindcss',
      'bootstrap',
      'bulma',
      'sass',
      'less',
      'stylus',
      'styled-components',
      '@emotion',
      '@mui',
      '@chakra-ui',
      'express',
      'fastify',
      'koa',
      'mongoose',
      'prisma'
    ];

    const matched = restrictedPkgs.find((pkg) =>
      new RegExp(`(^|\\s|['"])${pkg.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(@|\\s|['"]|$)`, 'i').test(cmd)
    );

    if (matched) {
      output({
        decision: 'ask',
        reason: `Installing "${matched}" may violate AGENTS.md (plain CSS only, minimal dependencies, frontend-only). Confirm if you explicitly want to add it.`
      });
      process.exit(0);
    }
  }
}

output({ decision: 'allow' });
