class Animal {
    patas = 4
    tipo = "mamifero"
    dieta = "omnivoro"
}


class Perro extends Animal {
    constructor(raza, color) {
        super()
        this.raza = raza
        this.color = color

    }
    ladrar() {
        if(this.raza == "pitbull"){
            console.log("GOOUFF, GOOUFF")
        }else if(this.raza == "chiguagua"){
            console.log("gui, gui, gui")
        }
    }
    cambiarColor(color){
        this.color= color
    }
}

class Caballo extends Animal {
    constructor(){
        super()
    }
    galopar(){
        console.log("galooooopando")
    }

    nombre = "tiro al blanco"
    apellido = "herrera"

    obtenerNombreComplet(){
        return this.nombre + " " + this.apellido
    }

}


 caballo = {
    nombre: "tiro al blanco",
    apellido: "herrera",
    obtenerNombreComplet(){
        return this.nombre + " " + this.apellido
    }
}





const roco = new Perro("chiguagua", "negro")
const caballo = new Caballo()

console.log(caballo.obtenerNombreComplet())




