# C2C Project Extraction Guide

This guide provides a complete mapping for extracting the C2C project into a standalone Lovable project.

---

## 📁 File Structure Mapping

### Pages (src/pages/c2c/* → src/pages/*)

Copy all files and remove `/c2c` prefix:

| Current Location | New Location | Route Change |
|-----------------|--------------|--------------|
| `src/pages/c2c/Login.tsx` | `src/pages/Login.tsx` | `/c2c` → `/` (login page) |
| `src/pages/c2c/Dashboard.tsx` | `src/pages/Dashboard.tsx` | `/c2c/dash` → `/dashboard` |
| `src/pages/c2c/Status.tsx` | `src/pages/Status.tsx` | `/c2c/status` → `/status` |
| `src/pages/c2c/Projects.tsx` | `src/pages/Projects.tsx` | `/c2c/projects` → `/projects` |
| `src/pages/c2c/Meetings.tsx` | `src/pages/Meetings.tsx` | `/c2c/meetings` → `/meetings` |
| `src/pages/c2c/Bid.tsx` | `src/pages/Bid.tsx` | `/c2c/bid` → `/bid` |
| `src/pages/c2c/BidUpdates.tsx` | `src/pages/BidUpdates.tsx` | `/c2c/bid/updates` → `/bid/updates` |
| `src/pages/c2c/Insights.tsx` | `src/pages/Insights.tsx` | `/c2c/insights` → `/insights` |
| `src/pages/c2c/Docs.tsx` | `src/pages/Docs.tsx` | `/c2c/docs` → `/docs` |
| `src/pages/c2c/Resources.tsx` | `src/pages/Resources.tsx` | `/c2c/resources` → `/resources` |
| `src/pages/c2c/Pricing.tsx` | `src/pages/Pricing.tsx` | `/c2c/pricing` → `/pricing` |
| `src/pages/c2c/Vendors.tsx` | `src/pages/Vendors.tsx` | `/c2c/vendors` → `/vendors` |
| `src/pages/c2c/Retainer.tsx` | `src/pages/Retainer.tsx` | `/c2c/retainer` → `/retainer` |
| `src/pages/c2c/CapabilityStatement.tsx` | `src/pages/CapabilityStatement.tsx` | `/c2c/capabilitystatement` → `/capability-statement` |
| `src/pages/c2c/resources/DeliverableDetail.tsx` | `src/pages/resources/DeliverableDetail.tsx` | `/c2c/resources/:id` → `/resources/:id` |
| `src/pages/c2c/resources/HarryEdelmanReport.tsx` | `src/pages/resources/HarryEdelmanReport.tsx` | Keep as-is |
| `src/pages/c2c/resources/DavidAltfederReport.tsx` | `src/pages/resources/DavidAltfederReport.tsx` | Keep as-is |

---

### Components (src/components/c2c/* → src/components/*)

Copy all components directly (29 components):

```
src/components/c2c/AcronymGlossaryModal.tsx       → src/components/AcronymGlossaryModal.tsx
src/components/c2c/ActionChecklistItem.tsx        → src/components/ActionChecklistItem.tsx
src/components/c2c/AlertBox.tsx                   → src/components/AlertBox.tsx
src/components/c2c/C2CSidebar.tsx                 → src/components/Sidebar.tsx (rename)
src/components/c2c/DashboardLayout.tsx            → src/components/DashboardLayout.tsx
src/components/c2c/DeliverableCard.tsx            → src/components/DeliverableCard.tsx
src/components/c2c/DocumentExpirationTracker.tsx  → src/components/DocumentExpirationTracker.tsx
src/components/c2c/DocumentUploadZone.tsx         → src/components/DocumentUploadZone.tsx
src/components/c2c/GoalProgressBar.tsx            → src/components/GoalProgressBar.tsx
src/components/c2c/KPICard.tsx                    → src/components/KPICard.tsx
src/components/c2c/MeetingCard.tsx                → src/components/MeetingCard.tsx
src/components/c2c/MeetingTableOfContents.tsx     → src/components/MeetingTableOfContents.tsx
src/components/c2c/MessageBoardModal.tsx          → src/components/MessageBoardModal.tsx
src/components/c2c/MessageCard.tsx                → src/components/MessageCard.tsx
src/components/c2c/MessageDocumentCard.tsx        → src/components/MessageDocumentCard.tsx
src/components/c2c/NAICSCard.tsx                  → src/components/NAICSCard.tsx
src/components/c2c/NAICSPerformanceCard.tsx       → src/components/NAICSPerformanceCard.tsx
src/components/c2c/OpportunityCard.tsx            → src/components/OpportunityCard.tsx
src/components/c2c/PhaseCard.tsx                  → src/components/PhaseCard.tsx
src/components/c2c/PhaseProgressCard.tsx          → src/components/PhaseProgressCard.tsx
src/components/c2c/ProjectSection.tsx             → src/components/ProjectSection.tsx
src/components/c2c/ProtectedRoute.tsx             → src/components/ProtectedRoute.tsx
src/components/c2c/RiskCard.tsx                   → src/components/RiskCard.tsx
src/components/c2c/SBAInfoModal.tsx               → src/components/SBAInfoModal.tsx
src/components/c2c/SBAResourceWidget.tsx          → src/components/SBAResourceWidget.tsx
src/components/c2c/TeamMemberCard.tsx             → src/components/TeamMemberCard.tsx
src/components/c2c/VendorApplicationTable.tsx     → src/components/VendorApplicationTable.tsx
src/components/c2c/VendorCard.tsx                 → src/components/VendorCard.tsx
src/components/c2c/VendorPerformanceChart.tsx     → src/components/VendorPerformanceChart.tsx
```

