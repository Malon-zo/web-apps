import { getRandomLink } from '#lib/server/links.js';
import { json } from '@sveltejs/kit';

export function GET() {
    const randomLink = getRandomLink();
    if (randomLink) {
        return json(randomLink, { status: 200 });
    } else {
        return json(
            { error: 'Baza jest pusta' },
            { status: 404 }
        );
    }
}
