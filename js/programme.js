async function getResponse() {
    try {
        let response = await fetch("./data/programme.json")
        let content = await response.json()
        console.log(content)
        console.log(content.programme)
        console.log(content.people)
        document.title = content.programme.title;
        document.querySelector("#programme_title").textContent = content.programme.title;
        document.querySelector("#programme_description").textContent = content.programme.description;
        document.querySelector("#programme_details").textContent = content.programme.details;
        document.querySelector("#programme_url").innerHTML = `<a href="${content.programme.programme_url}" target="_blank"><br>${content.programme.programme_url}</a>`;
        document.querySelector("#node_for_insert").innerHTML = content.people
            .map(person => `
                <li>
                    <img src="${person.photo}" alt="${person.alt}">
                    <h4>${person.role}</h4>
                    <p>${person.name}</p>
                    <a href="mailto:${person.email}">${person.email}</a>
                    <a href="${person.site_1_url}" target="_blank">Ссылка 1</a>
                    <a href="${person.site_2_url}" target="_blank">Ссылка 2</a>
                </li>
                `)
            .join("")
    } catch (err) {
        console.log('Ошибка', err)}
}

getResponse();