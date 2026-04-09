import { DoctorRepository } from '../../domain/repositories/DoctorRepository.js';

export class InMemoryDoctorRepository extends DoctorRepository {
  constructor() {
    super();
    this.doctors = [];
  }

  save(doctor) {
    this.doctors.push(doctor);
    return doctor;
  }

  findAll() {
    return [...this.doctors];
  }

  findById(id) {
    return this.doctors.find((doctor) => doctor.id === id) ?? null;
  }
}
