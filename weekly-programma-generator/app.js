const DAYS = ["LUNEDÌ","MARTEDÌ","MERCOLEDÌ","GIOVEDÌ","VENERDÌ","SABATO","DOMENICA"];

const GIOCHI = {
  pokemon: { label:"Pokémon", icon:"assets/icons/pokemon.png" },
  yugioh:  { label:"Yu-Gi-Oh!", icon:"assets/icons/yugi.png" },
  magic:   { label:"Magic", icon:"assets/icons/magic.png" },
  riftbound:{ label:"Riftbound", icon:"assets/icons/riftbound.png" }
};

const state = { periodo:"", giorni:{} };

// INIT DAY SELECTOR
const selector = document.getElementById("day-selector");
DAYS.forEach(d => {
  selector.innerHTML += `
    <label>
      <input type="checkbox" data-day="${d}">
      ${d}
    </label>
  `;
});

selector.querySelectorAll("input").forEach(cb => {
  cb.onchange = () => {
    const d = cb.dataset.day;
    if (cb.checked) state.giorni[d] = [];
    else delete state.giorni[d];
    renderAll();
  };
});

document.getElementById("periodo").oninput = e => {
  state.periodo = e.target.value;
  renderCard();
};

function renderAll() {
  renderEditor();
  renderCard();
}

function renderEditor() {
  const host = document.getElementById("editor-days");
  host.innerHTML = "";

  Object.keys(state.giorni).forEach(day => {
    host.innerHTML += `
      <div class="day-editor">
        <strong>${day}</strong>
        <button onclick="addEvent('${day}')">+ Evento</button>
      </div>
    `;
    state.giorni[day].forEach((ev,i) => {
      host.innerHTML += `
        <div class="event-editor">
          <select onchange="updateEvent('${day}',${i},'gioco',this.value)">
            ${Object.keys(GIOCHI).map(k =>
              `<option value="${k}" ${ev.gioco===k?'selected':''}>${GIOCHI[k].label}</option>`
            ).join("")}
          </select>
          <input value="${ev.titolo}" onchange="updateEvent('${day}',${i},'titolo',this.value)">
          <input value="${ev.prezzo}" onchange="updateEvent('${day}',${i},'prezzo',this.value)">
          <input value="${ev.ora}" onchange="updateEvent('${day}',${i},'ora',this.value)">
          <button onclick="removeEvent('${day}',${i})">×</button>
        </div>
      `;
    });
  });
}

function addEvent(day) {
  state.giorni[day].push({
    gioco:"pokemon",
    titolo:"Standard",
    prezzo:"10€",
    ora:"10:30"
  });
  renderAll();
}

function updateEvent(day,i,field,val) {
  state.giorni[day][i][field] = val;
  renderCard();
}

function removeEvent(day,i) {
  state.giorni[day].splice(i,1);
  renderAll();
}

function renderCard() {
  document.getElementById("card-periodo").innerText =
    state.periodo || "__/__/__ al __/__/____";

  const body = document.getElementById("card-body");
  body.innerHTML = "";

  Object.keys(state.giorni).forEach(day => {
    body.innerHTML += `<div class="section-label">${day}</div>`;
    state.giorni[day].forEach(ev => {
      const g = GIOCHI[ev.gioco];
      body.innerHTML += `
        <div class="card-event">
          <div class="card-icon"><img src="${g.icon}"></div>
          <div class="card-info">${g.label} ${ev.titolo}</div>
          <div class="card-meta">${ev.prezzo} | ore ${ev.ora}</div>
        </div>
      `;
    });
  });
}

document.getElementById("export").onclick = () => {
  html2canvas(document.getElementById("card"), {scale:2}).then(c=>{
    const a=document.createElement("a");
    a.href=c.toDataURL();
    a.download="programma-settimanale.png";
    a.click();
  });
};
