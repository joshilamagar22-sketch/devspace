
<script>
  import { supabase } from '../../lib/supabaseClient.js';
  import { page } from '$app/state';

  let name = $state('');
  let email = $state('');
  let password = $state('');
  let confirmPassword = $state('');
  let showPassword = $state(false);
  let message = $state('');
  let error = $state('');
  let loading = $state(false);

  /** @param {SubmitEvent} event */
  async function handleSignup(event) {
    event.preventDefault();

    error = '';
    message = '';

    const cleanEmail = email.trim();

    if (password.length < 8) {
      error = 'Password must contain at least 8 characters.';
      return;
    }

    if (password !== confirmPassword) {
      error = 'Passwords do not match.';
      return;
    }

    loading = true;

    try {
      const { data, error: signupError } = await supabase.auth.signUp({
        email: cleanEmail,
        password,
        options: {
          data: {
            full_name: name.trim()
          },
          emailRedirectTo: `${window.location.origin}/login`
        }
      });

      if (signupError) {
        error = signupError.message;
        return;
      }

      // Only redirect if Supabase confirms an active session.
      if (data.session && data.user?.email_confirmed_at) {
        const redirectTo =
          page.url.searchParams.get('redirect') || '/my-repositories';

        window.location.href = redirectTo;
        return;
      }

      message =
        'Signup successful! Please check your email and click the confirmation link before logging in.';
      
      password = '';
      confirmPassword = '';
    } catch (err) {
      error = err.message || 'Something went wrong. Please try again.';
    } finally {
      loading = false;
    }
  }
</script>

<svelte:head>
  <title>Sign Up | DevSpace</title>
</svelte:head>

<main class="auth-page">
  <section class="auth-card">
    <a href="/" class="logo">Dev<span>Space</span></a>

    <div class="heading">
      <h1>Create your account</h1>
      <p>Join DevSpace and start showcasing your projects.</p>
    </div>

    <form onsubmit={handleSignup}>
      <label for="name">Full name</label>
      <input
        id="name"
        type="text"
        placeholder="Your name"
        bind:value={name}
        required
      />

      <label for="email">Email address</label>
      <input
        id="email"
        type="email"
        placeholder="you@example.com"
        bind:value={email}
        required
      />

      <label for="password">Password</label>
      <div class="password-field">
        <input
          id="password"
          type={showPassword ? 'text' : 'password'}
          placeholder="At least 8 characters"
          bind:value={password}
          required
        />
        <button
          type="button"
          onclick={() => showPassword = !showPassword}
        >
          {showPassword ? 'Hide' : 'Show'}
        </button>
      </div>

      <label for="confirmPassword">Confirm password</label>
      <input
        id="confirmPassword"
        type="password"
        placeholder="Re-enter your password"
        bind:value={confirmPassword}
        required
      />

      <button type="submit" class="submit-button" disabled={loading}>
        {loading ? 'Creating account...' : 'Create Account'}
      </button>

      {#if error}
        <p class="error-message">{error}</p>
      {/if}

      {#if message}
        <p class="success-message">{message}</p>
      {/if}
    </form>

    <p class="switch-text">
      Already have an account?
      <a href="/login">Log in</a>
    </p>
  </section>
</main>

<style>
  .auth-page {
    min-height: 75vh;
    display: grid;
    place-items: center;
    padding: 60px 20px;
    background: var(--bg);
  }

  .auth-card {
    width: 100%;
    max-width: 440px;
    padding: 40px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 16px;
    box-shadow: 0 8px 25px var(--shadow);
  }

  .logo {
    font-size: 25px;
    font-weight: 800;
    color: var(--text);
    text-decoration: none;
  }

  .logo span {
    color: var(--primary);
  }

  .heading {
    margin: 30px 0 25px;
  }

  h1 {
    color: var(--text);
    font-size: 27px;
    margin-bottom: 10px;
  }

  .heading p,
  .switch-text {
    color: var(--text-secondary);
    font-size: 14px;
    line-height: 1.7;
  }

  form {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  label {
    color: var(--text);
    font-size: 13px;
    font-weight: 600;
  }

  input {
    width: 100%;
    box-sizing: border-box;
    padding: 13px;
    border: 1px solid var(--border);
    border-radius: 8px;
    outline: none;
    font-size: 14px;
    margin-bottom: 8px;
    background: var(--bg);
    color: var(--text);
  }

  input::placeholder {
    color: var(--text-secondary);
  }

  input:focus {
    border-color: var(--primary);
  }

  .password-field {
    display: flex;
    align-items: center;
    position: relative;
  }

  .password-field input {
    padding-right: 65px;
  }

  .password-field button {
    position: absolute;
    right: 12px;
    top: 12px;
    border: none;
    background: transparent;
    color: var(--primary);
    cursor: pointer;
  }

  .submit-button {
    padding: 14px;
    background: var(--primary);
    color: white;
    border: none;
    border-radius: 8px;
    font-weight: 600;
    cursor: pointer;
  }

  .submit-button:hover {
    background: var(--primary-hover);
  }

  .submit-button:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  .switch-text {
    text-align: center;
    margin-top: 25px;
  }

  .switch-text a {
    color: var(--primary);
    font-weight: 600;
    text-decoration: none;
  }

  .error-message {
    color: #e05252;
    font-size: 13px;
  }

  .success-message {
    color: #269765;
    font-size: 13px;
    line-height: 1.6;
  }

  @media (max-width: 480px) {
    .auth-card {
      padding: 28px 22px;
    }
  }
</style>
