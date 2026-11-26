# NotaFácil — Organização de Comprovantes e Garantias

Projeto acadêmico de extensão desenvolvido para facilitar o registro e a consulta de compras, notas fiscais, comprovantes e prazos de garantia.

## Informações do projeto

- **Discente:** Jhonatan Bernardino da Silva
- **Professor orientador:** Maurício Neto
- **Instituição:** Unifavip Wyden
- **Parceira do projeto de extensão:** Link Seven
- **Público participante:** quatro colaboradores da Link Seven
- **Período:** novembro de 2026

## 1. Contexto e objetivo

A proposta surgiu após uma conversa com uma pessoa responsável pelo setor de compras da Link Seven. Os comprovantes eram guardados em pastas do computador ou enviados pelo WhatsApp, o que dificultava sua localização; em algumas situações, arquivos foram excluídos e não foi possível localizar comprovantes para solicitar a troca de equipamentos.

O NotaFácil busca reunir essas informações em um aplicativo móvel, facilitando o acesso aos registros de compras e o acompanhamento dos prazos de garantia.

## 2. Tecnologias

- React Native — interface móvel;
- Expo e Expo Router — ambiente de desenvolvimento e navegação;
- TypeScript — desenvolvimento do aplicativo;
- SQLite (`expo-sqlite`) — armazenamento local dos registros;
- `expo-image-picker` e `expo-document-picker` — seleção de imagens e documentos;
- `expo-file-system` — gerenciamento local de arquivos;
- `expo-sharing` — compartilhamento, quando habilitado na versão entregue.

**Versões:** durante o desenvolvimento, o projeto foi atualizado do Expo SDK 54 para o SDK 58. Consulte o `package.json` da versão entregue para verificar as versões exatas das dependências.

## 3. Funcionalidades do projeto

As telas apresentadas no projeto contemplam:

- Tela inicial e navegação entre seções;
- Cadastro de compras com produto, loja, valor, data e garantia;
- Listagem e pesquisa de compras;
- Seleção de fotos e documentos para anexar comprovantes;
- Visualização dos detalhes de cada compra;
- Exibição do vencimento e da situação da garantia;
- Opções de gerenciamento dos registros, sujeitas à validação na versão final do código.

**Observação:** as capturas de tela demonstram a interface, mas não substituem a execução e a validação de cada funcionalidade no código entregue.

## 4. Requisitos para executar

1. Computador com Windows, macOS ou Linux;
2. Node.js e npm instalados;
3. Aplicativo Expo Go compatível com o SDK utilizado, no dispositivo Android, **ou** um emulador Android configurado;
4. Celular e computador na mesma rede, caso a conexão seja feita por Wi-Fi.

As versões de Node.js e npm utilizadas durante o desenvolvimento incluíram Node.js 24.12.0 e npm 11.7.0. Isso não representa uma garantia de compatibilidade universal; siga também os requisitos do Expo SDK instalado.

## 5. Instalação

Abra o terminal na pasta raiz do projeto, onde está o arquivo `package.json`.

```powershell
npm install
```

Se a instalação concluir sem erros, verifique as dependências:

```powershell
npx expo-doctor
```

Caso a ferramenta identifique versões incompatíveis, revise o `package.json` e utilize as recomendações do Expo. Não atualize `react-native` ou `expo-router` indiscriminadamente para `latest`.

## 6. Executando o aplicativo

Na pasta raiz do projeto:

```powershell
npx expo start --clear
```

O Expo exibirá um QR Code. Abra o **Expo Go** no Android e leia o código para iniciar o aplicativo. Se houver incompatibilidade de SDK, utilize uma versão do Expo Go compatível com o projeto ou ajuste as dependências de acordo com a documentação oficial do Expo.

Se a conexão pela rede local não funcionar, uma alternativa é:

```powershell
npx expo start --tunnel
```

O modo túnel pode exigir a instalação de dependências adicionais solicitadas pelo Expo.

## 7. Estrutura geral do código

A estrutura utilizada durante o desenvolvimento inclui:

```text
NotaFacil/
├── src/
│   ├── app/           # Telas e rotas (Expo Router)
│   ├── database/      # Persistência com SQLite
│   └── services/      # Recursos de arquivos e anexos
├── assets/            # Recursos visuais, se presentes
├── app.json           # Configuração do aplicativo
├── package.json       # Dependências e scripts
└── README.md          # Este documento
```

A organização exata deve ser conferida com a pasta final enviada ao professor.

## 8. Testes e evidências

O projeto foi apresentado e testado com participação de quatro colaboradores da Link Seven, conforme relato do responsável pelo projeto. O relatório de extensão reúne seis capturas de tela do aplicativo em Android. Não foram disponibilizadas métricas quantitativas nem resultados detalhados dos testes; portanto, não são apresentados números de desempenho ou taxas de aprovação.

## 9. Limitações e melhorias futuras

- Os dados são armazenados localmente; a remoção do aplicativo pode causar perda de informações se não houver backup;
- Backup e sincronização em nuvem são melhorias previstas;
- Notificações de vencimento de garantia são uma possibilidade futura;
- A edição, o compartilhamento e outros fluxos devem ser confirmados na versão final executável;
- O aplicativo pode exigir ajustes de compatibilidade conforme a versão do Expo Go.

## 10. Entrega acadêmica

Para a entrega, recomenda-se incluir o código-fonte, este README, o `package.json`, os arquivos de configuração e os recursos necessários à execução. **Não incluir** `node_modules`, `.expo`, arquivos de cache ou credenciais privadas no ZIP.

**Projeto:** NotaFácil — Organização Digital de Comprovantes e Garantias.
