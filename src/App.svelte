<script>
  import { onMount } from 'svelte';
  import { getAllPosts } from './lib/posts.js';
  import BlogList from './components/BlogList.svelte';
  import BlogPost from './components/BlogPost.svelte';
  import Quotes from './components/Quotes.svelte';
  import Contact from './components/Contact.svelte';
  import portrait from './assets/blue-portrait.jpg';

  const email = 'blue@groneman.org';

  const filters = [
    ['all', 'Everything'],
    ['work', 'Work'],
    ['education', 'Education']
  ];
  let filter = $state('all');

  const items = [
    {
      kind: 'work', when: '2025 – now',
      title: 'Tech & Systems Coordinator', org: 'Wyoming Outdoor Council', place: 'Lander, Wyoming',
      bullets: ['Providing IT support and services to staff', 'Building Cybersecurity workshops and trainings', 'Establishing healthy cybersecurity framework based on ISO and CIS']
    },
    {
      kind: 'education', when: '2023 – 2025',
      title: 'BS Data Analytics', org: 'Western Governors University', place: 'Utah',
      bullets: ['Data analysis with Python', 'Data wrangling with R', 'Statistics and machine learning', 'Project management']
    },
    {
      kind: 'work', when: '2022 – 2025',
      title: 'DevOps Engineer', org: 'Language I/O', place: 'Remote',
      bullets: [
        'Built an end-to-end testing framework that saved 72 labor hours every month',
        'Coordinated several teams to migrate from MySQL to Postgres with zero downtime',
        'Facilitated several data migrations of critical-path data',
        'Delivered IT support across the organization',
        'Worked within Scrum and Kanban'
      ]
    },
    {
      kind: 'work', when: '2021 – 2022',
      title: 'Independent Contractor', org: 'Self-employed', place: 'Remote',
      bullets: [
        'Conservation-focused interactive display for the Water for Wildlife Foundation',
        'IT triage and support for the Fort Washakie School District',
        'Custom JavaScript website for Almost Home Wyoming'
      ]
    },
    {
      kind: 'work', when: '2020 – 2021',
      title: 'IT&S Analyst', org: 'SageWest Healthcare, Lander Regional Hospital', place: 'Lander, Wyoming',
      bullets: [
        'Triaged IT requests for a facility with 350+ active employees',
        'Worked closely with staff to understand problems and provide simple solutions',
        'Coordinated with vendors to install new software and hardware',
        'Built Python software to automate business applications',
        'Voted Employee of the Month by colleagues'
      ]
    },
    {
      kind: 'work', when: '2019 – 2020',
      title: 'Digital Campaign Coordinator', org: 'NOLS', place: 'Wilderness education nonprofit',
      bullets: [
        'Analyzed data with SQL, Python, and HubSpot',
        'Automated tasks with Python and REST APIs, saving 140+ hours every year',
        'Led digital campaigns that grew a large contact database',
        'Worked with designers, developers, and writers on successful marketing campaigns'
      ]
    },
    {
      kind: 'work', when: '2018 – 2019',
      title: 'Web Intern', org: 'NOLS', place: 'Wilderness education nonprofit',
      bullets: [
        'Built web features with JavaScript and CSS for an international nonprofit',
        'Built webpages with designers and developers, focused on user experience',
        'Tested pages with end users during a major website overhaul'
      ]
    },
    {
      kind: 'education', when: '2016 – 2018',
      title: 'AAS Computer Science', org: 'Central Wyoming College', place: 'Riverton, Wyoming',
      bullets: ['Graduated with honors', 'Treasurer, National Society of Leadership and Success']
    }
  ];

  const certs = [
    ['AWS Cloud Practitioner', 'Amazon Web Services'],
    ['Data Analyst Practitioner', 'WGU'],
    ['Data Engineering Practitioner', 'WGU'],
    ['Data+', 'CompTIA'],
    ['Project+', 'CompTIA'],
    ['Linux Pro', 'TestOut']
  ];

  const tools = [
    'Postgres', 'MySQL', 'MariaDB', 'SQL', 'Python', 'Pandas', 'R', 'Shell',
    'Selenium', 'Playwright', 'JavaScript', 'React', 'HTML & CSS', 'Excel',
    'IT infrastructure', 'Documentation', 'Exiting Vim'
  ];

  // Blog data
  const posts = getAllPosts();
  const recentPosts = posts.slice(0, 3);

  // Simple client-side routing
  // Routes: 'home' | 'blog' | 'post' | 'quotes' | 'contact'
  let currentRoute = $state('home');
  let currentPostSlug = $state('');
  let selectedBlogTag = $state('all');
  let blogSearchQuery = $state('');

  function parseHash() {
    const hash = window.location.hash.replace(/^#\/?/, '');
    if (hash.startsWith('blog/')) {
      const slug = hash.replace(/^blog\//, '');
      currentRoute = 'post';
      currentPostSlug = slug;
    } else if (hash === 'blog') {
      currentRoute = 'blog';
      currentPostSlug = '';
    } else if (hash === 'quotes') {
      currentRoute = 'quotes';
      currentPostSlug = '';
    } else if (hash === 'contact') {
      currentRoute = 'contact';
      currentPostSlug = '';
    } else {
      currentRoute = 'home';
      currentPostSlug = '';
    }
  }

  onMount(() => {
    parseHash();
    window.addEventListener('hashchange', parseHash);
    return () => window.removeEventListener('hashchange', parseHash);
  });

  function navigateTo(route, slug = '') {
    if (route === 'post' && slug) {
      window.location.hash = `blog/${slug}`;
    } else if (route === 'blog') {
      window.location.hash = 'blog';
    } else if (route === 'quotes') {
      window.location.hash = 'quotes';
    } else if (route === 'contact') {
      window.location.hash = 'contact';
    } else {
      window.location.hash = '';
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
</script>

<svelte:head>
  <title>Blue Groneman · Systems Engineer</title>
  <meta name="description" content="IT and Systems Engineer in Lander, Wyoming. Experience, education, certifications, and technical writing." />
  <meta name="theme-color" content="#0a1115" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
  <link
    href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap"
    rel="stylesheet"
  />
</svelte:head>

<div class="min-h-screen overflow-hidden bg-[#0a1115] text-slate-200 selection:bg-lime-300 selection:text-[#0a1115]">
  <a href="#main-content" onclick={(event) => { event.preventDefault(); document.getElementById('main-content')?.focus(); }} class="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-[#0a1115] focus:p-4 focus:text-white">Skip to main content</a>
  <header class="relative isolate border-b border-white/10">
    <div aria-hidden="true" class="pointer-events-none absolute -top-40 right-[-8rem] -z-10 h-[34rem] w-[34rem] rounded-full bg-cyan-400/10 blur-[110px]"></div>
    <div class="mx-auto max-w-6xl px-5 sm:px-8">
      <nav class="flex items-center justify-between border-b border-white/10 py-5" aria-label="Main navigation">
        <a
          href="#top"
          onclick={(e) => {
            if (currentRoute !== 'home') {
              e.preventDefault();
              navigateTo('home');
            }
          }}
          class="group flex items-center gap-3 text-sm font-semibold tracking-wide text-white no-underline"
        >
          <span class="grid size-9 place-items-center rounded-xl bg-lime-300 font-heading text-sm font-bold text-[#0a1115] transition-transform group-hover:rotate-6">BG</span>
          <span>Blue Groneman<span class="text-lime-300">.</span></span>
        </a>
        <div class="flex items-center gap-3 text-xs font-medium text-slate-400 sm:gap-8 sm:text-sm">
          {#if currentRoute === 'home'}
            <a class="font-semibold text-lime-300 transition-colors hover:text-lime-200" href="#blog" onclick={(e) => { e.preventDefault(); navigateTo('blog'); }}>Blog</a>
          {:else}
            <a class="transition-colors hover:text-white" href="#top" onclick={(e) => { e.preventDefault(); navigateTo('home'); }}>Home</a>
            <a class={`transition-colors hover:text-white ${currentRoute === 'blog' ? 'font-semibold text-lime-300' : ''}`} href="#blog" onclick={(e) => { e.preventDefault(); navigateTo('blog'); }}>Blog</a>
          {/if}
          <a class={`transition-colors hover:text-white ${currentRoute === 'quotes' ? 'font-semibold text-lime-300' : ''}`} href="#quotes" onclick={(e) => { e.preventDefault(); navigateTo('quotes'); }}>Quotes</a>
          <a class={`transition-colors hover:text-white ${currentRoute === 'contact' ? 'font-semibold text-lime-300' : ''}`} href="#contact" onclick={(e) => { e.preventDefault(); navigateTo('contact'); }}>Contact</a>
        </div>
      </nav>

      {#if currentRoute === 'home'}
        <div id="top" class="grid gap-12 py-16 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-20 lg:py-24">
          <div>
            <p class="mb-6 inline-flex items-center gap-2 rounded-full border border-lime-300/20 bg-lime-300/[0.07] px-3 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-lime-200">
              <span class="size-1.5 rounded-full bg-lime-300 shadow-[0_0_12px_2px_rgba(106,176,175,0.55)]"></span>
              Automation · Data · Systems
            </p>
            <h1 class="max-w-3xl font-heading text-5xl font-semibold leading-[1.04] tracking-[-0.055em] text-white sm:text-6xl lg:text-7xl">
              Hi, I’m Blue. A <span class="text-lime-300">human</span> focused tech expert.
            </h1>
            <p class="mt-7 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg sm:leading-8">
              I’ve spent over eight years helping people solve tech problems, untangle systems, and automate the boring stuff. I’m happiest working alongside a good team.
            </p>
            <div class="mt-8 flex flex-wrap items-center gap-4">
              <a href="#contact" class="group inline-flex items-center gap-2 rounded-full bg-lime-300 px-5 py-3 text-sm font-semibold text-[#0a1115] transition hover:bg-lime-200">
                Let’s chat
                <svg class="size-4 transition-transform group-hover:translate-x-1" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4.167 10h11.666M10 4.167 15.833 10 10 15.833" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" /></svg>
              </a>
              <button
                type="button"
                onclick={() => navigateTo('blog')}
                class="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 text-sm font-semibold text-white transition hover:border-white/20 hover:bg-white/[0.08]"
              >
                Read Blog
              </button>
              <span class="text-sm text-slate-500">Lander, Wyoming <span class="text-slate-700">/</span> MST</span>
            </div>
            <a class="mt-4 inline-block text-sm text-slate-400 underline decoration-slate-700 underline-offset-4 transition hover:text-white hover:decoration-lime-300" href="#contact">Contact me</a>
          </div>

          <div class="relative mx-auto w-full max-w-md lg:ml-auto">
            <div aria-hidden="true" class="absolute -inset-5 rounded-[2rem] border border-dashed border-white/10"></div>
            <img src={portrait} alt="Blue Groneman standing outdoors among autumn trees" class="relative aspect-[4/5] w-full rounded-[1.65rem] border border-white/10 object-cover object-center shadow-2xl shadow-black/30" />
          </div>
        </div>
      {/if}
    </div>
  </header>

  <main id="main-content" tabindex="-1" class="mx-auto max-w-6xl px-5 pb-20 sm:px-8 sm:pb-28">
    {#if currentRoute === 'home'}
      <!-- Latest Articles Section on Homepage -->
      {#if posts.length > 0}
        <section id="blog-preview" class="scroll-mt-8 pt-16 sm:pt-24" aria-labelledby="blog-heading">
          <div class="mb-10 flex flex-col gap-6 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p class="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-lime-300">Fresh from the blog</p>
              <h2 id="blog-heading" class="font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl">Latest Articles<span class="text-lime-300">.</span></h2>
              <p class="mt-3 max-w-xl text-sm leading-6 text-slate-500">Notes, lessons learned, and deep-dives into automation and systems.</p>
            </div>
            <a
              href="#blog"
              onclick={(e) => {
                e.preventDefault();
                navigateTo('blog');
              }}
              class="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-lime-300 transition hover:text-lime-200"
            >
              View all posts
              <svg class="size-4 transition-transform group-hover:translate-x-1" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M4.167 10h11.666M10 4.167 15.833 10 10 15.833" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </a>
          </div>

          <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {#each recentPosts as post (post.slug)}
              <article class="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#10191e] p-6 transition duration-200 hover:-translate-y-1 hover:border-lime-300/30 hover:bg-[#121e23]">
                <div>
                  <div class="flex items-center justify-between font-mono text-[0.68rem] text-slate-500">
                    <time datetime={post.date}>{post.formattedDate}</time>
                    <span>{post.readingTime}</span>
                  </div>
                  <h3 class="mt-3 font-heading text-lg font-semibold text-white transition group-hover:text-lime-300">
                    <a
                      href={`#blog/${post.slug}`}
                      onclick={(e) => {
                        e.preventDefault();
                        navigateTo('post', post.slug);
                      }}
                      class="rounded-sm"
                    >
                      {post.title}
                    </a>
                  </h3>
                  {#if post.description}
                    <p class="mt-3 text-xs leading-relaxed text-slate-400 line-clamp-3">
                      {post.description}
                    </p>
                  {/if}
                </div>

                <div class="mt-6 flex flex-wrap gap-1.5 border-t border-white/[0.07] pt-4">
                  {#each (post.tags || []).slice(0, 3) as tag}
                    <span class="rounded-full border border-white/10 bg-white/[0.02] px-2 py-0.5 font-mono text-[0.62rem] text-slate-400">
                      #{tag}
                    </span>
                  {/each}
                </div>
              </article>
            {/each}
          </div>
        </section>
      {/if}

      <section id="journey" class="scroll-mt-8 pt-20 sm:pt-28" aria-labelledby="journey-heading">
        <div class="mb-10 flex flex-col gap-6 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p class="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-cyan-300">01 / The road here</p>
            <h2 id="journey-heading" class="font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl">The path so far<span class="text-lime-300">.</span></h2>
            <p class="mt-3 max-w-xl text-sm leading-6 text-slate-500">A few roles, good teams, and systems made a little bit better along the way.</p>
          </div>
          <div class="inline-flex w-fit rounded-full border border-white/10 bg-white/[0.03] p-1" role="group" aria-label="Filter timeline">
            {#each filters as [value, label]}
              <button
                type="button"
                class={`rounded-full px-4 py-2 text-xs font-medium transition sm:px-5 sm:text-sm ${filter === value ? 'bg-lime-300 text-[#0a1115]' : 'text-slate-400 hover:text-white'}`}
                aria-pressed={filter === value}
                onclick={() => (filter = value)}
              >
                {label}
              </button>
            {/each}
          </div>
        </div>

        <ol class="relative space-y-7 before:absolute before:bottom-8 before:left-[0.6rem] before:top-2 before:w-px before:bg-gradient-to-b before:from-cyan-300/70 before:via-cyan-300/20 before:to-transparent before:content-[''] md:space-y-9 md:before:left-[9.125rem]">
          {#each items.filter((item) => filter === 'all' || item.kind === filter) as item (item.title + item.when)}
            <li class="relative grid grid-cols-[1.25rem_minmax(0,1fr)] gap-x-4 md:grid-cols-[8rem_1.25rem_minmax(0,1fr)] md:gap-x-5">
              <p class="col-start-2 row-start-1 mb-2 pt-0.5 font-mono text-[0.68rem] uppercase tracking-[0.1em] text-slate-500 md:col-start-1 md:row-start-1 md:mb-0 md:pt-1 md:text-right md:text-xs">{item.when}</p>
              <span
                class={`z-10 col-start-1 row-span-2 row-start-1 mt-0.5 grid size-5 place-items-center rounded-full border bg-[#0a1115] md:col-start-2 md:row-span-1 ${item.kind === 'work' ? 'border-cyan-300/70' : 'border-lime-300/80'}`}
                aria-hidden="true"
              >
                <span class="size-2 rounded-full" class:bg-cyan-300={item.kind === 'work'} class:bg-lime-300={item.kind === 'education'}></span>
              </span>
              <article class="col-start-2 row-start-2 rounded-2xl border border-white/[0.08] bg-[#10191e] p-5 transition duration-200 hover:-translate-y-0.5 hover:border-white/15 hover:bg-[#121e23] sm:p-6 md:col-start-3 md:row-start-1">
                <div class="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 class="font-heading text-lg font-semibold tracking-tight text-white sm:text-xl">{item.title}</h3>
                    <p class="mt-1.5 text-sm text-slate-400">{item.org}<span class="px-1.5 text-slate-700">·</span>{item.place}</p>
                  </div>
                  <span class={`rounded-full border px-2.5 py-1 font-mono text-[0.62rem] uppercase tracking-[0.12em] ${item.kind === 'work' ? 'border-cyan-300/20 bg-cyan-300/[0.06] text-cyan-200' : 'border-lime-300/20 bg-lime-300/[0.06] text-lime-200'}`}>{item.kind}</span>
                </div>
                <ul class="mt-5 space-y-2.5 border-t border-white/[0.07] pt-4 text-sm leading-6 text-slate-400">
                  {#each item.bullets as bullet}
                    <li class="flex gap-3"><span aria-hidden="true" class="mt-[0.65rem] size-1 shrink-0 rounded-full bg-slate-600"></span><span>{bullet}</span></li>
                  {/each}
                </ul>
              </article>
            </li>
          {/each}
        </ol>
        <div class="mt-8 flex flex-wrap gap-x-6 gap-y-2 pl-9 text-xs text-slate-500 md:pl-[10.25rem]" aria-hidden="true">
          <span class="inline-flex items-center gap-2"><span class="size-2 rounded-full bg-cyan-300"></span>Work</span>
          <span class="inline-flex items-center gap-2"><span class="size-2 rounded-full bg-lime-300"></span>Education</span>
        </div>
      </section>

      <section id="certifications" class="scroll-mt-8 pt-20 sm:pt-28" aria-labelledby="certifications-heading">
        <div class="mb-9">
          <p class="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-lime-300">02 / Keep learning</p>
          <h2 id="certifications-heading" class="font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl">Certifications<span class="text-lime-300">.</span></h2>
        </div>
        <ul class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {#each certs as [name, issuer]}
            <li class="group flex min-h-24 items-center gap-4 rounded-2xl border border-white/[0.08] bg-[#10191e] p-5 transition hover:border-lime-300/25 hover:bg-[#121e23]">
              <span class="grid size-10 shrink-0 place-items-center rounded-xl bg-lime-300/[0.08] text-lime-300 transition group-hover:bg-lime-300/15">
                <svg class="size-5" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3.5 14.6 8.7l5.7.8-4.1 4 .97 5.7L12 16.5l-5.1 2.7.97-5.7-4.1-4 5.7-.8L12 3.5Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" /><path d="m9.5 20.1-.2 2.4 2.7-1.7 2.7 1.7-.2-2.4" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" /></svg>
              </span>
              <span class="min-w-0"><strong class="block font-heading text-sm font-semibold text-white">{name}</strong><span class="mt-1 block text-xs text-slate-500">{issuer}</span></span>
            </li>
          {/each}
        </ul>
      </section>

      <section id="toolbelt" class="scroll-mt-8 pt-20 sm:pt-28" aria-labelledby="toolbelt-heading">
        <div class="mb-8">
          <p class="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-cyan-300">03 / In the toolkit</p>
          <h2 id="toolbelt-heading" class="font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl">Toolbelt<span class="text-lime-300">.</span></h2>
        </div>
        <ul class="flex flex-wrap gap-2.5">
          {#each tools as tool}
            <li class="rounded-full border border-white/[0.09] bg-white/[0.025] px-4 py-2 text-sm text-slate-400 transition hover:border-cyan-300/30 hover:text-cyan-100">{tool}</li>
          {/each}
        </ul>
      </section>
    {:else if currentRoute === 'contact'}
      <Contact {email} />
    {:else if currentRoute === 'quotes'}
      <Quotes />
    {:else if currentRoute === 'blog'}
      <BlogList
        bind:selectedTag={selectedBlogTag}
        bind:searchQuery={blogSearchQuery}
        onSelectPost={(slug) => navigateTo('post', slug)}
      />
    {:else if currentRoute === 'post'}
      <BlogPost
        slug={currentPostSlug}
        onBack={() => navigateTo('blog')}
        onSelectTag={(tag) => {
          selectedBlogTag = tag;
          navigateTo('blog');
        }}
      />
    {/if}
  </main>

  <footer class="border-t border-white/[0.08] bg-[#080e11]">
    <div class="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-8">
      <p class="text-slate-500">Good systems should give people more room to do great work.</p>
      <div class="flex items-center gap-6">
        <a class="text-slate-400 hover:text-white" href="#blog" onclick={(e) => { e.preventDefault(); navigateTo('blog'); }}>Blog</a>
        <a class="group inline-flex items-center gap-2 font-medium text-lime-300 transition hover:text-lime-200" href="#contact">Say hello <span aria-hidden="true" class="transition-transform group-hover:translate-x-1">↗</span></a>
      </div>
    </div>
  </footer>
</div>