**Important:** Update all import paths in these components:
- `@/components/c2c/` → `@/components/`
- `@/lib/c2c/` → `@/lib/`

---

### Library/Utilities (src/lib/c2c/* → src/lib/*)

Copy all utility files:

```
src/lib/c2c/acronymsData.ts     → src/lib/acronymsData.ts
src/lib/c2c/auth.ts             → src/lib/auth.ts
src/lib/c2c/bidData.ts          → src/lib/bidData.ts
src/lib/c2c/bidUpdatesData.ts   → src/lib/bidUpdatesData.ts
src/lib/c2c/consultants.ts      → src/lib/consultants.ts
src/lib/c2c/deliverables.ts     → src/lib/deliverables.ts
src/lib/c2c/documents.ts        → src/lib/documents.ts
src/lib/c2c/meetingsData.ts     → src/lib/meetingsData.ts
src/lib/c2c/naicsData.ts        → src/lib/naicsData.ts
src/lib/c2c/vendorsData.ts      → src/lib/vendorsData.ts
```

**Critical:** Update `src/lib/auth.ts`:
- Remove hardcoded localStorage password authentication
- Prepare for Supabase Auth integration

---

### Custom Hooks (src/hooks/c2c/* → src/hooks/*)

```
src/hooks/c2c/useMessages.ts           → src/hooks/useMessages.ts
src/hooks/c2c/useMessageDocuments.ts   → src/hooks/useMessageDocuments.ts
```

**Update imports:**
- Change Supabase client imports to match new project
- Update table names if needed

---

### Assets (src/assets/c2c/* → src/assets/*)

Copy all C2C-specific assets:

```
src/assets/c2c/asbestos-license-expiring.png  → src/assets/asbestos-license-expiring.png
src/assets/c2c-logo.png                       → src/assets/c2c-logo.png
src/assets/c2c-certifications.png             → src/assets/c2c-certifications.png
src/assets/vosb-logo.jpg                      → src/assets/vosb-logo.jpg
src/assets/sdvosb-logo.jpg                    → src/assets/sdvosb-logo.jpg
```

**Consultant photos:**
```
src/assets/consultants/bertram-imo.jpeg       → src/assets/consultants/bertram-imo.jpeg
src/assets/consultants/david-altfeder.webp    → src/assets/consultants/david-altfeder.webp
src/assets/consultants/harry-edelman.webp     → src/assets/consultants/harry-edelman.webp
src/assets/consultants/joshua-l.webp          → src/assets/consultants/joshua-l.webp
src/assets/consultants/mary-m.webp            → src/assets/consultants/mary-m.webp
src/assets/consultants/richard-p.jpeg         → src/assets/consultants/richard-p.jpeg
```

---

### Public Files (public/c2c/* → public/*)

Copy all public C2C files:

```
public/c2c/asbestos-license-expiring.png
public/c2c/bid/*.pdf (3 bid documents)
public/c2c/consultants/*.pdf, *.docx, *.xlsm (consultant files)
public/c2c/documents/*.pdf (8 business documents)
```

---

## 🔧 Configuration Updates

### 1. App.tsx (New Routing)

Replace entire routing section with:

```tsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Status from "./pages/Status";
import Projects from "./pages/Projects";
import Meetings from "./pages/Meetings";
import Bid from "./pages/Bid";
import BidUpdates from "./pages/BidUpdates";
import Insights from "./pages/Insights";
import Docs from "./pages/Docs";
import Resources from "./pages/Resources";
import DeliverableDetail from "./pages/resources/DeliverableDetail";
import Pricing from "./pages/Pricing";
import Vendors from "./pages/Vendors";
import Retainer from "./pages/Retainer";
import CapabilityStatement from "./pages/CapabilityStatement";
import NotFound from "./pages/NotFound";
import { ProtectedRoute } from "./components/ProtectedRoute";

<Routes>
  {/* Public route */}
  <Route path="/" element={<Login />} />
  
  {/* Protected routes */}
  <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
  <Route path="/status" element={<ProtectedRoute><Status /></ProtectedRoute>} />
  <Route path="/projects" element={<ProtectedRoute><Projects /></ProtectedRoute>} />
  <Route path="/meetings" element={<ProtectedRoute><Meetings /></ProtectedRoute>} />
  <Route path="/bid" element={<ProtectedRoute><Bid /></ProtectedRoute>} />
  <Route path="/bid/updates" element={<ProtectedRoute><BidUpdates /></ProtectedRoute>} />
  <Route path="/insights" element={<ProtectedRoute><Insights /></ProtectedRoute>} />
  <Route path="/docs" element={<ProtectedRoute><Docs /></ProtectedRoute>} />
  <Route path="/resources" element={<ProtectedRoute><Resources /></ProtectedRoute>} />
  <Route path="/resources/:deliverableId" element={<ProtectedRoute><DeliverableDetail /></ProtectedRoute>} />
  <Route path="/pricing" element={<ProtectedRoute><Pricing /></ProtectedRoute>} />
  <Route path="/vendors" element={<ProtectedRoute><Vendors /></ProtectedRoute>} />
  <Route path="/retainer" element={<ProtectedRoute><Retainer /></ProtectedRoute>} />
  <Route path="/capability-statement" element={<ProtectedRoute><CapabilityStatement /></ProtectedRoute>} />
  
  <Route path="*" element={<NotFound />} />
</Routes>
```

### 2. Update ProtectedRoute.tsx

Change redirect destination:

```tsx
// OLD:
navigate('/c2c');

// NEW:
navigate('/');
```

### 3. Update C2CSidebar.tsx imports and navigation

```tsx
// Rename component to just "Sidebar.tsx"
// Update all navigation paths to remove /c2c prefix
{ label: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
{ label: "Status", icon: Activity, path: "/status" },
// ... etc
```

---

## 🗄️ Database Migration (Lovable Cloud)

### Tables to Create

#### 1. c2c_messages
```sql
create table public.c2c_messages (
  id uuid primary key default gen_random_uuid(),
  content text not null,
  author_name text not null,
  created_at timestamp with time zone default now(),
  is_pinned boolean default false,
  category text
);

-- Enable RLS
alter table public.c2c_messages enable row level security;

-- Policies (adjust based on your auth needs)
create policy "Anyone can read messages"
  on public.c2c_messages for select
  using (true);

create policy "Authenticated users can insert messages"
  on public.c2c_messages for insert
  with check (auth.role() = 'authenticated');

create policy "Authenticated users can delete messages"
  on public.c2c_messages for delete
  using (auth.role() = 'authenticated');
```

#### 2. c2c_message_documents
```sql
create table public.c2c_message_documents (
  id uuid primary key default gen_random_uuid(),
  message_id uuid references public.c2c_messages(id) on delete cascade,
  file_name text not null,
  file_path text not null,
  file_size bigint,
  file_type text,
  uploaded_by text not null,
  created_at timestamp with time zone default now()
);

-- Enable RLS
alter table public.c2c_message_documents enable row level security;

-- Policies
create policy "Anyone can read documents"
  on public.c2c_message_documents for select
  using (true);

create policy "Authenticated users can upload documents"
  on public.c2c_message_documents for insert
  with check (auth.role() = 'authenticated');

create policy "Authenticated users can delete documents"
  on public.c2c_message_documents for delete
  using (auth.role() = 'authenticated');
```

### Storage Bucket

```sql
-- Create storage bucket for documents
insert into storage.buckets (id, name, public)
values ('c2c-documents', 'c2c-documents', true);

-- Storage policies
create policy "Anyone can view documents"
  on storage.objects for select
  using (bucket_id = 'c2c-documents');

create policy "Authenticated users can upload"
  on storage.objects for insert
  with check (
    bucket_id = 'c2c-documents' 
    and auth.role() = 'authenticated'
  );

create policy "Authenticated users can delete"
  on storage.objects for delete
  using (
    bucket_id = 'c2c-documents' 
    and auth.role() = 'authenticated'
  );
```

---

## 🔐 Authentication Migration

### Current State (localStorage-based)
The current auth system uses hardcoded passwords in localStorage. **This must be replaced.**

### Recommended: Supabase Auth

