class ListaPersonas {
  constructor(url = "https://jsonplaceholder.typicode.com/users") {
    this.url = url;
    this.cache = null;
  }

  async getPersonas() {
    if (this.cache) return this.cache;

    this.cache = await new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open("GET", this.url, true);

      xhr.onload = function () {
        if (xhr.status >= 200 && xhr.status < 300) {
          const data = JSON.parse(xhr.responseText);
          console.log("Succes:", data);
          resolve(data);
        } else {
          reject(new Error(`Error ${xhr.status}: ${xhr.statusText}`));
        }
      };

      xhr.onerror = function () {
        reject(new Error("Network request failed"));
      };

      xhr.send();
    });

    return this.cache;
  }

  llenarListaPersonas() {
    const ul = document.querySelector("#listaPersonas");

    for (let i = 0; i < this.cache.length; i++) {
      const persona = document.createElement("li");
      persona.innerHTML = `<p>Nombre: ${this.cache[i].name}</p>`;
      ul.appendChild(persona);
    }
  }

  mostrarInfoBasica() {
    const nombre = document.getElementById("nombre").value;
    const infoPersona = document.querySelector("#infoPersona");
    for (let i = 0; i < this.cache.length; i++) {
      if (this.cache[i].name.toLowerCase().includes(nombre.toLowerCase())) {
        infoPersona.innerHTML = `Nombre: ${this.cache[i].name}<br>Usuario: ${this.cache[i].username}<br>Correo: ${this.cache[i].email}`;
        console.log(`Nombre: ${this.cache[i].name}
Usuario: ${this.cache[i].username}
Correo: ${this.cache[i].email}`);
      }
    }
  }

  mostrarDireccion() {
    const direccionDe = document.getElementById("direccion").value;
    const direccionPersona = document.querySelector("#direccionPersona");
    for (let i = 0; i < this.cache.length; i++) {
      if (
        this.cache[i].name.toLowerCase().includes(direccionDe.toLowerCase())
      ) {
        direccionPersona.innerHTML = `Calle: ${this.cache[i].address.street}
        <br>Suite: ${this.cache[i].address.suite}
        <br>Ciudad: ${this.cache[i].address.city}
        <br>Codigo postal: ${this.cache[i].address.zipcode}
        <br>Latitud: ${this.cache[i].address.geo.lat}
        <br>Longitud: ${this.cache[i].address.geo.lng}
        `;
        console.log(`Calle: ${this.cache[i].address.street}
Suite: ${this.cache[i].address.suite}
Ciudad: ${this.cache[i].address.city}
Codigo postal: ${this.cache[i].address.zipcode}
Latitud: ${this.cache[i].address.geo.lat}
Longitud: ${this.cache[i].address.geo.lng}`);
      }
    }
  }

  mostrarInfoAvanzada() {
    const infoDe = document.getElementById("infoAvanzada").value;
    const infoAvanzadaPersona = document.querySelector("#infoAvanzadaPersona");
    for (let i = 0; i < this.cache.length; i++) {
      if (this.cache[i].name.toLowerCase().includes(infoDe.toLowerCase())) {
        infoAvanzadaPersona.innerHTML = `Telefono: ${this.cache[i].phone}
        <br>Página web: ${this.cache[i].website}
        <br>Nombre de la compañia: ${this.cache[i].company.name}
        <br>Frase de la compañia: ${this.cache[i].company.catchPhrase}
        <br>BS de la compañia: ${this.cache[i].company.bs}
        `;
        console.log(`Telefono: ${this.cache[i].phone}
Página web: ${this.cache[i].website}
Nombre de la compañia: ${this.cache[i].company.name}
Frase de la compañia: ${this.cache[i].company.catchPhrase}
BS de la compañia: ${this.cache[i].company.bs}`);
      }
    }
  }

  llenarListaCompanias() {
    const ul = document.querySelector("#listaCompanias");

    for (let i = 0; i < this.cache.length; i++) {
      const compania = document.createElement("li");
      compania.innerHTML = `<p>Nombre Compania: ${this.cache[i].company.name}<br>Frase:${this.cache[i].company.catchPhrase}</p>`;
      ul.appendChild(compania);
    }
  }

  listarAlfabeticamente() {
    const ul = document.querySelector("#listaOrdenada");

    const ordenado = [...this.cache].sort((a, b) => a.name.localeCompare(b.name));

    for (let i = 0; i < ordenado.length; i++) {
      const persona = document.createElement("li");
      persona.innerHTML = `<p>Nombre: ${ordenado[i].name}</p>`;
      ul.appendChild(persona);
    }
  }
}

const objLista = new ListaPersonas();

objLista.getPersonas();

const btnlistaPersonas = document.querySelector("#listarPersonas");
const btnNombre = document.getElementById("buscarNombre");
const btnDireccion = document.getElementById("buscarDireccion");
const btnInfoAvanzada = document.getElementById("buscarInfoAvanzada");
const btnlistaCompanias = document.querySelector("#listarCompanias");
const btnlistaOrdenada = document.querySelector("#listarAlfabeticamente");

btnlistaPersonas.addEventListener("click", () => objLista.llenarListaPersonas());

btnNombre.addEventListener("click", () => objLista.mostrarInfoBasica());

btnDireccion.addEventListener("click", () => objLista.mostrarDireccion());

btnInfoAvanzada.addEventListener("click", () => objLista.mostrarInfoAvanzada());

btnlistaCompanias.addEventListener("click", () => objLista.llenarListaCompanias());

btnlistaOrdenada.addEventListener("click", () => objLista.listarAlfabeticamente());