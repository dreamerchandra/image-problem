# Image Dashboard — Interview Problem

## Setup

**Prerequisites:** Node.js 18+ and pnpm

```bash
# Install dependencies
pnpm install

# Start the dev server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) (or the next available port).

---

## The Problem

You are given a Next.js dashboard that fetches **10,000 image records** from an API in a single call and renders them all into the DOM at once.

Open the app and observe:

- The page takes a long time to become interactive
- Scrolling is janky or freezes
- Memory usage climbs significantly
- The browser may warn about or drop frames

The API (`/api/files`) intentionally returns all 10,000 records with no pagination. **Do not change the API or add pagination.** The backend contract is fixed — you always receive the full list.

---

## Your Task

Identify why the app is slow and fix the rendering performance **without changing the data-fetching strategy** (no pagination, no server-side filtering).

### What to investigate

- How many DOM nodes are being created on initial render?
- Are images being loaded even when they are off-screen?
- What happens to memory as you scroll?

### Constraints

- The full 10,000-item array must be fetched in one shot (keep `getAllFiles()` as-is)
- All items must remain accessible to the user (no hiding or filtering data)
- The fix should work for any large list size, not just 10,000

---


