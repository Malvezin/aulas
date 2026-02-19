const numero = document.getElementById("numero")
const display = document.getElementById("display")
const button = document.getElementById("button")

button.addEventListener("click", () => {
    const valorRecebido = Number(numero.value)
    const dobro = valorRecebido * 2

    display.innerText = `O dobro de ${valorRecebido} e ${dobro}`
})