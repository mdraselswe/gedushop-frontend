# GeduShop Catalog

A normal plugin: upload it from Plugins > Add Plugin and activate it.

It adds a Bangla name field and age checkboxes to the product General tab, and
sends both to the storefront through the Store API (`gedushop_catalog`).

WooCommerce > GeduShop Bangla names fills empty fields from
`product-catalog-data.json`. It never overwrites a value already typed in.

Age slugs must match `src/lib/ages.ts` on the storefront.
