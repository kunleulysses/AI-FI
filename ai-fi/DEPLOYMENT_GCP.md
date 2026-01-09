# AI-Fi Deployment Guide: GCP Cloud Services

This guide shows how to deploy AI-Fi using GCP managed services for maximum scalability.

## Architecture

- **Frontend:** Cloud Storage + Cloud CDN (static hosting)
- **Backend:** Cloud Run (serverless containers)
- **Database:** Cloud SQL (PostgreSQL)
- **Auth:** Firebase Authentication
- **Storage:** Cloud Storage (user uploads)

## Prerequisites

- GCP account
- `gcloud` CLI installed
- Domain name

## Step 1: Set Up GCP Project

```bash
# Set project
export PROJECT_ID=ai-fi-prod
gcloud config set project $PROJECT_ID

# Enable required APIs
gcloud services enable \
  sqladmin.googleapis.com \
  run.googleapis.com \
  storage-api.googleapis.com \
  cloudbuild.googleapis.com \
  firebase.googleapis.com
```

## Step 2: Create Cloud SQL Database

```bash
# Create PostgreSQL instance
gcloud sql instances create ai-fi-db \
  --database-version=POSTGRES_15 \
  --tier=db-f1-micro \
  --region=us-central1 \
  --root-password=your_root_password

# Create database
gcloud sql databases create ai_fi \
  --instance=ai-fi-db

# Create user
gcloud sql users create ai_fi_user \
  --instance=ai-fi-db \
  --password=your_secure_password
```

## Step 3: Create Database Schema

```bash
# Get Cloud SQL IP
gcloud sql instances describe ai-fi-db --format="value(ipAddresses[0].ipAddress)"

# Connect to Cloud SQL (via Cloud SQL Proxy recommended)
gcloud sql connect ai-fi-db --user=postgres

# Run the same schema from DEPLOYMENT_VPS.md Step 3
```

## Step 4: Set Up Cloud Storage

```bash
# Create bucket for user assets
gcloud storage buckets create gs://ai-fi-assets-${PROJECT_ID} \
  --location=us-central1 \
  --uniform-bucket-level-access

# Make bucket public for read (optional, for user avatars etc)
gcloud storage buckets add-iam-policy-binding gs://ai-fi-assets-${PROJECT_ID} \
  --member=allUsers \
  --role=roles/storage.objectViewer

# Create bucket for frontend hosting
gcloud storage buckets create gs://ai-fi-frontend-${PROJECT_ID} \
  --location=us \
  --web-main-page-suffix=index.html \
  --web-error-page=index.html
```

## Step 5: Set Up Firebase Auth

```bash
# Initialize Firebase
firebase init auth

# Select your GCP project
# This creates Firebase Auth configurations

# Get Firebase config (save for frontend)
firebase apps:sdkconfig web
```

## Step 6: Containerize Backend

```bash
cd /opt/featherweight/FlappyJournal

# Create Dockerfile
cat > Dockerfile << 'EOF'
FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./
RUN npm ci --only=production

# Copy source
COPY server ./server
COPY ai-fi ./ai-fi

# Expose port
EXPOSE 8080

# Start server
CMD ["node", "server/index.cjs"]
EOF

# Create .dockerignore
cat > .dockerignore << 'EOF'
node_modules/
client/
.git/
*.md
.env
EOF

# Create cloudbuild.yaml for automatic builds
cat > cloudbuild.yaml << 'EOF'
steps:
  - name: 'gcr.io/cloud-builders/docker'
    args: ['build', '-t', 'gcr.io/$PROJECT_ID/ai-fi-backend', '.']
images:
  - 'gcr.io/$PROJECT_ID/ai-fi-backend'
EOF
```

## Step 7: Deploy Backend to Cloud Run

