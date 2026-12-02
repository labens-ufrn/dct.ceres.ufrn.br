# 🤝 Handoff Packet — Nova Página Institucional do DCT (`dct.ceres.ufrn.br`)

**Data/Hora:** 2026-12-02 03:04 (-03:00)  
**Sessão ID / Origem:** `97a5df97-662f-41ad-a263-551be7403157`  
**Repositórios envolvidos:**
- `labens-ufrn/dct.ceres.ufrn.br` (local: `/home/taciano/projects/infra/dct.ceres.ufrn.br`, branch ativa: `feat/nova-pagina-dct`)
- `labens-ufrn/dct-server-infra` (local: `/home/taciano/projects/infra/dct-server-infra`, branch ativa: `main`)

---

## 🎯 Objetivo Principal da Sessão
- Localizar a página atual publicada em `https://dct.ceres.ufrn.br` e verificar a existência de repositório institucional na organização `labens-ufrn`.
- Arquivar a versão legada de 2021, migrar a *default branch* para `main`, eliminar alertas de segurança legados e criar a branch de desenvolvimento da nova página.
- Estruturar o Design System baseado na identidade visual da UFRN (Regra 60-30-10) com suporte a Tema Claro e Tema Escuro e implementar a primeira versão da nova página do DCT/CERES/UFRN.
- Registrar em issues do GitHub as evoluções planejadas para fases futuras.

---

