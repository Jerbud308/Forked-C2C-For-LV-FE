# C2C Federal Contracting Portal

## About This Project

This is a specialized client portal for **C2C Construction & Consulting**, an SDVOSB (Service-Disabled Veteran-Owned Small Business) pursuing federal government contracting opportunities. The portal provides comprehensive project management, bid tracking, consultant deliverables, and strategic resources for federal contract acquisition.

## Key Features

- **Dashboard & Project Management**: Real-time project status, deliverables tracking, and team coordination
- **Bid Management**: Track federal opportunities, bid updates, and proposal timelines
- **Consultant Resources**: Access strategic reports and deliverables from government contracting experts
- **Vendor Intelligence**: Track and manage vendor relationships and performance
- **Meeting Archives**: Complete meeting history with summaries and action items
- **Document Library**: Centralized repository for capability statements, certifications, and compliance documents

## Project URL

**Lovable Project**: https://lovable.dev/projects/f3fb28c9-288c-4ea1-8235-b3843133775e

## Technologies Used

This project is built with:

- **React** - UI framework
- **TypeScript** - Type safety and developer experience
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first styling
- **shadcn/ui** - Accessible component library
- **React Router** - Client-side routing
- **Supabase** - Backend database and authentication
- **Tanstack Query** - Data fetching and state management

## Development Setup

### Prerequisites

- Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

### Local Development

```sh
# Clone the repository
git clone <YOUR_GIT_URL>

# Navigate to project directory
cd <YOUR_PROJECT_NAME>

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`

## Editing the Code

### Option 1: Use Lovable (Recommended)

Visit the [Lovable Project](https://lovable.dev/projects/f3fb28c9-288c-4ea1-8235-b3843133775e) and start prompting. Changes made via Lovable are automatically committed to this repo.

### Option 2: Use Your IDE

Clone this repo and push changes. All pushed changes will be reflected in Lovable automatically.

### Option 3: Edit Directly in GitHub

- Navigate to the desired file(s)
- Click the "Edit" button (pencil icon)
- Make your changes and commit

### Option 4: Use GitHub Codespaces

- Navigate to the main page of your repository
- Click on the "Code" button (green button)
- Select the "Codespaces" tab
- Click on "New codespace"
- Edit files and commit your changes

## Deployment

To deploy this project:

1. Open [Lovable](https://lovable.dev/projects/f3fb28c9-288c-4ea1-8235-b3843133775e)
2. Click **Share → Publish**
3. Click **Update** to deploy frontend changes

**Note**: Backend changes (edge functions, database) deploy automatically.

## Custom Domain

To connect a custom domain:

1. Navigate to **Project > Settings > Domains**
2. Click **Connect Domain**
3. Follow the setup instructions

Read more: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)

## Authentication

The portal uses password-based authentication for secure client access. Contact the project administrator for login credentials.

## Project Structure

```
src/
├── pages/c2c/          # C2C-specific pages
├── components/c2c/     # C2C-specific components
├── lib/c2c/           # C2C business logic and data
├── assets/c2c/        # C2C-specific assets
└── components/ui/     # Shared UI components (shadcn)
```

## Support

For questions or issues with this portal, contact the C2C project team or reach out via the Lovable platform.
