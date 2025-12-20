// ================================================================================== CADASTRO FUNÇÃO

function verificarCadastro() {

    let usuario       = document.getElementById("cadastro-usuario").value.trim();
    let email         = document.getElementById("cadastro-email").value.trim();
    let senha         = document.getElementById("cadastro-senha").value.trim();

    // VERIFICA SE TODOS OS CAMPOS FORAM PREENCHIDOS
    if (usuario === "" || email === "" || senha === "") {

        alert("Preencha todos os campos antes de criar a conta.");
        return;

    }

    // VERIFICAÇÃO DO USUÁRIO
    if (!usuario.includes(".") && !usuario.includes("_")) {

        alert("O nome de usuário precisa ter pelo menos um ponto (.) e um underline (_).");
        return;

    } else if (!usuario.includes(".")) {
      
        alert("O nome de usuário precisa ter pelo menos um ponto (.).");
        return;

    } else if (!usuario.includes("_")) {

        alert("O nome de usuário precisa ter pelo menos um underline (_).");
        return;

    }

    // VERIFICAÇÃO DO EMAIL
    if (!email.includes("@")) {

        alert("Email inválido: precisa conter um domínio.");
        return;

    }

    // VERIFICAÇÃO DA SENHA
    let temMaiuscula        = /[A-Z]/.test(senha);
    let temNumero           = /[0-9]/.test(senha);
    let temEspecial         = /[!@#$%^&*(),.?":{}|<>]/.test(senha);

    if (!temMaiuscula && !temNumero && !temEspecial) {

        alert("A senha precisa ter pelo menos uma letra maiúscula, um número e um caractere especial.");
        return;

    } else if (!temMaiuscula) {

        alert("A senha precisa ter pelo menos uma letra maiúscula.");
        return;

    } else if (!temNumero) {

        alert("A senha precisa ter pelo menos um número.");
        return;

    } else if (!temEspecial) {

        alert("A senha precisa ter pelo menos um caractere especial.");
        return;

    }

    // SE PASSOU POR TODAS AS VALIDAÇÕES, VÁ PARA A PÁGINA INICIAL
    window.location.href = "index.html";
}

// ================================================================================== LOGIN FUNÇÃO

function verificarLogin(event) {

  event.preventDefault(); // EVITA RECARREGAER A PÁGINA

  const usuario               = document.getElementById("usuario").value;
  const senha                 = document.getElementById("senha").value;
  const temArroba             = (usuario.split('@').length - 1) === 1;
  const temNumero             = /\d/.test(senha);

  if (temArroba && temNumero) {

      window.location.href    = "index.html";

  } else {

      alert("O usuário deve conter um '@' e a senha deve conter pelo menos um número");

  }
}

// ================================================================================== CRONOGRAMA

const flash2                      = document.getElementById('flashCalendar');
const calendar                    = document.getElementById('calendar');
const calendarestudo              = document.getElementById('calendar');
const prevBtn                     = document.getElementById('prevBtn');
const nextBtn                     = document.getElementById('nextBtn');

// CRIANDO O CALENDÁRIO
const calendarTypes               = [31, 30, 29, 7];
let currentIndex                  = 0;

// FUNÇÃO PARA MUDANÇA DOS CALENDÁRIOS E 'FLASHES' DE TRANSIÇÃO
function showFlash2(callback) {

  flash2.style.opacity = '1';
  setTimeout(() => {

    flash2.style.opacity = '0';
    callback();

  }, 500); // TEMPO DO FLASH
}

function renderCalendar(days) {

  calendar.innerHTML = '';
  
  for (let i = 1; i <= days; i++) {

    const day = document.createElement('div');
    day.className = 'day';
    day.textContent = i;
    calendar.appendChild(day);

  }
}

// BOTÃO ESQUERDO AO CLICAR
prevBtn.addEventListener('click', () => {

  currentIndex = (currentIndex - 1 + calendarTypes.length) % calendarTypes.length;

  showFlash2(() => {

    renderCalendar(calendarTypes[currentIndex]);

  });
});

// BOTÃO DIREITO AO CLICAR
nextBtn.addEventListener('click', () => {

  currentIndex = (currentIndex + 1) % calendarTypes.length;

  showFlash2(() => {

    renderCalendar(calendarTypes[currentIndex]);

  });
});

// BOTÕES PARA CRIAR, DELETAR E MUDAR A COR DO POST-IT JUNTO COM DRAG'N'DROP
const noteArea      = document.getElementById('note-area');
const createBtn     = document.getElementById('create-note');
const deleteBtn     = document.getElementById('delete-note');
const colorPicker   = document.getElementById('note-color');
const textInput     = document.getElementById('note-text');

let selectedNote    = null;

// CRIAR PPOST-IT
createBtn.addEventListener('click', () => {

  const note = document.createElement('div');
  note.classList.add('note');
  note.setAttribute('draggable', 'true');

  note.style.backgroundColor          = colorPicker.value;
  note.textContent                    = textInput.value || 'Novo post-it';

  // SELECIONAR POST-IT
  note.addEventListener('click', () => {

    if (selectedNote) selectedNote.classList.remove('selected');
    selectedNote = note;
    note.classList.add('selected');

  });

  // DRAG POST-IT
note.addEventListener('dragstart', (e) => {

  e.dataTransfer.setData('text/plain', note.textContent);
  e.dataTransfer.setData('note-html', note.outerHTML);
  note.classList.add('dragging');

});

note.addEventListener('dragend', () => {

  note.classList.remove('dragging');

});

  noteArea.appendChild(note);
  textInput.value = ''; // LIMPA O CAMPO DE TEXTO

});

// EXCLUIR O POST-IT
deleteBtn.addEventListener('click', () => {

  if (selectedNote) {

    selectedNote.remove();
    selectedNote = null;

  }

});

// ÁREA DE DROP NOS DIAS
document.querySelectorAll('.day').forEach(day => {

  day.addEventListener('dragover', (e) => {

    e.preventDefault(); // ESSENCIAL PARA PERMITIR O DROP
    day.style.backgroundColor = '#e0ffe0';

  });

  day.addEventListener('dragleave', () => {

    day.style.backgroundColor = '';

  });

  day.addEventListener('drop', (e) => {

    e.preventDefault();
    day.style.backgroundColor = '';

    const html                      = e.dataTransfer.getData('note-html');
    const temp                      = document.createElement('div');
    temp.innerHTML                  = html;
    const droppedNote               = temp.firstChild;

    document.querySelector('.note.dragging')?.remove();

    // REAPLICA OS EVENTOS
    droppedNote.classList.remove('dragging');
    droppedNote.setAttribute('draggable', 'true');

    droppedNote.addEventListener('click', () => {

      if (selectedNote) selectedNote.classList.remove('selected');
      selectedNote = droppedNote;
      droppedNote.classList.add('selected');

    });

    droppedNote.addEventListener('dragstart', (e) => {

      e.dataTransfer.setData('note-html', droppedNote.outerHTML);
      droppedNote.classList.add('dragging');

    });

    droppedNote.addEventListener('dragend', () => {

      droppedNote.classList.remove('dragging');

    });

    // DIA SE TORNA PARENT DO POST-IT (CHILD)
    day.appendChild(droppedNote);

  });
});

// CRONOGRAMA GERADO POR QUESTIONÁRIO
const form                                = document.getElementById('formCronograma');
const calendarioContainer                 = document.getElementById('calendarioContainer');
const calendario                          = document.getElementById('calendario');
const downloadBtn                         = document.getElementById('downloadBtn');

// DIAS DA SEMANA PARA MOSTRAR AO TOPO DO CALENDÁRIO
const diasSemana = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
form.addEventListener('submit', function(event) {

  event.preventDefault();
  const periodo                           = document.getElementById('periodo').value;
  const inputsDisciplinas                 = Array.from(document.querySelectorAll('input[name="disciplina"]'));

  let disciplinas                         = inputsDisciplinas
    .map(input => input.value.trim())
    .filter(d => d.length > 0)
    .slice(0, 5);

  if (!periodo || disciplinas.length === 0) {

    alert('Por favor, escolha o período e digite pelo menos uma disciplina.');
    return;

  }

  gerarCalendario(periodo, disciplinas);

});

function gerarCalendario(periodo, disciplinas) {

  calendarioContainer.style.display       = 'block';
  calendario.innerHTML                    = '';

  // MOSTRAR OS DIAS DA SEMANA NO TOPO
  const header                            = document.createElement('div');
  header.classList.add('header-dia');
  header.style.display                    = 'grid';
  header.style.gridTemplateColumns        = 'repeat(7, 1fr)';

  for (const dia of diasSemana) {

    const div = document.createElement('div');
    div.style.textAlign                   = 'center';
    div.style.fontWeight                  = 'bold';
    div.textContent                       = dia;
    calendario.appendChild(div);

  }

  // DATA INICIAL: HOJE
  const hoje                              = new Date();

  // AJUSTA PARA O PRIMEIRO DIA DO MÊS
  const primeiroDiaMes                    = new Date(hoje.getFullYear(), hoje.getMonth(), 1);
  const ano                               = primeiroDiaMes.getFullYear();
  const mes                               = primeiroDiaMes.getMonth();

  // PARA ALINHAR O CALENDÁRIO NO DIA DA SEMANA CERTO
  let primeiroDiaSemana                   = primeiroDiaMes.getDay(); // 0=dom,1=seg,...
  
  // MOSTRAR 30 DIAS NO CALENDÁRIO
  const totalDias                         = 30;

  // CRIA O HORÁRIO PREFERIDO PARA AJUSTAR AO CFRONOGRAMA DO USUÁRIO
  const horarioTexto = {

    manha: 'Manhã',
    tarde: 'Tarde',
    noite: 'Noite'
    
  };

  // PARA DISTRIBUIR AS MATÉRIAS NOS DIAS, COLOCA AS DISCIPLINAS
  // EM SEU HORÁRIO ESCOLHIDO
  for (let i = 0; i < primeiroDiaSemana; i++) {

    // ESPAÇOS VAZIOS ANTES DO 1° DIA DO MÊS
    const vazio = document.createElement('div');
    vazio.classList.add('dia');
    vazio.style.background = 'transparent';
    calendario.appendChild(vazio);

  }

  for (let diaNum = 1; diaNum <= totalDias; diaNum++) {

    const diaDiv                                    = document.createElement('div');
    diaDiv.classList.add('dia');

    const numeroDia = document.createElement('div');
    numeroDia.classList.add('numero');
    numeroDia.textContent                           = diaNum;
    diaDiv.appendChild(numeroDia);

    // PEGA A MATÉRIA DO DIA
    const materia                                   = disciplinas[(diaNum - 1) % disciplinas.length];

    // MOSTRA A MATÉRIA COM CALENDÁRIO
    const materiaDiv                                = document.createElement('div');
    materiaDiv.classList.add('materia');
    materiaDiv.textContent                          = `${materia} (${horarioTexto[periodo]})`;
    diaDiv.appendChild(materiaDiv);
    calendario.appendChild(diaDiv);

  }
}

downloadBtn.addEventListener('click', () => {

  // USA HTML2CANVAS PARA PERMITIR QUE BAIXE EM FORMATO IMAGEM JPG
  html2canvas(calendario, {backgroundColor: null}).then(canvas => {

    // CRIAR LINK PARA DOWNLOAD
    const link = document.createElement('a');
    link.download = 'cronograma_estudo.jpg';
    link.href = canvas.toDataURL('image/jpeg', 1.0);
    link.click();

  });
});

// INICIALIZA COM O PRIMEIRO CALENDÁRIO (31)
renderCalendar(calendarTypes[currentIndex]);

// ================================================================================== SLIDES / CARROSEL

const slides                  = document.querySelectorAll('.slide');
const flash                   = document.querySelector('.flash');
const btnLeft                 = document.querySelector('.arrowleft');
const btnRight                = document.querySelector('.arrowright');

let current = 0;

function showFlash(callback) {

  flash.style.opacity = '1';
  setTimeout(() => {

    flash.style.opacity = '0';
    callback();

  }, 300); // tempo do flash

}

function changeSlide(nextIndex) {

  slides[current].classList.remove('active');
  current = nextIndex;
  slides[current].classList.add('active');

}

btnRight.addEventListener('click', () => {

  const next = (current + 1) % slides.length;
  showFlash(() => changeSlide(next));

});

btnLeft.addEventListener('click', () => {

  const prev = (current - 1 + slides.length) % slides.length;
  showFlash(() => changeSlide(prev));

});

// ================================================================================== TRANSIÇÃO SUAVE DE APENAS UMA PÁGINA (SPA)

document.addEventListener('DOMContentLoaded', () => {

  const buttons                 = document.querySelectorAll('button[data-page]');
  const pages                   = document.querySelectorAll('.page');
  const transitionDuration      = 500; //T TEMPO EM MS IGUAL O CSS

  buttons.forEach(button => {

    button.addEventListener('click', () => {

      const targetId            = button.getAttribute('data-page');
      const currentPage         = document.querySelector('.page.active');
      const nextPage            = document.getElementById(targetId);

      if (currentPage === nextPage) return;

      // ADCIONA CLASSE DE SAÍDA
      currentPage.classList.remove('active');
      currentPage.classList.add('exiting');

      // EXIBE A PRÓXIMA PÁGINA ANTES DA TRANSIÇÃO
      nextPage.style.display = 'block';

      // AGUARDA A TRANSIÇÃO DE SAÍDA ANTES DE ESCONDER
      setTimeout(() => {

        currentPage.classList.remove('exiting');
        currentPage.style.display = 'none';

        // ATIVA A PRÓXIMA PÁGINA
        nextPage.classList.add('active');

      }, transitionDuration);

    });
  });

  // EXIBE A PÁGINA ATIVA AO CARREGAR
  pages.forEach(page => {

    page.style.display = page.classList.contains('active') ? 'block' : 'none';

  });
});

// ================================================================================== TROCAR DE PÁGINAS

function mostrarPagina(idPagina) {

  const pages = document.querySelectorAll('.page');
  pages.forEach(page => {

    if (page.id === idPagina) {

      page.classList.add('active');
      page.style.display = 'block';

    } else {

      page.classList.remove('active');
      page.style.display = 'none';

    }
  });
}

document.getElementById('link-entrar').addEventListener('click', e => {

  e.preventDefault();
  mostrarPagina('Login');

});

document.getElementById('link-cadastrar').addEventListener('click', e => {

  e.preventDefault();
  mostrarPagina('Cadastro');

});