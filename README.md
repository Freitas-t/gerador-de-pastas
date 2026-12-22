# Gerador de Pastas — Google Apps Script

Automação para criação em massa de estruturas padronizadas de subpastas no Google Drive.

## Contexto

Desenvolvido durante um processo de organização das bases de produção, no qual era necessário criar estruturas de pastas idênticas para diferentes marcas.

A solução elimina a criação manual repetitiva e permite reutilizar o script conforme novas necessidades operacionais.

## Funcionalidades

- Criação de subpastas em múltiplas pastas de destino.
- Personalização dos nomes das subpastas.
- Verificação e prevenção de duplicidades.
- Tratamento de erros por pasta de destino.
- Registro das operações e resumo da execução.

## Como utilizar

1. Adicione o arquivo `codigo.gs` a um projeto no Google Apps Script.
2. Configure os IDs das pastas em `PASTAS_RAIZ_IDS`, substituindo o valor de exemplo e conferindo se cada ID corresponde à pasta desejada.
3. Defina os nomes desejados em `SUBPASTAS`.
4. Execute a função `criarEstruturaNasPastas()` e conceda as permissões solicitadas para acessar o Drive.

O script ignora IDs vazios ou o texto de exemplo não substituído. Essa validação não verifica se um ID válido corresponde ao destino pretendido: confira os IDs antes da execução.

## Tecnologias

- JavaScript
- Google Apps Script
- Google Drive — DriveApp

## Status

Desenvolvido em julho de 2026 e utilizado em ambiente corporativo.
