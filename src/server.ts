import { buildApp } from './app';
import { loadConfig } from './config';

const config = loadConfig();
buildApp(config)
  .listen({ port: config.port, host: '0.0.0.0' })
  .then((address) => console.log(`service-portal-bff listening on ${address}`))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
