const list = document.querySelector('ul');
const buttonFe = document.querySelector('.mostrar')
const buttonMap = document.querySelector('.map-button')
const buttonReduce = document.querySelector('.somar')
const buttonFilter = document.querySelector('.filtrar')


function ShowAll(array) {

    let myLi = '';

    array.forEach(product => {

        const priceFormatted = product.price.toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        })

        myLi += `
        <li>
        <img src="${product.src}" class="menu">
        <p>${product.name}</p>
        <p class="preço">${priceFormatted}</p>
        </li>
        `

    });

    list.innerHTML = myLi;

}


function mapAllItems() {

    const newPrices = menuOptions.map((discount) => ({

        ...discount,
        price: (discount.price * 0.9).toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        })

    }))

    ShowAll(newPrices)

}

function sumAllItems() {

    const totalValue = menuOptions.reduce((acc, curr) => acc + curr.price, 0)


    list.innerHTML = `
        <li class="total">
            <p>O valor final é:</p>
            <strong>${totalValue.toLocaleString('pt-BR', {
                style: 'currency',
                currency: 'BRL'
            })}</strong>
        </li>
    `
}

function filterVegan() {

    const newList = menuOptions.filter(tipo => tipo.vegan)

    ShowAll(newList)
}

buttonFe.addEventListener('click', () => ShowAll(menuOptions))
buttonMap.addEventListener('click', mapAllItems)
buttonReduce.addEventListener('click', sumAllItems)
buttonFilter.addEventListener('click', filterVegan)


console.log(buttonReduce)