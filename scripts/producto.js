class Producto {
  constructor(nombre, cantidad, precio) {
    this.nombre = nombre;
    this.cantidad = cantidad;
    this.precio = precio;
  }

  imprimeProducto(){
    return "<td>" + this.nombre + "</td>" + "<td>" + this.precio + "</td>" + "<td>" + this.cantidad + "</td>"
  }

  reduceCantidad(){
    this.cantidad --;
  }
}