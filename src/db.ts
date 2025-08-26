import * as Sentry from '@sentry/cloudflare';
import { env } from 'cloudflare:workers';

export const db = env.DB ? Sentry.instrumentD1WithSentry(env.DB) : env.DB;
