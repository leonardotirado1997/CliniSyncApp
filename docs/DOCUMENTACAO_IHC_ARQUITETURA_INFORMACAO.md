# Documentação: Análise e Melhoria da Experiência de Uso — CliniSync

**Sistema:** CliniSync — Aplicativo de Gestão de Clínica Médica  
**Disciplina:** Arquitetura da Informação, Design de Interface e Interação Humano-Computador (IHC)  
**Escopo:** Análise e levantamento de requisitos considerando os ambientes desktop, web e mobile.

---

## 1. Contextualização do Sistema

### 1.1 Objetivo do Sistema

O **CliniSync** é um sistema computacional voltado à **gestão de agendas e atendimentos em clínicas médicas**. Seu objetivo é centralizar, em uma única interface, o acompanhamento da agenda diária, o cadastro e a visualização de pacientes, o corpo clínico e os agendamentos, de forma a apoiar a rotina de recepção, médicos e gestores da clínica.

### 1.2 Contexto de Aplicação

O sistema se aplica ao contexto de **clínicas e consultórios médicos** que precisam:

- Visualizar e gerenciar a agenda do dia e de períodos maiores.
- Realizar agendamentos rápidos (incluindo busca por paciente, data/horário e observações).
- Consultar o corpo clínico (médicos, especialidades, disponibilidade e agendamento com o profissional).
- Acessar o perfil do paciente (dados pessoais e linha do tempo de eventos, como consultas e exames).

O uso pode ocorrer na recepção, em tablets na sala de espera, ou em celulares pelos médicos e equipe administrativa, priorizando o uso **mobile** no dia a dia.

### 1.3 Público-Alvo

- **Recepção e secretariado:** uso intenso para agendamentos, checagem de agenda e confirmação de consultas.
- **Médicos e corpo clínico:** consulta à agenda, perfil do paciente e histórico.
- **Gestores da clínica:** visão geral da agenda, indicadores (total, pendentes, concluídos) e organização do corpo clínico.

O sistema é voltado a usuários com familiaridade básica com aplicativos móveis e uso de sistemas de gestão em ambiente médico.

### 1.4 Principais Funcionalidades Oferecidas

| Funcionalidade | Descrição |
|----------------|-----------|
| **Agenda diária (Home)** | Resumo do dia (total, pendentes, concluídas), lista de compromissos com status (Confirmado, Pendente, Em andamento, Concluído) e acesso rápido à agenda completa. |
| **Agenda completa (Calendar)** | Visualização por dia/semana, filtros por status (All, Confirmed, Canceled) e lista de consultas do dia com horário, paciente, procedimento e sala. |
| **Agendamento rápido** | Fluxo em modal: identificação do paciente (ex.: CPF), seleção de data e horário, observações e confirmação com valor e notificação (ex.: WhatsApp). |
| **Corpo clínico (Médicos)** | Listagem de médicos com especialidade, avaliação, experiência, status (online/away/offline) e ação “Agendar” (Schedule). Inclui busca e filtros por especialidade. |
| **Perfil do paciente** | Card do paciente (nome, ID, status ativo), informações pessoais (CPF, telefone, endereço) e linha do tempo de eventos (consultas, exames, prescrições). |
| **Navegação global** | Barra inferior com abas: Home, Calendar, Doctors, Patients, Profile; botão flutuante (FAB) na Home para novo agendamento. |

### 1.5 Identificação das Três Plataformas Analisadas

| Plataforma | Situação atual | Observação |
|------------|----------------|------------|
| **Mobile** | **Implementada.** Aplicativo nativo desenvolvido em React Native (Expo) com TypeScript, para Android e iOS, utilizável via Expo Go ou build de produção. | Todas as funcionalidades listadas estão disponíveis na interface mobile. |
| **Web** | **Não implementada.** Não existe versão web do CliniSync. | A análise e o levantamento de requisitos para web serão feitos com base em **proposta de interface e protótipos**, alinhados aos requisitos e ao comportamento do sistema mobile. |
| **Desktop** | **Não implementada.** Não existe aplicativo desktop nativo do CliniSync. | A análise e o levantamento de requisitos para desktop serão feitos com base em **proposta de interface e protótipos**, considerando uso em estações de trabalho (recepção, administração). |

**Resumo:** O sistema possui **interface implementada apenas na plataforma mobile**. Para **web** e **desktop**, a documentação considera o estado atual (ausência de implementação) e fundamenta **propostas de melhoria e construção de interfaces** por meio de requisitos e princípios de arquitetura da informação, usabilidade e IHC.

---

## 2. Levantamento de Requisitos das Interfaces

Os requisitos são organizados por **plataforma** (mobile, web, desktop) e, dentro de cada uma, em **funcionais** e **não funcionais**, conforme solicitado.

---

### 2.1 Plataforma Mobile (sistema implementado)

#### 2.1.1 Requisitos Funcionais

**Funcionalidades disponíveis na plataforma mobile**

