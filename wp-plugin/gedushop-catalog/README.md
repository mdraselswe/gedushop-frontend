# GeduShop Catalog

A normal plugin: upload it from Plugins > Add Plugin and activate it.

It adds a Bangla name field and age checkboxes to the product General tab, and
sends both to the storefront through the Store API (`gedushop_catalog`).

WooCommerce > GeduShop Bangla names fills empty fields from
`product-catalog-data.json`. It never overwrites a value already typed in.

Child-age slugs must match `src/lib/ages.ts` on the storefront. Two extra
checkboxes cover products with no child age: `parent-use` (বাবা-মায়ের
ব্যবহারের জন্য — feed age_group `adult`) and `all-ages` (সব বয়সের জন্য —
feed omits age_group). Neither gets an `/age/` hub page. After updating
the plugin, run WooCommerce > GeduShop Bangla names once to fill the
reviewed ages into products whose age field is still empty.
