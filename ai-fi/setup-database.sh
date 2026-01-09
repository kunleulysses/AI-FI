#!/bin/bash

# AI-Fi Database Setup Script
# Creates the PostgreSQL database and user for local development

echo "🗄️  Setting up AI-Fi PostgreSQL database..."

# Create database
echo "Creating database 'aifi_services'..."
sudo -u postgres psql -c "CREATE DATABASE aifi_services;" 2>&1 | grep -v "already exists" || echo "✅ Database created (or already exists)"

# Create user
echo "Creating user 'aifi_user'..."
sudo -u postgres psql -c "CREATE USER aifi_user WITH PASSWORD 'aifi_dev_2024';" 2>&1 | grep -v "already exists" || echo "✅ User created (or already exists)"

# Grant privileges
echo "Granting privileges..."
sudo -u postgres psql -c "GRANT ALL PRIVILEGES ON DATABASE aifi_services TO aifi_user;"

# Grant schema privileges (needed for table creation)
sudo -u postgres psql -d aifi_services -c "GRANT ALL ON SCHEMA public TO aifi_user;"

# Test connection
echo ""
echo "🧪 Testing connection..."
if psql postgresql://aifi_user:aifi_dev_2024@localhost:5432/aifi_services -c "SELECT 'Connection successful!' as status;" 2>/dev/null; then
    echo ""
    echo "✅ Database setup complete!"
    echo ""
    echo "📝 Add this to your .env file:"
    echo "DATABASE_URL=postgresql://aifi_user:aifi_dev_2024@localhost:5432/aifi_services"
    echo "AI_FI_DATABASE_URL=postgresql://aifi_user:aifi_dev_2024@localhost:5432/aifi_services"
    echo ""
else
    echo "❌ Connection test failed. Check your PostgreSQL installation."
    exit 1
fi
