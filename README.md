# CliniSync - App Clínica Médica

Aplicativo React Native (Expo) em **TypeScript (TSX)** baseado nos layouts das telas de referência.

## Correção do erro de header (path com acentos/espaços)

Se o projeto estiver em uma pasta com espaço ou acentos (ex.: `Clinica Médica`), o Metro/React Native pode gerar o erro `Invalid character in header content ["X-React-Native-Project-Root"]`. Foi aplicado um patch (via `patch-package`) que codifica o caminho em base64 nos headers; os patches estão em `patches/` e são reaplicados automaticamente no `npm install`.

## Telas

1. **Home (Agenda Diária)** – Saudação, resumo (Total, Pendentes, Concluídas), lista da agenda do dia e FAB para novo agendamento.
2. **Agenda Completa** – Calendário com seleção de dias, filtros (All, Confirmed, Canceled) e lista de consultas do dia.
3. **Agendamento Rápido** – Modal com busca por CPF, seleção de data/horário, observações e confirmação (valor e notificação WhatsApp).
4. **Corpo Clínico (Médicos)** – Busca, filtros por especialidade e lista de médicos com avaliação, experiência e botão “Schedule”.
5. **Perfil do Paciente** – Cabeçalho com voltar, card do paciente (foto, nome, ID, status ativo), informações pessoais (CPF, telefone, endereço) e linha do tempo de eventos.

## Como rodar

```bash
cd CliniSyncApp
npm install
npx expo start
```

Depois escaneie o QR code com o app **Expo Go** no celular ou pressione `i` (iOS) / `a` (Android) no simulador.

## Estrutura

- `App.js` – Entrada e navegação raiz
- `src/navigation/RootNavigator.js` – Bottom tabs (Home, Calendar, Doctors, Patients, Profile) + stack para Agendamento Rápido
- `src/screens/` – Telas: HomeScreen, AgendaCompletaScreen, AgendamentoRapidoScreen, DoctorsScreen, PatientProfileScreen
- `src/theme/colors.js` – Paleta (fundo escuro, azul primário, status)

## Observação

Os ícones e imagens de perfil são placeholders (iniciais ou ícones). Para produção, substitua por ícones reais em `assets/` e imagens de usuário conforme seu backend.
