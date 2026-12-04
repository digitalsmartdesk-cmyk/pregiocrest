/**
 * Static design preview (GitHub Pages). Built with `npm run build:preview`.
 * In this mode there is no server: nobody can sign in, so no members-only data is ever
 * rendered, and forms do not submit.
 */
export const PREVIEW = process.env.NEXT_PUBLIC_STATIC_PREVIEW === '1';

/** Base path the site is served under (e.g. "/pregiocrest" on GitHub Pages). Empty in production. */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';
