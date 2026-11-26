const express = require('express');
const Eureka = require('eureka-js-client').Eureka;

const app = express();
const PORT = parseInt(process.env.PORT || '8083', 10);
const HOST = process.env.HOST || 'localhost';
const EUREKA_HOST = process.env.EUREKA_HOST || 'localhost';
const EUREKA_PORT = parseInt(process.env.EUREKA_PORT || '8761', 10);

app.get('/api/meetings/hello', (req, res) => {
  res.json({ message: 'Hello from MEETING', port: PORT });
});

// Required by Eureka dashboard links / health checks
app.get('/health', (req, res) => res.json({ status: 'UP' }));
app.get('/info', (req, res) => res.json({ app: 'meeting', port: PORT }));

const client = new Eureka({
  instance: {
    app: 'meeting',
    instanceId: `meeting:${PORT}`,
    hostName: HOST,
    ipAddr: '127.0.0.1',
    port: { '$': PORT, '@enabled': true },
    vipAddress: 'meeting',
    statusPageUrl: `http://${HOST}:${PORT}/info`,
    healthCheckUrl: `http://${HOST}:${PORT}/health`,
    dataCenterInfo: {
      '@class': 'com.netflix.appinfo.InstanceInfo$DefaultDataCenterInfo',
      name: 'MyOwn',
    },
  },
  eureka: {
    host: EUREKA_HOST,
    port: EUREKA_PORT,
    servicePath: '/eureka/apps/',
    maxRetries: 10,
    requestRetryDelay: 2000,
  },
});

app.listen(PORT, () => {
  console.log(`MEETING listening on ${PORT}`);
  client.start((err) => {
    if (err) console.error('Eureka registration failed:', err);
    else console.log('MEETING registered in Eureka');
  });
});

function shutdown() {
  client.stop(() => process.exit(0));
}
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
