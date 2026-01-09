# AI-Fi Deployment Guide: VPS Setup

This guide shows how to deploy AI-Fi on your existing GCP VPS.

## Prerequisites

- Ubuntu/Debian VPS (what you have)
- Root/sudo access
- Domain name pointed to your VPS IP

## Step 1: Install PostgreSQL

```bash
# Update system
sudo apt update
sudo apt upgrade -y

# Install PostgreSQL
sudo apt install postgresql postgresql-contrib -y

# Start PostgreSQL
sudo systemctl start postgresql
sudo systemctl enable postgresql
```

## Step 2: Create AI-Fi Database

```bash
# Switch to postgres user
sudo -u postgres psql

# In PostgreSQL prompt:
CREATE DATABASE ai_fi;
CREATE USER ai_fi_user WITH PASSWORD 'your_secure_password_here';
GRANT ALL PRIVILEGES ON DATABASE ai_fi TO ai_fi_user;

# Grant schema permissions
\c ai_fi
GRANT ALL ON SCHEMA public TO ai_fi_user;

# Exit
\q
```

## Step 3: Create Database Schema

```bash
# Create schema file
cat > /opt/featherweight/FlappyJournal/ai-fi/schema.sql << 'EOF'
-- Companies table
CREATE TABLE companies (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    company_name VARCHAR(255) NOT NULL,
    industry VARCHAR(255),
    description TEXT,
    phone VARCHAR(50),
    website VARCHAR(255),
    plan VARCHAR(50) DEFAULT 'trial',
    trial_ends_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Users table (for login)
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    company_id INTEGER REFERENCES companies(id),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- AI Engine logs
CREATE TABLE engine_logs (
    id SERIAL PRIMARY KEY,
    company_id INTEGER REFERENCES companies(id),
    engine_name VARCHAR(100),
    action TEXT,
    metadata JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Content drafts
CREATE TABLE content_drafts (
    id SERIAL PRIMARY KEY,
    company_id INTEGER REFERENCES companies(id),
    platform VARCHAR(50),
    content TEXT,
    status VARCHAR(20) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_companies_email ON companies(email);
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_engine_logs_company ON engine_logs(company_id);
EOF

# Run schema
sudo -u postgres psql -d ai_fi -f /opt/featherweight/FlappyJournal/ai-fi/schema.sql
```

## Step 4: Install Node.js Dependencies

```bash
cd /opt/featherweight/FlappyJournal

# Install PostgreSQL driver
npm install pg bcrypt jsonwebtoken dotenv
```

## Step 5: Create Environment File

```bash
cat > /opt/featherweight/FlappyJournal/.env << 'EOF'
# Database
DATABASE_URL=postgresql://ai_fi_user:your_secure_password_here@localhost:5432/ai_fi

# JWT Secret (generate with: openssl rand -base64 32)
JWT_SECRET=your_jwt_secret_here

# Port
PORT=3000

# Environment
NODE_ENV=production
EOF
```

## Step 6: Update Backend to Use PostgreSQL

```bash
# Create database connection file
cat > /opt/featherweight/FlappyJournal/ai-fi/api/db.cjs << 'EOF'
const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
});

module.exports = {
    query: (text, params) => pool.query(text, params),
    pool
};
EOF
```

## Step 7: Set Up Nginx + HTTPS

```bash
# Install nginx
sudo apt install nginx -y

# Create nginx config
sudo cat > /etc/nginx/sites-available/ai-fi << 'EOF'
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
EOF

# Enable site
sudo ln -s /etc/nginx/sites-available/ai-fi /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx

# Install certbot for SSL
sudo apt install certbot python3-certbot-nginx -y

# Get SSL certificate (replace yourdomain.com)
sudo certbot --nginx -d yourdomain.com
```

## Step 8: Set Up PM2 (Process Manager)

```bash
# Install PM2
sudo npm install -g pm2

# Start backend
cd /opt/featherweight/FlappyJournal
pm2 start server/index.cjs --name ai-fi-backend

# Start frontend dev server (or build for production)
cd client/ai-fi
npm run build

# Serve frontend with nginx
sudo cp -r dist/* /var/www/html/
```

## Step 9: Set Up Auto-Start

```bash
# Save PM2 processes
pm2 save

# Set up PM2 to start on boot
pm2 startup
# Run the command it outputs
```

## Production Checklist

- [ ] Database backups configured
- [ ] Environment variables secured
- [ ] SSL certificate auto-renewal set up
- [ ] Firewall configured (ufw enable)
- [ ] Monitoring set up (optional: install fail2ban)

## Maintenance Commands

```bash
# View logs
pm2 logs ai-fi-backend

# Restart backend
pm2 restart ai-fi-backend

# Database backup
sudo -u postgres pg_dump ai_fi > backup.sql

# Update code
cd /opt/featherweight/FlappyJournal
git pull
npm install
pm2 restart ai-fi-backend
```

## Estimated Monthly Cost

- VPS: $10-30 (existing)
- Domain: $12/year
- **Total: ~$10-30/month**
