export class Doctor {
  constructor({ id, name, specialty }) {
    if (!name) throw new Error('Nome do médico é obrigatório.');
    if (!specialty) throw new Error('Especialidade é obrigatória.');

    this.id = id;
    this.name = name;
    this.specialty = specialty;
  }
}
