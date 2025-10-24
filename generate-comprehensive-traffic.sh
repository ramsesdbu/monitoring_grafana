#!/bin/bash
echo "íº€ Generating Comprehensive Traffic for Dashboard Testing"
echo "========================================================"

echo "This will generate traffic for 2 minutes..."
echo "Keep Grafana dashboard open to see real-time updates!"

end=$((SECONDS+120))

while [ $SECONDS -lt $end ]; do
    # Random endpoint selection
    endpoints=("/" "/health" "/api/users" "/api/orders" "/api/products" "/metrics")
    endpoint=${endpoints[$RANDOM % ${#endpoints[@]}]}
    
    # Random delay 1-5 seconds
    delay=$((1 + RANDOM % 5))
    
    echo "Calling $endpoint (wait ${delay}s)"
    curl -s "http://localhost:3001$endpoint" > /dev/null
    
    # Show current metrics every 10 calls
    if [ $((SECONDS % 10)) -eq 0 ]; then
        echo "--- Current Stats ---"
        curl -s http://localhost:3001/metrics | grep -E "(http_requests_total|nodejs_active_handles)" | head -2
        echo "---------------------"
    fi
    
    sleep $delay
done

echo ""
echo "âœ… Traffic generation complete!"
echo "í³Š Check your Grafana dashboard for beautiful charts!"
