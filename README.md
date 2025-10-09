# FIAP - Faculdade de Informática e Administração Paulista

<p align="center">
<a href= "https://www.fiap.com.br/"><img src="assets/logo-fiap.png" alt="FIAP - Faculdade de Informática e Admnistração Paulista" border="0" width=40% height=40%></a>
</p>

<br>

# CardioIA Portal

Portal de Diagnóstico em Cardiologia - Sistema de Gestão de Pacientes e Consultas

## 👨‍🎓 Integrantes:

- <a href="https://www.linkedin.com/in/bryanjfagundes/">Bryan Fagundes</a>
- <a href="https://br.linkedin.com/in/brenner-fagundes">Brenner Fagundes</a>
- <a href="https://www.linkedin.com/in/diogo-botton-46ba49197/">Diogo Botton</a>
- <a href="https://www.linkedin.com/in/hyankacoelho/">Hyanka Coelho</a>
- <a href="https://www.linkedin.com/in/julianahungaro/">Juliana Hungaro Fidelis</a>

## 👩‍🏫 Professores:

### Tutor(a)

- <a href="https://www.linkedin.com/in/leonardoorabona?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app">Leonardo Ruiz Orabona</a>

### Coordenador(a)

- <a href="https://www.linkedin.com/in/andregodoichiovato/">André Godoi</a>

## 📜 Descrição

O CardioIA Portal é uma aplicação web responsiva desenvolvida em React + Vite que simula um portal de diagnóstico em cardiologia. A aplicação permite visualização de dados de pacientes, agendamento de consultas e dashboard com métricas básicas.

**Projeto desenvolvido para demonstração acadêmica FIAP - 2025**

## 🎥 Demonstrações em Vídeo

