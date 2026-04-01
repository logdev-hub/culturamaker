const sampleData = {
  solicitacaoForm: {
    teacher: "Prof. Ana Ribeiro",
    course: "Técnico em Desenvolvimento de Sistemas | Turma B | Projeto Integrador",
    datetime: "2026-04-15T19:30",
    students: "28",
    objective: "Desenvolver protótipos simples para compreender automação, lógica de sensores e tomada de decisão em equipe.",
    competency: "Resolver problemas usando pensamento computacional, prototipagem e testes iterativos.",
    scenario: "Os estudantes irão montar, testar e ajustar um sistema de alerta com LED, sensor LDR e protoboard em pequenos grupos.",
    items: "4 Arduinos Uno\n8 protoboards\n16 LEDs\n8 sensores LDR\n8 resistores 220Ω\nCabos jumper variados",
    type: "Mistos",
    support: "Apoio técnico pontual na orientação inicial e conferência dos kits.",
    assembly: "Kits eletrônicos separados por equipe antes da aula.",
    returnDate: "2026-04-16",
    notes: "Necessário projetor, bancada com energia e caixa de organização por grupo."
  },
  retiradaForm: {
    requestNumber: "CM-2026-041",
    teacher: "Prof. Ana Ribeiro",
    pickupDate: "2026-04-15T18:45",
    quantities: "1 caixa base + 4 kits de bancada",
    itemsDelivered: "4 Arduinos Uno, 8 protoboards, 16 LEDs, 8 sensores LDR, resistores 220Ω, cabos jumper e 4 cabos USB.",
    condition: "Materiais testados, completos, identificados por kit e higienizados.",
    signature: "Aceite digital da docente responsável no ato da retirada.",
    releaseNotes: "Entrega realizada com checklist inicial e reforço sobre devolução em 24h úteis e envio de evidência em até 3 dias úteis."
  },
  devolucaoForm: {
    requestNumber: "CM-2026-041",
    returnDateTime: "2026-04-16T18:10",
    returnedItems: "4 Arduinos Uno, 8 protoboards, 4 cabos USB e a caixa base identificada.",
    consumedItems: "12 LEDs, 8 resistores 220Ω, 8 sensores LDR e fitas de fixação.",
    damagedItems: "1 cabo jumper com ponta danificada.",
    missingItems: "2 jumpers não localizados no encerramento.",
    classReport: "A turma montou o protótipo, testou diferentes níveis de luminosidade e registrou ajustes feitos em cada circuito.",
    evidence: "Foto da bancada + vídeo curto dos protótipos em funcionamento.",
    replacementSuggestion: "Repor jumpers, sensores LDR e LEDs para o próximo ciclo.",
    improvementSuggestion: "Adicionar checklist laminado por equipe e etiquetas de cor para separar componentes."
  }
};

const stepData = [
  {
    owner: "Responsável: docente solicitante",
    title: "Solicitação registrada",
    description: "O docente formaliza o pedido com antecedência, vinculando o uso da Caixa Maker à aula, competência e situação de aprendizagem.",
    record: "Formulário 1 preenchido com objetivo, itens, cronograma e previsão de devolução.",
    checkpoint: "Verificar se o pedido está completo e tem finalidade pedagógica explícita.",
    bullets: [
      "Mostre que o pedido nasce da aula e não apenas da necessidade de materiais.",
      "Destaque o prazo mínimo de antecedência como ponto de organização.",
      "Use o formulário como porta de entrada única para o processo."
    ]
  },
  {
    owner: "Responsável: coordenação e apoio",
    title: "Validação pedagógica",
    description: "A solicitação é analisada considerando alinhamento ao plano de curso, disponibilidade do acervo, prioridade institucional e necessidade de apoio técnico.",
    record: "Status de aprovação, ajuste ou replanejamento da solicitação.",
    checkpoint: "Checar prioridade, sobreposição de agenda e complexidade da montagem.",
    bullets: [
      "Explique que a análise combina pertinência pedagógica e viabilidade logística.",
      "Apresente os critérios de priorização em caso de conflito de agenda.",
      "Registre sempre a decisão tomada para preservar histórico e transparência."
    ]
  },
  {
    owner: "Responsável: apoio técnico/logístico",
    title: "Separação dos materiais",
    description: "Após a validação, os materiais são organizados, etiquetados e conferidos antes da saída, diferenciando itens consumíveis e reutilizáveis.",
    record: "Checklist interno de preparação do kit ou da caixa.",
    checkpoint: "Garantir que o conjunto entregue corresponde ao que foi aprovado.",
    bullets: [
      "Vale mostrar como a separação por equipe reduz tempo morto na aula.",
      "Diferencie o que terá baixa posterior do que deve retornar intacto.",
      "A preparação prévia ajuda a evitar faltas percebidas apenas na sala."
    ]
  },
  {
    owner: "Responsável: apoio + docente",
    title: "Retirada e aceite",
    description: "A caixa é retirada no horário agendado, com conferência nominal, registro de estado dos materiais e aceite do docente responsável.",
    record: "Formulário 2 com data/hora, itens entregues, quantidades e aceite.",
    checkpoint: "Confirmar condições de saída e responsabilização formal.",
    bullets: [
      "Esta etapa protege a instituição e o docente ao registrar o estado inicial.",
      "A conferência nominal é especialmente importante para kits eletrônicos.",
      "O aceite pode ser digital ou físico, desde que fique documentado."
    ]
  },
  {
    owner: "Responsável: docente e turma",
    title: "Uso em aula",
    description: "A atividade acontece conforme o planejamento, com foco no aprendizado previsto e cuidado com os itens durante a experiência maker.",
    record: "Evidências simples da aula, como foto, cartaz, roteiro ou relato.",
    checkpoint: "Garantir uso coerente com a proposta pedagógica informada na solicitação.",
    bullets: [
      "A proposta não exige burocracia excessiva dentro da aula.",
      "O importante é haver um registro mínimo do que foi realizado.",
      "Se houver apoio técnico, ele entra para destravar o processo, não para substituí-lo."
    ]
  },
  {
    owner: "Responsável: apoio + docente",
    title: "Devolução conferida",
    description: "No retorno, a equipe verifica itens devolvidos, consumo real, danos, faltas e relato pedagógico do uso feito pela turma.",
    record: "Formulário 3 com fechamento da atividade e evidência pedagógica.",
    checkpoint: "Registrar imediatamente consumo, dano ou perda no ato da devolução.",
    bullets: [
      "A baixa de consumíveis deve refletir o que realmente foi usado.",
      "Danos e faltas não devem ficar para depois, pois isso enfraquece o controle.",
      "O relato breve ajuda a conectar logística com resultado pedagógico."
    ]
  },
  {
    owner: "Responsável: gestão do acervo",
    title: "Reposição e melhoria",
    description: "Os dados acumulados alimentam reposição, manutenção, ajustes de kit e análise mensal para ampliar a eficiência do processo.",
    record: "Planilha, dashboard ou relatório de consumo, recorrência de danos e melhorias.",
    checkpoint: "Transformar dados operacionais em decisões sobre estoque e organização.",
    bullets: [
      "A proposta fecha o ciclo ao usar os registros para aperfeiçoar a caixa.",
      "A análise mensal evita compras por percepção e favorece reposição baseada em consumo real.",
      "Esse momento também permite revisar critérios e orientar novas práticas."
    ]
  }
];

