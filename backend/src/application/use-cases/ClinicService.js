import { randomUUID } from 'node:crypto';
import { Patient } from '../../domain/entities/Patient.js';
import { Doctor } from '../../domain/entities/Doctor.js';
import { Appointment } from '../../domain/entities/Appointment.js';

export class ClinicService {
  constructor({ patientRepository, doctorRepository, appointmentRepository }) {
    this.patientRepository = patientRepository;
    this.doctorRepository = doctorRepository;
    this.appointmentRepository = appointmentRepository;
  }

  createPatient(input) {
    const patient = new Patient({ id: randomUUID(), ...input });
    return this.patientRepository.save(patient);
  }

  listPatients() {
    return this.patientRepository.findAll();
  }

  createDoctor(input) {
    const doctor = new Doctor({ id: randomUUID(), ...input });
    return this.doctorRepository.save(doctor);
  }

  listDoctors() {
    return this.doctorRepository.findAll();
  }

  scheduleAppointment(input) {
    const patient = this.patientRepository.findById(input.patientId);
    if (!patient) throw new Error('Paciente não encontrado.');

    const doctor = this.doctorRepository.findById(input.doctorId);
    if (!doctor) throw new Error('Médico não encontrado.');

    if (this.appointmentRepository.existsConflict(input.doctorId, input.dateTime)) {
      throw new Error('Conflito de horário para este médico.');
    }

    const appointment = new Appointment({ id: randomUUID(), ...input });
    return this.appointmentRepository.save(appointment);
  }

  listAppointments() {
    const appointments = this.appointmentRepository.findAll();
    return appointments.map((appointment) => ({
      ...appointment,
      patient: this.patientRepository.findById(appointment.patientId),
      doctor: this.doctorRepository.findById(appointment.doctorId)
    }));
  }
}
