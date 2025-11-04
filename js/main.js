// Make sure service workers are supported
if ('serviceWorker' in navigator) { // navigator refers to the browser's object
    // register the service worker on page load
    window.addEventListener('load', () => {
        navigator.serviceWorker
            .register('../sw_cached_site.js')
            .then(reg => console.log('Service Worker: Registered.'))
            .catch(err => console.log(`Service Worker Error: ${err}`))
    })
}