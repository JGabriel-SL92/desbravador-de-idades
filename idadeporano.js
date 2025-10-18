let idade = prompt('qual a sua idade?');
const anoAtual = new Date().getFullYear();
const nascimento = anoAtual - idade;
window.alert(`você nasceu em ${nascimento} e possui ${idade} anos.`);