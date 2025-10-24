#!/bin/bash
echo "í²¥ NUCLEAR CLEANUP"
echo "=================="

echo "1. Stopping all monitoring containers..."
docker stop final-app prometheus grafana 2>/dev/null || true

echo "2. Removing all containers..."
docker rm -f final-app prometheus grafana 2>/dev/null || true

echo "3. Removing unused networks..."
docker network prune -f

echo "4. Removing unused volumes..."
docker volume prune -f

echo "5. Starting fresh..."
docker-compose up -d --build

echo "6. Waiting for startup..."
sleep 15

echo "âœ… Nuclear cleanup complete!"