**Option A: Simple password auth (quickest)**
1. Enable Lovable Cloud in new project
2. In Cloud tab → Auth → Enable email/password
3. Update `src/lib/auth.ts`:

```typescript
import { supabase } from '@/integrations/supabase/client';

export const login = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password
  });
  return { data, error };
};

export const logout = async () => {
  const { error } = await supabase.auth.signOut();
  return { error };
};

export const isAuthenticated = async () => {
  const { data } = await supabase.auth.getSession();
  return !!data.session;
};
```

**Option B: Keep simple password (temporary)**
- Keep existing `src/lib/auth.ts` temporarily
- Migrate to proper auth later
- **⚠️ Not recommended for production**

---

## 📋 Step-by-Step Extraction Process

### Phase 1: Setup New Project
1. ✅ Create new Lovable project named "C2C Platform"
2. ✅ Enable Lovable Cloud (click Cloud tab → Enable)
3. ✅ Run database migrations (create tables above)
4. ✅ Create storage bucket

### Phase 2: Copy Core Files
1. Copy all shadcn/ui components (already available in new project)
2. Copy `src/lib/utils.ts` (standard Lovable utility)
3. Copy design system from `src/index.css` (C2C-specific CSS variables)
4. Copy relevant `tailwind.config.ts` customizations

### Phase 3: Copy C2C Code
1. Copy all pages from `src/pages/c2c/` → `src/pages/`
2. Copy all components from `src/components/c2c/` → `src/components/`
3. Copy all lib files from `src/lib/c2c/` → `src/lib/`
4. Copy all hooks from `src/hooks/c2c/` → `src/hooks/`
5. Copy all assets from `src/assets/c2c/` → `src/assets/`
6. Copy all public files from `public/c2c/` → `public/`

### Phase 4: Update Imports
1. Find/replace `@/components/c2c/` → `@/components/`
2. Find/replace `@/lib/c2c/` → `@/lib/`
3. Find/replace `@/hooks/c2c/` → `@/hooks/`
4. Find/replace `/c2c/` → `/` in all navigation paths

### Phase 5: Update Routing
1. Replace `src/App.tsx` with new routing (see above)
2. Update `ProtectedRoute.tsx` redirect
3. Update `C2CSidebar.tsx` (rename to `Sidebar.tsx`)

### Phase 6: Test & Deploy
1. Test login flow
2. Test all routes
3. Test message board (Supabase integration)
4. Test document uploads
5. Connect to GitHub (new repo: `peak-growth-ai-c2c`)
6. Deploy via Publish button

---

## 🚨 Critical Issues to Fix

### Issue 1: Supabase Project ID Mismatch

**Current state:**
- `.env`: `VITE_SUPABASE_PROJECT_ID="gugcghnjwwdzitxjgrph"`
- `supabase/config.toml`: `project_id = "tpexxryoxtbfirceuhxf"`
- `src/integrations/supabase/client.ts`: Uses `tpexxryoxtbfirceuhxf`

**Resolution:** In new project, Lovable Cloud will generate matching credentials automatically.

### Issue 2: Authentication System
Replace localStorage-based auth with proper Supabase Auth (see above).

### Issue 3: Import Path Updates
All imports must be updated to remove `/c2c/` folder nesting.

---

## 📊 Project Statistics

- **Pages:** 15 page components
- **Components:** 29 reusable components
- **Library Files:** 10 data/utility files
- **Custom Hooks:** 2 hooks
- **Assets:** ~15 images/logos
- **Public Files:** ~20 documents (PDFs, etc.)
- **Routes:** 14 protected routes + 1 login route

---

## 🎯 Next Steps After Extraction

1. **Enable GitHub sync** in new project
2. **Set up custom domain** (if needed)
3. **Migrate authentication** to Supabase Auth
4. **Create user roles** if multiple user types needed
5. **Add environment variables** for any API keys
6. **Set up deployment** pipeline

---

## 💡 Benefits of Isolated C2C Project

✅ **Clean codebase** - No multi-tenant complexity  
✅ **Independent deployment** - Deploy C2C without affecting other projects  
✅ **Simpler routing** - No `/c2c` prefix clutter  
✅ **Better performance** - Smaller bundle size  
✅ **Easier maintenance** - Clear separation of concerns  
✅ **Independent scaling** - Dedicated Lovable Cloud instance  
✅ **Better version control** - Separate Git history  

---

## 📞 Support Resources

- [Lovable Cloud Docs](https://docs.lovable.dev/features/cloud)
- [Supabase Auth Docs](https://supabase.com/docs/guides/auth)
- [GitHub Integration](https://docs.lovable.dev/features/github)

---

**Document Version:** 1.0  
**Last Updated:** 2025-11-22  
**Project:** C2C Government Contracting Platform
