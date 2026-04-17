const promClient = require('prom-client');

const register = new promClient.Registry();
promClient.collectDefaultMetrics({ register });

// Custom SLI Metrics
const httpRequestDuration = new promClient.Histogram({
  name: 'http_request_duration_seconds',
  help: 'Duration of HTTP requests in seconds',
  labelNames: ['method', 'route', 'status_code'],
  buckets: [0.01, 0.05, 0.1, 0.5, 1, 2, 5]
});

const tasksCreatedTotal = new promClient.Counter({
  name: 'tasks_created_total',
  help: 'Total number of tasks created'
});

const tasksCompletedTotal = new promClient.Counter({
  name: 'tasks_completed_total',
  help: 'Total number of tasks completed'
});

const activeTasks = new promClient.Gauge({
  name: 'active_tasks',
  help: 'Number of active (incomplete) tasks'
});

register.registerMetric(httpRequestDuration);
register.registerMetric(tasksCreatedTotal);
register.registerMetric(tasksCompletedTotal);
register.registerMetric(activeTasks);

module.exports = {
  register,
  httpRequestDuration,
  tasksCreatedTotal,
  tasksCompletedTotal,
  activeTasks
};