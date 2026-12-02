
<script>
  import { onMount } from 'svelte';
  import { supabase } from '../lib/supabaseClient.js';

  let user = $state(null);

  onMount(() => {
    supabase.auth.getUser().then(({ data }) => {
      user = data.user;
    });

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((_event, session) => {
      user = session?.user ?? null;
    });

    return () => subscription.unsubscribe();
  });
</script>

<svelte:head>
  <title>DevSpace — Discover Developer Projects</title>
  <meta
    name="description"
    content="Discover, share, and showcase developer projects on DevSpace."
  />
</svelte:head>

<main>
  <section class="hero">
    <div class="hero-content">
      <span class="eyebrow">A SPACE FOR DEVELOPERS</span>

      <h1>
        Your projects deserve
        <span>to be discovered.</span>
      </h1>

      <p>
        Explore innovative projects, share what you're building,
        and connect with developers who create.
      </p>

      <div class="hero-buttons">
        <a href="/explore" class="primary-button">
          Explore Projects →
        </a>

        <a
          href={user ? '/my-repositories' : '/signup'}
          class="secondary-button"
        >
          {user ? 'Go to My Repositories' : 'Join DevSpace'}
        </a>
      </div>
    </div>
  </section>

  <section class="features">
    <div class="section-heading">
      <span class="eyebrow">WHAT YOU CAN DO</span>
      <h2>Everything your projects need</h2>
      <p>A place to discover, showcase, and grow.</p>
    </div>

    <div class="feature-grid">
      <article class="feature-card">
        <span class="feature-icon">⌕</span>
        <h3>Discover Projects</h3>
        <p>Explore interesting repositories and find inspiration from developers.</p>
      </article>

      <article class="feature-card">
        <span class="feature-icon">↗</span>
        <h3>Showcase Your Work</h3>
        <p>Add your repositories and let others discover what you've built.</p>
      </article>

      <article class="feature-card">
        <span class="feature-icon">◎</span>
        <h3>Join the Community</h3>
        <p>Share your projects and connect with fellow developers.</p>
      </article>
    </div>
  </section>
</main>

<style>
  main {
    color: var(--text);
    background: var(--bg);
  }

  .hero {
    min-height: 540px;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 80px 6%;
    background: linear-gradient(
      135deg,
      var(--surface-secondary),
      var(--bg)
    );
  }

  .hero-content {
    max-width: 750px;
  }

  .eyebrow {
    color: var(--primary);
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 2px;
  }

  h1 {
    font-size: clamp(38px, 6vw, 64px);
    line-height: 1.15;
    margin: 22px 0;
    letter-spacing: -2px;
    color: var(--text);
  }

  h1 span {
    display: block;
    color: var(--primary);
  }

  .hero-content > p {
    color: var(--text-secondary);
    font-size: 16px;
    line-height: 1.8;
    max-width: 580px;
    margin: 0 auto;
  }

  .hero-buttons {
    display: flex;
    justify-content: center;
    gap: 15px;
    flex-wrap: wrap;
    margin-top: 32px;
  }

  .primary-button,
  .secondary-button {
    padding: 13px 22px;
    border-radius: 8px;
    text-decoration: none;
    font-size: 14px;
    font-weight: 600;
    transition: background 0.2s ease, color 0.2s ease;
  }

  .primary-button {
    background: var(--primary);
    color: white;
  }

  .primary-button:hover {
    background: var(--primary-hover);
  }

  .secondary-button {
    background: var(--surface);
    color: var(--text);
    border: 1px solid var(--border);
  }

  .secondary-button:hover {
    background: var(--surface-secondary);
  }

  .features {
    padding: 85px 6%;
    background: var(--bg);
  }

  .section-heading {
    text-align: center;
    margin-bottom: 45px;
  }

  .section-heading h2 {
    font-size: 32px;
    margin: 15px 0 10px;
    color: var(--text);
  }

  .section-heading p {
    color: var(--text-secondary);
  }

  .feature-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 22px;
    max-width: 1100px;
    margin: auto;
  }

  .feature-card {
    padding: 28px;
    border: 1px solid var(--border);
    border-radius: 14px;
    background: var(--surface);
    box-shadow: 0 4px 15px var(--shadow);
    transition: background 0.25s ease, border-color 0.25s ease;
  }

  .feature-icon {
    font-size: 28px;
    color: var(--primary);
  }

  .feature-card h3 {
    margin: 18px 0 10px;
    color: var(--text);
  }

  .feature-card p {
    color: var(--text-secondary);
    font-size: 14px;
    line-height: 1.7;
  }

  @media (max-width: 700px) {
    .feature-grid {
      grid-template-columns: 1fr;
    }

    .features {
      padding: 60px 6%;
    }
  }
</style>
