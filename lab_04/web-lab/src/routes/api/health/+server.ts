import { json } from '@sveltejs/kit'

export async function POST({ request }) {
const data = await request.json();
// tutaj sprawdzamy i przetwarzamy dane
return json({ received: data });
}
