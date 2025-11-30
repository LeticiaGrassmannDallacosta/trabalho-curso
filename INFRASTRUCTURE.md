# Documentação da Infraestrutura Cloud

## 📊 Visão Geral da Arquitetura

O Sistema de Cadastro de Clientes é uma aplicação web full-stack com a seguinte arquitetura:

```
┌─────────────────────────────────────────────────────────────────┐
│                        Cliente (Browser)                         │
│                    React 19 + Tailwind CSS                       │
└────────────────────────────┬────────────────────────────────────┘
                             │
                    HTTPS (Port 443)
                             │
┌────────────────────────────▼────────────────────────────────────┐
│                    Load Balancer / Proxy                         │
│                  (Nginx / Cloud CDN)                             │
└────────────────────────────┬────────────────────────────────────┘
                             │
                    HTTP (Port 3000)
                             │
┌────────────────────────────▼────────────────────────────────────┐
│                    Node.js Server                                │
│            Express + tRPC + Drizzle ORM                          │
│                   (Container / VM)                               │
└────────────────┬──────────────────────┬───────────────────────┘
                 │                      │
        TCP (Port 3306)        S3 / Cloud Storage
                 │                      │
┌────────────────▼──────────────────────▼───────────────────────┐
│                   MySQL Database                                │
│                  (Managed Service)                              │
└───────────────────────────────────────────────────────────────┘
```

## 🏗️ Componentes da Infraestrutura

### 1. Frontend (Cliente)

**Tecnologia**: React 19 com Tailwind CSS

**Hospedagem**: CDN (Content Delivery Network)

**Características**:
- Aplicação Single Page Application (SPA)
- Responsiva e mobile-first
- Cache de assets estáticos
- Compressão Gzip

**Deployment**:
```bash
# Build para produção
pnpm build

# Arquivos gerados em: client/dist/
# Fazer upload para CDN (AWS CloudFront, Cloudflare, etc.)
```

### 2. Backend (API)

**Tecnologia**: Node.js + Express + tRPC

**Hospedagem**: Container / VM

**Características**:
- API REST via tRPC
- Autenticação OAuth
- Validação de dados
- Rate limiting (recomendado)

**Deployment**:
```bash
# Build para produção
pnpm build

# Iniciar servidor
NODE_ENV=production pnpm start

# Porta padrão: 3000
```

### 3. Banco de Dados

**Tecnologia**: MySQL 8.0+

**Hospedagem**: Managed Database Service

**Características**:
- Backup automático
- Replicação para alta disponibilidade
- SSL/TLS obrigatório
- Monitoramento 24/7

**Conexão**:
```
mysql://username:password@host:3306/database_name
```

## ☁️ Opções de Deployment

### Opção 1: Heroku (Recomendado para Prototipagem)

**Vantagens**:
- Setup rápido e fácil
- Escalabilidade automática
- Suporte a múltiplas linguagens
- Integração com GitHub

**Desvantagens**:
- Custo pode ser alto em produção
- Menos controle sobre a infraestrutura
- Dyno pode dormir em plano gratuito

**Custos Estimados**:
- Dyno: $7-50/mês
- Banco de dados: $9-200/mês
- **Total**: ~$16-250/mês

**Configuração**:
```bash
# 1. Criar aplicação
heroku create seu-app-name

# 2. Adicionar banco de dados
heroku addons:create jawsdb:kitefin

# 3. Configurar variáveis
heroku config:set DATABASE_URL=...
heroku config:set JWT_SECRET=...

# 4. Deploy
git push heroku main

# 5. Migrações
heroku run pnpm db:push
```

### Opção 2: AWS (Recomendado para Produção)

**Arquitetura**:
- **EC2**: Instância para aplicação
- **RDS**: Banco de dados gerenciado
- **CloudFront**: CDN para frontend
- **Route 53**: DNS
- **ALB**: Application Load Balancer

**Vantagens**:
- Escalabilidade ilimitada
- Controle total sobre infraestrutura
- Serviços gerenciados
- Suporte 24/7

**Desvantagens**:
- Configuração mais complexa
- Curva de aprendizado
- Custo pode variar

**Custos Estimados**:
- EC2 (t3.small): $20/mês
- RDS (db.t3.small): $30/mês
- CloudFront: $0.085/GB
- Route 53: $0.50/mês
- **Total**: ~$50-150/mês

**Configuração**:
```bash
# 1. Criar instância EC2
# - Ubuntu 22.04 LTS
# - t3.small (ou maior)
# - Security group com portas 80, 443, 3000

# 2. Instalar dependências
sudo apt update && sudo apt install -y nodejs npm git
npm install -g pnpm

# 3. Clonar repositório
git clone https://github.com/seu-usuario/cadastro-clientes.git
cd cadastro-clientes

# 4. Instalar dependências
pnpm install

# 5. Configurar variáveis de ambiente
export DATABASE_URL=mysql://...
export JWT_SECRET=...

# 6. Executar migrações
pnpm db:push

# 7. Build e iniciar
pnpm build
pnpm start
```

