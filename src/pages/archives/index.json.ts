import { archiveIndex } from '../../lib/archives.mjs';
export const GET = () => Response.json(archiveIndex);
