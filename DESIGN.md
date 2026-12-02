---
name: UFRN Server & Systems UI (DCT/CERES)
version: 1.0.0
rule: 60-30-10
---

# Design System — Padrão Institucional UFRN (DCT/CERES)

## 1. Visão Geral (Overview)
Este Design System adapta o Manual de Identidade Visual da Universidade Federal do Rio Grande do Norte (UFRN) para interfaces web de infraestrutura, dashboards e serviços digitais do DCT/CERES (`dct-server`), aplicando a proporção cromática **60-30-10** para garantir clareza, sobriedade acadêmica e rápida leitura de status.

## 2. Cores (Regra 60-30-10)

### 60% — Dominante (Superfícies e Fundos)
- `--bg-canvas-light`: `#F8FAFC` (Fundo principal claro)
- `--bg-surface-light`: `#FFFFFF` (Cards e containers claros)
- `--bg-canvas-dark`: `#0A0F1C` (Fundo principal escuro — padrão para dashboards)
- `--bg-surface-dark`: `#111827` (Cards e painéis no modo escuro)

### 30% — Secundária (Identidade Institucional)
- `--ufrn-blue-primary`: `#164194` (Azul 01 oficial — Headers, navegação, elementos estruturais)
- `--ufrn-blue-hover`: `#1E52B5` (Variação interativa para estados de hover)
- `--ufrn-blue-subtle`: `#1641941A` (10% de opacidade para badges e fundos suaves)
- `--text-primary`: `#0F172A` (Claro) / `#F1F5F9` (Escuro)
- `--text-secondary`: `#475569` (Claro) / `#94A3B8` (Escuro)

### 10% — Destaque e Semântica (Ações e Health)
- `--ufrn-yellow-accent`: `#FFCC00` (Amarelo 03 oficial — Botões de ação principal, alertas de atenção/RAM)
- `--ufrn-green-status`: `#009D43` (Verde 04 oficial — Indicadores de serviço Online / Operacional)
- `--ufrn-brown-detail`: `#8E6B29` (Marrom 01 oficial — Metadados ou tags institucionais secundárias)
- `--status-danger`: `#DC2626` (Serviço Offline / Erro crítico)

## 3. Tipografia
- **Família Principal (UI & Títulos):** `Inter`, `Liberation Sans` (fonte institucional), sans-serif.
- **Família Monospace (IPs, Portas, Logs):** `JetBrains Mono` ou `Fira Code`, monospace.
- **Escala:**
  - Título Principal (H1): `1.5rem` (24px), Bold (`700`), tracking `-0.02em`.
  - Título de Seção (H2): `1.125rem` (18px), SemiBold (`600`).
  - Corpo / Descrição: `0.875rem` (14px), Regular (`400`).
  - Dados Técnicos / Badges: `0.75rem` (12px), Medium (`500`).

## 4. Layout, Espaçamento e Formas
- **Grid:** Container máximo de `1200px` (`max-w-6xl`), centralizado, com `gap` padrão de `16px` (`1rem`) entre cards.
- **Unidade Base:** Múltiplos de `4px` (`4px`, `8px`, `16px`, `24px`, `32px`).
- **Bordas e Raios:**
  - Cards e Painéis: `border-radius: 12px` (`rounded-xl`), borda de `1px solid` (`#E2E8F0` no claro / `#1E293B` no escuro).
  - Botões e Inputs: `border-radius: 8px` (`rounded-lg`).
  - Badges de Status: `border-radius: 9999px` (`rounded-full`).

## 5. Componentes Principais
- **Header Institucional:** Fundo `#164194` (ou borda superior de `4px` em `#164194` no modo escuro), logotipo oficial da UFRN em versão monocromática branca, título do sistema (`dct-server` / DCT-CERES-UFRN), link institucional do SIGAA e badge global de saúde.
- **Card de Métrica (Health):** Fundo `--bg-surface`, título em `--text-secondary`, valor numérico em destaque (`24px` Bold) e barra de progresso com `8px` de altura (CPU, RAM, Disco, Uptime/Rede).
- **Card de Serviço / Projeto:** Exibe ícone da aplicação, badge de status (`#009D43` para Online), título, descrição curta em 2 linhas e rodapé com endereço/link direto e metadados em fonte monospace.

## 6. Regras de Ouro (Do's and Don'ts)
- **FAÇA:** Mantenha o Amarelo (`#FFCC00`) restrito a no máximo 10% da tela (botões de ação ou alertas).
- **FAÇA:** Use o Brasão da UFRN apenas em fundos brancos, escuros neutros ou sobre o Azul 01 (`#164194`), respeitando a área de respiro.
- **NÃO FAÇA:** Não misture múltiplos tons vibrantes do brasão (verde, amarelo e azul) no mesmo componente.
- **NÃO FAÇA:** Não utilize texto amarelo sobre fundo branco (baixo contraste/acessibilidade).

## 7. Referências Oficiais
- Manual de Identidade Visual da UFRN (MIV): https://www.ufrn.br/resources/documentos/identidadevisual/miv_ufrn.pdf
- Portal de Identidade Visual (vetores oficiais `.svg`/`.eps`): https://www.ufrn.br/imprensa/identidade-visual
- Portal Público do DCT no SIGAA: https://sigaa.ufrn.br/sigaa/public/departamento/portal.jsf?lc=pt_BR&id=9726
