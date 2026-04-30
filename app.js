const cargarNoticias = async () => {
    try {
        const respuesta = await fetch('noticias.json');
 
        if (!respuesta.ok) {
            throw new Error(`Error en la red: ${respuesta.status}`);
        }
 
        const noticias = await respuesta.json();
 
        renderizarNoticias(noticias);
 
        const boton = document.getElementById('btn-destacar');
        boton.addEventListener('click', () => {
            const articulos = document.querySelectorAll('article');
            articulos.forEach(articulo => {
                if (articulo.dataset.importante === 'true') {
                    articulo.classList.toggle('noticia-destacada');
                }
            });
        });
 
    } catch (error) {
        console.error("No se pudieron obtener los datos:", error);
    }
};
 
const renderizarNoticias = (listaNoticias) => {
    const contenedor = document.getElementById('contenedor-noticias');
 
    listaNoticias.forEach(noticia => {
 
       const article = document.createElement('article');
 
        article.dataset.importante = noticia.importante;
 
       const header = document.createElement('header');
        header.classList.add('title');
 
        const h3 = document.createElement('h3');
        h3.textContent = noticia.titulo;
 
        header.appendChild(h3);
 
        const pContenido = document.createElement('p');
        pContenido.textContent = noticia.contenido;
 
       const img = document.createElement('img');
        if (noticia.imagen) {
            img.src = noticia.imagen;
            img.alt = noticia.titulo;
        }
 
        const pContenido1 = document.createElement('p');
        if (noticia.contenido1) {
            pContenido1.textContent = noticia.contenido1;
        }
 
        const footer = document.createElement('footer');
        footer.classList.add('article-footer');
 
        footer.innerHTML = `<p>Categoría: <strong>${noticia.categoria}</strong> — <time>${noticia.fecha}</time></p>`;
 
        article.appendChild(header);
        article.appendChild(pContenido);
 
        if (noticia.imagen) {
            article.appendChild(img);
        }
        if (noticia.contenido1) {
            article.appendChild(pContenido1);
        }
 
        article.appendChild(footer);
 
        contenedor.appendChild(article);
    });
};
 
cargarNoticias();
