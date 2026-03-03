import { Especialidade } from "./types/especialidade";
import { Paciente } from "./types/paciente";
import { StatusConsulta } from "./types/statusConsulta";
import { Medico } from "./interfaces/medico";
import { Consulta } from "./interfaces/consulta";

// Especialidades
const cardiologia: Especialidade = {
  id: 1,
  nome: "Cardiologia",
};
const dermatologia: Especialidade = {
  id: 2,
  nome: "Dermatologia",
  descricao: "Tratamento da pele",
};
const pediatria: Especialidade = {
  id: 3,
  nome: "Pediatria",
};

// Médicos
const medico1: Medico = {
  id: 1,
  nome: "Dr. Thomas Thurbando",
  crm: "CRM12345",
  especialidade: cardiologia,
  ativo: true,
};
const medico2: Medico = {
  id: 2,
  nome: "Dra. Paula Traz",
  crm: "CRM54321",
  especialidade: dermatologia,
  ativo: true,
};
const medico3: Medico = {
  id: 3,
  nome: "Dra. Elma Maria",
  crm: "CRM98765",
  especialidade: pediatria,
  ativo: true,
};

// Pacientes
const paciente1: Paciente = {
  id: 1,
  nome: "Komiku Deken Talenu",
  cpf: "123.456.789-00",
  email: "komiku@email.com",
};
const paciente2: Paciente = {
  id: 2,
  nome: "takaku Navara",
  cpf: "987.654.321-00",
  email: "takaku@email.com",
  telefone: "(11) 98765-4321",
};
const paciente3: Paciente = {
  id: 3,
  nome: "senku senpai",
  cpf: "456.789.123-00",
  email: "senku@email.com",
};

function criarConsulta(
  id: number,
  medico: Medico,
  paciente: Paciente,
  data: Date,
  valor: number
): Consulta {
  return {
    id,
    medico,
    paciente,
    data,
    valor,
    status: "agendada",
  };
}

function confirmarConsulta(consulta: Consulta): Consulta {
  return {
    ...consulta,
    status: "confirmada",
  };
}

function cancelarConsulta(consulta: Consulta): Consulta {
  if (consulta.status === "realizada") {
    throw new Error("Não é possível cancelar uma consulta já realizada.");
  }

  return {
    ...consulta,
    status: "cancelada",
  };
}
function exibirConsulta(consulta: Consulta): string {
  const valorFormatado = consulta.valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
  return `
Consulta #${consulta.id}
Médico: ${consulta.medico.nome}
Paciente: ${consulta.paciente.nome}
Especialidade: ${consulta.medico.especialidade.nome}
Data: ${consulta.data.toLocaleDateString("pt-BR")}
Valor: ${valorFormatado}
Status: ${consulta.status}
`;
}

const consulta1 = criarConsulta(
  1,
  medico1,
  paciente1,
  new Date(),
  350
);
const consultaConfirmada = confirmarConsulta(consulta1);
console.log("=== CONSULTA CONFIRMADA ===");
console.log(exibirConsulta(consultaConfirmada));

const consulta2 = criarConsulta(
  2,
  medico1,
  paciente2,
  new Date(2026,4,20),
  4000
);
const consultaCancelada = cancelarConsulta(consulta2);
console.log("=== CONSULTA CANCELADA ===");
console.log(exibirConsulta(consultaCancelada));

const consulta3 = {
    ...criarConsulta(
        3, 
        medico2, 
        paciente3, 
        new Date(2025,12,29),
        748),
    status: "realizada" as StatusConsulta
}
const consultaRealizada = consulta3;
console.log("=== CONSULTA REALIZADA ===");
console.log(exibirConsulta(consultaRealizada));

const consulta4 = criarConsulta(
  4,
  medico3,
  paciente1,
  new Date(),
  1500
);
const consultaCanc = cancelarConsulta(consulta4);
console.log("=== CONSULTA CANCELADA ===");
console.log(exibirConsulta(consultaCanc));

function listarConsultasPorStatus(
  consultas: Consulta[],
  status: StatusConsulta
): Consulta[] {
  return consultas.filter((consulta) => consulta.status === status);
}

function listarConsultasFuturas(consultas: Consulta[]): Consulta[] {
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0); // Zera horas para comparar apenas a data
  return consultas.filter((consulta) => consulta.data >= hoje);
}

const consultas: Consulta[] = [];