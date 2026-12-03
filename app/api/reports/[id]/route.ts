import { promises as fs } from 'node:fs';
import path from 'node:path';
import { getReportFile } from '@/lib/content';
import { verifyReportSignature } from '@/lib/signing';

/**
 * Report download. Only reachable through a short-lived signed URL issued after the
 * download form; the PDFs live in /private/reports, never in /public.
 */
export async function GET(request: Request, ctx: RouteContext<'/api/reports/[id]'>) {
  const { id } = await ctx.params;
  const url = new URL(request.url);
  if (!verifyReportSignature(id, url.searchParams.get('exp'), url.searchParams.get('sig'))) {
    return new Response('This download link has expired. Please request the report again.', {
      status: 403,
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
    });
  }
  const file = await getReportFile(id);
  const dir = path.resolve(process.cwd(), 'private/reports');
  const target = file ? path.resolve(dir, file) : null;
  if (!target || !target.startsWith(dir + path.sep)) {
    return new Response('This report is not yet available. We will send it to you when it is published.', {
      status: 404,
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
    });
  }
  try {
    const body = await fs.readFile(target);
    return new Response(new Uint8Array(body), {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${path.basename(target).replace(/"/g, '')}"`,
        'Cache-Control': 'private, no-store',
        'X-Robots-Tag': 'noindex',
      },
    });
  } catch {
    return new Response('This report is not yet available.', { status: 404, headers: { 'Cache-Control': 'no-store' } });
  }
}
