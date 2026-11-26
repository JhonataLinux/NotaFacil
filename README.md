# 📱 NotaFácil

**Aplicativo mobile para organização de notas fiscais e comprovantes de compras.**

## 📌 Sobre o projeto

O **NotaFácil** é um aplicativo desenvolvido em React Native com Expo e TypeScript, com o objetivo de facilitar o armazenamento, a consulta e a organização de notas fiscais e comprovantes de compras.

O projeto foi desenvolvido para fins acadêmicos, aplicando conceitos de desenvolvimento mobile, persistência de dados, navegação entre telas e manipulação de arquivos.

## 🚀 Funcionalidades

- Cadastro de notas fiscais e comprovantes.
- Registro de informações como produto, estabelecimento, valor e data da compra.
- Anexação de imagens e documentos PDF.
- Listagem e pesquisa dos registros cadastrados.
- Visualização dos detalhes de cada registro.
- Compartilhamento de comprovantes.
- Exclusão de registros.
- Armazenamento local utilizando SQLite.
- Validação dos campos de cadastro.

- <img width="1536" height="1024" alt="Mockup do App NotaFácil em Quatro Telas" src="https://github.com/user-attachments/assets/8e9b6fe7-05f8-47ab-952d-5724ba3c8fa1" />


## 🛠️ Tecnologias utilizadas

| Tecnologia | Finalidade |
|---|---|
| React Native | Desenvolvimento mobile |
| Expo | Ambiente e ferramentas de desenvolvimento |
| TypeScript | Linguagem de programação |
| Expo Router | Navegação entre telas |
| SQLite | Persistência local de dados |
| Expo Image Picker | Seleção de imagens |
| Expo Document Picker | Seleção de documentos |
| Expo File System | Gerenciamento de arquivos |
| Expo Sharing | Compartilhamento de arquivos |

## 📂 Estrutura do projeto

```text
NotaFacil/
├── assets/
├── src/
├── app.json
├── package.json
├── tsconfig.json
└── README.md
```

## ⚙️ Como executar

### Pré-requisitos

- Node.js instalado.
- npm.
- Expo Go no celular ou um emulador compatível.

### Instalação

**1. Clone o repositório:**

```bash
git clone https://github.com/JhonataLinux/NotaFacil.git
```

**2. Entre na pasta:**

```bash
cd NotaFacil
```

**3. Instale as dependências:**

```bash
npm install
```

**4. Inicie o aplicativo:**

```bash
npx expo start
```

Siga as instruções exibidas no terminal para abrir o aplicativo em um dispositivo ou emulador compatível.

## 💾 Armazenamento

O NotaFácil utiliza SQLite para armazenar os dados localmente no dispositivo, permitindo consultar os registros sem depender de um servidor externo.

## 🔮 Melhorias futuras

- Edição de notas fiscais cadastradas.
- Backup e restauração dos dados.
- Sincronização em nuvem.
- Melhorias na experiência do usuário.

## 🎓 Finalidade acadêmica

Projeto desenvolvido como atividade prática da graduação em **Análise e Desenvolvimento de Sistemas**, com foco na aplicação dos conhecimentos adquiridos em desenvolvimento de aplicativos móveis.

## 👨‍💻 Autor

**Jhonatan — JhonataLinux**

GitHub: https://github.com/JhonataLinux

---

*NotaFácil — Seus comprovantes organizados em um só lugar.*
