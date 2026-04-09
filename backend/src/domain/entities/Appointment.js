export class Appointment {
  constructor({ id, patientId, doctorId, dateTime, notes = '' }) {
    if (!patientId) throw new Error('Paciente é obrigatório.');
    if (!doctorId) throw new Error('Médico é obrigatório.');
    if (!dateTime) throw new Error('Data e hora são obrigatórias.');

    this.id = id;
    this.patientId = patientId;
    this.doctorId = doctorId;
    this.dateTime = dateTime;
    this.notes = notes;
  }
}
