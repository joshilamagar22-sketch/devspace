
<script>
  import { onMount } from 'svelte';
  import { supabase } from '../supabaseClient.js';

  let { theme = 'light', toggleTheme = () => {} } = $props();

  let menuOpen = $state(false);
  let user = $state(null);
  let profile = $state(null);

  const links = [
    { name: 'Home', href: '/' },
    { name: 'Explore', href: '/explore' },
    { name: 'My Repositories', href: '/my-repositories' },
    { name: 'Saved Repositories', href: '/saved-repositories' },
    { name: 'Community', href: '/community' },
    { name: 'About', href: '/about' }
  ];

  let displayName = $derived(
    profile?.full_name ||
    user?.user_metadata?.full_name ||
    user?.email?.split('@')[0] ||
    'Developer'
  );

  let initials = $derived(
    displayName
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word[0].toUpperCase())
      .join('')
  );

  async function loadProfile(userId) {
    const { data, error } = await supabase
      .from('profiles')
      .select('full_name, username, avatar_url')
      .eq('id', userId)
      .maybeSingle();

    if (error) {
      console.error('Profile loading error:', error.message);
      profile = null;
      return;
    }

    profile = data;
  }

  onMount(async () => {
    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((event, session) => {
      user = session?.user || null;

      if (session?.user) {
        void loadProfile(session.user.id);
      } else {
        profile = null;
      }
    });

    const {
      data: { session }
    } = await supabase.auth.getSession();

    user = session?.user || null;

    if (session?.user) {
      await loadProfile(session.user.id);
    }

    return () => subscription.unsubscribe();
  });

  async function logout() {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error('Logout failed:', error.message);
      return;
    }

    window.location.href = '/';
  }
</script>

<header class="navbar" class:dark={theme === 'dark'}>
  <a href="/" class="logo">Dev<span>Space</span></a>

  <button
    class="menu-toggle"
    onclick={() => menuOpen = !menuOpen}
    aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
    aria-expanded={menuOpen}
    aria-controls="main-navigation"
  >
    {menuOpen ? '✕' : '☰'}
  </button>

  <nav id="main-navigation" class:open={menuOpen}>
    {#each links as link}
      {#if link.href !== '/saved-repositories' || user}
        <a href={link.href} onclick={() => menuOpen = false}>
          {link.name}
        </a>
      {/if}
    {/each}
  </nav>

  <div class="auth-buttons">
    <button
      class="theme-toggle"
      onclick={toggleTheme}
      aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      title={theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
    >
      {theme === 'dark' ? '☀️' : '🌙'}
    </button>

    {#if user}
      <a href="/profile" class="profile-link">
        {#if profile?.avatar_url}
          <img src={profile.avatar_url} alt="Profile" class="avatar" />
        {:else}
          <span class="avatar initials">{initials}</span>
        {/if}

        <span class="user-name">{displayName}</span>
      </a>

      <button class="logout" onclick={logout}>
        Log out
      </button>
    {:else}
      <a href="/login" class="login">Log in</a>
      <a href="/signup" class="signup">Sign up</a>
    {/if}
  </div>
</header>

<style>
  .navbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 20px 6%;
    background: #ffffff;
    border-bottom: 1px solid #e9edf3;
    position: sticky;
    top: 0;
    z-index: 100;
    gap: 20px;
    transition: background 0.25s, color 0.25s;
  }

  .navbar.dark {
    background: #111827;
    border-bottom-color: #273449;
  }

  .logo {
    font-size: 25px;
    font-weight: 800;
    color: #26364a;
    text-decoration: none;
    white-space: nowrap;
  }

  .dark .logo {
    color: #f1f5f9;
  }

  .logo span {
    color: #5288d9;
  }

  nav {
    display: flex;
    align-items: center;
    gap: 25px;
  }

  nav a,
  .login {
    color: #526174;
    text-decoration: none;
    font-size: 14px;
    font-weight: 500;
  }

  .dark nav a,
  .dark .login {
    color: #cbd5e1;
  }

  nav a:hover,
  .login:hover {
    color: #5288d9;
  }

  .auth-buttons {
    display: flex;
    align-items: center;
    gap: 15px;
  }

  .theme-toggle {
    width: 38px;
    height: 38px;
    border: 1px solid #e1e7ef;
    border-radius: 50%;
    background: #f8fafc;
    font-size: 17px;
    cursor: pointer;
    display: grid;
    place-items: center;
  }

  .dark .theme-toggle {
    background: #263449;
    border-color: #3b4a60;
  }

  .signup {
    background: #5288d9;
    color: white;
    padding: 10px 18px;
    border-radius: 8px;
    text-decoration: none;
    font-size: 14px;
  }

  .profile-link {
    display: flex;
    align-items: center;
    gap: 9px;
    text-decoration: none;
    color: #26364a;
    font-size: 14px;
    font-weight: 600;
  }

  .dark .profile-link {
    color: #f1f5f9;
  }

  .avatar {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    object-fit: cover;
  }

  .initials {
    display: flex;
    align-items: center;
    justify-content: center;
    background: #5288d9;
    color: white;
    font-size: 13px;
  }

  .user-name {
    max-width: 120px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .logout {
    border: 1px solid #e1e7ef;
    background: white;
    color: #526174;
    padding: 9px 13px;
    border-radius: 8px;
    cursor: pointer;
    font-size: 13px;
  }

  .dark .logout {
    background: #263449;
    border-color: #3b4a60;
    color: #e2e8f0;
  }

  .logout:hover {
    background: #f3f6fa;
  }

  .dark .logout:hover {
    background: #35445a;
  }

  .menu-toggle {
    display: none;
    border: none;
    background: transparent;
    color: #26364a;
    font-size: 25px;
    cursor: pointer;
    padding: 5px;
  }

  .dark .menu-toggle {
    color: #f1f5f9;
  }

  @media (max-width: 900px) {
    .navbar {
      flex-wrap: wrap;
      gap: 14px;
      padding: 15px 5%;
    }

    .logo {
      order: 1;
    }

    .menu-toggle {
      display: block;
      order: 2;
      margin-left: auto;
    }

    .auth-buttons {
      order: 3;
      gap: 10px;
    }

    nav {
      display: none;
      order: 4;
      flex-basis: 100%;
      width: 100%;
      flex-direction: column;
      align-items: flex-start;
      gap: 0;
      padding: 10px 0 5px;
      border-top: 1px solid #e9edf3;
    }

    .dark nav {
      border-top-color: #273449;
    }

    nav.open {
      display: flex;
    }

    nav a {
      width: 100%;
      padding: 12px 5px;
      border-radius: 6px;
    }

    nav a:hover {
      background: #f3f7fc;
    }

    .dark nav a:hover {
      background: #263449;
    }
  }

  @media (max-width: 500px) {
    .navbar {
      gap: 10px;
      padding: 13px 4%;
    }

    .logo {
      font-size: 23px;
    }

    .user-name {
      display: none;
    }

    .auth-buttons {
      gap: 8px;
    }

    .signup {
      padding: 9px 12px;
    }

    .logout {
      padding: 8px 10px;
    }
  }
</style>
