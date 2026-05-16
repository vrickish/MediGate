<div align="center">
  <img src="Logo/MediGate_logo.png" alt="MediGate Logo" width="200"/>

  # 🏥 MediGate

  **Decentralized, Patient-Owned Electronic Health Record (EHR) Gateway**

  [![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
  [![Stellar](https://img.shields.io/badge/Stellar-Soroban-7B1FA2)](https://stellar.org)
  [![React](https://img.shields.io/badge/React-18-61DAFB)](https://reactjs.org)
  [![FHIR R4](https://img.shields.io/badge/FHIR-R4-0052CC)](https://hl7.org/fhir/R4)
  [![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

  *"Putting the keys to health data back in the hands of the patient."*

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [The Problem & Solution](#-the-problem--solution)
- [Key Features](#-key-features)
- [Technical Architecture](#-technical-architecture)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [Project Structure](#-project-structure)
- [Smart Contracts (Soroban)](#-smart-contracts-soroban)
- [API & Backend](#-api--backend)
- [UI/UX Design](#-uiux-design)
- [Security & Compliance](#-security--compliance)
- [Roadmap](#-roadmap)
- [Contributing](#-contributing)
- [License](#-license)

---

## 📖 Overview

**MediGate** is a decentralized, patient-owned Electronic Health Record (EHR) registry built on the **Stellar blockchain** using **Soroban smart contracts**. It eliminates medical data silos by allowing patients to maintain absolute ownership of their medical history while granting granular, time-bound access to healthcare providers.

Unlike traditional centralized EHR systems that create vulnerable "honeypot" databases, MediGate stores **only metadata and permission hashes on-chain** — never Protected Health Information (PHI) or Personally Identifiable Information (PII). The actual medical data remains encrypted in HIPAA-compliant off-chain storage.

---

## 🎯 The Problem & Solution

### The Problem

| Issue | Description |
|-------|-------------|
| **Fragmentation** | Patient data is trapped in "walled gardens" of different hospital systems |
| **Security** | Centralized databases are "honeypots" for hackers; a single breach exposes millions |
| **Lack of Control** | Patients struggle to access or share their own data when switching specialists or in emergencies |

### The MediGate Solution

| Solution | How It Works |
|----------|-------------|
| **Decentralized Authorization** | The Stellar ledger stores *who can see what* (permissions), not the medical data itself |
| **Interoperable "Keys"** | Patients generate time-bound, permission-based keys for doctors |
| **Emergency "Break-Glass"** | Pre-defined smart contract protocols allow authorized emergency responders to access life-saving info if the patient is incapacitated |
| **Social Recovery (SEP-30)** | Account recovery via email/guardians — no seed phrases to manage |

---

## ✨ Key Features

### 🔐 Identity & Recovery (SEP-30)
- Email-based account registration and recovery
- Social recovery via trusted guardians — no raw seed phrases to manage
- Decentralized Identifiers (DIDs) for both patients and providers

### ⏱️ Time-Bound Access Keys
- Smart contracts manage Time-to-Live (TTL) parameters
- Access keys automatically expire on the ledger after the TTL duration
- Patients control exactly how long a provider can view their data

### 🎭 Granular Permission Masks
- Share only specific data categories (e.g., Cardiology, Lab Results, Mental Health)
- Smart contract validates permission masks before data release
- Fine-grained control over what each provider can see

### 🚨 Emergency "Break-Glass" Protocol
- Pre-authorized emergency hospital wallets can access critical data
- Life-saving information (allergies, blood type) accessible when incapacitated
- Full audit trail of any emergency access

### 📋 FHIR Data Interoperability
- All records follow **HL7 FHIR R4** standard
- FHIR Parser converts disparate data into a unified clinical view
- Seamless integration with existing healthcare systems

### 📜 Immutable Audit Trail
- Every access event logged on the Stellar ledger (metadata only)
- Patients can see exactly when and by whom their data was accessed
- Complete transparency and accountability

---

## 🏗️ Technical Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    FRONTEND LAYER (React)                    │
│  ┌─────────────────┐  ┌──────────────────────────────────┐  │
│  │  Patient Wallet  │  │       Provider Portal           │  │
│  │  - Key Manager   │  │  - Smart Key Input              │  │
│  │  - Audit Trail   │  │  - FHIR Clinical Dashboard      │  │
│  │  - Break-Glass   │  │  - Patient Identity Verification│  │
│  └────────┬─────────┘  └──────────────┬───────────────────┘  │
└───────────┼────────────────────────────┼──────────────────────┘
            │                            │
            ▼                            ▼
┌─────────────────────────────────────────────────────────────┐
│              ORCHESTRATOR LAYER (Node.js / Go)               │
│  • Validates blockchain signatures                           │
│  • Enforces permission masks                                 │
│  • Routes encrypted data requests                            │
│  • Manages FHIR parsing & transformation                     │
└───────────┬────────────────────────────┬────────────────────┘
            │                            │
            ▼                            ▼
┌──────────────────────┐  ┌──────────────────────────────────┐
│  BLOCKCHAIN LAYER    │  │   OFF-CHAIN STORAGE LAYER        │
│  (Stellar / Soroban) │  │   (HIPAA-Compliant Vault)        │
│                      │  │                                  │
│  • DIDs Registry     │  │  • Encrypted PHI Storage         │
│  • TTL Smart Keys    │  │  • AWS Nitro Enclaves            │
│  • Permission Masks  │  │  • Signed BAAs                   │
│  • Break-Glass Logic │  │  • FHIR R4 Data Lake             │
│  • Audit Logs        │  │                                  │
└──────────────────────┘  └──────────────────────────────────┘
```

### Blockchain Layer (Stellar/Soroban)

- **Registry:** Stores Decentralized Identifiers (DIDs) for patients and providers
- **Smart Contracts:** Built on Soroban (Rust) to handle:
  - **Time-to-Live (TTL):** Automatic expiration of access keys
  - **Permission Masks:** Defining access to specific data types
  - **Break-Glass Protocol:** Emergency access logic
  - **Audit Logging:** Immutable event recording
- **Social Recovery (SEP-30):** Enables account recovery via trusted guardians/email

### Off-Chain Layer (HIPAA Compliant)

- **Encrypted Storage:** PHI stored in HIPAA-compliant encrypted vault (AWS Nitro Enclaves)
- **Data Standard:** All records follow **HL7 FHIR R4** standard
- **Orchestrator (Backend):** Node.js/Go service that validates blockchain signatures before releasing encrypted data

### Frontend Layer (React)

- **Patient Wallet:** Minimalist UI for managing keys and viewing access logs
- **Provider Portal:** Specialized view for doctors to input "keys" and render FHIR data

---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|------------|---------|
| [React 18](https://reactjs.org/) | UI Framework |
| [TypeScript](https://www.typescriptlang.org/) | Type Safety |
| [Vite](https://vitejs.dev/) | Build Tool |
| [Tailwind CSS 4](https://tailwindcss.com/) | Styling |
| [Material UI 7](https://mui.com/) | Component Library |
| [Radix UI](https://www.radix-ui.com/) | Headless Primitives |
| [React Router 7](https://reactrouter.com/) | Routing |
| [Recharts](https://recharts.org/) | Data Visualization |
| [React Hook Form](https://react-hook-form.com/) | Form Management |

### Blockchain
| Technology | Purpose |
|------------|---------|
| [Stellar](https://stellar.org/) | Blockchain Network |
| [Soroban](https://soroban.stellar.org/) | Smart Contracts Platform |
| [Rust](https://www.rust-lang.org/) | Smart Contract Language |
| [SEP-30](https://github.com/stellar/stellar-protocol/blob/master/ecosystem/sep-0030.md) | Social Recovery Protocol |

### Backend (Planned)
| Technology | Purpose |
|------------|---------|
| Node.js / Go | Orchestrator Service |
| HL7 FHIR R4 | Data Interoperability Standard |
| AWS Nitro Enclaves | HIPAA-Compliant Compute |

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later)
- [pnpm](https://pnpm.io/) (recommended) or npm
- [Rust](https://www.rust-lang.org/) (for Soroban smart contract development)
- [Stellar CLI](https://soroban.stellar.org/docs/getting-started/setup) (for contract deployment)

### Frontend Setup

```bash
# Clone the repository
git clone https://github.com/your-username/MediGate.git
cd MediGate

# Navigate to the frontend directory
cd Frontend

# Install dependencies
pnpm install

# Start the development server
pnpm run dev
```

The development server will start at `http://localhost:5173`.

### Build for Production

```bash
pnpm run build
```

---

## 📁 Project Structure

```
MediGate/
├── Frontend/                    # React frontend application
│   ├── src/
│   │   ├── app/                 # Application components & pages
│   │   │   ├── App.tsx          # Root application component
│   │   │   └── components/      # Reusable UI components
│   │   ├── imports/             # Design assets & documentation
│   │   ├── styles/              # Global styles & theme
│   │   │   ├── globals.css      # Global CSS
│   │   │   ├── theme.css        # Theme variables
│   │   │   └── tailwind.css     # Tailwind imports
│   │   └── main.tsx             # Application entry point
│   ├── index.html               # HTML template
│   ├── vite.config.ts           # Vite configuration
│   ├── package.json             # Dependencies & scripts
│   └── postcss.config.mjs       # PostCSS configuration
├── contracts/                   # Soroban smart contracts (Rust) [Planned]
├── backend/                     # Orchestrator service [Planned]
├── docs/                        # Project documentation
│   ├── MediGate PRD & Epics.md
│   ├── MediGate Project Brief.md
│   └── MediGate UI_UX Spec.md
├── Logo/                        # Brand assets
│   └── MediGate_logo.png
└── README.md                    # This file
```

---

## 📜 Smart Contracts (Soroban)

> **Status:** 🚧 Planned — Coming in a future release

The Soroban smart contracts will handle the core authorization logic:

### Contract Modules

| Contract | Description |
|----------|-------------|
| **Identity Registry** | Manages DIDs for patients and providers on the Stellar network |
| **Access Key Manager** | Handles TTL-based key generation, validation, and revocation |
| **Permission Mask** | Enforces granular data category permissions |
| **Break-Glass** | Emergency access protocol for verified hospital wallets |
| **Audit Logger** | Records immutable access events (metadata only) |

### Key Design Principles

- **No PHI/PII on-chain** — Only hashes, DIDs, and permission metadata
- **Time-bound access** — All keys have automatic expiration
- **Granular control** — Permission masks for specific data categories
- **Emergency override** — Break-Glass with guardian co-signing

---

## 🔌 API & Backend

> **Status:** 🚧 Planned — Coming in a future release

The orchestrator backend will provide:

| Endpoint | Description |
|----------|-------------|
| `POST /api/auth/register` | Patient/provider registration with SEP-30 |
| `POST /api/auth/recover` | Social recovery initiation |
| `POST /api/keys/grant` | Generate a new time-bound access key |
| `POST /api/keys/revoke` | Revoke an active access key |
| `GET /api/keys/active` | List active keys for a patient |
| `POST /api/access/unlock` | Provider unlocks patient data with a smart key |
| `GET /api/audit/logs` | Retrieve access audit trail |
| `POST /api/emergency/break-glass` | Initiate Break-Glass protocol |

---

## 🎨 UI/UX Design

MediGate follows a **patient-first design philosophy** with the following principles:

- **Invisible Blockchain:** Abstract technical concepts into intuitive medical metaphors (Prescription, Access Pass, Secure Share)
- **Zero Friction for Providers:** Doctors access data as easily as a traditional portal
- **Safety & Confidence:** High-visibility status indicators for emergency settings

### Design System

| Element | Value |
|---------|-------|
| **Primary Color** | `#0052CC` |
| **Secondary** | `#F4F5F7` |
| **Danger** | `#FF5252` |
| **Success** | `#36B37E` |
| **Typography** | Merriweather, Serif |
| **Border Radius** | 12px |

### Pages

| Page | Description |
|------|-------------|
| **Onboarding** | SEP-30 email-based registration with role selection |
| **Patient Dashboard** | Health access summary, emergency mode toggle |
| **Active Keys Manager** | Granular list of active permissions with countdown timers |
| **Grant New Access** | Step-by-step wizard for generating smart keys |
| **Emergency Settings** | Break-Glass configuration and guardian management |
| **Access Audit Trail** | Read-only timeline of all access events |
| **Provider Portal** | Smart key input and FHIR clinical dashboard |

---

## 🔒 Security & Compliance

### HIPAA Compliance

- **No PHI on blockchain:** Absolutely no Protected Health Information or Personally Identifiable Information is ever written to the Stellar ledger
- **Encrypted off-chain storage:** All medical data stored in HIPAA-certified environments (AWS Nitro Enclaves)
- **Signed BAAs:** All infrastructure providers must sign Business Associate Agreements
- **Access controls:** Granular permission masks ensure least-privilege access

### Blockchain Security

- **Immutable audit trail:** All access events logged on-chain for transparency
- **Time-bound keys:** Automatic expiration prevents indefinite access
- **Social recovery:** SEP-30 eliminates the risk of lost private keys
- **Decentralized identity:** DIDs prevent identity spoofing

### Data Privacy

- Only **hashes and metadata** stored on the blockchain
- Patients maintain **full ownership** of their data
- **Granular consent** for each data category and provider
- **Revocable** at any time by the patient

---

## 🗺️ Roadmap

### Phase 1: Foundation ✅ (Current)
- [x] Project documentation (PRD, Project Brief, UI/UX Spec)
- [x] Frontend scaffold with React + Vite + Tailwind
- [x] Design system and component library setup
- [x] UI mockups for all core pages

### Phase 2: Identity & Smart Contracts 🚧 (In Progress)
- [ ] SEP-30 social recovery implementation
- [ ] Soroban smart contract development (Rust)
- [ ] DID registry on Stellar
- [ ] TTL key generation and permission masks

### Phase 3: Backend & Orchestrator 📋 (Planned)
- [ ] Node.js/Go orchestrator service
- [ ] FHIR parser and data transformation
- [ ] HIPAA-compliant encrypted storage integration
- [ ] API endpoints for key management

### Phase 4: Integration & Testing 📋 (Planned)
- [ ] End-to-end integration testing
- [ ] Smart contract security audit
- [ ] HIPAA compliance audit
- [ ] Performance benchmarking (< 30s sync target)

### Phase 5: Launch 📋 (Planned)
- [ ] Beta release with select providers
- [ ] Emergency Break-Glass protocol testing
- [ ] Public launch

---

## 🤝 Contributing

We welcome contributions from the community! Whether you're a developer, healthcare professional, or security researcher, your input is valuable.

### How to Contribute

1. **Fork** the repository
2. **Create a feature branch:** `git checkout -b feature/amazing-feature`
3. **Commit your changes:** `git commit -m 'Add amazing feature'`
4. **Push to the branch:** `git push origin feature/amazing-feature`
5. **Open a Pull Request**

### Development Guidelines

- Follow the existing code style and conventions
- Write tests for new features
- Update documentation as needed
- Ensure HIPAA compliance principles are maintained
- Never commit PHI/PII data or real credentials

### Reporting Issues

Found a bug or have a feature request? [Open an issue](https://github.com/your-username/MediGate/issues) and include:

- A clear description of the issue
- Steps to reproduce (if applicable)
- Expected vs. actual behavior
- Screenshots (if relevant)

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- [Stellar Development Foundation](https://stellar.org/) for the blockchain infrastructure
- [HL7 FHIR](https://hl7.org/fhir/) for the healthcare data interoperability standard
- All contributors and early adopters helping shape the future of patient-owned health data

---

<div align="center">
  <strong>MediGate</strong> — *Decentralizing the gateway to medical records, one key at a time.*
  
  <br/><br/>
  
  [![Stellar](https://img.shields.io/badge/Built_on-Stellar-7B1FA2)](https://stellar.org)
  [![Soroban](https://img.shields.io/badge/Powered_by-Soroban-FF6B6B)](https://soroban.stellar.org)
  [![FHIR](https://img.shields.io/badge/Standard-FHIR_R4-0052CC)](https://hl7.org/fhir/R4)
</div>
