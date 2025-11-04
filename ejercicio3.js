class Reproductor{
    
    marca = "Sony";
    modelo = 2025;
    referencia = "XHB-1234";
    estado = "pausado";

    play(){
        if (this.estado === "pausado"){                             
            this.estado = "reproduciendo"
            console.log("Reproduciendo musica... ")
            console.log("estado:", this.estado)
        }else if (this.estado ==="reproduciendo"){
            console.log("Ya se está reproduciendo música")
            console.log("estado:", this.estado)

        }
        
    }

    pausado(){
        if (this.estado === "reproduciendo"){                             
            this.estado = "pausado"
            console.log("musica pausada")
            console.log("estado:", this.estado)
        }else {
            console.log("No hay musica reproduciendose")

        }
    }

    detener(){
        this.estado = "detenido"
        console.log("Musica detenida")
        console.log("estado:", this.estado)
    }

}

const reproductor = new Reproductor();
reproductor.play();







// 1.Crea un objeto Reproductor usando una función constructora con:
//  •Una propiedad estado con valor inicial "detenido" (otros valores 
// posibles: "reproduciendo", "pausado").
//  2.Implementa estos métodos:
//  •play():
// •Si el estado es "detenido" o "pausado", cambia a "reproduciendo" y muestra: "Reproduciendo 
// música...".
//  •Si ya está reproduciendo, muestra: "Ya se está reproduciendo música.".
//  •pausar():
//  •Si el estado es "reproduciendo", cambia a "pausado" y muestra: "Música pausada.".
//  •Si no, muestra: "No hay música reproduciéndose.".
//  •detener(): Cambia el estado a "detenido" y muestra: "Música detenida.".