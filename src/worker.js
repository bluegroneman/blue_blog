export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith('/api/')) return env.ASSETS.fetch(request);
    if (url.pathname !== '/api/submit') return Response.json({ ok: false, error: 'not_found' }, { status: 404 });
    if (request.method !== 'POST') return Response.json({ ok: false, error: 'method_not_allowed' }, { status: 405, headers: { Allow: 'POST' } });

    let data;
    try {
      data = await request.formData();
    } catch {
      return Response.json({ ok: false, error: 'invalid_form' }, { status: 400 });
    }
    const fields = ['name', 'email', 'message'].map((key) => data.getAll(key));
    if (fields.some((values) => values.length !== 1 || typeof values[0] !== 'string')) {
      return Response.json({ ok: false, error: 'invalid_form' }, { status: 400 });
    }
    const [name, email, message] = fields.map(([value]) => value.trim());
    if (!name || name.length > 200 || /[\r\n]/.test(name) || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message || message.length > 10000) {
      return Response.json({ ok: false, error: 'invalid_form' }, { status: 400 });
    }

    try {
      await env.EMAIL.send({
        from: 'blue@groneman.org',
        to: 'bluegroneman10@gmail.com',
        subject: `New contact message from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      });
    } catch {
      return Response.json({ ok: false, error: 'send_failed' }, { status: 500 });
    }
    return Response.json({ ok: true });
  },
};