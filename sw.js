/* Keeps the whole app on the device, so it opens without internet. publish.sh writes the version and the list of files here.
   A new version is loaded in the background, all or nothing; the page lets it take over only when nobody is using the app (update in index.html). */
const VERSION = '6c631e8', FILES = ['app.css','app.js','draw.js','icon-180.png','icon-192.png','icon-512.png','icon.svg','index.html','lib/fredoka-LICENSE.txt','lib/fredoka.woff2','manifest.webmanifest','scenes.js','voice/all-done.mp3','voice/boy-drinking.mp3','voice/boy-eating.mp3','voice/boy-jumping.mp3','voice/boy-playing.mp3','voice/boy-putting-on-shoes.mp3','voice/boy-running.mp3','voice/boy-sitting.mp3','voice/boy-sleeping.mp3','voice/boy-taking-a-shower.mp3','voice/boy-washing-his-face.mp3','voice/boy.mp3','voice/car-going.mp3','voice/car-stopping.mp3','voice/car.mp3','voice/dad-drinking.mp3','voice/dad-eating.mp3','voice/dad-is-drinking.mp3','voice/dad-is-eating.mp3','voice/dad-is-jumping.mp3','voice/dad-is-playing.mp3','voice/dad-is-putting-on-shoes.mp3','voice/dad-is-running.mp3','voice/dad-is-sitting.mp3','voice/dad-is-sleeping.mp3','voice/dad-is-taking-a-shower.mp3','voice/dad-is-washing-his-face.mp3','voice/dad-jumping.mp3','voice/dad-playing.mp3','voice/dad-putting-on-shoes.mp3','voice/dad-running.mp3','voice/dad-sitting.mp3','voice/dad-sleeping.mp3','voice/dad-taking-a-shower.mp3','voice/dad-washing-his-face.mp3','voice/dad.mp3','voice/dog-drinking.mp3','voice/dog-eating.mp3','voice/dog-jumping.mp3','voice/dog-playing.mp3','voice/dog-putting-on-shoes.mp3','voice/dog-running.mp3','voice/dog-sitting.mp3','voice/dog-sleeping.mp3','voice/dog-taking-a-shower.mp3','voice/dog-washing-his-face.mp3','voice/dog.mp3','voice/drinking.mp3','voice/eating.mp3','voice/going.mp3','voice/great-job.mp3','voice/jumping.mp3','voice/play-more.mp3','voice/playing.mp3','voice/putting-on-shoes.mp3','voice/running.mp3','voice/sitting.mp3','voice/sleeping.mp3','voice/stop.mp3','voice/stopping.mp3','voice/taking-a-shower.mp3','voice/the-boy-is-drinking.mp3','voice/the-boy-is-eating.mp3','voice/the-boy-is-jumping.mp3','voice/the-boy-is-playing.mp3','voice/the-boy-is-putting-on-shoes.mp3','voice/the-boy-is-running.mp3','voice/the-boy-is-sitting.mp3','voice/the-boy-is-sleeping.mp3','voice/the-boy-is-taking-a-shower.mp3','voice/the-boy-is-washing-his-face.mp3','voice/the-car-is-going.mp3','voice/the-car-is-stopping.mp3','voice/the-dog-is-drinking.mp3','voice/the-dog-is-eating.mp3','voice/the-dog-is-jumping.mp3','voice/the-dog-is-playing.mp3','voice/the-dog-is-putting-on-shoes.mp3','voice/the-dog-is-running.mp3','voice/the-dog-is-sitting.mp3','voice/the-dog-is-sleeping.mp3','voice/the-dog-is-taking-a-shower.mp3','voice/the-dog-is-washing-his-face.mp3','voice/the-train-is-going.mp3','voice/the-train-is-stopping.mp3','voice/train-going.mp3','voice/train-stopping.mp3','voice/train.mp3','voice/washing-his-face.mp3','voice/what-is-dad-doing.mp3','voice/what-is-going.mp3','voice/what-is-stopping.mp3','voice/what-is-the-boy-doing.mp3','voice/what-is-the-car-doing.mp3','voice/what-is-the-dog-doing.mp3','voice/what-is-the-train-doing.mp3','voice/who-is-drinking.mp3','voice/who-is-eating.mp3','voice/who-is-jumping.mp3','voice/who-is-playing.mp3','voice/who-is-putting-on-shoes.mp3','voice/who-is-running.mp3','voice/who-is-sitting.mp3','voice/who-is-sleeping.mp3','voice/who-is-taking-a-shower.mp3','voice/who-is-washing-his-face.mp3','voice/yes.mp3'];
const BOX = 'who-app-' + VERSION, HOME = new URL('./', location).href;

addEventListener('install', e => e.waitUntil((async () => {
  const box = await caches.open(BOX), left = [...FILES];
  const load = async () => {
    for (let f; (f = left.shift());) {
      if (await box.match(HOME + f)) continue;      // from a try that was cut off
      const r = await fetch(`${HOME}${f}?v=${VERSION}`, { cache: 'reload' });
      if (!r.ok) throw new Error(f + ' ' + r.status);
      if (f === 'index.html' && !(await r.clone().text()).includes(`VERSION = '${VERSION}'`)) throw new Error('The site is just changing');
      await box.put(HOME + f, r);
    }
  };
  await Promise.all([1, 2, 3, 4, 5, 6].map(load));
})()));

addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('who-app-') && k !== BOX) await caches.delete(k);
  await clients.claim();
})()));

addEventListener('message', e => { if (e.data === 'go') skipWaiting(); });

addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || !u.href.startsWith(HOME) || /\/(version\.txt|sw\.js)$/.test(u.pathname)) return;
  const f = HOME + (u.pathname.slice(new URL(HOME).pathname.length) || 'index.html');
  e.respondWith((async () => (await (await caches.open(BOX)).match(f)) || fetch(e.request))());
});
