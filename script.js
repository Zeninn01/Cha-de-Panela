import { firebaseConfig } from "./firebase-config.js";
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getFirestore, collection, getDocs, doc, updateDoc } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const lista = document.getElementById('lista-presentes');
const modal = document.getElementById('modal');
const nomeModal = document.getElementById('modal-nome');
const valorModal = document.getElementById('modal-valor');
const btnConfirmar = document.getElementById('btn-confirmar');
const btnFechar = document.getElementById('btn-fechar');
const btnFiltrar = document.getElementById('btn-filtrar');
const sucesso = document.getElementById('sucesso');

let presenteSelecionado = null;

async function carregarPresentes() {
  const snapshot = await getDocs(collection(db, "presentes"));
  lista.innerHTML = "";
  snapshot.forEach(docSnap => {
    const data = docSnap.data();
    const card = document.createElement('div');
    card.classList.add('card');
    card.innerHTML = `
      <img src="${data.imagem}" alt="${data.nome}">
      <h3>${data.nome}</h3>
      <p>R$ ${data.valor.toFixed(2)}</p>
      <button ${!data.disponivel ? 'disabled' : ''}>
        ${data.disponivel ? 'Presentear' : 'Já escolhido ❤️'}
      </button>
    `;
    const btn = card.querySelector('button');
    btn.addEventListener('click', () => abrirModal(docSnap.id, data));
    lista.appendChild(card);
  });
}

function abrirModal(id, data) {
  presenteSelecionado = { id, data };
  nomeModal.textContent = data.nome;
  valorModal.textContent = `Valor: R$ ${data.valor.toFixed(2)}`;
  sucesso.style.display = 'none';
  modal.style.display = 'flex';
}

btnFechar.onclick = () => modal.style.display = 'none';

btnConfirmar.onclick = async () => {
  if (presenteSelecionado) {
    const ref = doc(db, "presentes", presenteSelecionado.id);
    await updateDoc(ref, { disponivel: false });
    sucesso.style.display = 'block';
    setTimeout(() => {
      modal.style.display = 'none';
      carregarPresentes();
    }, 2000);
  }
};

btnFiltrar.onclick = () => {
  const cards = document.querySelectorAll('.card');
  cards.forEach(card => {
    const btn = card.querySelector('button');
    card.style.display = btn.disabled ? 'none' : 'block';
  });
};

carregarPresentes();