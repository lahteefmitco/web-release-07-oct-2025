'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"flutter_bootstrap.js": "c5a1101305b0ab73610c6dd2067577f6",
"version.json": "e05dc823a290a4a57a367ae37dd0a301",
"index.html": "81d9cecfbd19338f85dee2cb48bd13b3",
"/": "81d9cecfbd19338f85dee2cb48bd13b3",
"main.dart.js": "2e6e79f500a64c8098140ffdef5d471f",
"flutter.js": "888483df48293866f9f41d3d9274a779",
"favicon.jpg": "442a81ac3567e9eed358be19eb0fb19c",
"favicon.png": "d7f80f89913bca8fd11c171fd245785d",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-192.jpg": "923f65acc19f4e5ac5f5da3fe97ed3cb",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-192.jpg": "923f65acc19f4e5ac5f5da3fe97ed3cb",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"icons/Icon-maskable-512.jpg": "a77d69e0c74851e1ae507c1b4c7270f4",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-512.jpg": "a77d69e0c74851e1ae507c1b4c7270f4",
"manifest.json": "e519b80571fdf23159dd383309a52b14",
"assets/AssetManifest.json": "af97d23934444e2295b0f6950e958c0f",
"assets/NOTICES": "b75ef3a4a637a1671437176046ec4e0b",
"assets/FontManifest.json": "5a0197b5cf45567e9fbe62c554966d9c",
"assets/AssetManifest.bin.json": "e87777e1d1d4aab6c09376f7c7d1c437",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/packages/flutter_map/lib/assets/flutter_map_logo.png": "208d63cc917af9713fc9572bd5c09362",
"assets/packages/iconsax_flutter/fonts/FlutterIconsax.ttf": "6ebc7bc5b74956596611c6774d8beb5b",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/AssetManifest.bin": "d211b782a7984d0b318fc02556b491fa",
"assets/fonts/MaterialIcons-Regular.otf": "182beb0fa75283d16a31814a1242b819",
"assets/assets/svg/user.svg": "303ac4bbb4db581291d72b7fbb048c73",
"assets/assets/svg/logout.svg": "66237611b08aadc0558403dc1f277c5c",
"assets/assets/svg/lock.svg": "64d73cfe21087b0c903ac5ce987a188b",
"assets/assets/svg/calender.svg": "3209a87ccd8bc6c6d9d9e1b28147e07a",
"assets/assets/svg/dashboard.svg": "6400223b8fd04a8cbe690b280ac0b96c",
"assets/assets/svg/delivery_partner.svg": "b68f541f8073b0ea3eb2a28bcb573289",
"assets/assets/svg/latitude.svg": "3daa5a0d3c4d95155a6d8441310a6807",
"assets/assets/svg/partner_location.svg": "19dde529c4e938f0b0149d314c1a1556",
"assets/assets/svg/order_list.svg": "b6de014e35ef4d585967a657952edb45",
"assets/assets/svg/users_icon.svg": "09e5becff0255266b4460808d28d8b10",
"assets/assets/svg/vehicle.svg": "c40e67c90b66e0e7c5d18568da1e4b88",
"assets/assets/svg/longitude.svg": "902dd83020153c642a83f5a4eaeb42c2",
"assets/assets/svg/branches.svg": "ba45078b3720a223ad174cbf27bb619f",
"assets/assets/svg/call.svg": "27f1057a4d3923a366ea0d500cc5bd23",
"assets/assets/svg/location.svg": "25fd27c32f5705e0ae9dbb72794e1a52",
"assets/assets/svg/profile.svg": "b0ce399c6fdf227035fe79389d4f2c90",
"assets/assets/svg/delivery_partners_person.svg": "e8cd4965b5083f55f5b7e03e300aabf1",
"assets/assets/images/login_img.png": "59444b4536a6e991e87570a819131f34",
"assets/assets/images/logo_white.png": "0399d36fd9ba754110aaed9710c15484",
"assets/assets/images/card_bg.png": "4046d0c3c73071cfb0fdc7e91d2a9d26",
"assets/assets/images/logo_red.png": "e73b27cd4b889386fe2675e2a288cd37",
"assets/assets/font/Roboto/Roboto-Medium.ttf": "7d752fb726f5ece291e2e522fcecf86d",
"assets/assets/font/Roboto/Roboto-Regular.ttf": "303c6d9e16168364d3bc5b7f766cfff4",
"assets/assets/font/Roboto/Roboto-SemiBold.ttf": "dae3c6eddbf79c41f922e4809ca9d09c",
"assets/assets/font/Roboto/Roboto-Bold.ttf": "8c9110ec6a1737b15a5611dc810b0f92",
"canvaskit/skwasm.js": "1ef3ea3a0fec4569e5d531da25f34095",
"canvaskit/skwasm_heavy.js": "413f5b2b2d9345f37de148e2544f584f",
"canvaskit/skwasm.js.symbols": "0088242d10d7e7d6d2649d1fe1bda7c1",
"canvaskit/canvaskit.js.symbols": "58832fbed59e00d2190aa295c4d70360",
"canvaskit/skwasm_heavy.js.symbols": "3c01ec03b5de6d62c34e17014d1decd3",
"canvaskit/skwasm.wasm": "264db41426307cfc7fa44b95a7772109",
"canvaskit/chromium/canvaskit.js.symbols": "193deaca1a1424049326d4a91ad1d88d",
"canvaskit/chromium/canvaskit.js": "5e27aae346eee469027c80af0751d53d",
"canvaskit/chromium/canvaskit.wasm": "24c77e750a7fa6d474198905249ff506",
"canvaskit/canvaskit.js": "140ccb7d34d0a55065fbd422b843add6",
"canvaskit/canvaskit.wasm": "07b9f5853202304d3b0749d9306573cc",
"canvaskit/skwasm_heavy.wasm": "8034ad26ba2485dab2fd49bdd786837b"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
