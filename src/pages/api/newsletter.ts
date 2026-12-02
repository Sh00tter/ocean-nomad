import type { APIRoute } from 'astro';
import { handleSubmission } from '../../server/handler';
export const prerender = false;
export const ALL: APIRoute = context => handleSubmission('newsletter', context);
