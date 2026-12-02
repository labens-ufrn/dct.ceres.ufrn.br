# dct.ceres.ufrn.br

Portal institucional do servidor **`dct-server`** e do **Departamento de Computação e Tecnologia (DCT/CERES/UFRN)**.

## Escopo Atual

- Informações institucionais do **Departamento de Computação e Tecnologia (DCT/CERES/UFRN)** em destaque na home, com laboratórios vinculados (**LABENS**, **LABICAN**, **LabEPI**) e link oficial no SIGAA
- Catálogo inicial de serviços disponíveis (**pgAdmin 4**, **Mattermost**)
- Catálogo inicial de projetos publicados (**Casulo — Produção**, **BaObAH — Staging**, **Sertanus — Staging**)
- Alternância entre **Tema Escuro** (dashboard) e **Tema Claro** (institucional), baseada no Manual de Identidade Visual da UFRN e na Regra 60-30-10 ([`DESIGN.md`](./DESIGN.md))
- Página dedicada [`health.html`](./health.html) com descrição do servidor `dct-server` e espaço reservado para o futuro painel de saúde em tempo real

## Estrutura

```text
dct.ceres.ufrn.br/
├── DESIGN.md           # Design System (UFRN + Regra 60-30-10)
├── HANDOFF.md          # Estado atual da transição de sessão e pendências
├── index.html          # Página inicial (DCT, serviços e projetos publicados)
├── health.html         # Servidor institucional (dct-server) e futura tela de Saúde
├── styles/
│   ├── tokens.css      # Tokens CSS (Dark & Light Mode)
│   └── main.css        # Layout e componentes
├── scripts/
│   └── theme.js        # Alternador de tema com persistência em localStorage
└── assets/             # Vetores oficiais (brasão/logo UFRN)
```

## Histórico e Branches

- `main`: branch principal do projeto
- `feat/nova-pagina-dct`: desenvolvimento da nova página institucional
- `archive/dct-2021`: versão arquivada de 2021 (mantida para consulta e comparação)
- `old-dct`: versão histórica de 2020

## Visualização Local

Por ser um site estático sem dependências de build, basta servir o diretório localmente:

```bash
python3 -m http.server 8080
```

E acessar `http://localhost:8080`.
