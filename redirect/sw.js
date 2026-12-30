// Replaces the worker that kept the old game for playing offline, so that visitors reach the redirect.
// It leaves the caches alone: the new address uses the same names and cleans up by itself.
addEventListener('install', () => skipWaiting())
addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    await registration.unregister()
    const pages = await clients.matchAll({ type: 'window', includeUncontrolled: true })
    await Promise.all(pages.map((page) => page.navigate(page.url).catch(() => { /* the next start gets it */ })))
  })())
})
