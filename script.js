document.addEventListener("DOMContentLoaded", function () {
    // Insira seu número aqui: Código do país (55) + DDD + Seu Número
    // Exemplo para DDD 11 e número 98765-4321: "5511987654321"
    var TELEFONE_WHATSAPP = "5583986061262"; 

    var formContato = document.getElementById("form-contato");

    if (formContato) {
        formContato.addEventListener("submit", function (e) {
            e.preventDefault();

            var nome = document.getElementById("nome").value;
            var servico = document.getElementById("servico").value;
            var mensagem = document.getElementById("mensagem").value;

            // Formatação do texto para o WhatsApp
            var textoFormatado = "Olá José! Vim pelo seu site e gostaria de solicitar um orçamento.\n\n" +
                "Nome: " + nome + "\n" +
                "Serviço de interesse: " + servico + "\n" +
                "Detalhes: " + mensagem;

            var mensagemEncoded = encodeURIComponent(textoFormatado);
            var urlWhatsApp = "https://wa.me/" + TELEFONE_WHATSAPP + "?text=" + mensagemEncoded;

            window.open(urlWhatsApp, "_blank");
        });
    }
});