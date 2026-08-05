import { defineConfig } from 'astro/config';

const repository = process.env.GITHUB_REPOSITORY ?? '';
const [owner = 'USERNAME', repo = 'REPOSITORY_NAME'] = repository.split('/');
const isUserSite = repo === `${owner}.github.io`;

export default defineConfig({
  output: 'static',
  site: `https://${owner}.github.io`,
  base: repository && !isUserSite ? `/${repo}` : '/',
});
