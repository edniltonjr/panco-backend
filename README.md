📂 Estrutura de Pastas — DDD + Clean Architecture
=================================================

Este projeto segue uma combinação de **Domain-Driven Design (DDD)** e **Clean Architecture**, organizando o código em camadas bem definidas que separam responsabilidades e facilitam a escalabilidade.

Abaixo está a explicação da estrutura de pastas e sua relação com os conceitos do DDD:

🏛️ 1. **Domain Layer (Camada de Domínio)**
-------------------------------------------

📂 src/modules//domain

Responsável por conter as **regras de negócio puras** (o coração do sistema).Aqui não há dependência de frameworks, banco de dados ou libs externas.

*   **Entities** → Representam os objetos de negócio e suas regras.
    
    *   Ex: User (com propriedades e validações de invariantes).
        
*   **Value Objects** → Objetos imutáveis que carregam regras de negócio (ex: Email, Password).
    
*   **Domain Services** → Regras que não pertencem a uma única entidade.
    

👉 Analogia DDD: **Ubiquitous Language** — os termos usados aqui refletem diretamente o domínio do negócio.

⚙️ 2. **Application Layer (Casos de Uso)**
------------------------------------------

📂 src/modules//application/useCases

Contém os **Casos de Uso (UseCases)**, que orquestram o fluxo da aplicação.Eles usam as entidades, validam regras e chamam os repositórios (interfaces).

*   Exemplo:
    
    *   CreateUserUseCase
        
    *   ListUsersUseCase
        

👉 Regra: aqui não tem dependência direta de implementação de repositórios (somente interfaces).Isso garante que o domínio e os casos de uso não dependem de tecnologia.

🗄️ 3. **Infrastructure Layer (Infraestrutura)**
------------------------------------------------

📂 src/modules//infra

Concentra as implementações concretas que suportam os casos de uso.

*   **Repositories** → Implementações reais (ex: UserPrismaRepository) que usam **Prisma** ou outro ORM.
    
*   **Database** → Configurações de banco.
    
*   **Adapters** → Integrações externas (fila, APIs de terceiros, cache, etc).
    
*   **Modules (NestJS)** → Organização dos módulos da aplicação.
    

👉 Aqui é onde a aplicação conversa com o mundo real (banco, fila, HTTP).

🎛️ 4. **Presentation Layer (Interface com o mundo externo)**
-------------------------------------------------------------

📂 src/modules//infra/presentation/http

Expõe a aplicação via **Controllers, DTOs e Validadores**.Ela **não contém regras de negócio**, apenas recebe requisições, chama os casos de uso e retorna respostas.

*   AuthController
    
*   UsersController
    
*   DTOs (Data Transfer Objects)
    

👉 Essa camada **depende** da Application Layer, mas **nunca o contrário**.

📦 5. **Shared (Compartilhado)**
--------------------------------

📂 src/shared

Contém módulos utilitários e serviços comuns a todo o sistema.

*   infra/database/prisma → Configuração global do Prisma.
    
*   infra/timezone → Serviço compartilhado de timezone.
    
*   constants → Constantes globais (ex: JWT configs).
    

🔑 6. **Dependency Injection (DI)**
-----------------------------------

A ligação entre **interfaces (contratos)** e **implementações** acontece nos **módulos do NestJS**.Exemplo no UsersModule:

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   @Module({    providers: [      CreateUserUseCase,      ListUsersUseCase,      {        provide: 'IUsersRepository',        useClass: UserPrismaRepository,      },    ],    exports: ['IUsersRepository'],  })  export class UsersModule {}   `

Assim, os casos de uso dependem apenas da **interface (IUsersRepository)**, e o Nest injeta a implementação correta (UserPrismaRepository).

🔄 Resumindo com DDD + Clean Architecture
=========================================

*   **Domínio (Domain Layer)** → Regras de negócio puras.
    
*   **Aplicação (Application Layer)** → Casos de uso, orquestração.
    
*   **Infraestrutura (Infrastructure Layer)** → Implementações técnicas.
    
*   **Apresentação (Presentation Layer)** → Interface com o usuário/mundo externo.
    
*   **Shared** → Utilitários comuns.
    

👉 Essa separação garante **baixo acoplamento** e **alta coesão**, permitindo evoluir o sistema sem quebrar tudo.

Matriz de Roles x Permissões

| Recurso          | Ação   | ADMIN | PARTICIPANT | JUDGE | VIEWER |
| ---------------- | ------ | :---: | :---------: | :---: | :----: |
| **Posts**        | create |   ✔️  |      ✔️     |       |        |
|                  | list   |   ✔️  |      ✔️     |   ✔️  |   ✔️   |
|                  | update |   ✔️  |             |   ✔️  |        |
|                  | delete |   ✔️  |             |       |        |
| **Users**        | create |   ✔️  |             |       |        |
|                  | list   |   ✔️  |             |       |        |
|                  | update |   ✔️  |             |       |        |
|                  | delete |   ✔️  |             |       |        |
| **Campaigns**    | create |   ✔️  |             |       |        |
|                  | list   |   ✔️  |             |       |        |
|                  | update |   ✔️  |             |       |        |
|                  | delete |   ✔️  |             |       |        |
| **Stages**       | create |   ✔️  |             |       |        |
|                  | list   |   ✔️  |             |       |        |
|                  | update |   ✔️  |             |       |        |
|                  | delete |   ✔️  |             |       |        |
| **Participants** | create |   ✔️  |             |       |        |
|                  | list   |   ✔️  |             |       |        |
|                  | update |   ✔️  |             |       |        |
|                  | delete |   ✔️  |             |       |        |
| **Categories**   | create |   ✔️  |             |       |        |
|                  | list   |   ✔️  |             |       |        |
|                  | update |   ✔️  |             |       |        |
|                  | delete |   ✔️  |             |       |        |
| **Avaliations**  | create |   ✔️  |             |   ✔️  |        |
|                  | list   |   ✔️  |             |   ✔️  |   ✔️   |
|                  | update |   ✔️  |             |       |        |
|                  | delete |   ✔️  |             |       |        |
| **Permissions**  | create |   ✔️  |             |       |        |
|                  | list   |   ✔️  |             |       |        |
|                  | update |   ✔️  |             |       |        |
|                  | delete |   ✔️  |             |       |        |
| **Roles**        | create |   ✔️  |             |       |        |
|                  | list   |   ✔️  |             |       |        |
|                  | update |   ✔️  |             |       |        |
|                  | delete |   ✔️  |             |       |        |
| **User-Roles**   | create |   ✔️  |             |       |        |
|                  | list   |   ✔️  |             |       |        |
|                  | update |   ✔️  |             |       |        |
|                  | delete |   ✔️  |             |       |        |
