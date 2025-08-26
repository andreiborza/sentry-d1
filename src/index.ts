import * as Sentry from '@sentry/cloudflare';
import { Hono } from 'hono';
import { db } from './db';

export interface Env {
	// If you set another name in the Wrangler config file for the value for 'binding',
	// replace "DB" with the variable name you defined.
	DB: D1Database;
}

const app = new Hono<Env>();

app.get('/', async (c) => {
	// If you did not use `DB` as your binding name, change it here
	const result = await db.prepare('SELECT * FROM Customers WHERE CompanyName = ?').bind('Bs Beverages').run();

	return c.json({
		message: 'Hello Hono!',
		result,
	});
});

export default Sentry.withSentry(
	(env: Env) => ({
		dsn: 'https://81dc78d634ce0f02998bdb57b02d4353@o447951.ingest.us.sentry.io/4507651862888448',
		debug: true,
		sendDefaultPii: true,
		enableLogs: true,
		tracesSampleRate: 1.0,
	}),
	app
);
