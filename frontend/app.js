const feedback = document.getElementById('feedback');
const patientForm = document.getElementById('patient-form');
const doctorForm = document.getElementById('doctor-form');
const appointmentForm = document.getElementById('appointment-form');

const patientsList = document.getElementById('patients-list');
const doctorsList = document.getElementById('doctors-list');
const appointmentsList = document.getElementById('appointments-list');

const patientSelect = document.getElementById('patient-select');
const doctorSelect = document.getElementById('doctor-select');

async function request(path, options = {}) {
  const response = await fetch(path, {
    headers: { 'Content-Type': 'application/json' },
    ...options
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Erro desconhecido.');
  return data;
}

function setMessage(message, isError = false) {
  feedback.textContent = message;
  feedback.style.color = isError ? '#b42318' : '#1d7a22';
}

function optionTag(value, label) {
  const option = document.createElement('option');
  option.value = value;
  option.textContent = label;
  return option;
}

async function refreshPatients() {
  const patients = await request('/api/patients');

  patientsList.innerHTML = '';
  patientSelect.innerHTML = '<option value="">Selecione o paciente</option>';

  patients.forEach((patient) => {
    const item = document.createElement('li');
    item.textContent = `${patient.name} | Nascimento: ${patient.birthDate} | Tel: ${patient.phone}`;
    patientsList.appendChild(item);

    patientSelect.appendChild(optionTag(patient.id, patient.name));
  });
}

async function refreshDoctors() {
  const doctors = await request('/api/doctors');

  doctorsList.innerHTML = '';
  doctorSelect.innerHTML = '<option value="">Selecione o médico</option>';

  doctors.forEach((doctor) => {
    const item = document.createElement('li');
    item.textContent = `${doctor.name} | Especialidade: ${doctor.specialty}`;
    doctorsList.appendChild(item);

    doctorSelect.appendChild(optionTag(doctor.id, `${doctor.name} (${doctor.specialty})`));
  });
}

async function refreshAppointments() {
  const appointments = await request('/api/appointments');

  appointmentsList.innerHTML = '';
  appointments.forEach((appointment) => {
    const item = document.createElement('li');
    const date = new Date(appointment.dateTime).toLocaleString('pt-BR');
    item.textContent = `${date} | Paciente: ${appointment.patient?.name ?? '-'} | Médico: ${appointment.doctor?.name ?? '-'} | Obs.: ${appointment.notes || 'Nenhuma'}`;
    appointmentsList.appendChild(item);
  });
}

patientForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  try {
    const formData = new FormData(patientForm);
    await request('/api/patients', {
      method: 'POST',
      body: JSON.stringify(Object.fromEntries(formData.entries()))
    });

    patientForm.reset();
    await refreshPatients();
    setMessage('Paciente cadastrado com sucesso!');
  } catch (error) {
    setMessage(error.message, true);
  }
});

doctorForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  try {
    const formData = new FormData(doctorForm);
    await request('/api/doctors', {
      method: 'POST',
      body: JSON.stringify(Object.fromEntries(formData.entries()))
    });

    doctorForm.reset();
    await refreshDoctors();
    setMessage('Médico cadastrado com sucesso!');
  } catch (error) {
    setMessage(error.message, true);
  }
});

appointmentForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  try {
    const formData = new FormData(appointmentForm);
    const payload = Object.fromEntries(formData.entries());
    payload.dateTime = new Date(payload.dateTime).toISOString();

    await request('/api/appointments', {
      method: 'POST',
      body: JSON.stringify(payload)
    });

    appointmentForm.reset();
    await refreshAppointments();
    setMessage('Consulta agendada com sucesso!');
  } catch (error) {
    setMessage(error.message, true);
  }
});

await Promise.all([refreshPatients(), refreshDoctors(), refreshAppointments()]);
