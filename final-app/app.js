const express = require('express');
const client = require('prom-client');
const app = express();
const port = 3000;

// ========== METRICS SETUP ==========
const collectDefaultMetrics = client.collectDefaultMetrics;
collectDefaultMetrics({ prefix: 'final_app_' });

// Custom metrics
const httpRequestCount = new client.Counter({
  name: 'http_requests_total',
  help: 'Total number of HTTP requests',
});

// ADD THIS - HTTP Request Duration Histogram (for response latency)
const httpRequestDuration = new client.Histogram({
  name: 'http_request_duration_seconds',
  help: 'Duration of HTTP requests in seconds',
  labelNames: ['method', 'route', 'status_code'],
  buckets: [0.001, 0.005, 0.01, 0.025, 0.05, 0.1, 0.25, 0.5, 1, 2.5, 5, 10]
});

const uptimeGauge = new client.Gauge({
  name: 'process_uptime_seconds',
  help: 'Application uptime in seconds',
});

const appInfo = new client.Gauge({
  name: 'app_info',
  help: 'Application information',
  labelNames: ['version', 'name'],
});

appInfo.set({ version: '1.0.0', name: 'final-app' }, 1);

// ADD THIS - Middleware to track request duration
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = (Date.now() - start) / 1000; // Convert to seconds
    httpRequestDuration
      .labels(req.method, req.route?.path || req.path, res.statusCode)
      .observe(duration);
  });
  next();
});

// ========== ROUTES ==========
app.get('/', (req, res) => {
  httpRequestCount.inc();
  res.json({
    message: 'Hello from Final App!',
    success: true,
    timestamp: new Date().toISOString(),
  });
});

app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    service: 'final-app',
    timestamp: new Date().toISOString(),
  });
});

app.get('/metrics', async (req, res) => {
  try {
    uptimeGauge.set(process.uptime());
    res.set('Content-Type', client.register.contentType);
    res.end(await client.register.metrics());
  } catch (err) {
    res.status(500).end(err);
  }
});

// ========== START SERVER ==========
app.listen(port, '0.0.0.0', () => {
  console.log(`‚úÖ Server successfully started on port ${port}`);
  console.log(`Ì¥ç Health check: http://localhost:${port}/health`);
  console.log(`Ì≥ä Metrics: http://localhost:${port}/metrics`);
});
