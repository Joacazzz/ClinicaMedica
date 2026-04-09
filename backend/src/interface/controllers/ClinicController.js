export class ClinicController {
  constructor(clinicService) {
    this.clinicService = clinicService;
  }

  createPatient(payload) {
    return this.clinicService.createPatient(payload);
  }

  listPatients() {
    return this.clinicService.listPatients();
  }

  createDoctor(payload) {
    return this.clinicService.createDoctor(payload);
  }

  listDoctors() {
    return this.clinicService.listDoctors();
  }

  createAppointment(payload) {
    return this.clinicService.scheduleAppointment(payload);
  }

  listAppointments() {
    return this.clinicService.listAppointments();
  }
}