- **RF-M01** — Exibir saudação contextual (ex.: “Hello, Dr. Smith”) e data atual na tela inicial.
- **RF-M02** — Exibir indicadores resumidos na Home: total de consultas do dia, pendentes e concluídas.
- **RF-M03** — Listar a agenda diária na Home com: nome do paciente, horário, status (Confirmado, Pendente, Em andamento, Concluído) e opção de mais ações (menu de contexto).
- **RF-M04** — Permitir acesso à tela “Agenda completa” a partir da Home (link “View All” ou equivalente).
- **RF-M05** — Oferecer botão flutuante (FAB) na Home para abrir o fluxo de “Agendamento rápido”.
- **RF-M06** — Na Agenda completa: exibir mês/ano, seletor de dias da semana e filtros por status (All, Confirmed, Canceled).
- **RF-M07** — Listar consultas do dia selecionado com: horário, nome do paciente, descrição (tipo de atendimento e sala), status e opção de mais ações.
- **RF-M08** — No Agendamento rápido: campo de identificação do paciente (ex.: CPF), botão “Buscar” e exibição dos dados do paciente encontrado (nome, última consulta, indicador de confirmação).
- **RF-M09** — No Agendamento rápido: seleção de data (barra horizontal de dias) e de horário (grade de horários disponíveis).
- **RF-M10** — No Agendamento rápido: campo de observações (motivo da consulta, sintomas etc.) e card de confirmação (médico, valor total).
- **RF-M11** — No Agendamento rápido: botão “Confirmar Agendamento” e informação sobre notificação ao paciente (ex.: via WhatsApp).
- **RF-M12** — Na tela Corpo clínico: barra de busca (médicos, especialidades, clínicas), filtros por especialidade (All Doctors, Cardiology, Neurology etc.) e contagem de resultados (ex.: “24 found”).
- **RF-M13** — Listar médicos com: foto/inicial, nome, especialidade, avaliação (nota e número de avaliações), anos de experiência, indicador de status (online/away/offline) e botão “Schedule”.
- **RF-M14** — Na tela Perfil do paciente: exibir card com foto/inicial, nome, ID, status “Paciente ativo” e botão de voltar / menu de opções.
- **RF-M15** — Exibir informações pessoais do paciente: CPF, telefone e endereço, com ícones e rótulos.
- **RF-M16** — Exibir linha do tempo de eventos do paciente (data, título e descrição), por exemplo: consultas, exames e prescrições.
- **RF-M17** — Navegação por abas inferiores entre: Home, Calendar, Doctors, Patients, Profile.
- **RF-M18** — Header global com logo/nome “CliniSync”, busca e notificações (com indicador de novas), quando aplicável à tela.

**Operações principais do sistema (mobile)**

- Consultar agenda do dia e da semana.
- Filtrar consultas por status.
- Abrir agendamento rápido a partir da Home.
- Buscar paciente por identificação (ex.: CPF).
- Selecionar data e horário para novo agendamento.
- Confirmar agendamento e visualizar resumo (médico, valor).
- Buscar e filtrar médicos por especialidade.
- Iniciar fluxo de agendamento com médico (“Schedule”).
- Visualizar perfil do paciente e linha do tempo.
- Navegar entre as cinco áreas principais (Home, Calendar, Doctors, Patients, Profile).

**Funcionalidades específicas do ambiente mobile**

- Uso de **gestos** (toque, arraste) para navegação e rolagem.
- **Modal** para Agendamento rápido (apresentação tipo modal).
- **Barra de abas fixa** na parte inferior para acesso rápido às seções.
- **Botão flutuante (FAB)** para ação principal (novo agendamento).
- Layout e componentes adaptados a **telas pequenas** e uso com uma mão.
- Suporte a **orientação retrato** como principal (com possibilidade de suporte a paisagem em versões futuras).
- Carregamento explícito de **fontes de ícones** antes da exibição da interface para evitar falhas de renderização.

---

#### 2.1.2 Requisitos Não Funcionais — Mobile

**Usabilidade**

- **RNF-M-U01** — A tarefa de “ver a agenda do dia” deve ser realizável em até dois toques a partir da abertura do app (Home como tela inicial).
- **RNF-M-U02** — Iniciar um novo agendamento em no máximo três toques (FAB → preenchimento mínimo → confirmação).
- **RNF-M-U03** — Rótulos e ícones devem ser consistentes em todas as telas (ex.: mesma convenção para “Schedule”, “Confirmar”, status).
- **RNF-M-U04** — Feedback visual imediato em toques (estados de botão, abas selecionadas, itens selecionados em listas).
- **RNF-M-U05** — Mensagens de erro ou validação devem ser claras e próximas ao campo ou ação que as gerou.
- **RNF-M-U06** — Navegação previsível: abas sempre visíveis; “Voltar” e “Fechar” explícitos em modais e telas secundárias.

**Desempenho**

- **RNF-M-D01** — Tempo de abertura do app (até exibição da Home) compatível com uso em ambiente de recepção (idealmente &lt; 3 s em dispositivos médios).
- **RNF-M-D02** — Listas (agenda, médicos, eventos) devem rolar de forma fluida (sem travamentos perceptíveis).
- **RNF-M-D03** — Carregamento de fontes e recursos críticos antes da primeira tela para evitar telas em branco ou ícones quebrados.