```bash
# Build and deploy
gcloud run deploy ai-fi-backend \
  --source . \
  --region us-central1 \
  --allow-unauthenticated \
  --set-env-vars="DATABASE_URL=postgresql://ai_fi_user:your_password@/ai_fi?host=/cloudsql/${PROJECT_ID}:us-central1:ai-fi-db" \
  --set-env-vars="JWT_SECRET=$(openssl rand -base64 32)" \
  --add-cloudsql-instances=${PROJECT_ID}:us-central1:ai-fi-db

# Get service URL
gcloud run services describe ai-fi-backend \
  --region us-central1 \
  --format="value(status.url)"
```

## Step 8: Build and Deploy Frontend

```bash
cd client/ai-fi

# Update API endpoint in vite.config.js
cat > vite.config.js << 'EOF'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    proxy: {
      '/api': {
        target: 'YOUR_CLOUD_RUN_URL',
        changeOrigin: true,
      }
    }
  }
})
EOF

# Build frontend
npm run build

# Upload to Cloud Storage
gcloud storage rsync dist/ gs://ai-fi-frontend-${PROJECT_ID}/ \
  --recursive \
  --delete-unmatched-destination-objects

# Make bucket website-accessible
gcloud storage buckets update gs://ai-fi-frontend-${PROJECT_ID} \
  --web-main-page-suffix=index.html
```

## Step 9: Set Up Custom Domain (Optional)

```bash
# Reserve IP address
gcloud compute addresses create ai-fi-ip \
  --global

# Get the IP
gcloud compute addresses describe ai-fi-ip --global

# Point your domain DNS A record to this IP

# Create SSL certificate
gcloud compute ssl-certificates create ai-fi-cert \
  --domains=yourdomain.com

# Map domain to Cloud Run
gcloud run domain-mappings create \
  --service=ai-fi-backend \
  --domain=api.yourdomain.com \
  --region=us-central1
```

## Step 10: Set Up Monitoring

```bash
# Enable Cloud Monitoring
gcloud services enable monitoring.googleapis.com

# Create uptime check
gcloud monitoring uptime create ai-fi-uptime \
  --resource-type=uptime-url \
  --host=yourdomain.com \
  --path=/healthz
```

## Cost Estimation (Monthly)

| Service | Tier | Cost |
|---------|------|------|
| Cloud SQL | db-f1-micro | $10 |
| Cloud Run | < 1M requests | $5-15 |
| Cloud Storage | < 10GB | $0.20 |
| Cloud CDN | < 100GB | $5 |
| **Total** | | **~$20-30/month** |

## Scaling Benefits

- **Auto-scaling:** Cloud Run scales 0 to 1000+ instances
- **Managed database:** Automatic backups, patches
- **Global CDN:** Fast frontend delivery worldwide
- **Pay-per-use:** Only pay for actual usage

## Production Checklist

- [ ] Enable Cloud SQL automated backups
- [ ] Set up Cloud Monitoring alerts
- [ ] Configure CORS for frontend
- [ ] Set up error reporting (Cloud Error Reporting)
- [ ] Enable Cloud Armor (DDoS protection)
- [ ] Set up billing alerts
- [ ] Create staging environment

## Useful Commands

```bash
# View Cloud Run logs
gcloud run logs read ai-fi-backend --region=us-central1

# Scale Cloud Run
gcloud run services update ai-fi-backend \
  --min-instances=0 \
  --max-instances=10 \
  --region=us-central1

# Update environment variables
gcloud run services update ai-fi-backend \
  --set-env-vars="NEW_VAR=value" \
  --region=us-central1

# Database backup
gcloud sql backups create \
  --instance=ai-fi-db

# Rollback deployment
gcloud run services update ai-fi-backend \
  --to-latest-revision=false \
  --region=us-central1
```

## CI/CD with Cloud Build (Optional)

```bash
# Create trigger for automatic deploys
gcloud builds triggers create github \
  --repo-name=FlappyJournal \
  --repo-owner=your-github-username \
  --branch-pattern=^main$ \
  --build-config=cloudbuild.yaml
```

This automatically deploys on every git push to main!
