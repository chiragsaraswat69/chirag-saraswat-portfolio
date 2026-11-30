# Prepare Chirag's portfolio for Vercel

## Scope
Configure this TanStack Start portfolio to produce Vercel-compatible deployment output without changing its content or publishing it.

## Steps
1. Select Nitro's Vercel preset in the existing Vite configuration while preserving Lovable preview behavior.
2. Verify the app still builds and that the deployment configuration targets Vercel output.
3. Review the final change and leave deployment/publishing to the user.

## Technical details
The project already includes Nitro through its Vite configuration helper. Use the existing `nitro` option to choose the Vercel preset; avoid extra adapters or a redundant `vercel.json` unless verification shows they are required.
