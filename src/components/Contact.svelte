<script>
  let { email } = $props();
  let name = $state('');
  let replyEmail = $state('');
  let message = $state('');
  let sending = $state(false);
  let status = $state('');
  let error = $state(false);

  async function submitContact(event) {
    event.preventDefault();
    if (sending) return;
    sending = true;
    status = '';
    error = false;
    try {
      const response = await fetch('https://blue-blog.bluedojo.workers.dev/api/submit', { method: 'POST', body: new FormData(event.currentTarget) });
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error('Submission failed');
      name = '';
      replyEmail = '';
      message = '';
      status = 'Thanks! Your message has been sent.';
    } catch {
      error = true;
      status = 'Your message could not be sent. Please try again or email me directly.';
    } finally {
      sending = false;
    }
  }
</script>

<div class="mx-auto max-w-2xl pt-10 sm:pt-14">
  <a href="#top" onclick={(e) => { e.preventDefault(); window.location.hash = ''; }} class="group mb-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-slate-400 transition hover:text-lime-300">
    <svg class="size-4 transition-transform group-hover:-translate-x-1" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M15.833 10H4.167M10 15.833L4.167 10 10 4.167" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" /></svg>
    Back to Portfolio
  </a>
  <p class="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-lime-300">Say hello</p>
  <h1 class="font-heading text-4xl font-semibold tracking-tight text-white sm:text-5xl">Let’s chat<span class="text-lime-300">.</span></h1>
  <p class="mt-4 text-base leading-7 text-slate-400">Have a question or an idea? I’d love to hear from you.</p>

  <form class="mt-8 space-y-5 rounded-2xl border border-white/[0.08] bg-[#10191e] p-6 sm:p-8" onsubmit={submitContact}>
    <div>
      <label for="contact-name" class="mb-2 block text-sm font-medium text-slate-200">Name</label>
      <input id="contact-name" name="name" autocomplete="name" maxlength="200" required bind:value={name} class="w-full rounded-xl border border-white/10 bg-[#0a1115] px-4 py-3 text-sm text-white focus:border-lime-300 focus:outline-none" />
    </div>
    <div>
      <label for="contact-email" class="mb-2 block text-sm font-medium text-slate-200">Email</label>
      <input id="contact-email" name="email" type="email" autocomplete="email" maxlength="254" required bind:value={replyEmail} class="w-full rounded-xl border border-white/10 bg-[#0a1115] px-4 py-3 text-sm text-white focus:border-lime-300 focus:outline-none" />
    </div>
    <div>
      <label for="contact-message" class="mb-2 block text-sm font-medium text-slate-200">Message</label>
      <textarea id="contact-message" name="message" rows="6" maxlength="10000" required bind:value={message} class="w-full rounded-xl border border-white/10 bg-[#0a1115] px-4 py-3 text-sm text-white focus:border-lime-300 focus:outline-none"></textarea>
    </div>
    <button type="submit" disabled={sending} class="rounded-full bg-lime-300 px-5 py-3 text-sm font-semibold text-[#0a1115] transition hover:bg-lime-200 disabled:opacity-50">{sending ? 'Sending…' : 'Send message'}</button>
    {#if status}<p role={error ? 'alert' : 'status'} class="text-sm text-slate-200">{status}</p>{/if}
    <p class="text-xs leading-5 text-slate-400">You can also email me directly at <a class="text-lime-300 underline underline-offset-4" href="mailto:{email}">{email}</a>.</p>
  </form>
</div>