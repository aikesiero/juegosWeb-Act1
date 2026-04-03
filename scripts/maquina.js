class Maquina {

    constructor(productos) {

        var matrix = [], i, k;

        for (i = 0, k = -1; i < productos.length; i++) {
            if (i % 4 === 0) {
                k++;
                matrix[k] = [];
            }

            matrix[k].push(productos[i]);
        }

        this.productos = matrix;
        this.saldo = 0;
    }

    agregaSaldo(value){

        this.saldo += value;
    }

    limpiarSaldo(){
        this.saldo = 0;
    }

    compraProducto(selection){

        if (selection.length != 2){
            return [true, "Introduce una selección valida"];
        }

        let letter = selection.charAt(0);
        let row = this.valueForRow(letter);
        let number = selection.charAt(1);


        //let prod = this.productos[row]?.[number-1]?.nombre;

        if (this.productos[row]?.[number-1]?.nombre){

            if (this.productos[row][number-1].cantidad <= 0){
                return [true, "Introduce una selección valida"];
            }

            if (this.productos[row][number-1].precio > this.saldo){
                return [true, "Saldo insuficiente, por favor introduzca más dinero"];
            }

            let nombre = this.productos[row][number-1].nombre;
            this.saldo -= this.productos[row][number-1].precio;
            this.productos[row][number-1].reduceCantidad();
            return [false, "Has comprado: " + nombre];

        } else {
            return [true, "Introduce una selección valida"];
        }
    }

    imprimeProductos(){
        var values = "<table>";
        values = values + "<thead><tr><th>BOTON</th><th>Nombre</th><th>Precio</th><th>Stock</th></tr></thead><tbody>";
        for (let i = 0; i < this.productos.length; i++) {
            var row = this.rowForValue(i % 4)
            for (let j = 0; j < this.productos[i].length; j++) {
                const btn =  "<td>" + row + (j+1) + "</td>";
                if (this.productos[i][j].cantidad > 0){
                    values = values + "<tr>" + btn + this.productos[i][j].imprimeProducto() + "</tr>";
                }
                console.log(this.productos[i][j]); // Imprime cada elemento
            }
        }
        values = values + "</tbody></table>";
        return values;
    }

    imprimeSaldo(){
        return this.saldo;
    }

    rowForValue(i){
        switch (i){
            case 0: return "A";
            case 1: return "B";
            case 2: return "C";
            case 3: return "D";
            default: return "";
        }
    }

    valueForRow(i){
        switch (i){
            case "A": return 0;
            case "B": return 1;
            case "C": return 2;
            case "D": return 3;
            default: return -1;
        }
    }
}

