async function callGreet(name) {
const url = `/api/greet${name ? `?name=${encodeURIComponent(name)}` : ''}`
const res = await fetch(url)
if (!res.ok) throw new Error('Network error')
return res.json()
}


async function init() {
const btn = document.getElementById('greetBtn')
const input = document.getElementById('nameInput')
const output = document.getElementById('output')


btn.addEventListener('click', async () => {
output.textContent = 'Waiting...'
try {
const data = await callGreet(input.value.trim())
output.textContent = JSON.stringify(data, null, 2)
} catch (err) {
output.textContent = 'Error: ' + err.message
}
})
}


init()