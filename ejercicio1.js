class Libro {
    constructor(titulo, autor) {
        this.titulo = titulo;
        this.autor = autor;
        this.prestado = false;
    }
    prestar() {
        if (this.prestado == false) {
            this.prestado = true;
            console.log("El libro ha sido prestado");
        } else {
            console.log("el libro esta prestado");
        }
    }
}


let miLibro = new Libro("El Quijote", "Miguel de Cervantes");
miLibro.prestar();
miLibro.prestar();