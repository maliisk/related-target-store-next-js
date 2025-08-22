export async function GET() {
  return Response.json({ items: [] });
}

export async function POST(request) {
  const body = await request.json();
  return Response.json({ ok: true, item: body }, { status: 201 });
}