**Acessibilidade**

- **RNF-M-A01** — Suporte a **tamanhos de fonte** do sistema (acessibilidade do OS) quando possível.
- **RNF-M-A02** — Contraste adequado entre texto e fundo (ex.: tema escuro com texto claro e azul de destaque), alinhado a boas práticas (ex.: WCAG).
- **RNF-M-A03** — Áreas clicáveis com tamanho mínimo recomendado (ex.: ≥ 44 pt) para botões e itens de lista importantes.
- **RNF-M-A04** — Uso de ícones acompanhados de texto (rótulos nas abas, botões com texto) para reduzir ambiguidade.
- **RNF-M-A05** — (Proposta) Descrições para leitores de tela em elementos interativos e imagens significativas em versões futuras.

**Compatibilidade com dispositivos**

- **RNF-M-C01** — Funcionamento em **Android** e **iOS** via React Native (Expo).
- **RNF-M-C02** — Adaptação a diferentes resoluções e densidades de tela (layout responsivo).
- **RNF-M-C03** — Comportamento adequado em diferentes tamanhos de tela (smartphones; tablets podem ser considerados em evolução futura).
- **RNF-M-C04** — Consideração de áreas seguras (safe area) para dispositivos com notch ou gestos do sistema.

---

### 2.2 Plataforma Web (não implementada — proposta)

#### 2.2.1 Requisitos Funcionais (proposta)

- **RF-W01** — Replicar as funcionalidades da agenda diária, agenda completa, agendamento rápido, corpo clínico e perfil do paciente em interface web responsiva.
- **RF-W02** — Navegação por menu lateral ou superior (adequado a telas grandes), com equivalência às abas do mobile.
- **RF-W03** — Uso de teclado para navegação e formulários (tab order, Enter para confirmar).
- **RF-W04** — Suporte a múltiplas abas do navegador para diferentes contextos (ex.: uma aba na agenda, outra no perfil do paciente).
- **RF-W05** — Funcionalidades específicas web: impressão de agenda e relatórios, exportação (ex.: CSV/PDF) quando aplicável.

#### 2.2.2 Requisitos Não Funcionais — Web (proposta)

- **Usabilidade:** consistência com o mobile onde fizer sentido; aproveitamento da área da tela para tabelas e calendários.
- **Desempenho:** tempo de carregamento inicial e de troca de telas adequado ao uso em navegador.
- **Acessibilidade:** conformidade com WCAG 2.1 (nível AA quando possível), suporte a leitores de tela e navegação por teclado.
- **Compatibilidade:** funcionamento em Chrome, Firefox, Safari e Edge; layout responsivo para desktop e tablet.

---

### 2.3 Plataforma Desktop (não implementada — proposta)

#### 2.3.1 Requisitos Funcionais (proposta)

- **RF-D01** — Equivalência funcional às principais operações do mobile (agenda, agendamento, médicos, perfil do paciente).
- **RF-D02** — Interface com menu principal (barra superior ou lateral), adequada a monitores grandes e uso com mouse e teclado.
- **RF-D03** — Atalhos de teclado para ações frequentes (ex.: novo agendamento, busca).
- **RF-D04** — Uso de janelas secundárias ou painéis para detalhes (ex.: perfil do paciente) sem perder o contexto da agenda.
- **RF-D05** — Funcionalidades específicas desktop: impressão, relatórios e integração com outros sistemas (ex.: prontuário) quando aplicável.

#### 2.3.2 Requisitos Não Funcionais — Desktop (proposta)

- **Usabilidade:** fluxos otimizados para mouse e teclado; agrupamento lógico de ações em barras de ferramentas e menus.
- **Desempenho:** resposta rápida em máquinas típicas de recepção/administração.
- **Acessibilidade:** teclado completo, alto contraste e ampliação de fonte quando suportado pelo SO.
- **Compatibilidade:** proposta para Windows e macOS (e possivelmente Linux), considerando Electron ou PWA como opções de implementação.

---

## 3. Síntese do Levantamento

O levantamento permite concluir que:

- O **CliniSync** está **implementado somente na plataforma mobile**, com foco em agenda, agendamento rápido, corpo clínico e perfil do paciente, atendendo ao uso em recepção e por médicos em dispositivos móveis.
- Os **requisitos funcionais mobile** cobrem as operações principais e as funcionalidades específicas do ambiente (gestos, modal, FAB, abas inferiores).
- Os **requisitos não funcionais** para mobile contemplam usabilidade, desempenho, acessibilidade e compatibilidade com dispositivos, alinhados a boas práticas de IHC e arquitetura da informação.
- Para **web** e **desktop**, onde não há implementação atual, a documentação estabelece a **base para proposta e construção de interfaces** (protótipos e requisitos), de forma que as melhorias de experiência do usuário, arquitetura da informação e design de interação possam ser aplicadas de forma consistente entre as três plataformas.

---

*Documento elaborado para fins de análise e melhoria da experiência de uso do sistema CliniSync, com base nos conceitos de Arquitetura da Informação, Design de Interface e Interação Humano-Computador (IHC).*
