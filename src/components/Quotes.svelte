<script>
  const quotes = [
    {
      title: 'Roots',
      text: '“Human beings have roots by virtue of their real, active, and natural participation in the life of a community which preserves in living shape particular treasures of the past and particular expectations for the future.”',
      author: 'Simone Weil'
    },
    {
      title: 'Greener Grass',
      text: 'The grass is not, in fact, always greener on the other side of the fence. No, not at all. Fences have nothing to do with it. The grass is greenest where it is watered. When crossing over fences, carry water with you and tend the grass wherever you may be.',
      author: 'Robert Fulghum'
    },
    {
      title: 'Attention and Awareness',
      text: 'The really important kind of freedom involves attention and awareness and discipline, and being able truly to care about other people and to sacrifice for them over and over in myriad petty, unsexy ways every day. That is real freedom. That is being educated, and understanding how to think. The alternative is unconsciousness, the default setting, the rat race, the constant gnawing sense of having had, and lost, some infinite thing.',
      author: 'David Foster Wallace'
    },
    {
      title: 'Self Knowledge',
      text: '“It is not enough to know that two and two makes four, but we’ve got to know somehow that it’s right to be honest and just with our brothers. It’s not enough to know all about our philosophical and mathematical disciplines, but we’ve got to know the simple disciplines of being honest and loving and just with all humanity. If we don’t learn it, we will destroy ourselves by the misuse of our own powers.”',
      author: 'Martin Luther King Jr.'
    },
    {
      title: 'Biking Bliss',
      text: '“When the spirits are low, when the day appears dark, when work becomes monotonous, when hopes seem hardly worth having, just mount a bicycle and go for a good spin down the road, without thought of anything but the ride you are taking.”',
      author: 'Arthur Conan Doyle'
    },
    {
      title: 'Loving Character',
      text: '“Only people who are capable of loving strongly can also suffer great sorrow, but this same necessity of loving serves to counteract their grief and heals them.”',
      author: 'Virginia Woolf'
    },
    {
      title: 'River run',
      text: 'When you do things from your soul, the rubber itself moves through you. Freshness and a deep joy are signs is the current.',
      author: 'Rumi'
    }
  ];

  let searchQuery = $state('');
  const filteredQuotes = $derived(quotes.filter((quote) => {
    const query = searchQuery.trim().toLowerCase();
    return !query || [quote.title, quote.text, quote.author || ''].some((value) => value.toLowerCase().includes(query));
  }));
</script>

<div class="mx-auto max-w-4xl pt-10 sm:pt-14">
  <div class="mb-12">
    <a href="#top" onclick={(e) => { e.preventDefault(); window.location.hash = ''; }} class="group mb-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-slate-400 transition hover:text-lime-300">
      <svg class="size-4 transition-transform group-hover:-translate-x-1" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M15.833 10H4.167M10 15.833L4.167 10 10 4.167" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" /></svg>
      Back to Portfolio
    </a>
    <p class="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-lime-300">Words worth keeping</p>
    <h1 class="font-heading text-4xl font-semibold tracking-tight text-white sm:text-5xl">Quotes<span class="text-lime-300">.</span></h1>
    <p class="mt-4 max-w-2xl text-base text-slate-400 sm:text-lg">A few words that have stuck with me.</p>
    <div class="mt-8 w-full sm:w-64">
      <input type="search" aria-label="Search quotes" placeholder="Search quotes..." bind:value={searchQuery} class="w-full rounded-full border border-white/10 bg-[#10191e] px-4 py-2 text-xs text-white placeholder-slate-500 transition focus:border-lime-300 focus:outline-none" />
    </div>
  </div>

  <p class="sr-only" role="status">{filteredQuotes.length} {filteredQuotes.length === 1 ? 'quote' : 'quotes'} found.</p>
  {#if filteredQuotes.length === 0}
    <div class="rounded-2xl border border-dashed border-white/10 p-12 text-center">
      <p class="text-sm text-slate-400">No quotes found matching your search.</p>
      <button type="button" class="mt-4 text-xs font-semibold text-lime-300 underline underline-offset-4 hover:text-lime-200" onclick={() => (searchQuery = '')}>Clear search</button>
    </div>
  {:else}
    <div class="space-y-6">
      {#each filteredQuotes as quote (quote.title)}
        <article class="rounded-2xl border border-white/[0.08] bg-[#10191e] p-6 sm:p-8">
          <h2 class="font-heading text-xl font-semibold text-white sm:text-2xl">{quote.title}</h2>
          <blockquote class="mt-4 text-sm leading-7 text-slate-400 sm:text-base">“{quote.text}”</blockquote>
          {#if quote.author}
            <p class="mt-5 font-mono text-xs text-lime-300">— {quote.author}</p>
          {/if}
        </article>
      {/each}
    </div>
  {/if}
</div>