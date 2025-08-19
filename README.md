# Decentralized Creator Subscription Platform

A blockchain-based alternative to centralized creator platforms like Patreon and Substack, built on the Stacks blockchain. This platform enables creators to offer tiered subscriptions for exclusive content while receiving direct cryptocurrency payments from fans, eliminating platform fees and censorship risks.

## 🌟 Key Features

- **Direct Creator Payments**: Creators receive payments directly in STX/sBTC with no platform fees
- **Persistent Identity**: BNS (Bitcoin Name System) integration for portable creator profiles
- **Tiered Subscriptions**: Flexible subscription tiers with customizable pricing and benefits
- **Token-Gated Content**: Smart contract-powered access control for exclusive content
- **Multi-Content Support**: Articles, videos, Discord access, and more
- **Creator Analytics**: Comprehensive insights into subscriber growth and content performance
- **Censorship Resistant**: Decentralized architecture prevents platform interference

## 🏗️ Architecture

This platform leverages several Stacks blockchain technologies:

- **Clarity Smart Contracts**: Manage subscription logic and access control
- **BNS (Bitcoin Name System)**: Persistent, portable creator identities
- **STX/sBTC**: Direct cryptocurrency payments between fans and creators
- **On-chain Metadata**: Decentralized storage of profiles and subscription data

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- Clarinet CLI for Stacks development
- A Stacks wallet for testing

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd Decentralized-Creator-Subscription-and-Content-Monetization-Platform
```

2. Install dependencies:

```bash
npm install
```

3. Run tests:

```bash
npm test
```

### Development

- `npm test` - Run all tests
- `npm run test:report` - Run tests with coverage and cost analysis
- `npm run test:watch` - Watch for changes and run tests automatically

## 📁 Project Structure

```
├── contracts/          # Clarity smart contracts
├── tests/              # Unit tests for smart contracts
├── settings/           # Configuration files
├── package.json        # Node.js dependencies and scripts
├── Clarinet.toml       # Clarinet project configuration
└── tsconfig.json       # TypeScript configuration
```

## 🎯 How It Works

### For Creators

1. **Profile Setup**: Register a BNS name and create your creator profile
2. **Tier Creation**: Define subscription tiers with pricing and benefits
3. **Content Publishing**: Upload exclusive content gated by subscription tiers
4. **Direct Earnings**: Receive payments directly to your wallet

### For Fans

1. **Wallet Connection**: Connect your Stacks wallet to the platform
2. **Creator Discovery**: Browse creators and their subscription offerings
3. **Subscription**: Pay in STX/sBTC to subscribe to creator tiers
4. **Content Access**: Enjoy exclusive content based on your subscription level

## 🔧 Smart Contract Features

- **Subscription Management**: Automated tier access and expiration handling
- **Payment Processing**: Direct creator-to-fan cryptocurrency transactions
- **Access Control**: Token-gated content verification
- **Role Management**: Automatic Discord role assignment for subscribers

## 🧪 Testing

The project uses Vitest with Clarinet SDK for comprehensive smart contract testing:

```bash
# Run all tests
npm test

# Run tests with coverage
npm run test:report

# Watch mode for development
npm run test:watch
```

## 🛠️ Development Status

This project is currently in the specification and planning phase. The requirements have been defined, and implementation is ready to begin.

**Current Phase**: Requirements Complete ✅
**Next Phase**: Smart Contract Development

## 📋 Requirements Overview

The platform addresses 8 core requirements:

1. **BNS Profile Management** - Persistent creator identities
2. **Subscription Tier Creation** - Flexible pricing and benefits
3. **Cryptocurrency Payments** - Direct STX/sBTC transactions
4. **Token-Gated Content** - Smart contract access control
5. **Fee-Free Payments** - Direct creator earnings
6. **Multi-Content Support** - Articles, videos, Discord integration
7. **User-Friendly Interface** - Intuitive wallet-connected experience
8. **Creator Analytics** - Comprehensive performance insights

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request



## 🔗 Resources

- [Stacks Documentation](https://docs.stacks.co/)
- [Clarity Language Reference](https://docs.stacks.co/clarity/)
- [BNS Documentation](https://docs.stacks.co/build-apps/references/bns)
- [Clarinet Documentation](https://github.com/hirosystems/clarinet)

---

**Note**: This is a decentralized platform that prioritizes creator independence and direct fan-creator relationships through blockchain technology.
