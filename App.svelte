<script>
  // Works in Svelte 4 and 5. Drop into src/App.svelte of a Vite + Svelte project.
  const email = 'blue@groneman.org';

  const filters = [
    ['all', 'Everything'],
    ['work', 'Work'],
    ['education', 'Education']
  ];
  let filter = 'all';

  const items = [
    {
      kind: 'work', when: 'Dec. 2025 – now',
      title: 'Tech & Systems Coordinator', org: 'Wyoming Outdoor Council', place: 'Lander, Wyoming',
      bullets: []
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
</script>

<svelte:head>
  <title>Blue Groneman · Systems Engineer</title>
  <meta name="description" content="Systems engineer in Lander, Wyoming. Experience, education, and certifications." />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
  <link
    href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Public+Sans:wght@400;500;600&display=swap"
    rel="stylesheet"
  />
</svelte:head>

<header class="hero">
  <div class="wrap">
    <p class="name">Blue Groneman</p>
    <h1>Helping businesses stay efficient through automation.</h1>
    <p class="mission">
      Systems engineer with eight-plus years across a variety of departments and work sectors.
      Self-motivated, and at my best working alongside a team.
    </p>
    <p class="contact">
      <a href="mailto:{email}">{email}</a>
      <span>Lander, Wyoming (MST)</span>
    </p>
  </div>
</header>

<main class="wrap">
  <section aria-labelledby="path-h">
    <div class="section-head">
      <h2 id="path-h">The path so far</h2>
      <div class="filters" role="group" aria-label="Filter timeline">
        {#each filters as [value, label]}
          <button type="button" class:active={filter === value} aria-pressed={filter === value} on:click={() => (filter = value)}>
            {label}
          </button>
        {/each}
      </div>
    </div>

    <ol class="trail">
      {#each items.filter((i) => filter === 'all' || i.kind === filter) as item (item.title + item.when)}
        <li class="stop {item.kind}">
          <p class="when">{item.when}</p>
          <span class="marker" aria-hidden="true"></span>
          <div class="body">
            <h3>{item.title}</h3>
            <p class="org">{item.org}, {item.place}</p>
            <ul>
              {#each item.bullets as b}<li>{b}</li>{/each}
            </ul>
          </div>
        </li>
      {/each}
    </ol>

    <p class="legend" aria-hidden="true">
      <span class="key work"></span>Work
      <span class="key education"></span>Education
    </p>
  </section>

  <section aria-labelledby="cert-h">
    <h2 id="cert-h">Certifications</h2>
    <ul class="certs">
      {#each certs as [name, issuer]}
        <li><strong>{name}</strong><span>{issuer}</span></li>
      {/each}
    </ul>
  </section>

  <section aria-labelledby="tools-h">
    <h2 id="tools-h">Toolbelt</h2>
    <ul class="tools">
      {#each tools as t}<li>{t}</li>{/each}
    </ul>
  </section>
</main>

<footer class="wrap foot">
  <p>Want to talk automation? <a href="mailto:{email}">Email me</a>.</p>
</footer>

<style>
  :global(:root) {
    --bg: #f2f5f4;
    --paper: #ffffff;
    --ink: #12262b;
    --muted: #4f6469;
    --line: #c5d2d3;
    --blue: #1d5fa8;
    --sun: #c9821a;
    --radius: 6px;
  }
  :global(*) { box-sizing: border-box; }
  :global(html) { scroll-behavior: smooth; }
  :global(body) {
    margin: 0;
    background: var(--bg);
    color: var(--ink);
    font: 400 1.0625rem/1.6 'Public Sans', system-ui, sans-serif;
  }
  :global(:focus-visible) { outline: 3px solid var(--sun); outline-offset: 3px; }
  a { color: var(--blue); text-underline-offset: 3px; }

  .wrap { max-width: 56rem; margin: 0 auto; padding: 0 1.5rem; }

  /* Hero */
  .hero { background: var(--ink); color: #eef4f3; padding: 4.5rem 0 4rem; }
  .name { margin: 0 0 1.5rem; font: 600 1.125rem 'Bricolage Grotesque', sans-serif; color: #9fc3e6; }
  h1 {
    margin: 0;
    max-width: 16ch;
    font: 800 clamp(2.5rem, 7.5vw, 5rem) / 1.02 'Bricolage Grotesque', sans-serif;
    letter-spacing: -0.025em;
    text-wrap: balance;
  }
  .mission { max-width: 40rem; margin: 1.75rem 0 0; color: #c3d3d4; }
  .contact { display: flex; flex-wrap: wrap; gap: 0.5rem 1.5rem; margin: 1.75rem 0 0; font-size: 0.95rem; color: #9fb4b6; }
  .contact a { color: #fff; }

  /* Sections */
  section { padding: 4rem 0 0; }
  h2 { margin: 0; font: 700 1.75rem 'Bricolage Grotesque', sans-serif; letter-spacing: -0.01em; }
  .section-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem; margin-bottom: 2.5rem; }

  .filters { display: inline-flex; border: 1px solid var(--line); border-radius: 999px; background: var(--paper); padding: 3px; }
  .filters button {
    border: 0; background: none; cursor: pointer; color: var(--muted);
    font: 500 0.9rem 'Public Sans', sans-serif; padding: 0.4rem 1rem; border-radius: 999px;
  }
  .filters button:hover { color: var(--ink); }
  .filters button.active { background: var(--ink); color: #fff; }

  /* Timeline */
  .trail { --rail: 1.25rem; list-style: none; margin: 0; padding: 0; position: relative; }
  .trail::before {
    content: ''; position: absolute; top: 0.6rem; bottom: 0.6rem;
    left: calc(9rem + var(--rail) / 2 - 1px); width: 2px;
    background: repeating-linear-gradient(to bottom, var(--blue) 0 10px, transparent 10px 16px);
    transform-origin: top;
    animation: draw 1.4s cubic-bezier(0.2, 0.7, 0.2, 1) both;
  }
  @keyframes draw { from { transform: scaleY(0); } }

  .stop { display: grid; grid-template-columns: 9rem var(--rail) 1fr; column-gap: 1.5rem; padding-bottom: 2.75rem; }
  .when { margin: 0; text-align: right; font: 700 1.05rem/1.4 'Bricolage Grotesque', sans-serif; color: var(--ink); padding-top: 0.05rem; }
  .marker {
    width: var(--rail); height: var(--rail); margin-top: 0.15rem; z-index: 1;
    background: var(--bg); border: 3px solid var(--blue);
  }
  .work .marker { border-radius: 50%; background: var(--blue); }
  .education .marker { border-radius: 3px; border-color: var(--sun); background: var(--sun); transform: rotate(45deg) scale(0.85); }

  .body { background: var(--paper); border: 1px solid var(--line); border-radius: var(--radius); padding: 1.25rem 1.5rem; }
  h3 { margin: 0; font: 700 1.25rem/1.25 'Bricolage Grotesque', sans-serif; }
  .org { margin: 0.25rem 0 0.75rem; color: var(--muted); font-size: 0.95rem; }
  .body ul { margin: 0; padding-left: 1.1rem; }
  .body li { margin: 0.3rem 0; }
  .body li::marker { color: var(--line); }

  .legend { display: flex; align-items: center; gap: 0.5rem; margin: 0; color: var(--muted); font-size: 0.9rem; }
  .key { width: 0.75rem; height: 0.75rem; display: inline-block; }
  .key.work { background: var(--blue); border-radius: 50%; }
  .key.education { background: var(--sun); border-radius: 2px; transform: rotate(45deg) scale(0.9); margin: 0 0.1rem 0 1rem; }

  /* Certifications */
  .certs { list-style: none; margin: 1.5rem 0 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(15rem, 1fr)); gap: 1rem 2rem; }
  .certs li { border-left: 3px solid var(--sun); padding: 0.1rem 0 0.1rem 1rem; display: flex; flex-direction: column; }
  .certs strong { font: 700 1.05rem 'Bricolage Grotesque', sans-serif; }
  .certs span { color: var(--muted); font-size: 0.9rem; }

  /* Toolbelt */
  .tools { list-style: none; margin: 1.5rem 0 0; padding: 0; display: flex; flex-wrap: wrap; gap: 0.5rem; }
  .tools li { background: var(--paper); border: 1px solid var(--line); border-radius: 999px; padding: 0.25rem 0.9rem; font-size: 0.95rem; }

  .foot { padding-top: 4rem; padding-bottom: 4rem; color: var(--muted); }

  /* Mobile: rail moves left, dates sit above each card */
  @media (max-width: 700px) {
    .trail::before { left: calc(var(--rail) / 2 - 1px); }
    .stop { grid-template-columns: var(--rail) 1fr; column-gap: 1rem; }
    .marker { grid-row: 1 / span 2; grid-column: 1; }
    .when { grid-column: 2; text-align: left; margin-bottom: 0.5rem; color: var(--blue); }
    .body { grid-column: 2; padding: 1rem 1.1rem; }
    .hero { padding: 3rem 0; }
  }

  @media (prefers-reduced-motion: reduce) {
    .trail::before { animation: none; }
    :global(html) { scroll-behavior: auto; }
  }
</style>
