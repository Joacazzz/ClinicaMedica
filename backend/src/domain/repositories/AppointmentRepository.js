export class AppointmentRepository {
  save(_appointment) {
    throw new Error('Método save não implementado.');
  }

  findAll() {
    throw new Error('Método findAll não implementado.');
  }

  existsConflict(_doctorId, _dateTime) {
    throw new Error('Método existsConflict não implementado.');
  }
}
