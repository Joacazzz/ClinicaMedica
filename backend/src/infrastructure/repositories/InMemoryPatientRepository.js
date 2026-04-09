import { PatientRepository } from '../../domain/repositories/PatientRepository.js';

export class InMemoryPatientRepository extends PatientRepository {
  constructor() {
    super();
    this.patients = [];
  }

  save(patient) {
    this.patients.push(patient);
    return patient;
  }

  findAll() {
    return [...this.patients];
  }

  findById(id) {
    return this.patients.find((patient) => patient.id === id) ?? null;
  }
}
