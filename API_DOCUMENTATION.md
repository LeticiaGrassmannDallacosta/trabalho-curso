# Documentação da API - Sistema de Cadastro de Clientes

## Visão Geral

A API do Sistema de Cadastro de Clientes é construída com **tRPC** e **Node.js/Express**, fornecendo endpoints para gerenciar clientes de forma segura e eficiente.

## Autenticação

Todas as operações requerem autenticação via **Manus OAuth**. O usuário deve estar logado para acessar os endpoints.

## Endpoints da API

### 1. Listar Clientes

**Endpoint**: `trpc.clients.list`

**Método**: `GET`

**Autenticação**: Requerida

**Descrição**: Retorna lista de todos os clientes do usuário autenticado.

**Resposta de Sucesso** (200):
```json
[
  {
    "id": 1,
    "userId": 1,
    "name": "João Silva",
    "email": "joao@example.com",
    "phone": "(11) 99999-9999",
    "address": "Rua Test, 123",
    "city": "São Paulo",
    "state": "SP",
    "zipCode": "01234-567",
    "notes": "Cliente importante",
    "createdAt": "2025-01-15T10:30:00Z",
    "updatedAt": "2025-01-15T10:30:00Z"
  }
]
```

**Resposta de Erro** (401):
```json
{
  "error": "Not authenticated"
}
```

---

### 2. Obter Cliente Específico

**Endpoint**: `trpc.clients.get`

**Método**: `GET`

**Autenticação**: Requerida

**Parâmetros**:
- `id` (number, obrigatório): ID do cliente

**Descrição**: Retorna dados de um cliente específico.

**Exemplo de Requisição**:
```
GET /api/trpc/clients.get?input={"id":1}
```

**Resposta de Sucesso** (200):
```json
{
  "id": 1,
  "userId": 1,
  "name": "João Silva",
  "email": "joao@example.com",
  "phone": "(11) 99999-9999",
  "address": "Rua Test, 123",
  "city": "São Paulo",
  "state": "SP",
  "zipCode": "01234-567",
  "notes": "Cliente importante",
  "createdAt": "2025-01-15T10:30:00Z",
  "updatedAt": "2025-01-15T10:30:00Z"
}
```

**Resposta de Erro** (404):
```json
null
```

---

### 3. Criar Cliente

**Endpoint**: `trpc.clients.create`

**Método**: `POST`

**Autenticação**: Requerida

**Parâmetros do Corpo**:
- `name` (string, obrigatório): Nome do cliente
- `email` (string, obrigatório): Email do cliente
- `phone` (string, opcional): Telefone do cliente
- `address` (string, opcional): Endereço do cliente
- `city` (string, opcional): Cidade do cliente
- `state` (string, opcional): Estado (UF) do cliente
- `zipCode` (string, opcional): CEP do cliente
- `notes` (string, opcional): Notas sobre o cliente

**Descrição**: Cria um novo cliente para o usuário autenticado.

**Exemplo de Requisição**:
```json
{
  "name": "Maria Santos",
  "email": "maria@example.com",
  "phone": "(11) 98888-8888",
  "address": "Av. Paulista, 1000",
  "city": "São Paulo",
  "state": "SP",
  "zipCode": "01311-100",
  "notes": "Cliente novo"
}
```

**Resposta de Sucesso** (201):
```json
{
  "id": 2,
  "userId": 1,
  "name": "Maria Santos",
  "email": "maria@example.com",
  "phone": "(11) 98888-8888",
  "address": "Av. Paulista, 1000",
  "city": "São Paulo",
  "state": "SP",
  "zipCode": "01311-100",
  "notes": "Cliente novo",
  "createdAt": "2025-01-15T11:00:00Z",
  "updatedAt": "2025-01-15T11:00:00Z"
}
```

**Resposta de Erro** (400):
```json
{
  "error": "Validação falhou"
}
```

---

### 4. Atualizar Cliente

**Endpoint**: `trpc.clients.update`

**Método**: `PUT`

**Autenticação**: Requerida

**Parâmetros do Corpo**:
- `id` (number, obrigatório): ID do cliente a atualizar
- `name` (string, opcional): Novo nome
- `email` (string, opcional): Novo email
- `phone` (string, opcional): Novo telefone
- `address` (string, opcional): Novo endereço
- `city` (string, opcional): Nova cidade
- `state` (string, opcional): Novo estado
- `zipCode` (string, opcional): Novo CEP
- `notes` (string, opcional): Novas notas

**Descrição**: Atualiza dados de um cliente existente.

**Exemplo de Requisição**:
```json
{
  "id": 1,
  "name": "João Silva Atualizado",
  "phone": "(11) 97777-7777"
}
```

**Resposta de Sucesso** (200):
```json
{
  "id": 1,
  "userId": 1,
  "name": "João Silva Atualizado",
  "email": "joao@example.com",
  "phone": "(11) 97777-7777",
  "address": "Rua Test, 123",
  "city": "São Paulo",
  "state": "SP",
  "zipCode": "01234-567",
  "notes": "Cliente importante",
  "createdAt": "2025-01-15T10:30:00Z",
  "updatedAt": "2025-01-15T11:30:00Z"
}
```

---

### 5. Deletar Cliente

**Endpoint**: `trpc.clients.delete`

**Método**: `DELETE`

**Autenticação**: Requerida

**Parâmetros**:
- `id` (number, obrigatório): ID do cliente a deletar

**Descrição**: Deleta um cliente existente.

**Exemplo de Requisição**:
```
DELETE /api/trpc/clients.delete?input={"id":1}
```

**Resposta de Sucesso** (200):
```json
{
  "success": true
}
```

**Resposta de Erro** (404):
```json
{
  "error": "Cliente não encontrado"
}
```

---

## Códigos de Erro

| Código | Descrição |
|--------|-----------|
| 200 | Sucesso |
| 201 | Criado com sucesso |
| 400 | Requisição inválida |
| 401 | Não autenticado |
| 403 | Acesso proibido |
| 404 | Não encontrado |
| 500 | Erro interno do servidor |

---

## Exemplo de Uso com JavaScript/TypeScript

```typescript
import { trpc } from '@/lib/trpc';

// Listar clientes
const { data: clients } = trpc.clients.list.useQuery();

// Criar cliente
const createMutation = trpc.clients.create.useMutation({
  onSuccess: () => {
    console.log('Cliente criado com sucesso');
  }
});

createMutation.mutate({
  name: 'Novo Cliente',
  email: 'novo@example.com',
  phone: '(11) 99999-9999'
});

// Atualizar cliente
const updateMutation = trpc.clients.update.useMutation();
updateMutation.mutate({
  id: 1,
  name: 'Cliente Atualizado'
});

// Deletar cliente
const deleteMutation = trpc.clients.delete.useMutation();
deleteMutation.mutate({ id: 1 });
```

---

## Segurança

- Todas as operações requerem autenticação via OAuth
- Cada usuário só pode acessar seus próprios clientes
- Dados sensíveis são validados no servidor
- Conexão HTTPS é obrigatória em produção

---

## Rate Limiting

Não há limite de requisições configurado atualmente, mas é recomendado implementar em produção.

---

## Versionamento

Versão atual da API: **1.0.0**

Data de lançamento: **15 de Janeiro de 2025**

---

## Suporte

Para dúvidas ou problemas, entre em contato com o time de desenvolvimento.
