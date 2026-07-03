# 🛍️ E-Commerce Full Stack

Sistema de e-commerce completo com **backend em Django REST** e **frontend em React**. Projeto funcional desenvolvido para demonstrar experiência em desenvolvimento full-stack com integração backend-frontend, autenticação JWT e gerenciamento de produtos.

---

## 🚀 Tecnologias

### Backend
- **Python 3.x** + **Django 6.0**
- **Django REST Framework** - API REST
- **JWT (SimpleJWT)** - Autenticação segura
- **SQLite** - Banco de dados
- **CORS** - Integração frontend-backend

### Frontend
- **React 19** - Interface moderna
- **React Router DOM** - Navegação
- **Axios** - Requisições HTTP
- **Material-UI** - Componentes visuais
- **Emotion** - Estilos em CSS-in-JS

---

## 📁 Estrutura do Projeto

```
E-COMMERCE/
├── backend/
│   ├── ecommerce/          # Configurações Django
│   │   ├── settings.py     # Configuração do projeto
│   │   ├── urls.py         # Rotas da API
│   │   ├── wsgi.py         # Deploy
│   │   └── asgi.py         # Deploy
│   ├── loja/               # Aplicação principal
│   │   ├── models.py       # BD (Produto, Carrinho, Pedido)
│   │   ├── views.py        # ViewSets da API
│   │   ├── serializers.py  # Serialização JSON
│   │   └── admin.py        # Painel administrativo
│   ├── media/              # Imagens de produtos
│   └── manage.py           # CLI Django
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── App.js          # Roteamento principal
│   │   ├── Home.js         # Página inicial
│   │   ├── Login.js        # Autenticação
│   │   ├── Produtos.js     # Lista de produtos
│   │   └── index.js        # Entry point
│   ├── public/
│   └── package.json
│
└── package.json
```

---

## 🎯 Funcionalidades

- ✅ **Catálogo de Produtos** - Listar, criar, editar e deletar produtos
- ✅ **Carrinho de Compras** - Adicionar/remover produtos
- ✅ **Pedidos** - Criar e gerenciar pedidos
- ✅ **Autenticação JWT** - Login seguro
- ✅ **Upload de Imagens** - Imagens de produtos
- ✅ **Admin Django** - Gerenciamento completo de dados
- ✅ **API RESTful** - Endpoints bem definidos
- ✅ **CORS Habilitado** - Integração segura

---

## ⚙️ Como Executar

### Prerequisites
- Python 3.8+
- Node.js 16+
- npm

### Backend

```bash
# Navegar para o diretório backend
cd backend

# Criar ambiente virtual
python -m venv venv
source venv/bin/activate  # Linux/Mac
venv\Scripts\activate     # Windows

# Instalar dependências Django
pip install django djangorestframework django-cors-headers djangorestframework-simplejwt pillow

# Aplicar migrações
python manage.py migrate

# Criar superuser para administração
python manage.py createsuperuser
# Siga as instruções (nome, email, senha)

# Iniciar servidor
python manage.py runserver
# API estará disponível em: http://localhost:8000/api/
# Admin em: http://localhost:8000/admin/
```

### Frontend

```bash
# Navegar para o diretório frontend
cd frontend

# Instalar dependências
npm install

# Iniciar aplicação
npm start
# App estará disponível em: http://localhost:3000
```

---

## 🔌 Endpoints da API

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/api/produtos/` | Listar todos os produtos |
| POST | `/api/produtos/` | Criar novo produto |
| GET | `/api/produtos/{id}/` | Detalhe do produto |
| PUT | `/api/produtos/{id}/` | Atualizar produto |
| DELETE | `/api/produtos/{id}/` | Deletar produto |
| GET | `/api/carrinho/` | Listar carrinho |
| POST | `/api/carrinho/` | Adicionar ao carrinho |
| GET | `/api/pedidos/` | Listar pedidos do usuário |
| POST | `/api/pedidos/` | Criar novo pedido |

---

## 📝 Configuração Backend

**Arquivo**: `backend/ecommerce/settings.py`

- **DEBUG = True** - Modo desenvolvimento
- **CORS_ALLOWED_ORIGINS** - `localhost:3000`
- **Database** - SQLite3 (local)
- **Autenticação** - JWT

---

## 🎨 Interface Frontend

**Componentes principais** (`frontend/src/`):

| Componente | Função |
|-----------|---------|
| `App.js` | Roteamento entre páginas |
| `Home.js` | Página inicial com boas-vindas |
| `Login.js` | Formulário de autenticação |
| `Produtos.js` | Catálogo e gerenciamento |

---

## 📚 Stack de Desenvolvimento

**Backend:**
- REST API com DRF
- ORM Django (models)
- JWT para autenticação
- Admin panel para CRUD

**Frontend:**
- React Hooks
- React Router (SPA)
- Axios para integração API
- Material-UI para design

---

## 🔐 Autenticação

O projeto utiliza **JWT (JSON Web Tokens)** para autenticação segura:
- Login retorna token
- Token enviado no header `Authorization: Bearer <token>`
- Validação no backend via middleware

### Testando a API

1. **Crie um usuário via admin**:
   - Acesse `http://localhost:8000/admin/`
   - Faça login com suas credenciais de superuser
   - Crie novos usuários para testes

2. **Faça login pela API**:
   ```bash
   curl -X POST http://localhost:8000/api/token/ \
     -H "Content-Type: application/json" \
     -d '{"username": "seu_usuario", "password": "sua_senha"}'
   ```

3. **Use o token nas requisições**:
   ```bash
   curl -X GET http://localhost:8000/api/produtos/ \
     -H "Authorization: Bearer SEU_TOKEN_AQUI"
   ```

---

## 🤝 Desenvolvimento

Este projeto foi desenvolvido em **parceria com GitHub Copilot**, com a estrutura geral, arquitetura e decisões técnicas principais guiadas manualmente, enquanto o Copilot auxiliou na:

- ✨ Implementação de componentes e funcionalidades
- 🧠 Sugestões de best practices
- 🐛 Otimizações e ajustes pontuais de código
- 📝 Documentação técnica

A abordagem combina **visão estratégica humana** com **eficiência de desenvolvimento assistido por IA**, demonstrando capacidade de trabalhar com ferramentas modernas de desenvolvimento.

---

## 🚀 Próximos Passos / Melhorias

- [ ] Testes automatizados
- [ ] Integração com pagamento (Stripe/PayPal)
- [ ] Sistema de avaliações
- [ ] Filtro de produtos por categoria
- [ ] Notificações de pedido
- [ ] Deploy (Heroku, Vercel, AWS)
- [ ] Validações de formulário mais robustas
- [ ] Cache de produtos

---

## 📦 Dependências

### Python (Backend)
```
django==6.0
djangorestframework
django-cors-headers
djangorestframework-simplejwt
pillow
```

### Node (Frontend)
```
react@19
react-router-dom@7
axios@1.18
@mui/material@9
```

---

## 👨‍💻 Autor

Desenvolvido como **projeto de portfólio** para demonstrar experiência em:
- Full-stack development
- Integração backend-frontend
- Autenticação e segurança
- REST API design
- React e Django
- Trabalho colaborativo com ferramentas de IA

---

## 📄 Licença

Este projeto é de código aberto e pode ser usado como referência.

---

## ✨ Status

🟢 **Em desenvolvimento** - Projeto funcional com core features implementadas.

---

**Pronto para deploy? Entre em contato para discussão de melhorias e otimizações!**
