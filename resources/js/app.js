//
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const modalCentros = document.getElementById('modal-centros-servicio');

if (modalCentros) {
    const contenedorMapa = document.getElementById('mapa-centros-servicio');
    const buscador = document.getElementById('buscar-centro');
    const resultados = document.getElementById('centros-servicio-resultados');

    const centros = [
        {
            nombre: 'Avanser Puebla',
            direccion: 'Calle 18 Sur 303, Barrio de Analco',
            ciudad: 'Puebla',
            estado: 'Puebla',
            cp: '72500',
            coordenadas: [19.037223, -98.188092],
        },
        {
            nombre: 'Avanser Queretaro',
            direccion: 'Centro',
            ciudad: 'Queretaro',
            estado: 'Queretaro',
            cp: '76000',
            coordenadas: [20.592145, -100.392841],
        },
        {
            nombre: 'Avanser Tijuana',
            direccion: 'Centro',
            ciudad: 'Tijuana',
            estado: 'Tijuana',
            cp: '22520',
            coordenadas: [32.535158, -117.093771],
        },
        {
            nombre: 'Avanser Cancún',
            direccion: 'Centro',
            ciudad: 'Cancún',
            estado: 'Cancún',
            cp: '77510',
            coordenadas: [21.171142, -86.838442],
        },
        {
            nombre: 'Avanser Chiapas',
            direccion: 'Centro',
            ciudad: 'Chiapas',
            estado: 'Chiapas',
            cp: '30604',
            coordenadas: [15.338061, -92.526017],
        },
    ];

    const normalizar = (texto) => texto
        .normalize('NFD')
        .replace(/\p{Diacritic}/gu, '')
        .toLowerCase()
        .trim();

    let mapa;
    let marcadores;

    function mostrarCentros() {
        const palabras = normalizar(buscador.value).split(/\s+/);
        const coincidencias = centros.filter((centro) => {
            const texto = normalizar([
                centro.nombre, centro.direccion, centro.ciudad, centro.estado, centro.cp,
            ].join(' '));

            return palabras.every((palabra) => texto.includes(palabra));
        });

        marcadores.clearLayers();

        for (const centro of coincidencias) {
            const ficha = document.createElement('div');
            const nombre = document.createElement('strong');

            nombre.textContent = centro.nombre;
            ficha.append(
                nombre,
                document.createElement('br'),
                `${centro.direccion}, ${centro.cp}, ${centro.ciudad}`,
            );

            L.circleMarker(centro.coordenadas, {
                radius: 9,
                color: '#fff',
                weight: 2,
                fillColor: '#dc2626',
                fillOpacity: 1,
            }).bindTooltip(centro.nombre).bindPopup(ficha).addTo(marcadores);
        }

        resultados.textContent = {
            0: 'No encontramos centros con esa búsqueda.',
            1: '1 centro encontrado.',
        }[coincidencias.length] ?? `${coincidencias.length} centros encontrados.`;

        if (coincidencias.length === 1) {
            mapa.setView(coincidencias[0].coordenadas, 15);
        } else if (coincidencias.length > 1) {
            mapa.fitBounds(marcadores.getBounds(), { padding: [30, 30], maxZoom: 15 });
        }
    }

    modalCentros.addEventListener('modal:opened', () => {
        requestAnimationFrame(() => {
            if (!mapa) {
                mapa = L.map(contenedorMapa);
                L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
                    maxZoom: 19,
                    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
                }).addTo(mapa);

                marcadores = L.featureGroup().addTo(mapa);
                buscador.addEventListener('input', mostrarCentros);
                mostrarCentros();
            }

            mapa.invalidateSize();
            buscador.focus({ preventScroll: true });
        });
    });
}