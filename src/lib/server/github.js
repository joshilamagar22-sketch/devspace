
import { env } from '$env/dynamic/private';

const cache = new Map();
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

export async function getGitHubRepositories(username) {
  if (!username || typeof username !== 'string') {
    throw new Error('A valid GitHub username is required.');
  }

  const cacheKey = username.trim().toLowerCase();

  // Reuse cached results instead of calling GitHub again.
  const cached = cache.get(cacheKey);

  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return cached.data;
  }

  if (!env.GITHUB_TOKEN) {
    throw new Error('GitHub API token is not configured.');
  }

  const response = await fetch(
    `https://api.github.com/users/${encodeURIComponent(username.trim())}/repos?sort=updated&per_page=20`,
    {
      headers: {
        Accept: 'application/vnd.github+json',
        Authorization: `Bearer ${env.GITHUB_TOKEN}`,
        'X-GitHub-Api-Version': '2022-11-28'
      }
    }
  );

  if (response.status === 401) {
    throw new Error('GitHub token is invalid or expired.');
  }

  if (response.status === 403 || response.status === 429) {
    throw new Error('GitHub API rate limit reached. Please try again later.');
  }

  if (!response.ok) {
    throw new Error('Could not fetch GitHub repositories.');
  }

  const repositories = await response.json();

  const data = repositories.map((repo) => ({
    id: repo.id,
    name: repo.name,
    description: repo.description,
    language: repo.language,
    stars: repo.stargazers_count,
    url: repo.html_url,
    updatedAt: repo.updated_at
  }));

  // Save successful results for 5 minutes.
  cache.set(cacheKey, {
    data,
    timestamp: Date.now()
  });

  return data;
}
