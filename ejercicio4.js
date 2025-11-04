const descuento10 = 0.1
const descuento5 = 0.05


class Carrito {
    constructor(){
        this.productos = [];
        this.total = 0
    }

    agregarProducto(nombre, precio){
        this.productos.push(nombre);
        this.total = this.total + precio;
        console.log("Tu carrito: ", this.productos)
    }

    calcularDescuento(){
        if (this.total > 100){
            let cantidaDescuento = descuento10 * this.total
            let precioDescuento = this.total - cantidaDescuento
            console.log("El precio final es: ", precioDescuento)
        }else if(this.total > 50 && this.total <= 100){
            let cantidaDescuento = descuento5 * this.total
            let precioDescuento = this.total - cantidaDescuento
            console.log("El precio final es: ", precioDescuento)
        }else{
            console.log("No se le aplica descuento")
        }

    }
}


const producto1 = new Carrito();
producto1.agregarProducto("eche", 30);
producto1.agregarProducto("arroz", 40);
producto1.agregarProducto("apa", 30);
producto1.calcularDescuento();
