const message =
  'Headphone project workspace active: follow AGENTS.md (React + Vite, plain CSS only, minimal dependencies, frontend-only). ' +
  'Use the headphone-landing-workflow skill and headphone-ui-builder subagent for landing page UI updates.';

process.stdout.write(
  JSON.stringify({
    injectSteps: [
      {
        systemMessage: {
          systemMessage: message
        }
      }
    ]
  }) + '\n'
);