function getFieldValue(field) {
  if (!field) return "";
  return field.value.trim();
}

function showToast(message) {
  const toastElement = document.getElementById("makerToast");
  const toastBody = document.getElementById("makerToastBody");
  if (!toastElement || !toastBody) return;

  toastBody.textContent = message;
  const toast = bootstrap.Toast.getOrCreateInstance(toastElement, { delay: 2400 });
  toast.show();
}

function renderSummary(form) {
  const targetId = form.dataset.summaryTarget;
  const summary = document.getElementById(targetId);
  if (!summary) return;

  const list = summary.querySelector(".preview-list");
  const fields = [...form.querySelectorAll("[data-summary-key]")];
  list.innerHTML = fields
    .map((field) => {
      const label = field.dataset.summaryKey;
      const rawValue = getFieldValue(field);
      const fallback = field.placeholder || field.options?.[0]?.text || "Aguardando preenchimento";
      const value = rawValue || fallback;
      return `
        <li>
          <span>${label}</span>
          <strong>${value.replace(/\n/g, "<br>")}</strong>
        </li>
      `;
    })
    .join("");
}

function setupForms() {
  const forms = document.querySelectorAll(".maker-form");

  forms.forEach((form) => {
    renderSummary(form);

    form.addEventListener("input", () => renderSummary(form));
    form.addEventListener("change", () => renderSummary(form));

    const fillButton = form.querySelector('[data-action="fill-example"]');
    const clearButton = form.querySelector('[data-action="clear"]');

    fillButton?.addEventListener("click", () => {
      const sample = sampleData[form.id];
      if (!sample) return;

      Object.entries(sample).forEach(([name, value]) => {
        const field = form.elements.namedItem(name);
        if (field) {
          field.value = value;
        }
      });

      renderSummary(form);
      showToast("Exemplo aplicado ao formulário.");
    });

    clearButton?.addEventListener("click", () => {
      form.reset();
      renderSummary(form);
      showToast("Campos do formulário limpos.");
    });
  });
}

function renderStep(index) {
  const step = stepData[index];
  if (!step) return;

  document.getElementById("stepCounter").textContent = `Etapa ${index + 1} de ${stepData.length}`;
  document.getElementById("stepOwner").textContent = step.owner;
  document.getElementById("stepTitle").textContent = step.title;
  document.getElementById("stepDescription").textContent = step.description;
  document.getElementById("stepRecord").textContent = step.record;
  document.getElementById("stepCheckpoint").textContent = step.checkpoint;
  document.getElementById("stepBullets").innerHTML = step.bullets.map((item) => `<li>${item}</li>`).join("");

  document.querySelectorAll(".step-button").forEach((button) => {
    button.classList.toggle("active", Number(button.dataset.step) === index);
  });
}

function setupSteps() {
  renderStep(0);

  document.querySelectorAll(".step-button").forEach((button) => {
    button.addEventListener("click", () => {
      renderStep(Number(button.dataset.step));
    });
  });
}

function setupReveal() {
  const items = document.querySelectorAll("[data-reveal]");
  if (!items.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  items.forEach((item) => observer.observe(item));
}

function setupNavbar() {
  const navbarCollapse = document.getElementById("navbarMaker");
  const collapseInstance = navbarCollapse ? bootstrap.Collapse.getOrCreateInstance(navbarCollapse, { toggle: false }) : null;

  document.querySelectorAll(".navbar .nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth < 992 && navbarCollapse?.classList.contains("show")) {
        collapseInstance?.hide();
      }
    });
  });
}

function setupUtilityActions() {
  document.getElementById("currentYear").textContent = new Date().getFullYear();

  document.getElementById("printPage")?.addEventListener("click", () => {
    window.print();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setupForms();
  setupSteps();
  setupReveal();
  setupNavbar();
  setupUtilityActions();
});
