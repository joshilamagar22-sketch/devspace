
<script>
  import { page } from '$app/state';
  import Navbar from '../lib/components/Navbar.svelte';
  import Footer from '../lib/components/Footer.svelte';

  let { children } = $props();

  let isAdminPage = $derived(page.url.pathname.startsWith('/admin'));
</script>

{#if !isAdminPage}
  <Navbar />
{/if}

{@render children()}

{#if !isAdminPage}
  <Footer />
{/if}
