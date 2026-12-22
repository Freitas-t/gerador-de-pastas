function criarEstruturaNasPastas() {
  const PASTAS_RAIZ_IDS = [
    // inserir os IDs das pastas destino dentro da pasta onde deve ser criada a estrutura de subpastas
    "ID_DA_PASTA_DESTINO_AQUI" //PODE SER INSERIDAS QUANTAS PASTAS FOREM NECESSARIAS
  ];

  const SUBPASTAS = [ // AQUI VC DEVE INSERIR AS SUBPASTAS QUE QUER CRIAR DENTRO DAS PASTAS/PASTA DESTINO.
    "01_Arte Base",
    "02_Ícones",
    "03_Selos"
  ];

  const resumo = {
    pastasRaizProcessadas: 0,
    subpastasCriadas: 0,
    subpastasExistentes: 0,
    erros: 0
  };

  PASTAS_RAIZ_IDS.forEach((pastaId, indice) => {
    const idLimpo = String(pastaId).trim();

    // Ignora IDs vazios ou o texto de exemplo ainda não substituído.
    // Esta checagem não confirma se uma pasta válida é a pasta desejada.
    // Confira os IDs em PASTAS_RAIZ_IDS antes de executar o script.
    if (!idLimpo || idLimpo === "ID_DA_PASTA_DESTINO_AQUI") {
      console.warn(
        `ID ignorado na posição ${indice + 1}: valor não preenchido.`
      );
      return;
    }

    try {
      const pastaRaiz = DriveApp.getFolderById(idLimpo);
      resumo.pastasRaizProcessadas++;

      console.log(`Processando: ${pastaRaiz.getName()}`);

      SUBPASTAS.forEach(nomeSubpasta => {
        const pastasEncontradas =
          pastaRaiz.getFoldersByName(nomeSubpasta);

        if (pastasEncontradas.hasNext()) {
          resumo.subpastasExistentes++;

          console.log(
            `Já existe: "${pastaRaiz.getName()}/${nomeSubpasta}"`
          );

          return;
        }

        pastaRaiz.createFolder(nomeSubpasta);
        resumo.subpastasCriadas++;

        console.log(
          `Criada: "${pastaRaiz.getName()}/${nomeSubpasta}"`
        );
      });

    } catch (erro) {
      resumo.erros++;

      console.error(
        `Erro ao processar o ID "${idLimpo}": ${erro.message}`
      );
    }
  });

  console.log("========== RESUMO ==========");
  console.log(
    `Pastas-raiz processadas: ${resumo.pastasRaizProcessadas}`
  );
  console.log(
    `Subpastas criadas: ${resumo.subpastasCriadas}`
  );
  console.log(
    `Subpastas que já existiam: ${resumo.subpastasExistentes}`
  );
  console.log(
    `Erros: ${resumo.erros}`
  );

  return resumo;
}
