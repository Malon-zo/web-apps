// @ts-nocheck
import { json } from '@sveltejs/kit';
import { listLinks, addLink, getLink, deleteLink, editLink } from '#lib/server/links.js';
import { isLink } from '#lib/server/validate-link.js';

export function GET({ params }) {
    let id = parseInt(params.id, 10);
    if (isNaN(id)) {
        return json(
            { error: 'Niepoprawny identyfikator linku' },
            { status: 400 }
        );
    }
    let link = getLink(id);
    if (link) {
        return json(link, { status: 200 });
    } else {
        return json(
            { error: 'Nie znaleziono linku' },
            { status: 404 }
        );
    }
}

export function DELETE({ params }) {
    let id = parseInt(params.id, 10);
    console.log(`Parameters received: ${JSON.stringify(params)}`);
    console.log(`Deleting link with id: ${id}`);
    deleteLink(id);
    return new Response(null, { status: 204 });
}

export async function PUT({ params, request }) {
    let id = parseInt(params.id, 10);
    if (isNaN(id)) {
        return json(
            { error: 'Niepoprawny identyfikator linku' },
            { status: 400 }
        );
    }
    let data;
    try {
        data = await request.json();
    } catch (e) {
        return json(
            { error: 'Niepoprawny JSON' },
            { status: 400 }
        );
    }
    if (!isLink(data)) {
        return json(
            { error: 'Niepoprawne dane linku' },
            { status: 400 }
        );
    }
    if (id != null) {
        const updatedLink = editLink(id, data.title, data.url);
        return json(updatedLink, { status: 200 });
    }
    return json(
        { error: 'Nieprawidłowe żądanie' },
        { status: 400 }
    );
}
