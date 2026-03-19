self.addEventListener("install", function(e){
    e.waitUntil(
        caches.open("Bp-cache").then(function(cache){
            return cache.addAll(["index.html"]);
        })

    );
});