### Opção 3: Google Cloud (Alternativa Moderna)

**Arquitetura**:
- **App Engine**: Aplicação gerenciada
- **Cloud SQL**: Banco de dados MySQL
- **Cloud Storage**: Armazenamento de arquivos
- **Cloud CDN**: CDN integrado

**Vantagens**:
- Integração com Google Cloud
- Escalabilidade automática
- Gerenciamento simplificado
- Preço competitivo

**Desvantagens**:
- Menos controle que AWS
- Comunidade menor

**Custos Estimados**:
- App Engine: $0.05-0.15/hora
- Cloud SQL: $10-50/mês
- **Total**: ~$40-150/mês

**Configuração**:
```bash
# 1. Instalar Google Cloud SDK
curl https://sdk.cloud.google.com | bash

# 2. Autenticar
gcloud auth login
gcloud config set project seu-projeto-id

# 3. Criar app.yaml
cat > app.yaml << 'EOF'
runtime: nodejs18
env: standard

env_variables:
  DATABASE_URL: "mysql://..."
  JWT_SECRET: "..."
  VITE_APP_ID: "..."
  OAUTH_SERVER_URL: "https://api.manus.im"
EOF

# 4. Deploy
gcloud app deploy
```

### Opção 4: Docker + Kubernetes (Enterprise)

**Vantagens**:
- Portabilidade total
- Escalabilidade horizontal
- Orquestração automática
- Multi-cloud

**Desvantagens**:
- Complexidade aumentada
- Requer conhecimento de DevOps
- Custo inicial maior

**Dockerfile**:
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN pnpm install

COPY . .

RUN pnpm build

EXPOSE 3000

CMD ["pnpm", "start"]
```

## 🔒 Segurança

### SSL/TLS
- Certificado SSL obrigatório em produção
- Usar Let's Encrypt para certificados gratuitos
- Renovação automática

### Variáveis de Ambiente
```
DATABASE_URL=mysql://user:password@host:3306/db
JWT_SECRET=chave_secreta_forte_aqui
VITE_APP_ID=seu_app_id
OAUTH_SERVER_URL=https://api.manus.im
NODE_ENV=production
```

### Backup
- Backup automático diário do banco de dados
- Retenção mínima de 30 dias
- Teste de restauração regularmente

### Monitoramento
- Logs centralizados (CloudWatch, Stackdriver, etc.)
- Alertas para erros e latência
- Métricas de performance

## 📈 Escalabilidade

### Horizontal
- Múltiplas instâncias da aplicação
- Load balancer distribuindo tráfego
- Banco de dados replicado

### Vertical
- Aumentar recursos da VM/Container
- Aumentar memória do banco de dados
- Aumentar CPU

### Caching
- Redis para cache de sessão
- CDN para assets estáticos
- Cache de banco de dados

## 🔄 CI/CD

### GitHub Actions
```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: pnpm install
      - run: pnpm build
      - run: pnpm test
      - name: Deploy to Heroku
        run: |
          git push https://heroku:${{ secrets.HEROKU_API_KEY }}@git.heroku.com/${{ secrets.HEROKU_APP_NAME }}.git main
```

## 📊 Monitoramento

### Métricas Importantes
- **Uptime**: > 99.9%
- **Latência**: < 200ms (p95)
- **Taxa de Erro**: < 0.1%
- **CPU**: < 70%
- **Memória**: < 80%

### Ferramentas
- **Prometheus**: Coleta de métricas
- **Grafana**: Visualização
- **ELK Stack**: Logs centralizados
- **New Relic**: APM

## 🚀 Recomendações

1. **Desenvolvimento**: Use Heroku para prototipagem rápida
2. **Produção**: Use AWS ou Google Cloud para maior controle
3. **Enterprise**: Use Kubernetes para máxima escalabilidade
4. **Backup**: Configure backup automático diário
5. **Monitoramento**: Implemente alertas para métricas críticas
6. **Segurança**: Use SSL/TLS, valide inputs, implemente rate limiting
7. **Performance**: Use CDN, cache, e otimize queries

## 📞 Suporte

Para dúvidas sobre infraestrutura, consulte a documentação oficial:
- [Heroku Docs](https://devcenter.heroku.com/)
- [AWS Docs](https://docs.aws.amazon.com/)
- [Google Cloud Docs](https://cloud.google.com/docs)

---

**Versão**: 1.0.0  
**Data**: 15 de Janeiro de 2025
