// Muestra las últimas publicaciones de la página de Facebook del GAD.
// Uso: <div class="fb-feed" data-fb-page="URL de la página" data-height="760"></div>
// El recuadro se carga solo cuando el visitante se acerca a él, para no hacer lenta la página.
(function () {
    function crearRecuadro(contenedor) {
        if (contenedor.dataset.cargado) return;
        contenedor.dataset.cargado = '1';

        // Facebook acepta entre 180 y 500 px de ancho
        var ancho = Math.max(180, Math.min(500, Math.floor(contenedor.clientWidth || 500)));
        var alto = parseInt(contenedor.dataset.height, 10) || 760;
        var parametros = [
            'href=' + encodeURIComponent(contenedor.dataset.fbPage),
            'tabs=timeline',
            'width=' + ancho,
            'height=' + alto,
            'small_header=true',
            'adapt_container_width=true',
            'hide_cover=false',
            'show_facepile=false'
        ].join('&');

        var iframe = document.createElement('iframe');
        iframe.src = 'https://www.facebook.com/plugins/page.php?' + parametros;
        iframe.width = ancho;
        iframe.height = alto;
        iframe.title = 'Publicaciones recientes del GAD Parroquial Sinaí en Facebook';
        iframe.style.border = 'none';
        iframe.style.overflow = 'hidden';
        iframe.setAttribute('scrolling', 'no');
        iframe.setAttribute('allow', 'encrypted-media; clipboard-write; web-share');
        contenedor.appendChild(iframe);
    }

    document.addEventListener('DOMContentLoaded', function () {
        var recuadros = document.querySelectorAll('.fb-feed');
        if (!recuadros.length) return;

        if (!('IntersectionObserver' in window)) {
            recuadros.forEach(crearRecuadro);
            return;
        }

        var observador = new IntersectionObserver(function (entradas) {
            entradas.forEach(function (entrada) {
                if (entrada.isIntersecting) {
                    crearRecuadro(entrada.target);
                    observador.unobserve(entrada.target);
                }
            });
        }, { rootMargin: '400px 0px' });

        recuadros.forEach(function (r) { observador.observe(r); });
    });
})();
