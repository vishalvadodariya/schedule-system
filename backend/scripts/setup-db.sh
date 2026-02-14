#!/bin/bash

set -e

echo "🚀 Scheduling System Database Setup"
echo "===================================="

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo -e "${RED}❌ Docker is not running. Please start Docker first.${NC}"
    exit 1
fi

echo -e "${YELLOW}📦 Starting MySQL container...${NC}"
docker-compose up -d

echo -e "${YELLOW}⏳ Waiting for MySQL to be ready...${NC}"
# Wait for MySQL healthcheck
until docker-compose ps mysql | grep -q "healthy"; do
    echo -n "."
    sleep 2
done
echo ""
echo -e "${GREEN}✅ MySQL is ready!${NC}"

echo -e "${YELLOW}🗄️  Running Prisma migrations (using root user)...${NC}"
# Use root user for migrations to allow shadow database creation
DATABASE_URL="mysql://root:rootpassword@localhost:3306/scheduling_system" npx prisma migrate dev --name init --skip-generate

echo -e "${GREEN}✅ Migrations completed!${NC}"

echo -e "${YELLOW}🌱 Seeding default user...${NC}"
npx prisma db seed

echo -e "${GREEN}✅ Database setup complete!${NC}"
echo ""
echo -e "${GREEN}🎉 Setup finished successfully!${NC}"
echo ""
echo "Default user credentials:"
echo "  Email: admin@scheduling.com"
echo "  Password: admin123"
echo ""
echo "Database connection URL:"
echo "  mysql://scheduler:schedulerpass@localhost:3306/scheduling_system"
