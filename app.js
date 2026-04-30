/*const dataNews = async () => {
    try {
        const asnwer = await fetch('noticias.json');

        if (!answer) {
            throw new Error(`Error en la red: ${answer.status}`);
        }
        const data = await respuesta.json();

        console.log(data);
        document.body.innerHTML += `<p>${data.name}</p>`;

    } catch (error) {
        console.error("No se pudieron obtener los datos:", error);
    }
};

dataNews();


const contains = async () => {
    try {
        // 'await' pausa la ejecución hasta que fetch() complete la petición
        const respuesta = await fetch('https://jsonplaceholder.typicode.com/users/1');
        // Comprobamos si la petición fue exitosa
        if (!respuesta.ok) {
            throw new Error(`Error en la red: ${respuesta.status}`);
        }
        // 'await' pausa de nuevo hasta que los datos se conviertan a JSON
        const datos = await respuesta.json();
        // Ahora podemos usar los datos
        console.log(datos);
        document.body.innerHTML += `<p>Usuario obtenido: ${datos.name}</p>`;
    } catch (error) {
        // Si algo falla en el 'try' (la red, la API, etc.), se captura aquí
        console.error("No se pudieron obtener los datos:", error);
    }
};*/

// 1. Función asíncrona para obtener los datos (Carga Asíncrona)
const cargarNoticias = async () => {
    try {
        const respuesta = await fetch('noticias.json');
 
        if (!respuesta.ok) {
            throw new Error(`Error en la red: ${respuesta.status}`);
        }
 
        const noticias = await respuesta.json();
 
        // Llamamos a la función que pintará el DOM
        renderizarNoticias(noticias);
 
        // Añadimos el evento al botón una vez que las noticias ya están en el DOM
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
 
// 2. Función para manipular el DOM (Creación de nodos semánticos)
const renderizarNoticias = (listaNoticias) => {
    const contenedor = document.getElementById('contenedor-noticias');
 
    listaNoticias.forEach(noticia => {
 
        // Creamos el article principal
        const article = document.createElement('article');
 
        // Guardamos si es importante en un atributo data para usarlo con el botón
        article.dataset.importante = noticia.importante;
 
        // --- Header del article ---
        const header = document.createElement('header');
        header.classList.add('title');
 
        const h3 = document.createElement('h3');
        h3.textContent = noticia.titulo;
 
        header.appendChild(h3);
 
        // --- Párrafo de contenido principal ---
        const pContenido = document.createElement('p');
        pContenido.textContent = noticia.contenido;
 
        // --- Imagen (solo si la noticia tiene imagen en el JSON) ---
        const img = document.createElement('img');
        if (noticia.imagen) {
            img.src = noticia.imagen;
            img.alt = noticia.titulo;
        }
 
        // --- Segundo párrafo (solo si la noticia tiene contenido1 en el JSON) ---
        const pContenido1 = document.createElement('p');
        if (noticia.contenido1) {
            pContenido1.textContent = noticia.contenido1;
        }
 
        // --- Footer del article ---
        const footer = document.createElement('footer');
        footer.classList.add('article-footer');
 
        // Usamos template literal para el texto del footer
        footer.innerHTML = `<p>Categoría: <strong>${noticia.categoria}</strong> — <time>${noticia.fecha}</time></p>`;
 
        // --- Ensamblamos todo dentro del article ---
        article.appendChild(header);
        article.appendChild(pContenido);
 
        if (noticia.imagen) {
            article.appendChild(img);
        }
        if (noticia.contenido1) {
            article.appendChild(pContenido1);
        }
 
        article.appendChild(footer);
 
        // Insertamos el article en el contenedor
        contenedor.appendChild(article);
    });
};
 
// 3. Ejecutar la carga al iniciar
cargarNoticias();