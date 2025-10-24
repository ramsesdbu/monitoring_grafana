#!/bin/bash
echo "íº€ Generating traffic for Grafana dashboard..."
echo "=============================================="

for i in {1..30}; do
    # Random delay antara 1-3 detik
    delay=$((1 + RANDOM % 3))
    
    # Random endpoint
    endpoints=("/" "/health")
    endpoint=${endpoints[$RANDOM % ${#endpoints[@]}]}
    
    curl -s "http://localhost:3001$endpoint" > /dev/null
    echo "Request $i to $endpoint"
    sleep $delay
done

echo ""
echo "âœ… Traffic generated! Check your Grafana dashboard now."
echo "   Total requests: $(curl -s http://localhost:3001/metrics | grep http_requests_total | cut -d' ' -f2)"
