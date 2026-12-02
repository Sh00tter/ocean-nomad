// Local production-build QA. Real submissions stay in an ignored preview folder.
process.env.HOST = '127.0.0.1';
process.env.PORT = '3100';
process.env.PUBLIC_SITE_URL = 'http://127.0.0.1:3100';
process.env.DATA_DIRECTORY = './output/preview-data';
await import('./start.mjs');