## ✅ Progresso Concluído
- [x] **Localização e diagnóstico em produção:** identificado o vhost `coruscant-dct` (`/var/www/projetos/coruscant/dct`, HTTPS Let's Encrypt) servindo página placeholder temporária.
- [x] **Repositório encontrado e reorganizado (`labens-ufrn/dct.ceres.ufrn.br`):**
  - Versão de 2021 (`5b2d860`) arquivada em `archive/dct-2021` (mantendo `old-dct` de 2020 intacta).
  - Criada e definida `main` como *default branch* via GitHub CLI (`gh repo edit --default-branch main`).
  - Removidos os 72 arquivos legados de 2021 na branch `main` (`a68d58e`) e encerrados os **4 alertas moderados do Dependabot** (`#17`–`#20`, `CVE-2019-11358` em `vendor/jquery/3.3.1`), zerando vulnerabilidades abertas.
- [x] **Design System UFRN + Regra 60-30-10:** extraídos do chat de referência e criados `DESIGN.md` e `styles/tokens.css` com suporte completo a **Tema Escuro** e **Tema Claro** institucional (Azul UFRN `#164194`, Amarelo `#FFCC00`, Verde `#009D43`).
- [x] **Nova página implementada e validada visualmente em `feat/nova-pagina-dct`:**
  - `index.html`: abre com o card do **Departamento de Computação e Tecnologia (DCT/CERES/UFRN)** (*Sobre o Departamento*, laboratórios **LABENS** com `http://labens.dct.ufrn.br` e `https://labens-ufrn.github.io/`, **LABICAN**, **LabEPI**, *Dados Institucionais* e link oficial do **SIGAA `id=9726`**), seguido de **Serviços Disponíveis** (**pgAdmin 4**, **Mattermost**) e **Projetos Publicados** (**Casulo — Produção**, **BaObAH — Staging**, **Sertanus — Staging**).
  - `health.html`: concentra o card **Servidor Institucional — `dct-server`** e a seção **Saúde do Servidor — Métricas Previstas** (*Em planejamento*, sem dados fictícios).
  - `scripts/theme.js` + `styles/main.css`: alternador Claro/Escuro persistente em `localStorage`, validado no navegador integrado sem erros de console nem overflow.
- [x] **Governança e Issues criadas no GitHub (`labens-ufrn/dct.ceres.ufrn.br`):**
  - Taxonomia de labels LABENS configurada (`type:*`, `priority:*`, `status:*`, `area:*`).
  - Issue `#1`: páginas descritivas e guias de uso/solicitação para cada serviço do `dct-server` (https://github.com/labens-ufrn/dct.ceres.ufrn.br/issues/1).
  - Issue `#2`: evolução da tela de Saúde do Servidor (`health.html`) com telemetria real e avaliação de área privada (https://github.com/labens-ufrn/dct.ceres.ufrn.br/issues/2).
  - Issue `#3`: integração futura com o portal público do DCT no SIGAA como fonte de dados (https://github.com/labens-ufrn/dct.ceres.ufrn.br/issues/3).
- [x] **Documentação de infraestrutura atualizada (`dct-server-infra`):** criado `docs/DCT_PAGE_DISCOVERY.md` e atualizados `README.md` e `services/nginx/README.md`.

---

## 🚧 Estado Atual & Pendências (Next Steps)
- [ ] **Revisar e aprovar a versão inicial em `feat/nova-pagina-dct`:** opcionalmente baixar os vetores oficiais do brasão/assinatura da UFRN (https://www.ufrn.br/imprensa/identidade-visual) para `assets/` e substituir o monograma `DCT` no cabeçalho.
- [ ] **Definir política de branch de integração e abrir Pull Request:** decidir se o fluxo seguirá `feat/nova-pagina-dct` → `main` diretamente ou com branch `dev` (conforme GitFlow simplificado), e abrir o PR via `gh pr create`.
- [ ] **Publicação no `dct-server`:** definir o fluxo de deploy (manual via `git pull` / rsync ou automatizado) para publicar os arquivos estáticos em `/var/www/projetos/coruscant/dct` substituindo o placeholder atual de `https://dct.ceres.ufrn.br`.
- [ ] **Avaliar inclusão de serviços/projetos adicionais:** decidir posteriormente se Dashboard, Radar, e-SUS, FADA ou EthicsFlow entram no catálogo público da home.
- [ ] **Opcional (limpeza GitHub):** remover a branch legada `master` no remoto após conferência final (versão 2021 já está preservada em `archive/dct-2021`).
- [ ] **Fases futuras (rastreadas nas issues):**
  - Issue `#1`: páginas descritivas dos serviços (como logar, solicitar conta, banco de dados e publicação de projeto).
  - Issue `#2`: telemetria real em `health.html` + decisão sobre área privada/autenticada.
  - Issue `#3`: integração de dados do SIGAA (`id=9726`).

---

## ⚠️ Bloqueios ou Alertas
- **GitHub MCP:** a integração MCP do GitHub retornou `Authentication Failed: Bad credentials` durante a sessão; todas as operações no GitHub foram executadas normalmente via **GitHub CLI (`/home/taciano/.local/bin/gh`)** autenticado como `tacianosilva`.
- **Acesso SSH ao `dct-server`:** neste host local, a chave `~/.ssh/labens.dev.key` não foi encontrada ao tentar inspecionar `/var/www/projetos/coruscant/dct` remotamente; para o futuro deploy via SSH, verificar qual chave/alias SSH está configurado para `coruscant@dct.ceres.ufrn.br:9922`.
- **Subtítulo no `health.html`:** em telas largas, a badge `Em planejamento` quebra para a linha abaixo devido ao subtítulo descritivo mais longo — ajuste cosmético opcional se desejado.

---

## 📁 Arquivos Modificados / Criados

### `labens-ufrn/dct.ceres.ufrn.br` (branch `feat/nova-pagina-dct`)
- `DESIGN.md` — Design System UFRN (Regra 60-30-10)
- `index.html` — Home do DCT (Departamento no topo, Serviços Disponíveis, Projetos Publicados)
- `health.html` — Card do Servidor Institucional (`dct-server`) e métricas previstas de Health
- `styles/tokens.css` — Variáveis CSS (Dark Mode e Light Mode UFRN)
- `styles/main.css` — Estilos responsivos e componentes
- `scripts/theme.js` — Alternador de tema Claro/Escuro com `localStorage`
- `assets/.gitkeep` — Diretório preparado para vetores oficiais da UFRN
- `README.md` — Documentação atualizada do repositório
- `HANDOFF.md` — Este pacote de transição de sessão

### `labens-ufrn/dct-server-infra` (branch `main`)
- `docs/DCT_PAGE_DISCOVERY.md` — Levantamento completo da página, inventário e decisões
- `README.md` — Índice atualizado com link para `docs/DCT_PAGE_DISCOVERY.md`
- `services/nginx/README.md` — Domínios de `coruscant-dct` e `coruscant-mattermost` preenchidos
