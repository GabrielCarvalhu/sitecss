// Definição estática das vagas
const VAGAS = [
  { numero: 1 },
  { numero: 2 },
  { numero: 3 },
  { numero: 4 },
  { numero: 5 },
  { numero: 6 },
  { numero: 7 },
  { numero: 8 },
  { numero: 9 },
  { numero: 10 }
];

// Função para obter reservas do LocalStorage
function getReservas() {
  return JSON.parse(localStorage.getItem('reservas') || '[]');
}

// Função para salvar reservas no LocalStorage
function setReservas(reservas) {
  localStorage.setItem('reservas', JSON.stringify(reservas));
}

// Preencher select de vagas disponíveis no cadastro
function preencherVagasSelect() {
  const select = document.getElementById('vaga');
  if (!select) return;
  select.innerHTML = '';
  const reservas = getReservas();
  VAGAS.forEach(vaga => {
    const ocupada = reservas.some(r => Number(r.vaga) === vaga.numero);
    if (!ocupada) {
      const opt = document.createElement('option');
      opt.value = vaga.numero;
      opt.textContent = `Vaga ${vaga.numero}`;
      select.appendChild(opt);
    }
  });
}

// Validação de placa (formato ABC-1234)
function validarPlaca(placa) {
  return /^[A-Z]{3}-?\d{4}$/.test(placa.toUpperCase());
}

// Lógica do formulário de cadastro
const form = document.getElementById('reservaForm');
if (form) {
  preencherVagasSelect();
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const placa = document.getElementById('placa').value.trim().toUpperCase();
    const proprietario = document.getElementById('proprietario').value.trim();
    const apartamento = document.getElementById('apartamento').value.trim();
    const bloco = document.getElementById('bloco').value.trim().toUpperCase();
    const modelo = document.getElementById('modelo').value.trim();
    const cor = document.getElementById('cor').value.trim();
    const vaga = document.getElementById('vaga').value;

    // Validações
    if (!validarPlaca(placa)) {
      alert('Placa inválida. Use o formato ABC-1234.');
      return;
    }
    if (!proprietario || !apartamento || !bloco || !modelo || !cor || !vaga) {
      alert('Preencha todos os campos.');
      return;
    }
    // Verifica se a vaga existe e está disponível
    const reservas = getReservas();
    const vagaExiste = VAGAS.some(v => v.numero === Number(vaga));
    const vagaOcupada = reservas.some(r => Number(r.vaga) === Number(vaga));
    if (!vagaExiste) {
      alert('Vaga inexistente.');
      return;
    }
    if (vagaOcupada) {
      alert('Vaga já ocupada.');
      return;
    }
    const reserva = { placa, proprietario, apartamento, bloco, modelo, cor, vaga };
    reservas.push(reserva);
    setReservas(reservas);
    console.log('Reserva cadastrada:', reserva);
    alert('Reserva cadastrada com sucesso!');
    form.reset();
    preencherVagasSelect();
  });
}

// Lógica da tela de listagem
function renderizarVagas() {
  const vagasList = document.getElementById('vagasList');
  if (!vagasList) return;
  const reservas = getReservas();
  vagasList.innerHTML = '';
  VAGAS.forEach(vaga => {
    const reserva = reservas.find(r => Number(r.vaga) === vaga.numero);
    const div = document.createElement('div');
    div.className = 'vaga ' + (reserva ? 'ocupada' : 'disponivel');
    div.innerHTML = reserva
      ? `<strong>Vaga ${vaga.numero}:</strong> Ocupada por ${reserva.proprietario} (${reserva.placa})`
      : `<strong>Vaga ${vaga.numero}:</strong> Disponível`;
    vagasList.appendChild(div);
  });
}

// Executa renderização se estiver na tela de listagem
if (document.getElementById('vagasList')) {
  renderizarVagas();
}
