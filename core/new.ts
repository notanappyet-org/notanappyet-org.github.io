// npm run new -- my-app   ->  creates apps/my-app from core/starter
import {cpSync, existsSync} from 'node:fs';
import {join} from 'node:path';
const slug = process.argv[2] ?? '', target = join(import.meta.dirname, '../apps', slug);
if (!/^[a-z0-9-]+$/.test(slug)) { console.error('Give a name with lowercase letters, digits and dashes: npm run new -- my-app'); process.exit(1); }
if (existsSync(target)) { console.error(`apps/${slug} already exists`); process.exit(1); }
cpSync(join(import.meta.dirname, 'starter'), target, {recursive: true});
console.log(`Created apps/${slug}. Edit app.ts and theme.css, then: npm run preview`);
