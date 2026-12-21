<script>
  import { getPostBySlug } from '../lib/posts.js';

  let { slug, onBack, onSelectTag } = $props();

  const post = $derived(getPostBySlug(slug));
</script>

<div class="mx-auto max-w-3xl pt-10 sm:pt-14">
  <!-- Back navigation -->
  <a
    href="#blog"
    onclick={(e) => {
      e.preventDefault();
      if (onBack) onBack();
      window.location.hash = 'blog';
    }}
    class="group mb-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-slate-400 transition hover:text-lime-300"
  >
    <svg class="size-4 transition-transform group-hover:-translate-x-1" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M15.833 10H4.167M10 15.833L4.167 10 10 4.167" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
    Back to all articles
  </a>

  {#if !post}
    <div class="rounded-2xl border border-dashed border-white/10 p-12 text-center">
      <h2 class="font-heading text-2xl font-semibold text-white">Article not found</h2>
      <p class="mt-2 text-sm text-slate-400">The requested article could not be located.</p>
      <a
        href="#blog"
        onclick={(e) => {
          e.preventDefault();
          if (onBack) onBack();
          window.location.hash = 'blog';
        }}
        class="mt-6 inline-block text-xs font-semibold text-lime-300 underline underline-offset-4"
      >
        View all articles
      </a>
    </div>
  {:else}
    <article>
      <!-- Post Meta Header -->
      <header class="border-b border-white/10 pb-8">
        <div class="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-slate-400">
          {#if post.formattedDate}
            <time datetime={post.date}>{post.formattedDate}</time>
            <span class="text-slate-600">·</span>
          {/if}
          <span>{post.readingTime}</span>
        </div>

        <h1 class="mt-4 font-heading text-3xl font-bold tracking-tight text-white sm:text-5xl sm:leading-[1.15]">
          {post.title}
        </h1>

        {#if post.description}
          <p class="mt-5 text-lg leading-relaxed text-slate-300">
            {post.description}
          </p>
        {/if}

        {#if post.tags && post.tags.length > 0}
          <div class="mt-6 flex flex-wrap gap-2">
            {#each post.tags as tag}
              <button
                type="button"
                class="rounded-full border border-lime-300/20 bg-lime-300/[0.06] px-3 py-1 font-mono text-xs text-lime-200 transition hover:bg-lime-300/15"
                onclick={() => {
                  if (onSelectTag) onSelectTag(tag);
                  window.location.hash = 'blog';
                }}
              >
                #{tag}
              </button>
            {/each}
          </div>
        {/if}
      </header>

      <!-- Markdown Rendered Body -->
      <div class="prose-content py-10">
        {@html post.html}
      </div>

      <!-- Footer back / share -->
      <footer class="mt-12 border-t border-white/10 pt-8 flex items-center justify-between">
        <a
          href="#blog"
          onclick={(e) => {
            e.preventDefault();
            if (onBack) onBack();
            window.location.hash = 'blog';
          }}
          class="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-slate-400 transition hover:text-lime-300"
        >
          <svg class="size-4 transition-transform group-hover:-translate-x-1" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M15.833 10H4.167M10 15.833L4.167 10 10 4.167" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          All articles
        </a>

        <a
          href="#top"
          onclick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          class="font-mono text-xs text-slate-400 hover:text-white"
        >
          ↑ Back to top
        </a>
      </footer>
    </article>
  {/if}
</div>

<style>
  :global(.prose-content) {
    color: #cbd5e1;
    font-size: 1.05rem;
    line-height: 1.8;
  }

  :global(.prose-content > *:first-child) {
    margin-top: 0;
  }

  /* Hide redundant first h1 if it repeats the post title */
  :global(.prose-content > h1:first-child) {
    display: none;
  }

  :global(.prose-content h1),
  :global(.prose-content h2),
  :global(.prose-content h3),
  :global(.prose-content h4) {
    color: #ffffff;
    font-family: 'Space Grotesk', system-ui, sans-serif;
    font-weight: 600;
    letter-spacing: -0.025em;
    margin-top: 2.25rem;
    margin-bottom: 1rem;
    scroll-margin-top: 5rem;
  }

  :global(.prose-content h1) {
    font-size: 2rem;
  }

  :global(.prose-content h2) {
    font-size: 1.5rem;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    padding-bottom: 0.5rem;
  }

  :global(.prose-content h3) {
    font-size: 1.25rem;
  }

  :global(.prose-content p) {
    margin-top: 1.25rem;
    margin-bottom: 1.25rem;
  }

  :global(.prose-content strong) {
    color: #ffffff;
    font-weight: 600;
  }

  :global(.prose-content a) {
    color: #6ab0af;
    text-decoration: underline;
    text-underline-offset: 4px;
    transition: color 0.15s ease;
  }

  :global(.prose-content a:hover) {
    color: #ffefd2;
  }

  :global(.prose-content ul),
  :global(.prose-content ol) {
    margin-top: 1.25rem;
    margin-bottom: 1.25rem;
    padding-left: 1.5rem;
  }

  :global(.prose-content ul) {
    list-style-type: disc;
  }

  :global(.prose-content ol) {
    list-style-type: decimal;
  }

  :global(.prose-content li) {
    margin-top: 0.5rem;
    margin-bottom: 0.5rem;
  }

  :global(.prose-content li::marker) {
    color: #6ab0af;
  }

  :global(.prose-content blockquote) {
    border-left: 3px solid #6ab0af;
    padding-left: 1.25rem;
    margin: 1.5rem 0;
    color: #94a3b8;
    font-style: italic;
  }

  :global(.prose-content .pull-quote) {
    margin: 2.5rem 0;
    border-left: 3px solid #6ab0af;
    padding: 0.5rem 0 0.5rem 1.5rem;
    color: #ffefd2;
    font-family: 'Space Grotesk', system-ui, sans-serif;
    font-size: clamp(1.35rem, 3vw, 1.75rem);
    line-height: 1.4;
  }

  :global(.prose-content .poem) {
    margin: 3rem 0 0;
    padding: clamp(1.5rem, 4vw, 2.5rem);
    border: 1px solid rgba(106, 176, 175, 0.3);
    border-radius: 1rem;
    background: #10191e;
  }

  :global(.prose-content .poem figcaption) {
    color: #67e8f9;
    font-size: 0.85rem;
    line-height: 1.6;
  }

  :global(.prose-content .poem blockquote) {
    margin: 1.5rem 0 0;
    border: 0;
    padding: 0;
    color: #94a3b8;
    font-style: normal;
  }

  :global(.prose-content .poem blockquote p:last-child) {
    margin-bottom: 0;
  }

  :global(.prose-content hr) {
    border: none;
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    margin: 2.5rem 0;
  }

  :global(.prose-content code) {
    font-family: 'DM Mono', monospace;
    font-size: 0.88em;
    background: rgba(255, 255, 255, 0.07);
    color: #67e8f9;
    padding: 0.2rem 0.4rem;
    border-radius: 4px;
    border: 1px solid rgba(255, 255, 255, 0.08);
  }

  :global(.prose-content pre) {
    background: #060b0e;
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 12px;
    padding: 1.25rem;
    overflow-x: auto;
    margin: 1.5rem 0;
  }

  :global(.prose-content pre code) {
    background: transparent;
    border: none;
    padding: 0;
    color: #e2e8f0;
    font-size: 0.9rem;
    line-height: 1.6;
  }

  :global(.prose-content table) {
    width: 100%;
    margin: 1.5rem 0;
    border-collapse: collapse;
    font-size: 0.95rem;
  }

  :global(.prose-content th),
  :global(.prose-content td) {
    border: 1px solid rgba(255, 255, 255, 0.1);
    padding: 0.75rem 1rem;
    text-align: left;
  }

  :global(.prose-content th) {
    background: rgba(255, 255, 255, 0.04);
    color: #ffffff;
    font-weight: 600;
  }
</style>
