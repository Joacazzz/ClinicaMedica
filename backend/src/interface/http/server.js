import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { dirname, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ClinicService } from '../../application/use-cases/ClinicService.js';
import { InMemoryPatientRepository } from '../../infrastructure/repositories/InMemoryPatientRepository.js';
import { InMemoryDoctorRepository } from '../../infrastructure/repositories/InMemoryDoctorRepository.js';
import { InMemoryAppointmentRepository } from '../../infrastructure/repositories/InMemoryAppointmentRepository.js';
import { ClinicController } from '../controllers/ClinicController.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const frontendRoot = join(__dirname, '../../../../frontend');

const repositories = {
  patientRepository: new InMemoryPatientRepository(),
  doctorRepository: new InMemoryDoctorRepository(),
  appointmentRepository: new InMemoryAppointmentRepository()
};

const clinicService = new ClinicService(repositories);
const controller = new ClinicController(clinicService);

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8'
};

function sendJson(response, statusCode, body) {
  response.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
  response.end(JSON.stringify(body));
}

async function parseBody(request) {
  const chunks = [];
  for await (const chunk of request) chunks.push(chunk);
  const raw = Buffer.concat(chunks).toString('utf-8');
  return raw ? JSON.parse(raw) : {};
}

async function serveStatic(request, response) {
  const url = new URL(request.url, 'http://localhost');
  const path = url.pathname === '/' ? '/index.html' : url.pathname;
  const filePath = join(frontendRoot, path);
  const ext = extname(filePath);

  try {
    const content = await readFile(filePath);
    response.writeHead(200, { 'Content-Type': mimeTypes[ext] || 'text/plain; charset=utf-8' });
    response.end(content);
    return true;
  } catch {
    return false;
  }
}

const server = createServer(async (request, response) => {
  try {
    const { method, url } = request;

    if (method === 'GET' && url === '/api/patients') {
      return sendJson(response, 200, controller.listPatients());
    }

    if (method === 'POST' && url === '/api/patients') {
      const payload = await parseBody(request);
      return sendJson(response, 201, controller.createPatient(payload));
    }

    if (method === 'GET' && url === '/api/doctors') {
      return sendJson(response, 200, controller.listDoctors());
    }

    if (method === 'POST' && url === '/api/doctors') {
      const payload = await parseBody(request);
      return sendJson(response, 201, controller.createDoctor(payload));
    }

    if (method === 'GET' && url === '/api/appointments') {
      return sendJson(response, 200, controller.listAppointments());
    }

    if (method === 'POST' && url === '/api/appointments') {
      const payload = await parseBody(request);
      return sendJson(response, 201, controller.createAppointment(payload));
    }

    if (await serveStatic(request, response)) {
      return;
    }

    sendJson(response, 404, { message: 'Rota não encontrada.' });
  } catch (error) {
    sendJson(response, 400, { message: error.message });
  }
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Servidor da clínica rodando em http://localhost:${PORT}`);
});
