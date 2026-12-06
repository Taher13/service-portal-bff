import Fastify from 'fastify';
import { Config } from './config';
import { PortalData, VIN_RE } from './data';
import { logRoutes } from './logs';
import { sessionHook } from './session';

export function buildApp(config: Config, data = new PortalData()) {
  const app = Fastify({ logger: false });

  app.get('/healthz', async () => ({ status: 'ok' }));

  app.register(async (portal) => {
    portal.addHook('preHandler', sessionHook(config.sessionSecret));

    portal.get('/v1/me', async (req) => req.user);

    portal.get<{ Params: { vin: string } }>('/v1/vehicles/:vin', async (req, reply) => {
      const vehicle = data.vehicles.get(req.params.vin);
      if (!vehicle || vehicle.dealerId !== req.user!.dealerId) {
        return reply.code(404).send({ error: 'vehicle not found' });
      }
      return { ...vehicle, appointments: data.appointments.filter((a) => a.vin === vehicle.vin) };
    });

    portal.get('/v1/appointments', async (req) => ({ appointments: data.forDealer(req.user!.dealerId) }));

    portal.post<{ Body: { vin?: string; slot?: string; reason?: string } }>('/v1/appointments', async (req, reply) => {
      const { vin, slot, reason } = req.body ?? {};
      if (!vin || !VIN_RE.test(vin) || !slot || Number.isNaN(Date.parse(slot)) || !reason) {
        return reply.code(400).send({ error: 'vin, ISO slot and reason are required' });
      }
      const vehicle = data.vehicles.get(vin);
      if (!vehicle || vehicle.dealerId !== req.user!.dealerId) {
        return reply.code(404).send({ error: 'vehicle not found' });
      }
      return reply.code(201).send(data.book({ vin, slot, reason, dealerId: vehicle.dealerId }));
    });
  });

  app.register(logRoutes, { logDir: config.logDir });
  return app;
}
