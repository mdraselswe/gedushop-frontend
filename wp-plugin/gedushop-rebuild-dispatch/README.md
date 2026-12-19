# GeduShop Rebuild Dispatch

When a product is created, updated, deleted or its stock changes in
WooCommerce, this plugin asks GitHub Actions to rebuild the static storefront
(`repository_dispatch`, event type `rebuild` — the trigger `deploy.yml`
already listens for). Dispatches are debounced: the first change schedules
one dispatch 5 minutes later, and further changes in that window ride along,
so a bulk edit causes one build, not fifty. The existing 3-hour scheduled
rebuild stays as the safety net if this plugin is off or a dispatch fails.

## 1. Create the GitHub token (Rasel, once)

1. GitHub → Settings → Developer settings → **Fine-grained personal access
   tokens** → Generate new token.
2. Name: `gedushop-rebuild-dispatch`. Expiration: 1 year (note the date —
   rebuilds silently stop when it expires; the 3-hour cron still covers you).
3. Repository access: **Only select repositories** → `mdraselswe/gedushop-frontend`.
4. Permissions → Repository permissions → **Contents: Read and write**.
   Nothing else. (GitHub requires Contents write for repository_dispatch.)
5. Generate and copy the token. It is shown once.

## 2. Install the plugin

1. Zip this folder (`gedushop-rebuild-dispatch/`) or upload it to
   `wp-content/plugins/` on wp.gedushop.com.
2. wp-admin → Plugins → activate **GeduShop Rebuild Dispatch**.
3. Give it the token, preferably in `wp-config.php` (above the
   "stop editing" line):

   ```php
   define( 'GEDUSHOP_GITHUB_DISPATCH_TOKEN', 'github_pat_...' );
   ```

   Or paste it under Settings → GeduShop Rebuild.
4. Settings → GeduShop Rebuild → tick **Enabled**, confirm the repo is
   `mdraselswe/gedushop-frontend`, save.

## 3. Verify

Edit any product (or its stock), wait ~5 minutes, and check the repo's
Actions tab: a "Build & Deploy to Cloudflare Pages" run with event
`repository_dispatch` should appear. Failures are written to the PHP error
log as `GeduShop Rebuild Dispatch: ...` and never block wp-admin or checkout.

## Notes

- The token lives only on the WordPress server. Never commit it to this repo.
- If a dispatch sender already exists on the live WordPress, do not run both;
  disable the other one first.
