# Meter Reader API

Uma API RESTful para leitura automática de medidores de água e gás utilizando visão computacional com Google Genai.

## 🎯 Funcionalidades

- ✅ Upload de imagens de medidores
- ✅ Reconhecimento automático de leituras com IA
- ✅ Confirmação de leituras
- ✅ Histórico de medições por cliente
- ✅ Filtro por tipo de medição (Água/Gás)
- ✅ Persistência com Prisma ORM

## 🛠️ Tecnologias

- **Node.js** - Runtime JavaScript
- **Express** - Framework web
- **TypeScript** - Tipagem estática
- **Prisma** - ORM para banco de dados
- **Google Genai** - IA para análise de imagens
- **Multer** - Upload de arquivos
- **Zod** - Validação de schemas
- **UUID** - Geração de identificadores únicos

## 📋 Pré-requisitos

- Node.js 20+
- npm ou yarn
- Banco de dados (PostgreSQL, MySQL, SQLite, etc.)
- API Key do Google Genai

## 🚀 Instalação

1. Clone o repositório:
```bash
git clone https://github.com/seu-usuario/meter-reader-api.git
cd meter-reader-api
```

2. Instale as dependências:
```bash
npm install
```

3. Configure o arquivo `.env`:
```bash
# Copie o exemplo
cp .env.example .env

# Edite com suas configurações
DATABASE_URL=seu_banco_de_dados
GOOGLE_API_KEY=sua_chave_do_google
PORT=3000
```

4. Execute as migrações do Prisma:
```bash
npm run prisma:migrate
```

5. Inicie o servidor:
```bash
npm run dev
```

O servidor estará disponível em `http://localhost:3000`

## 📚 Endpoints

### Health Check
```
GET /
```
Retorna se a API está funcionando.

### Upload de Medição
```
POST /upload
Content-Type: multipart/form-data

{
  "image": <arquivo>,
  "customer_code": "CLIENTE001",
  "measure_type": "WATER" | "GAS"
}
```

**Resposta (200):**
```json
{
  "id": "uuid",
  "customer_code": "CLIENTE001",
  "measure_type": "WATER",
  "value": 1234.56,
  "read_at": "2026-06-27T10:30:00Z"
}
```

### Confirmar Leitura
```
PATCH /confirm

{
  "measure_id": "uuid",
  "confirmed_value": 1234.56
}
```

### Listar Medições
```
GET /:customer_code/list?measure_type=WATER
```

**Parâmetros:**
- `customer_code` (obrigatório) - Código do cliente
- `measure_type` (opcional) - WATER ou GAS

**Resposta (200):**
```json
{
  "customer_code": "CLIENTE001",
  "measures": [
    {
      "id": "uuid",
      "value": 1234.56,
      "measure_type": "WATER",
      "confirmed_at": "2026-06-27T10:30:00Z"
    }
  ]
}
```

## 🏗️ Estrutura do Projeto

```
meter-reader-api/
├── src/
│   ├── controllers/       # Controladores das rotas
│   ├── services/          # Lógica de negócio
│   ├── schemas/           # Validações com Zod
│   ├── middlewares/       # Middlewares customizados
│   ├── lib/               # Utilitários e configurações
│   ├── types/             # Tipos TypeScript
│   ├── uploads/           # Arquivos enviados
│   ├── app.ts             # Configuração do Express
│   └── server.ts          # Entrada da aplicação
├── prisma/
│   ├── schema.prisma      # Esquema do banco de dados
│   └── migrations/        # Histórico de migrações
├── generated/             # Código gerado pelo Prisma
├── .env                   # Variáveis de ambiente
├── docker-compose.yml     # Composição Docker
├── tsconfig.json          # Configuração TypeScript
└── package.json           # Dependências do projeto
```

## 🔧 Variáveis de Ambiente

```env
# Banco de dados
DATABASE_URL=postgresql://user:password@localhost:5432/meter_reader

# Google Genai API
GOOGLE_API_KEY=sua-api-key-aqui

# Servidor
PORT=3000
NODE_ENV=development
```

## 📦 Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev

# Build
npm run build

# Produção
npm start

# Prisma
npm run prisma:generate
npm run prisma:migrate
npm run prisma:studio

# Testes
npm test
```

## 🐳 Docker Compose

Para rodar com Docker:

```bash
docker-compose up -d
```

Inclui PostgreSQL e a API configurada.

## 📝 Exemplos de Uso

### cURL

```bash
# Upload de imagem
curl -X POST http://localhost:3000/upload \
  -F "image=@medidor.jpg" \
  -F "customer_code=CLIENTE001" \
  -F "measure_type=WATER"

# Listar medições
curl http://localhost:3000/CLIENTE001/list?measure_type=WATER
```

### JavaScript/Fetch

```javascript
// Upload
const formData = new FormData();
formData.append('image', imageFile);
formData.append('customer_code', 'CLIENTE001');
formData.append('measure_type', 'WATER');

const response = await fetch('http://localhost:3000/upload', {
  method: 'POST',
  body: formData
});

const data = await response.json();
console.log(data);
```

## 🤝 Contribuindo

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está licenciado sob a Licença ISC - veja o arquivo LICENSE para detalhes.

## 👨‍💻 Autor

Robson

## 📧 Contato

Para dúvidas ou sugestões, abra uma issue no repositório.

---

**Desenvolvido com ❤️**
