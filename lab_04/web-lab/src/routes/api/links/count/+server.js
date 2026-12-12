import { getLinksCount } from '#lib/server/links.js';
import { json } from '@sveltejs/kit';

export function GET() {
    const countResult = getLinksCount();
    return json({ count: countResult?.count });
}
