
<script>
import '../app.css';
  import { onMount } from 'svelte';
  import { page } from '$app/state';
  import Navbar from '../lib/components/Navbar.svelte';
  import Footer from '../lib/components/Footer.svelte';

  let { children } = $props();

  let isAdminPage = $derived(page.url.pathname.startsWith('/admin'));

  let theme = $state('light');

  onMount(() => {
    const savedTheme = localStorage.getItem('devspace-theme');

    if (savedTheme === 'dark' || savedTheme === 'light') {
      theme = savedTheme;
    }

    document.documentElement.setAttribute('data-theme', theme);
  });

  function toggleTheme() {
    theme = theme === 'light' ? 'dark' : 'light';

    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('devspace-theme', theme);
  }
</script>

{#if !isAdminPage}
  <Navbar {theme} {toggleTheme} />
{/if}

{@render children()}

{#if !isAdminPage}
  <Footer />
{/if}
