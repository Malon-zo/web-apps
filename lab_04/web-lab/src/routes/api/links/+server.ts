import { json } from '@sveltejs/kit';
import { listLinks, addLink } from '#lib/server/links.js';
import { isLink } from '#lib/server/validate-link.js';

export function GET() {
    return json(listLinks());
}

export async function POST({ request }: { request: Request }) {
    let data;
    try {
        data = await request.json();
    } catch (e) {
        return json(
            { error: 'Niepoprawny JSON' },
            { status: 400 }
        );
    }
    if (data?.title != null) {
        data.title = data.title.trim();
        if (isLink(data)) {
            if (!data.url.startsWith('http://') && !data.url.startsWith('https://') || new URL(data.url) == null) {
                return json(
                    { error: 'Niepoprawny URL' },
                    { status: 400 }
                );
            }

            let link = addLink(data.title, data.url);
            return json(link, { status: 201 })
        } else {
            return json(
                { error: isLink.errors?.map(e => e.message).join(', ') },
                { status: 400 }
            );
        }
    }
}
