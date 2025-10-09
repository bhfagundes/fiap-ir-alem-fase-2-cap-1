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

### Funcionalidades Principais

- **Sistema de Autenticação**: Login seguro com JWT simulado e proteção de rotas
- **Gestão de Pacientes**: Visualização de lista de pacientes com dados obtidos de API externa
- **Agendamento de Consultas**: Sistema completo de criação, edição e gerenciamento de consultas
- **Dashboard Interativo**: Métricas em tempo real com contadores de pacientes e consultas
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
├── src/
│   ├── components/          # Componentes reutilizáveis
│   │   ├── AppointmentCard.tsx
│   │   ├── AppointmentForm.tsx
│   │   ├── AuthLayout.tsx
│   │   ├── ErrorBoundary.tsx
│   │   ├── Header.tsx
│   │   ├── LoadingSpinner.tsx
│   │   ├── LoginForm.tsx
│   │   ├── MainLayout.tsx
│   │   ├── MetricCard.tsx
│   │   ├── PatientCard.tsx
│   │   ├── PrivateRoute.tsx
│   │   └── Sidebar.tsx
│   ├── contexts/            # Context API para estado global
│   │   ├── AuthContext.tsx
│   │   ├── AppointmentContext.tsx
│   │   └── PatientContext.tsx
│   ├── hooks/               # Custom hooks
│   │   ├── useAuth.ts
│   │   ├── useAppointments.ts
│   │   └── usePatients.ts
│   ├── pages/               # Páginas da aplicação
│   │   ├── Appointments.tsx
│   │   ├── Dashboard.tsx
│   │   ├── Login.tsx
│   │   └── Patients.tsx
│   ├── services/            # Serviços e APIs
│   │   ├── appointmentService.ts
│   │   ├── authService.ts
│   │   ├── dashboardService.ts
│   │   └── patientService.ts
│   ├── styles/              # Estilos CSS Modules
│   │   ├── globals.css
│   │   └── [Component].module.css
│   ├── types/               # Definições TypeScript
│   │   ├── appointment.ts
│   │   └── patient.ts
│   ├── App.tsx              # Componente principal
│   └── main.tsx             # Ponto de entrada
├── assets/                  # Recursos estáticos
├── .kiro/                   # Especificações do projeto
│   └── specs/cardioia-portal/
├── package.json             # Dependências e scripts
├── vite.config.ts           # Configuração do Vite
├── tsconfig.json            # Configuração TypeScript
└── README.md                # Documentação do projeto
```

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

#### 3. **Gestão de Pacientes**
- Lista de pacientes obtida da API JSONPlaceholder
- Informações completas: nome, idade, email, telefone, endereço
- Interface responsiva com cards informativos
- Estados de carregamento e tratamento de erros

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
- React.memo para componentes custosos
- useMemo e useCallback para otimização de re-renders
- Lazy loading preparado para componentes de rota
- Bundle otimizado com Vite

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

* 1.0.0 - 08/01/2025
    * ✅ Sistema de autenticação completo com JWT simulado
    * ✅ Gestão completa de pacientes com API externa
    * ✅ Sistema de consultas com CRUD completo
    * ✅ Dashboard com métricas em tempo real
    * ✅ Interface responsiva e acessível
    * ✅ Arquitetura escalável com Context API
    * ✅ Otimizações de performance implementadas
    * ✅ Documentação técnica completa
    * ✅ Estrutura preparada para testes unitários

## 📋 Licença

<img style="height:22px!important;margin-left:3px;vertical-align:text-bottom;" src="https://mirrors.creativecommons.org/presskit/icons/cc.svg?ref=chooser-v1"><img style="height:22px!important;margin-left:3px;vertical-align:text-bottom;" src="https://mirrors.creativecommons.org/presskit/icons/by.svg?ref=chooser-v1"><p xmlns:cc="http://creativecommons.org/ns#" xmlns:dct="http://purl.org/dc/terms/"><a property="dct:title" rel="cc:attributionURL" href="https://github.com/agodoi/template">MODELO GIT FIAP</a> por <a rel="cc:attributionURL dct:creator" property="cc:attributionName" href="https://fiap.com.br">Fiap</a> está licenciado sobre <a href="http://creativecommons.org/licenses/by/4.0/?ref=chooser-v1" target="_blank" rel="license noopener noreferrer" style="display:inline-block;">Attribution 4.0 International</a>.</p>


