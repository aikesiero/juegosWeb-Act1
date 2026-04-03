
let maquina = new Maquina([]);
reiniciarMaquina();


function reiniciarMaquina() {
    const prodA = new Producto("Patatas", 1, 1.5);
    const prodB = new Producto("CocaCola", 2, 2);
    const prodC = new Producto("Chocolate", 3, 5);
    const prodD = new Producto("Pipas", 3, 1.25);
    const prodE = new Producto("Regaliz", 2, 2);
    const prodF = new Producto("Agua", 3, 1);
    maquina = new Maquina([prodA, prodB, prodC, prodD, prodE, prodF]);
    machine.innerHTML = maquina.imprimeProductos();
    document.getElementById('saldo').value = maquina.imprimeSaldo();
}

function introduceDinero(value){
    maquina.agregaSaldo(value);
    document.getElementById('saldo').value = maquina.imprimeSaldo();
}

function devuelveSaldo(){
    maquina.limpiarSaldo();
    document.getElementById('saldo').value = maquina.imprimeSaldo();
}
;
function dial(objButton){

    let actualValue = document.getElementById('selection').value;
    
    if (actualValue.length > 1){
        actualValue = "";
    }
    let newValue = actualValue + objButton.value;

    document.getElementById('selection').value = newValue;

}

function cleanDial(){
    document.getElementById('selection').value = "";
}

function compraProducto(){
    let selection = document.getElementById('selection').value;
    const [isError, msg] = maquina.compraProducto(selection);
    mensaje.innerHTML = msg;
    if (isError){
        mensaje.style.color = "red";
    } else {
        mensaje.style.color = "green";
    }

    machine.innerHTML = maquina.imprimeProductos();
    document.getElementById('saldo').value = maquina.imprimeSaldo();
    document.getElementById('selection').value = "";
}