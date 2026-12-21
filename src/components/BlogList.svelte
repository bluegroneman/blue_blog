<script>
  import { getAllPosts } from '../lib/posts.js';

  let { onSelectPost, selectedTag = $bindable('all'), searchQuery = $bindable('') } = $props();

  const posts = getAllPosts();

  // Extract all unique tags
  const allTags = ['all', ...Array.from(new Set(posts.flatMap((p) => p.tags || [])))];

  const filteredPosts = $derived(
    posts.filter((post) => {
      const matchesTag = selectedTag === 'all' || (post.tags && post.tags.includes(selectedTag));
      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !query ||
        post.title.toLowerCase().includes(query) ||
        (post.description && post.description.toLowerCase().includes(query)) ||
        (post.tags && post.tags.some((t) => t.toLowerCase().includes(query)));
      return matchesTag && matchesSearch;
    })
  );
</script>

<div class="mx-auto max-w-4xl pt-10 sm:pt-14">
  <!-- Header -->
  <div class="mb-12">
    <a
      href="#top"
      onclick={(e) => {
        e.preventDefault();
        window.location.hash = '';
      }}
      class="group mb-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-slate-400 transition hover:text-lime-300"
    >
      <svg class="size-4 transition-transform group-hover:-translate-x-1" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M15.833 10H4.167M10 15.833L4.167 10 10 4.167" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
      Back to Portfolio
    </a>

    <p class="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-lime-300">Articles & Thoughts</p>
    <h1 class="font-heading text-4xl font-semibold tracking-tight text-white sm:text-5xl">The Blog<span class="text-lime-300">.</span></h1>
    <p class="mt-4 max-w-2xl text-base text-slate-400 sm:text-lg">
      Writings on DevOps, automation, systems engineering, testing, and modern tooling.
    </p>

    <!-- Filters & Search -->
    <div class="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <!-- Tag pills -->
      <div class="flex flex-wrap gap-1.5" role="group" aria-label="Filter posts by tag">
        {#each allTags as tag}
          <button
            type="button"
            aria-pressed={selectedTag === tag}
            class={`rounded-full px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider transition ${
              selectedTag === tag
                ? 'bg-lime-300 font-semibold text-[#0a1115]'
                : 'border border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/20 hover:text-white'
            }`}
            onclick={() => (selectedTag = tag)}
          >
            {tag}
          </button>
        {/each}
      </div>

      <!-- Search input -->
      <div class="relative w-full sm:w-64">
        <input
          type="search"
          aria-label="Search articles"
          placeholder="Search articles..."
          bind:value={searchQuery}
          class="w-full rounded-full border border-white/10 bg-[#10191e] px-4 py-2 pl-9 text-xs text-white placeholder-slate-500 transition focus:border-lime-300 focus:outline-none"
        />
        <svg class="pointer-events-none absolute left-3 top-2.5 size-3.5 text-slate-500" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="M17.5 17.5l-4.5-4.5m2-5a7 7 0 11-14 0 7 7 0 0114 0z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </div>
    </div>
  </div>

  <!-- Posts list -->
  <p class="sr-only" role="status">{filteredPosts.length} {filteredPosts.length === 1 ? 'article' : 'articles'} found.</p>
  {#if filteredPosts.length === 0}
    <div class="rounded-2xl border border-dashed border-white/10 p-12 text-center">
      <p class="text-sm text-slate-400">No posts found matching your criteria.</p>
      {#if selectedTag !== 'all' || searchQuery}
        <button
          type="button"
          class="mt-4 text-xs font-semibold text-lime-300 underline underline-offset-4 hover:text-lime-200"
          onclick={() => {
            selectedTag = 'all';
            searchQuery = '';
          }}
        >
          Reset filters
        </button>
      {/if}
    </div>
  {:else}
    <div class="space-y-6">
      {#each filteredPosts as post (post.slug)}
        <article class="group relative rounded-2xl border border-white/[0.08] bg-[#10191e] p-6 transition duration-200 hover:-translate-y-0.5 hover:border-lime-300/30 hover:bg-[#121e23] sm:p-8">
          <div class="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400 font-mono">
            <time datetime={post.date}>{post.formattedDate}</time>
            <span class="text-slate-600">·</span>
            <span>{post.readingTime}</span>
          </div>

          <h2 class="mt-3 font-heading text-xl font-semibold text-white transition group-hover:text-lime-300 sm:text-2xl">
            <a
              href={`#blog/${post.slug}`}
              onclick={(e) => {
                e.preventDefault();
                if (onSelectPost) onSelectPost(post.slug);
                window.location.hash = `blog/${post.slug}`;
              }}
              class="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime-300"
            >
              <span class="absolute inset-0" aria-hidden="true"></span>
              {post.title}
            </a>
          </h2>

          {#if post.description}
            <p class="mt-3 text-sm leading-relaxed text-slate-400">
              {post.description}
            </p>
          {/if}

          {#if post.tags && post.tags.length > 0}
            <div class="mt-5 flex flex-wrap gap-2 relative z-10">
              {#each post.tags as tag}
                <button
                  type="button"
                  class="rounded-full border border-white/10 bg-white/[0.02] px-2.5 py-0.5 font-mono text-[0.68rem] text-slate-400 transition hover:border-lime-300/30 hover:text-lime-200"
                  onclick={(e) => {
                    e.stopPropagation();
                    selectedTag = tag;
                  }}
                >
                  #{tag}
                </button>
              {/each}
            </div>
          {/if}
        </article>
      {/each}
    </div>
  {/if}
</div>
