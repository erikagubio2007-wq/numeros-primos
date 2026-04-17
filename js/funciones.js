//funcion para mostar numeros primos dentro del rango utilizando var
function primos(event) {
  event.preventDefault(); 

  var numero1 = parseInt(document.getElementById("numero1").value);
  var numero2 = parseInt(document.getElementById("numero2").value);

  var primo = 0;

  //  variable para guardar la lista de números primos
  var listaPrimos = "";

  for (var i = numero1; i <= numero2; i++) {

    if (i < 2) continue;

    var esPrimo = true;

    for (var j = 2; j < i; j++) {
      if (i % j == 0) {
        esPrimo = false;
        break;
      }
    }

    if (esPrimo) {
      primo++;

      // guardamos el número primo en la lista
      listaPrimos += i + " ";
    }
  }

  document.getElementById("primos").innerHTML =
    "Hay " + primo + " números primos entre " + numero1 + " y " + numero2 +
    "<br><br>Los números primos son:<br>" + listaPrimos;
}
      


       