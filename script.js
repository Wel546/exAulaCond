function verificar() {
    var txtNac = window.document.querySelector('input#textNac')
    res = window.document.querySelector('div#conclusao')
    var Nac = txtNac.value
    res.innerHTML = `<p>Seu país de origem é ${Nac}</p>`
    if (Nac == 'Marina') {
        res.innerHTML = 'A garota das minhas orações ♥♥'
        res.innerHTML += `<p>As vezes acho que você não existe de verdade, parece até que caiu do céu♥♥</p>`
    } else if (Nac != 'Brasil') {
        res.innerHTML += `<p>Você é um estrangeiro!</p>`
    } else {
        res.innerHTML += `<p>Você é um BR!</p>`
    }
}