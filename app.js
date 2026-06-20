const boton = document.getElementById("botonCalcular");
const parrafo = document.getElementById("resultado");

function calcularDeudaTotal(pedidos){
    let deudaTotal = 0;
    for(let i = 0; i<pedidos.length; i++){
        if(pedidos[i].pagado === false) {
            deudaTotal = deudaTotal + pedidos[i].monto;
        }
    }return deudaTotal;
}

const pedidos = [
   {id: 1, cliente: "luis", monto: 250, pagado: false},
    {id: 2,cliente: "luis", monto: 250, pagado: true},
    {id: 3,cliente: "luis", monto: 250, pagado: true},
    {id: 4,cliente: "luis", monto: 250, pagado: false}
   
];

boton.addEventListener("click", function() {
    let deudaTotal = calcularDeudaTotal(pedidos);
  parrafo.textContent = "La deuda total es: " + deudaTotal;
});
