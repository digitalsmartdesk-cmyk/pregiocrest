import { makeRouteHandler } from '@keystatic/next/route-handler';
import config from '@/keystatic.config';

const handler = makeRouteHandler({ config });

const disabled = () => process.env.NODE_ENV === 'production' && !process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO;
const notFound = () => new Response('Not found', { status: 404 });

export const GET = (req: Request) => (disabled() ? notFound() : handler.GET(req));
export const POST = (req: Request) => (disabled() ? notFound() : handler.POST(req));
