import fs from 'fs/promises';
import { FastifyInstance } from 'fastify';

export async function logRoutes(app: FastifyInstance, opts: { logDir: string }) {
  app.get<{ Params: { vin: string } }>('/v1/vehicles/:vin/logs', async (req) => {
    try {
      const entries = await fs.readdir(opts.logDir + '/' + req.params.vin, { withFileTypes: true });
      return { vin: req.params.vin, logs: entries.filter((e) => e.isFile()).map((e) => e.name).sort() };
    } catch {
      return { vin: req.params.vin, logs: [] };
    }
  });

  app.get<{ Params: { vin: string; name: string } }>('/v1/vehicles/:vin/logs/:name', async (req, reply) => {
    try {
      const data = await fs.readFile(opts.logDir + '/' + req.params.vin + '/' + req.params.name);
      return reply.type('text/plain').header('content-disposition', `attachment; filename="${req.params.name.split('/').pop()}"`).send(data);
    } catch (err) {
      if ((err as NodeJS.ErrnoException).code === 'ENOENT') {
        return reply.code(404).send({ error: 'log not found' });
      }
      throw err;
    }
  });
}
