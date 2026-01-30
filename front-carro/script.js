const form = document.getElementById('formCarro')
const listaCarros = document.getElementById('listaCarros')

// cadastro de carros
form.addEventListener("submit", async function(e){
    e.preventDefault()

    const carro = {
        marca: document.getElementById('marca').value,
        modelo: document.getElementById('modelo').value,
        ano: document.getElementById('ano').value,
        preco: document.getElementById('preco').value
    }

    try {
        const response = await fetch("http://localhost:3000/carros", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(carro)
        })

        if (response.ok) {
            Swal.fire({
                icon: 'success',
                title: 'Carro cadastrado',
                text: 'O carro foi cadastrado com sucesso!',
                confirmButtonText: 'Ok'
            })
            // Atualiza a lista após cadastrar
            exibirCarros()
        } else {
            Swal.fire({
                icon: 'error',
                title: 'Erro',
                text: 'Não foi possível cadastrar o carro.',
                confirmButtonText: 'Ok'
            })
        }
    } catch (error) {
        console.error("Erro ao cadastrar carro:", error)
        Swal.fire({
            icon: 'error',
            title: 'Erro inesperado',
            text: 'Ocorreu um problema ao cadastrar o carro.',
            confirmButtonText: 'Ok'
        })
    }
})

function exibirCarros() {
    fetch("http://localhost:3000/inicio")
    .then(res => res.json())
    .then(carros => {
        listaCarros.innerHTML = '';

        carros.forEach(carro => {
            const div = document.createElement('div');
            div.classList.add('carro')

            div.innerHTML = `
                <h3>${carro.marca}</h3>
                <span>Modelo: ${carro.modelo}</span><br>
                <span>Ano: ${carro.ano}</span><br>
                <span>Preço: R$ ${carro.preco}</span>
            `
            listaCarros.appendChild(div)
        })
    })
}

exibirCarros()
