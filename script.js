function calcularAutomaticos() {

let sd = parseFloat(document.getElementById('salarioDiario').value);

if (sd > 0) {

let aguinaldo = sd * 15;

document.getElementById('resAguinaldo').innerHTML =
`El aguinaldo mínimo (15 días) es de:
<b>$${aguinaldo.toLocaleString()}</b>`;

}

else {

document.getElementById('resAguinaldo').innerText =
"Ingrese el salario para calcular...";

}

}



function calcularExtras() {

let sd =
parseFloat(document.getElementById('salarioDiario').value);

let jornada =
parseFloat(document.getElementById('tipoJornada').value);

let hrs =
parseFloat(document.getElementById('totalHrs').value);

if (!sd || !hrs)
return alert("Por favor completa el salario y las horas.");

let valorHora = sd / jornada;

let dobles = 0;
let triples = 0;

if (hrs <= 9) {

dobles = hrs;

}

else {

dobles = 9;
triples = hrs - 9;

}

let montoDobles =
dobles * (valorHora * 2);

let montoTriples =
triples * (valorHora * 3);


document.getElementById('resExtras').innerHTML =

`Valor x Hora: <b>$${valorHora.toFixed(2)}</b><br>

Horas al Doble (${dobles}):
<b>$${montoDobles.toFixed(2)}</b><br>

Horas al Triple (${triples}):
<b>$${montoTriples.toFixed(2)}</b><br>

Total a pagar:
<b>$${(montoDobles + montoTriples).toFixed(2)}</b>`;

}



function calcularVacaciones() {

let sd =
parseFloat(document.getElementById('salarioDiario').value);

let anos =
parseInt(document.getElementById('antiguedad').value);

if (!sd || !anos)
return alert("Ingresa salario y años de antigüedad.");

let dias = 0;

if (anos == 1) dias = 12;
else if (anos == 2) dias = 14;
else if (anos == 3) dias = 16;
else if (anos == 4) dias = 18;
else if (anos == 5) dias = 20;
else if (anos >= 6 && anos <= 10) dias = 22;
else if (anos >= 11 && anos <= 15) dias = 24;
else if (anos >= 16 && anos <= 20) dias = 26;
else if (anos >= 21 && anos <= 25) dias = 28;
else dias = 30;

let montoVac = dias * sd;
let prima = montoVac * 0.25;

document.getElementById('resVacaciones').innerHTML =

`Días de vacaciones:
<b>${dias} días</b><br>

Pago de vacaciones:
<b>$${montoVac.toLocaleString()}</b><br>

Prima Vacacional (25%):
<b>$${prima.toLocaleString()}</b>`;

}



function imprimirTicket(){

let salario =
document.getElementById('salarioDiario').value;

let jornada =
document.getElementById('tipoJornada').value;

let aguinaldo =
document.getElementById('resAguinaldo').innerText;

let extras =
document.getElementById('resExtras').innerText;

let vacaciones =
document.getElementById('resVacaciones').innerText;

if(!salario){
alert("Primero calcula los datos");
return;
}

let fecha = new Date().toLocaleDateString();

let ventana = window.open('', '', 'width=400,height=600');

ventana.document.write(`

<html>

<head>

<title>Ticket Laboral</title>

<style>

body{
font-family: monospace;
padding:20px;
}

h2{
text-align:center;
}

hr{
border:1px dashed black;
}

</style>

</head>

<body>

<h2>TICKET LABORAL</h2>

<hr>

Fecha: ${fecha}

<br><br>

Salario Diario:
$${salario}

<br><br>

Jornada:
${jornada} horas

<br><br>

<hr>

AGUINALDO

<br>

${aguinaldo}

<br><br>

<hr>

HORAS EXTRAS

<br>

${extras}

<br><br>

<hr>

PRIMA VACACIONAL

<br>

${vacaciones}

<br><br>

<hr>

Gracias por usar la calculadora

</body>

</html>

`);

ventana.document.close();

ventana.print();

}