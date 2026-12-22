import { references } from '../../lib/archives.mjs';
export const GET = () => Response.json(references.map(r => r.citation.csl));