### 📹 Vídeo 1 - Demonstração Completa
[![Demonstração CardioIA Portal](https://img.shields.io/badge/▶️_Assistir_Demonstração_Completa-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://youtu.be/SCMEq-yHN_o)

**🔗 Link direto:** https://youtu.be/SCMEq-yHN_o

### 📹 Vídeo 2 - Funcionalidades Avançadas
[![Funcionalidades Avançadas](https://img.shields.io/badge/▶️_Assistir_Funcionalidades_Avançadas-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://youtu.be/FjRite86U_o)

**🔗 Link direto:** https://youtu.be/FjRite86U_o

### Funcionalidades Principais

- **Sistema de Autenticação**: Login seguro com JWT simulado e proteção de rotas
- **Gestão Completa de Pacientes (CRUD)**:
  - 📊 **DataTable Avançada**: Paginação, ordenação, busca e filtros
  - ➕ **Criação**: Formulário completo com validação em tempo real
  - ✏️ **Edição**: Atualização de dados com preservação de histórico
  - 🗑️ **Exclusão**: Remoção segura com confirmação
  - 📈 **Estatísticas**: Dashboard com métricas detalhadas por risco, gênero e idade
  - 🔍 **Busca Avançada**: Por nome, email, telefone, tipo sanguíneo, cidade
  - 👁️ **Modos de Visualização**: Tabela profissional ou cards visuais
- **Agendamento de Consultas**: Sistema completo de criação, edição e gerenciamento de consultas
- **Dashboard Interativo**: Métricas em tempo real com contadores de pacientes e consultas
- **Error Boundaries**: Tratamento graceful de erros com fallbacks e recuperação
- **Otimizações de Performance**: React.memo, useCallback, useMemo para componentes otimizados
- **Design Responsivo**: Interface adaptável para desktop, tablet e mobile
- **Gerenciamento de Estado**: Implementação com Context API e useReducer para estado global

### Tecnologias Utilizadas

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Roteamento**: React Router v6
- **Estilização**: CSS Modules
- **Estado Global**: Context API + useReducer
- **Testes**: Vitest + React Testing Library
- **Dados**: JSONPlaceholder API (pacientes) + localStorage (consultas)

## 📁 Estrutura do Projeto

```
cardioia-portal/
├── 📁 src/                          # Código fonte principal
│   ├── 🧩 components/               # Componentes reutilizáveis
│   │   ├── 📋 DataTable.tsx         # Tabela avançada com paginação/filtros
│   │   ├── 🛡️ ErrorBoundary.tsx     # Tratamento graceful de erros
│   │   ├── 📝 PatientForm.tsx       # Formulário CRUD completo
│   │   ├── 👤 PatientInfo.tsx       # Visualização detalhada de paciente
│   │   ├── 📊 PatientStats.tsx      # Dashboard de estatísticas
│   │   ├── 🏥 AppointmentCard.tsx   # Card de consulta
│   │   ├── 📅 AppointmentForm.tsx   # Formulário de agendamento
│   │   ├── 👥 PatientCard.tsx       # Card de paciente
│   │   ├── 📈 MetricCard.tsx        # Card de métricas
│   │   ├── 🔐 LoginForm.tsx         # Formulário de login
│   │   ├── 🏗️ MainLayout.tsx        # Layout principal
│   │   ├── 🔒 PrivateRoute.tsx      # Proteção de rotas
│   │   └── 🧭 Header.tsx            # Cabeçalho da aplicação
│   │
│   ├── 🌐 contexts/                 # Gerenciamento de estado global
│   │   ├── 🔑 AuthContext.tsx       # Contexto de autenticação
│   │   ├── 👥 PatientContext.tsx    # Contexto de pacientes
│   │   └── 📅 AppointmentContext.tsx # Contexto de consultas
│   │
│   ├── 🪝 hooks/                    # Custom hooks reutilizáveis
│   │   ├── 🔐 useAuth.ts            # Hook de autenticação
│   │   ├── 👥 usePatients.ts        # Hook básico de pacientes
│   │   ├── 🔧 usePatientsWithCRUD.ts # Hook CRUD completo
│   │   └── 📅 useAppointments.ts    # Hook de consultas
│   │
│   ├── 📄 pages/                    # Páginas da aplicação
│   │   ├── 🏠 Dashboard.tsx         # Página inicial com métricas
│   │   ├── 👥 Patients.tsx          # Gestão completa de pacientes
│   │   ├── 📅 Appointments.tsx      # Sistema de consultas
│   │   └── 🔐 Login.tsx             # Página de autenticação
│   │
│   ├── 🔌 services/                 # Camada de serviços e APIs
│   │   ├── 👥 patientService.ts     # API de pacientes
│   │   ├── 🧪 mockPatientService.ts # Dados mock brasileiros
│   │   ├── 📅 appointmentService.ts # API de consultas
│   │   ├── 🔐 authService.ts        # Serviço de autenticação
│   │   └── 📊 dashboardService.ts   # Métricas do dashboard
│   │
│   ├── 🎨 styles/                   # Estilos CSS Modules
│   │   ├── 🌍 globals.css           # Estilos globais e variáveis
│   │   ├── 📋 DataTable.module.css  # Estilos da tabela
│   │   ├── 👥 Patients.module.css   # Estilos da página de pacientes
│   │   ├── 📝 PatientForm.module.css # Estilos do formulário
│   │   └── 📊 [Component].module.css # Estilos por componente
│   │
│   ├── 📝 types/                    # Definições TypeScript
│   │   ├── 👤 patient.ts            # Tipos de paciente e médicos
│   │   └── 📅 appointment.ts        # Tipos de consultas
│   │
│   ├── 🚀 App.tsx                   # Componente raiz da aplicação
│   └── ⚡ main.tsx                  # Ponto de entrada do React
│
├── 🖼️ assets/                       # Recursos estáticos
├── ⚙️ .kiro/                        # Especificações do projeto Kiro
│   └── specs/cardioia-portal/
├── 📦 package.json                  # Dependências e scripts
├── ⚡ vite.config.ts                # Configuração do Vite
├── 📘 tsconfig.json                 # Configuração TypeScript
└── 📖 README.md                     # Documentação do projeto
```

## 🎬 Vídeos Demonstrativos

Para uma visão completa das funcionalidades do sistema, assista aos vídeos demonstrativos:

### 🎥 Vídeo 1: [Demonstração Completa do CardioIA Portal](https://youtu.be/SCMEq-yHN_o)
**Apresenta:**
- 🔐 Sistema de autenticação
- 📊 Dashboard com métricas em tempo real
- � Gestãmo básica de pacientes
- � Sishtema de agendamento de consultas
- � CInterface responsiva

### 🎥 Vídeo 2: [Funcionalidades Avançadas](https://youtu.be/FjRite86U_o)
**Apresenta:**
- � CRUD coempleto de pacientes
- 📋 DataTable avançada com filtros e paginação
- 📊 Dashboard de estatísticas detalhadas
- 🔍 Sistema de busca inteligente
- 🛡️ Tratamento de erros com Error Boundaries
- ⚡ Otimizações de performance
- 📝 Formulários com validação em tempo real

## 🔧 Como executar o código

### Pré-requisitos

- **Node.js**: versão 18.0 ou superior
- **npm**: versão 8.0 ou superior (incluído com Node.js)
- **Git**: para clonar o repositório

### Instalação e Execução

1. **Clone o repositório**

   ```bash
   git clone <url-do-repositorio>
   cd cardioia-portal
   ```

2. **Instale as dependências**

   ```bash
   npm install
   ```

3. **Execute o projeto em modo de desenvolvimento**

   ```bash
   npm run dev
   ```

   A aplicação estará disponível em `http://localhost:5173`

4. **Credenciais de acesso**
   - **Usuário**: `admin`
   - **Senha**: `admin123`

### Scripts Disponíveis

- `npm run dev` - Inicia o servidor de desenvolvimento
- `npm run build` - Gera build de produção (TypeScript + Vite)
- `npm run preview` - Visualiza o build de produção localmente
- `npm run lint` - Executa verificação de código (ESLint)
- `npm run test` - Executa testes unitários (Vitest)
- `npm run test:watch` - Executa testes em modo watch
- `npm run test:ui` - Interface visual para testes
- `npm run test:coverage` - Gera relatório de cobertura de testes

### Build para Produção

```bash
npm run build
```

Os arquivos de produção serão gerados na pasta `dist/`.

### Funcionalidades da Aplicação

#### 1. **Sistema de Autenticação**

- Login seguro com credenciais simuladas (admin/admin123)
- JWT simulado para demonstração de autenticação
- Proteção de rotas com redirecionamento automático
- Persistência de sessão no localStorage

#### 2. **Dashboard Interativo**

- Métricas em tempo real do sistema
- Contadores de pacientes e consultas
- Status de saúde do sistema com indicadores visuais
- Cards responsivos com informações dinâmicas

#### 3. **Gestão Completa de Pacientes (CRUD)**

- **DataTable Profissional**: Paginação, ordenação por colunas, busca em tempo real
- **Formulário Completo**: Validação em tempo real, formatação automática de campos
- **Informações Detalhadas**: Nome, idade, email, telefone, endereço, tipo sanguíneo, nível de risco
- **Dados Médicos**: Alergias, medicações, histórico médico, contato de emergência
- **Estatísticas Avançadas**: Dashboard com métricas por risco, gênero e faixa etária
- **Busca Inteligente**: Filtros por múltiplos campos simultaneamente
- **Modos de Visualização**: Alternância entre tabela e cards
- **Estados de carregamento e tratamento de erros com Error Boundaries**

#### 4. **Sistema de Consultas**

- Formulário completo para agendamento de consultas
- Seleção de pacientes, data, horário e tipo de consulta
- Validação de formulário com feedback em tempo real
- Edição inline de consultas existentes
- Gerenciamento de status (agendado, concluído, cancelado)
- Persistência local com localStorage
- Prevenção de conflitos de horário

### Recursos Técnicos Implementados

#### **Arquitetura e Padrões**

- Context API + useReducer para gerenciamento de estado global
- Custom hooks para encapsulamento de lógica
- Componentização modular e reutilizável
- Separação clara de responsabilidades (services, contexts, components)

#### **Performance e Otimização**

- **React.memo**: Componentes PatientCard, AppointmentCard, MetricCard otimizados
- **useCallback**: Event handlers memoizados em formulários e contextos
- **useMemo**: Valores computados em DataTable, estatísticas e filtros
- **Error Boundaries**: Captura e tratamento graceful de erros
- **Lazy loading**: Preparado para componentes de rota
- **Bundle otimizado**: Vite com tree-shaking e code splitting

#### **Experiência do Usuário**

- Design responsivo mobile-first
- Estados de carregamento e feedback visual
- Tratamento abrangente de erros
- Validação de formulários em tempo real
- Acessibilidade com ARIA labels e navegação por teclado

#### **Qualidade de Código**

- TypeScript para type safety
- CSS Modules para estilos encapsulados
- Estrutura de pastas organizada
- Documentação abrangente de componentes
- Configuração de testes com Vitest

## 🗃 Histórico de lançamentos

- 2.0.0 - 08/01/2025
  - 🆕 **CRUD Completo de Pacientes**: Criação, edição, exclusão e visualização
  - 🆕 **DataTable Avançada**: Paginação, ordenação, busca e filtros
  - 🆕 **Formulário Inteligente**: Validação em tempo real, formatação automática
  - 🆕 **Dashboard de Estatísticas**: Métricas detalhadas por risco, gênero e idade
  - 🆕 **Error Boundaries**: Tratamento graceful de erros com fallbacks
  - 🆕 **Otimizações de Performance**: React.memo, useCallback, useMemo
  - 🆕 **Busca Avançada**: Filtros por múltiplos campos
  - 🆕 **Modos de Visualização**: Alternância entre tabela e cards
  - ✅ Sistema de autenticação completo com JWT simulado
  - ✅ Sistema de consultas com CRUD completo
  - ✅ Dashboard com métricas em tempo real
  - ✅ Interface responsiva e acessível
  - ✅ Arquitetura escalável com Context API
  - ✅ Documentação técnica completa

## 📋 Licença

<img style="height:22px!important;margin-left:3px;vertical-align:text-bottom;" src="https://mirrors.creativecommons.org/presskit/icons/cc.svg?ref=chooser-v1"><img style="height:22px!important;margin-left:3px;vertical-align:text-bottom;" src="https://mirrors.creativecommons.org/presskit/icons/by.svg?ref=chooser-v1"><p xmlns:cc="http://creativecommons.org/ns#" xmlns:dct="http://purl.org/dc/terms/"><a property="dct:title" rel="cc:attributionURL" href="https://github.com/agodoi/template">MODELO GIT FIAP</a> por <a rel="cc:attributionURL dct:creator" property="cc:attributionName" href="https://fiap.com.br">Fiap</a> está licenciado sobre <a href="http://creativecommons.org/licenses/by/4.0/?ref=chooser-v1" target="_blank" rel="license noopener noreferrer" style="display:inline-block;">Attribution 4.0 International</a>.</p>
