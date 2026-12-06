import { FastifyReply, FastifyRequest } from 'fastify';
import jwt from 'jsonwebtoken';

export interface PortalUser {
  sub: string;
  dealerId: string;
  role: 'advisor' | 'manager';
}

declare module 'fastify' {
  interface FastifyRequest {
    user?: PortalUser;
  }
}

export function sessionHook(secret: string) {
  return async (req: FastifyRequest, reply: FastifyReply) => {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : '';
    if (!token) {
      return reply.code(401).send({ error: 'missing session token' });
    }
    try {
      req.user = jwt.verify(token, secret, { audience: 'service-portal' }) as PortalUser;
    } catch {
      return reply.code(401).send({ error: 'invalid session token' });
    }
  };
}
