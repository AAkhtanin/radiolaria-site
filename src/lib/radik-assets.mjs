import en1 from '../data/green-r8-rc3-en1.json' with { type: 'json' };
import release from '../data/radik-green-21-2.json' with { type: 'json' };
import current from '../data/radik-green-21-3.json' with { type: 'json' };

export const radikRoutes = [...release.routes, current.presentation.route];
export const radikAssets = release.assets;
export const radikAssetPaths = radikAssets.map(asset => asset.path);
export const radikGitLabUrls = new Set([...release.gitlab_only_urls, ...current.gitlab_only_urls, ...en1.gitlab_only_urls]);
export const radikCopyOrderPath = '/radik/assets/21.2/copy-order.js';
