export class Patient {
  constructor({ id, name, birthDate, phone }) {
    if (!name) throw new Error('Nome do paciente é obrigatório.');
    if (!birthDate) throw new Error('Data de nascimento é obrigatória.');
    if (!phone) throw new Error('Telefone é obrigatório.');

    this.id = id;
    this.name = name;
    this.birthDate = birthDate;
    this.phone = phone;
  }
}
