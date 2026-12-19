# Mauá Esports

Site do time de esportes eletrônicos do Instituto Mauá de Tecnologia, com os jogos, as estatísticas e a inscrição no processo seletivo.

**[Abrir o site](https://guifami.github.io/maua-esports-web/)**

![Página inicial da Mauá Esports em azul-escuro com o tigre do time, no computador e no celular](docs/screen.jpg)

- Dez jogos, cada um com time, horários de treino e fundo próprio.
- Estatísticas dos times em gráficos.
- Cadastro, login e inscrição, que só abre para quem entrou.

Trabalho do segundo semestre no Instituto Mauá de Tecnologia. As contas ficam no navegador de quem visita, com a senha guardada só como hash.

## Arquitetura

```mermaid
flowchart LR
    Paginas[pages] --> UI[ui]
    Paginas --> Sessao[state/Session]
    Sessao --> Porta[["ports/AccountGateway"]]
    Porta -.implementada por.-> Conta[infrastructure/BrowserAccountGateway]
    Conta --> Local[(localStorage)]
    Paginas --> Jogos[domain/games]
```

As dez páginas de jogo são uma só, `pages/game`, desenhada com os dados de `domain/games.ts`. Incluir um jogo é incluir um item nessa lista.

| Pasta | Conteúdo |
|---|---|
| `domain` | Jogos, contas, inscrição e estatísticas |
| `ports` | `AccountGateway`, o contrato de cadastro e login |
| `infrastructure` | Implementação com o navegador |
| `state` | Sessão de quem entrou, em signals |
| `pages` | Uma pasta por página |
| `ui` | Menu, rodapé, campos, gráficos e avisos |

## Tecnologias

| Tecnologia | Uso |
|---|---|
| Angular 21 | Componentes standalone, signals e detecção de mudanças sem Zone.js |
| Angular Router | Rotas carregadas sob demanda |
| Chart.js | Gráficos das estatísticas |
| SweetAlert2 | Avisos |
| Web Crypto | Hash PBKDF2 das senhas |
| Vitest | Testes de unidade e de tela |
| Docker e nginx | Build e entrega da página |
| GitHub Actions | Testes, build e publicação |

## Rodar

Com Docker:

```bash
docker compose up --build
```

Abra http://localhost:8080.

Sem Docker, com Node 24:

```bash
npm ci
npm start
```

Abra http://localhost:4200.

## Testes

```bash
npm run test:ci
```

O comando falha se a cobertura ficar abaixo de 100% em instruções, ramos, funções ou linhas.

