import { buildSearch } from '../../scripts/docs.mjs';
import { siteUrl } from '../../scripts/settings.mjs';

export async function GET() {
  return Response.json(await buildSearch(siteUrl));
}
