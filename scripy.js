 const produtos = [];
    const lista = document.getElementById("listaProdutos");

    
    document.getElementById("btnAdicionar").addEventListener("click", function() {
      const nome = document.getElementById("nome").value;
      const preco = document.getElementById("preco").value;
      const quantidade = document.getElementById("quantidade").value;

    
      if (!nome || !preco || !quantidade) {
        alert("Por favor, preencha todos os campos!");
        return;
      }

      
      produtos.push({ nome, preco, quantidade });

    
      document.getElementById("nome").value = "";
      document.getElementById("preco").value = "";
      document.getElementById("quantidade").value = "";

      atualizarLista();
    });

    
    function atualizarLista() {
      lista.innerHTML = "";
      produtos.forEach((p, index) => {
        const linha = document.createElement("tr");
        linha.innerHTML = `
          <td>${p.nome}</td>
          <td>R$ ${p.preco}</td>
          <td>${p.quantidade}</td>
          <td><button class="remover">Remover</button></td>
        `;
        
        linha.querySelector(".remover").addEventListener("click", function() {
          produtos.splice(index, 1);
          atualizarLista();
        });
        lista.appendChild(linha);
      });
    }