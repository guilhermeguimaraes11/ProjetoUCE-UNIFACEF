// Observa as seções e adiciona a classe "visible" quando elas aparecem na tela

let revealObserver = new IntersectionObserver(function(entries) {
    for (let i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
            entries[i].target.classList.add('visible')
        }
    }
}, { threshold: 0.1 })

let elementosReveal = document.querySelectorAll('.reveal')
for (let i = 0; i < elementosReveal.length; i++) {
    revealObserver.observe(elementosReveal[i])
}


// ===== CALCULADORA DE PONTUAÇÃO =====
function calcular() {

    // --- Passo 1: verifica se a equipe foi selecionada ---
    let corSelecionada = document.querySelector('input[name="cor"]:checked')
    if (corSelecionada == null) {
        alert('Por favor, selecione a cor da sua equipe no Passo 1!')
        return
    }
    let cor = corSelecionada.value

    // --- Passo 2: lê os itens avulsos ---
    let qtdeArroz    = Number(document.getElementById('qtdeArroz').value)
    let qtdeFeijao   = Number(document.getElementById('qtdeFeijao').value)
    let qtdeMacarrao = Number(document.getElementById('qtdeMacarrao').value)
    let qtdeOleo     = Number(document.getElementById('qtdeOleo').value)

    // calcula pontos dos itens avulsos
    let pontosAvulsos = (qtdeArroz * 10) + (qtdeFeijao * 8) + (qtdeMacarrao * 4) + (qtdeOleo * 2)

    // --- Passo 3: define a meta de kits conforme a equipe ---
    let metaKit
    if (cor == 'verde') {
        metaKit = 61
    }
    else if (cor == 'vermelho') {
        metaKit = 32
    }
    else if (cor == 'laranja') {
        metaKit = 21
    }

    // lê a quantidade de kits informada
    let qtdeKits = Number(document.getElementById('qtdeKits').value)

    // calcula pontos dos kits
    let pontosKits = 0
    if (qtdeKits >= metaKit) {
        pontosKits = 5000
        if (qtdeKits > metaKit) {
            pontosKits = pontosKits + (qtdeKits - metaKit) * (5000 / metaKit)
        }
    }
    else {
        pontosKits = qtdeKits * (5000 / metaKit)
    }

    // --- define a meta de suplementos (metade da meta de kits) ---
    let metaSuplemento
    if (metaKit % 2 == 0) {
        metaSuplemento = metaKit / 2
    }
    else {
        metaSuplemento = (metaKit / 2) + 0.5
    }

    // lê a quantidade de suplementos informada
    let qtdeSuplemento = Number(document.getElementById('qtdeSuplemento').value)

    // calcula pontos dos suplementos
    let pontosSuplemento = 0
    if (qtdeSuplemento >= metaSuplemento) {
        pontosSuplemento = 5000
        if (qtdeSuplemento > metaSuplemento) {
            pontosSuplemento = pontosSuplemento + (qtdeSuplemento - metaSuplemento) * (5000 / metaSuplemento)
        }
    }
    else {
        pontosSuplemento = qtdeSuplemento * (5000 / metaSuplemento)
    }

    // --- calcula o total ---
    let total = pontosAvulsos + pontosKits + pontosSuplemento

    // --- exibe o resultado na tela ---
    let resultadoBox = document.getElementById('resultado-box')
    let resultEl     = document.getElementById('result')
    let detailEl     = document.getElementById('res-detail')

    resultEl.innerText = total.toFixed(0) + ' pts'

    // mensagens de status das metas
    let statusKit
    if (qtdeKits >= metaKit) {
        statusKit = '✅ Meta de kits atingida! (' + qtdeKits + '/' + metaKit + ')'
    }
    else {
        statusKit = '⚠️ Meta de kits não atingida (' + qtdeKits + '/' + metaKit + ')'
    }

    let statusSup
    if (qtdeSuplemento >= metaSuplemento) {
        statusSup = '✅ Meta de suplementos atingida! (' + qtdeSuplemento + '/' + metaSuplemento + ')'
    }
    else {
        statusSup = '⚠️ Meta de suplementos não atingida (' + qtdeSuplemento + '/' + metaSuplemento + ')'
    }

    detailEl.innerHTML =
        '<p>🍚 Itens avulsos: <strong style="color:#f5a623">' + pontosAvulsos.toFixed(0) + ' pts</strong> &nbsp;|&nbsp; ' +
        '📦 Kits: <strong style="color:#f5a623">' + pontosKits.toFixed(0) + ' pts</strong> &nbsp;|&nbsp; ' +
        '💊 Suplementos: <strong style="color:#f5a623">' + pontosSuplemento.toFixed(0) + ' pts</strong></p>' +
        '<p style="margin-top:10px">' + statusKit + '</p>' +
        '<p>' + statusSup + ' (meta = ' + metaSuplemento + ')</p>'

    resultadoBox.style.display = 'block'
}