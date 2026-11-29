export async function getGitHubRepositories(username) {
  const response = await fetch(
    `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=20`
  );

  if (!response.ok) {
    throw new Error('Could not fetch GitHub repositories.');
  }

  const repositories = await response.json();

  return repositories.map((repo) => ({
    id: repo.id,
    name: repo.name,
    description: repo.description,
    language: repo.language,
    stars: repo.stargazers_count,
    url: repo.html_url,
    updatedAt: repo.updated_at
  }));
}