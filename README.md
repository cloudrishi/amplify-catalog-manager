# amplify-catalog-manager

A full-stack serverless **Product Catalog Manager** built with AWS Amplify Gen 2, React 19, TypeScript, and Vite. Demonstrates a complete cloud-native architecture with authentication, real-time GraphQL APIs, and a 3-level product hierarchy.

---

## 🏗️ Architecture

```
React 19 + TypeScript (Vite)
        │
        ▼
AWS Amplify Gen 2
        │
        ├── Amazon Cognito (Authentication)
        ├── AWS AppSync (GraphQL API)
        │       └── Amazon DynamoDB (Data Store)
        └── AWS Lambda (Custom resolvers / pipeline)
```

---

## ✨ Features

- **Cognito Authentication** — Secure sign-up, sign-in, and sign-out via Amplify UI
- **3-Level Catalog Hierarchy** — Categories → Products → SKUs
- **Full CRUD** — Create, read, update, and delete at every level
- **SKU Attributes** — Dynamic key-value attributes (e.g., Color: Red, Size: XL)
- **Price Inheritance** — SKUs inherit base price from parent product unless overridden
- **Stock Management** — Per-SKU inventory tracking
- **Breadcrumb Navigation** — Intuitive drill-down navigation
- **Toast Notifications** — Real-time success/error feedback
- **Seed Data** — One-click data seeding for development and testing
- **GraphQL via AppSync** — Type-safe API with auto-generated TypeScript schema

---

## 🗂️ Data Model

```
Category
  ├── id
  ├── name
  └── description
        └── Product
              ├── id
              ├── name
              ├── description
              ├── basePrice
              └── categoryId
                    └── SKU
                          ├── id
                          ├── name
                          ├── price (optional — inherits basePrice if null)
                          ├── stock
                          ├── attributes (dynamic key-value JSON)
                          └── productId
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- AWS Account
- Amplify CLI: `npm install -g @aws-amplify/backend-cli`

### Installation

```bash
# Clone the repo
git clone https://github.com/rpherwani/amplify-catalog-manager.git
cd amplify-catalog-manager

# Install dependencies
npm install

# Deploy Amplify backend (creates Cognito, AppSync, DynamoDB)
npx ampx sandbox

# Start the dev server
npm run dev
```

### Build for Production

```bash
npm run build
```

---

## 🛠️ Tech Stack

| Layer    | Technology                     |
| -------- | ------------------------------ |
| Frontend | React 19, TypeScript, Vite     |
| Auth     | Amazon Cognito via Amplify UI  |
| API      | AWS AppSync (GraphQL)          |
| Database | Amazon DynamoDB                |
| Backend  | AWS Amplify Gen 2, AWS Lambda  |
| IaC      | AWS CDK (via Amplify Gen 2)    |
| Linting  | ESLint 9 with TypeScript rules |

---

## 📁 Project Structure

```
amplify-catalog-manager/
├── amplify/
│   ├── auth/           # Cognito configuration
│   ├── data/           # AppSync schema & resolvers
│   ├── backend.ts      # Amplify backend entry point
│   └── tsconfig.json
├── infrastructure/
│   ├── lambda/         # Lambda function handlers
│   └── policies/       # IAM policies
├── src/
│   ├── App.tsx         # Main app with Catalog component
│   ├── SeedButton.tsx  # Dev utility for seeding data
│   └── seedData.ts     # Sample catalog data
└── amplify_outputs.json # Generated — gitignored
```

---

## 🔐 Security

- All API operations require authenticated users (Cognito JWT)
- `amplify_outputs.json` is gitignored — contains environment-specific resource IDs
- IAM policies follow least-privilege principle

---

## 📸 Screenshots

> Coming soon

---

## 🧑‍💻 Author

**Rishi Pherwani** — Senior Technical Architect & Software Engineer  
[GitHub](https://github.com/rpherwani) · [LinkedIn](https://linkedin.com/in/rpherwani)
