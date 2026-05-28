# Portfolio

Personal portfolio site for Brandon Ellis — Senior Software Engineer.

## Tech Stack

- **Framework:** React + TypeScript
- **Styling:** Tailwind CSS (custom dark/neon theme)
- **Animations:** GSAP (ScrollTrigger), tsParticles
- **Icons:** Lucide React
- **Fonts:** Space Grotesk, JetBrains Mono, Inter
- **Hosting:** AWS S3 + CloudFront

## Project Structure

```
src/
├── components/     # Hero, About, Projects, Contact, ScrollNav
├── data/           # projects.ts, about.ts (content data)
infrastructure/     # CloudFormation template
deploy.sh           # Build + deploy script
Makefile            # Shortcut commands
```

## Development

```bash
npm install
npm start
```

Runs at http://localhost:3000

## Deployment

### Prerequisites

- AWS CLI configured with appropriate credentials
- S3 bucket and CloudFront created via infrastructure template

### Commands

| Command | Description |
|---------|-------------|
| `make dev` | Start local dev server |
| `make build` | Production build |
| `make deploy` | Build, sync to S3, invalidate CloudFront |
| `make infra` | Deploy AWS infrastructure (S3 + CloudFront) |
| `make infra-domain` | Deploy with custom domain + ACM cert |
| `make infra-status` | Check stack status and outputs |
| `make destroy` | Tear down infrastructure |

### First-time setup

```bash
make infra                 # Create S3 + CloudFront
make deploy                # Build and push site
```
