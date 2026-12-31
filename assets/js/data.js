---
layout: null
---
/* ============================================================
   SCREW FACE PRODUCT — site data
   Built automatically from _data/*.json, which Pages CMS edits.
   Do not edit here: change products, menus, wording and settings
   in the CMS.
   ============================================================ */
const PRODUCTS = ({{ site.data.products | jsonify }} || [])
  .filter(p => p && p.id && !p.hidden)
  .map(p => Object.assign({}, p, {
    cat: p.category || '',
    price: Number(p.price) || 0,
    photos: (p.photos || []).filter(Boolean)
  }));
const CATEGORIES = {{ site.data.categories | jsonify }} || [];
const NAV        = {{ site.data.navigation | jsonify }} || {};
const LABELS     = {{ site.data.labels | jsonify }} || {};
const SITE = {
  name:       {{ site.data.site.brand_name | jsonify }},
  symbol:     {{ site.data.site.currency_symbol | jsonify }} || '$',
  currency:   {{ site.data.site.currency_code | jsonify }} || '',
  sizes:      {{ site.data.site.sizes | jsonify }} || [],
  bundle:     {{ site.data.site.bundle | jsonify }} || {},
  signupLink: {{ site.data.site.signup_link | jsonify }} || ''
};
