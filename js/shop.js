async function getResponse() {
    try {
        let response = await fetch("./data/shop.json")
        let content = await response.json()
        console.log(content)
        document.querySelector("#node_for_insert").innerHTML = content
                .map(card => `
                    <li>
                        <img src=${card.img}>
                        <h5>${card.title}</h5>
                        <p>${card.description}.</p>
                        <p>Цена ${card.price} р.</p>
                        <input type="hidden" name="vendor_code" value=${card.vendor_code}>
                        <p>Заказать <input type="number" name="check" value="0"></p>
                    </li>
                    `)
                .join("")
    } catch (err) {
        console.log('Ошибка', err)}
}

getResponse();