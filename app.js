const express = require("express");

const app = express();

app.use(express.static("imagens"));

const ofertas =
require("./dados/ofertas.json");

const novos =
require("./dados/novos.json");

const seminovos =
require("./dados/seminovos.json");



function layout(titulo,conteudo){

return `

<html>

<head>

<title>${titulo}</title>

<style>

body{

font-family:Arial,sans-serif;
background:#f2f6fa;
margin:0;
padding:0;

}

header{

background:#1f6fb2;
color:white;
padding:25px;
text-align:center;

}

.container{

width:80%;
margin:auto;
padding:20px;

}

.card{

background:white;

padding:20px;

margin:20px 0;

border-radius:12px;

box-shadow:
0 2px 8px rgba(0,0,0,.1);

}

img{

border-radius:10px;

margin-top:10px;

}

a{

text-decoration:none;

color:#1f6fb2;

font-weight:bold;

}

ul{

line-height:2;

}

</style>

</head>

<body>

<header>

<h1>${titulo}</h1>

</header>

<div class="container">

${conteudo}

</div>

</body>

</html>

`;

}



/*
INÍCIO
*/

app.get("/",(req,res)=>{

res.send(

layout(

"Sistema Gestão Saúde SUS",

`

<p>

Projeto voltado para
digitalização da saúde pública.

</p>

<h3>Rotas:</h3>

<ul>

<li>
<a href="/quemsou">
Quem sou
</a>
</li>

<li>
<a href="/ofertas">
Programas disponíveis
</a>
</li>

<li>
<a href="/novos">
Novidades SUS
</a>
</li>

<li>
<a href="/seminovos">
Auditoria
</a>
</li>

</ul>

`

)

);

});



/*
QUEM SOU
*/

app.get("/quemsou",(req,res)=>{

res.send(

layout(

"Quem sou",

`

<div class="card">

<h2>Matheus</h2>

<p>

Projeto desenvolvido usando
Node.js, Express e JSON.

</p>

<p>

Objetivo:
mostrar gestão digital
na saúde pública.

</p>

</div>

`

)

);

});



/*
OFERTAS
*/

app.get("/ofertas",(req,res)=>{

let html="";

ofertas.forEach(item=>{

html += `

<div class="card">

<h2>

${item.servico}

</h2>

<p>

${item.detalhe}

</p>

<p>

<strong>

${item.valor}

</strong>

</p>

</div>

`;

});

res.send(

layout(

"Programas disponíveis",

html

)

);

});



/*
NOVOS
*/

app.get("/novos",(req,res)=>{

let html="";

novos.forEach(item=>{

html += `

<div class="card">

<h2>

${item.nome}

</h2>

<p>

${item.description}

</p>

<img
src="${item.imagem}"
width="250">

</div>

`;

});

res.send(

layout(

"Novidades SUS",

html

)

);

});



/*
AUDITORIA
*/

app.get("/seminovos",(req,res)=>{

let html="";

seminovos.forEach(item=>{

html += `

<div class="card">

<h2>

${item.unidade}

</h2>

<p>

✅
${item.positivo}

</p>

<p>

⚠️
${item.negativo}

</p>

</div>

`;

});

res.send(

layout(

"Auditoria de unidades",

html

)

);

});



app.listen(6200,()=>{

console.log(
"Rodando"
);

});