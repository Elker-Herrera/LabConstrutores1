class ListaCompras {
  constructor() {
    this.productos = [];
  }

  agregar(producto) {
    this.productos.push(producto);
  }

  mostrar() {
    if (this.productos.length === 0) {
      console.log("La lista está vacía.");
      return;
    }
    for (let i = 0; i < this.productos.length; i++) {
      console.log(this.productos[i]);
    }
  }
}


const lista2 = new ListaCompras();
lista2.agregar("Arroz");
lista2.agregar("Huevos");
lista2.agregar("Azúcar");
lista2.mostrar();

const lista = new ListaCompras();
lista.agregar("papa");
lista.agregar("leche");
lista.agregar("sal");
lista.mostrar();