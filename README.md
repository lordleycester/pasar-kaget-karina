# Karina's Pasar Kaget

A small friends-and-family decluttering storefront for sharing pre-loved items with photos, descriptions, prices, condition, and availability.

## Run locally

```bash
npm run start
```

Then open <http://localhost:5173>.

## Update the listings

All shop content lives in [`src/items.js`](src/items.js):

- Update `shopOwner` to change the name, contact link, and pickup note.
- Update `categories` if you want different filter chips.
- Add, remove, or edit objects in `items` to manage listings.

Each item supports:

```js
{
  id: "unique-item-id",
  title: "Item name",
  category: "Home",
  price: 100000,
  status: "Available", // Available, Reserved, or Sold
  condition: "Gently used",
  description: "Short description for visitors.",
  notes: "Any extra details or caveats.",
  photos: ["https://example.com/photo.jpg"],
}
```

For now the app uses photo URLs, so you can paste links from your preferred image host. If you want local photos later, place images in `public/` and reference them as `/your-photo.jpg`.
