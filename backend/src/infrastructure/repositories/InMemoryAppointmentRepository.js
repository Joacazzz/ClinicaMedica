import { AppointmentRepository } from '../../domain/repositories/AppointmentRepository.js';

export class InMemoryAppointmentRepository extends AppointmentRepository {
  constructor() {
    super();
    this.appointments = [];
  }

  save(appointment) {
    this.appointments.push(appointment);
    return appointment;
  }

  findAll() {
    return [...this.appointments].sort((a, b) => a.dateTime.localeCompare(b.dateTime));
  }

  existsConflict(doctorId, dateTime) {
    return this.appointments.some(
      (appointment) => appointment.doctorId === doctorId && appointment.dateTime === dateTime
    );
  }
}
