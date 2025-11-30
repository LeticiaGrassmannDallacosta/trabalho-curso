# Sistema de Cadastro de Clientes

Um sistema web completo e responsivo para gerenciar clientes, desenvolvido com React, Node.js, tRPC e MySQL.

## 📋 Características

- ✅ **Interface Responsiva**: Funciona perfeitamente em desktop, tablet e mobile
- ✅ **Autenticação Segura**: Integração com Manus OAuth
- ✅ **CRUD Completo**: Criar, ler, atualizar e deletar clientes
- ✅ **API REST**: Endpoints tRPC bem documentados
- ✅ **Banco de Dados**: MySQL com Drizzle ORM
- ✅ **Testes**: Testes unitários com Vitest
- ✅ **Design Moderno**: Interface limpa e intuitiva com Tailwind CSS

## 🛠️ Tecnologias

### Frontend
- React 19
- Tailwind CSS 4
- Wouter (roteamento)
- shadcn/ui (componentes)
- Sonner (notificações)

### Backend
- Node.js
- Express
- tRPC
- Drizzle ORM

### Banco de Dados
- MySQL

### Testes
- Vitest

## 📦 Instalação

### Pré-requisitos
- Node.js 18+
- pnpm
- MySQL 8.0+

### Passos

1. **Clone o repositório**
```bash
git clone https://github.com/seu-usuario/cadastro-clientes.git
cd cadastro-clientes
```

2. **Instale as dependências**
```bash
pnpm install
```

3. **Configure as variáveis de ambiente**
```bash
cp .env.example .env
```

Edite o arquivo `.env` com suas configurações:
```
DATABASE_URL=mysql://user:password@localhost:3306/cadastro_clientes
JWT_SECRET=sua_chave_secreta_aqui
VITE_APP_ID=seu_app_id
OAUTH_SERVER_URL=https://api.manus.im
```

4. **Configure o banco de dados**
```bash
pnpm db:push
```

5. **Inicie o servidor de desenvolvimento**
```bash
pnpm dev
```

O aplicativo estará disponível em `http://localhost:3000`

## 🚀 Deployment

### Heroku

1. **Instale o Heroku CLI**
```bash
curl https://cli-assets.heroku.com/install.sh | sh
```

2. **Faça login no Heroku**
```bash
heroku login
```

3. **Crie uma aplicação Heroku**
```bash
heroku create seu-app-name
```

4. **Configure as variáveis de ambiente**
```bash
heroku config:set DATABASE_URL=mysql://...
heroku config:set JWT_SECRET=sua_chave_secreta
heroku config:set VITE_APP_ID=seu_app_id
heroku config:set OAUTH_SERVER_URL=https://api.manus.im
```

5. **Configure o banco de dados MySQL**
```bash
# Use um serviço de MySQL como JawsDB ou ClearDB
heroku addons:create jawsdb:kitefin
```

6. **Faça o deploy**
```bash
git push heroku main
```

7. **Execute as migrações**
```bash
heroku run pnpm db:push
```

### AWS (EC2 + RDS)

1. **Crie uma instância EC2**
   - Escolha Ubuntu 22.04 LTS
   - Configure o security group para permitir portas 80, 443 e 3000

2. **Instale as dependências na instância**
```bash
sudo apt update
sudo apt install -y nodejs npm git
npm install -g pnpm
```

3. **Clone o repositório**
```bash
git clone https://github.com/seu-usuario/cadastro-clientes.git
cd cadastro-clientes
```

4. **Instale dependências do projeto**
```bash
pnpm install
```

5. **Configure o banco de dados RDS**
   - Crie uma instância MySQL no RDS
   - Configure o security group para aceitar conexões da EC2

6. **Configure as variáveis de ambiente**
```bash
export DATABASE_URL=mysql://user:password@rds-endpoint:3306/cadastro_clientes
export JWT_SECRET=sua_chave_secreta
export VITE_APP_ID=seu_app_id
export OAUTH_SERVER_URL=https://api.manus.im
```

7. **Execute as migrações**
```bash
pnpm db:push
```

8. **Inicie o servidor**
```bash
pnpm build
pnpm start
```

9. **Configure um reverse proxy com Nginx**
```nginx
server {
    listen 80;
    server_name seu-dominio.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

10. **Configure SSL com Let's Encrypt**
```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d seu-dominio.com
```

### Google Cloud (App Engine)

1. **Instale o Google Cloud SDK**
```bash
curl https://sdk.cloud.google.com | bash
```

2. **Autentique-se**
```bash
gcloud auth login
gcloud config set project seu-projeto-id
```

3. **Crie o arquivo `app.yaml`**
```yaml
runtime: nodejs18

env: standard

env_variables:
  DATABASE_URL: "mysql://user:password@cloudsql-instance/database"
  JWT_SECRET: "sua_chave_secreta"
  VITE_APP_ID: "seu_app_id"
  OAUTH_SERVER_URL: "https://api.manus.im"

beta_settings:
  cloud_sql_instances: "seu-projeto:us-central1:sua-instancia"
```

4. **Faça o deploy**
```bash
gcloud app deploy
```

## 📖 Documentação da API

Veja [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) para documentação completa dos endpoints.

## 🧪 Testes

Execute os testes com:
```bash
pnpm test
```

Para testes em modo watch:
```bash
pnpm test --watch
```

## 📁 Estrutura do Projeto

```
cadastro-clientes/
├── client/                 # Frontend React
│   ├── src/
│   │   ├── pages/         # Páginas da aplicação
│   │   ├── components/    # Componentes reutilizáveis
│   │   ├── lib/           # Utilitários
│   │   └── App.tsx        # Componente principal
│   └── public/            # Arquivos estáticos
├── server/                # Backend Node.js
│   ├── routers.ts         # Definição das rotas tRPC
│   ├── db.ts              # Funções de banco de dados
│   └── _core/             # Código core do servidor
├── drizzle/               # Migrações e schema do banco
│   └── schema.ts          # Definição das tabelas
├── package.json           # Dependências do projeto
├── tsconfig.json          # Configuração TypeScript
└── README.md              # Este arquivo
```

## 🔐 Segurança

- Todas as operações requerem autenticação OAuth
- Senhas são armazenadas com hash seguro
- Validação de entrada em todos os endpoints
- HTTPS obrigatório em produção
- CORS configurado corretamente

## 📝 Licença

MIT

## 👥 Autores

Desenvolvido para a Prática Extensionista IV

## 📧 Contato

Para dúvidas ou sugestões, entre em contato com o time de desenvolvimento.

---

**Versão**: 1.0.0  
**Data**: 15 de Janeiro de 2025
