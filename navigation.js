document.addEventListener('keydown', function(event) {
    if (event.key === 'ArrowRight') {
        const nextLink = document.querySelector('link[rel="next"]');
        if (nextLink) {
            window.location.href = nextLink.href;
        }
    } else if (event.key === 'ArrowLeft') {
        const prevLink = document.querySelector('link[rel="prev"]');
        if (prevLink) {
            window.location.href = prevLink.href;
        }
    }
});
