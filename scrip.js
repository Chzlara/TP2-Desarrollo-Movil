(function () {
    const path = location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll('#paginacion a.page-link').forEach(a => {
        const href = a.getAttribute('href');
        if (href === path) a.parentElement.classList.add('active');
    });
})();


