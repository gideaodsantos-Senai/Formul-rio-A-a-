function json() {
    var obj_form = {
        nome: "",
        idade: "",
        telefone: "",
        endereco: "",
        planeta: "",
        raca: 0,
        trabalho: "",
        sabor: "",
        tamanho: "",
    }

    var el_nome = document.getElementById("name");
    obj_form.nome = el_nome.value;

    var el_idade = document.getElementById("idade");
    obj_form.idade = el_idade.value;

    var el_telefone = document.getElementById("telefone");
    obj_form.telefone = el_telefone.value;

    var el_endereco = document.getElementById("endereco");
    obj_form.endereco = el_endereco.value;

    var el_raca = document.getElementById("dados");
    obj_form.raca = el_raca.value;

    var el_planeta = document.getElementById("planeta");
    obj_form.planeta = el_planeta.value;

    var el_trabalho = document.getElementById("trabalho");
    obj_form.trabalho = el_trabalho.value;

    var el_sabor = document.getElementById("perfeito");
    obj_form.sabor = el_sabor.value;

    var el_tamanho = document.getElementById("tamanhocopo");
    obj_form.tamanho = el_tamanho.value;

    var json = JSON.stringify(obj_form, null, "");
    document.write("<h1>Dados para Json</h1>");
    document.write(json);
    if (obj_form.nome == "" || obj_form.idade == "" || obj_form.telefone == "" || obj_form.endereco == "" || obj_form.planeta == "" || obj_form.raca == 0 || obj_form.trabalho == "" || obj_form.sabor == "" || obj_form.tamanho == "") {
        alert("Por favor, preencha todos os campos obrigatórios.");
        location.reload();
    }
}