import { getUsers } from './api.js'
import { renderUsers } from './ui.js'

const usersList = document.querySelector('#users')
const searchInput = document.querySelector('.search')

let allUsers = []

const main = async () => {
  usersList.innerHTML = '<li>Загрузка...</li>'

  try {
    allUsers = await getUsers()
    renderUsers(allUsers, usersList)
  } catch (error) {
    console.log('Ошибка:', error)
    usersList.innerHTML = '<li>Не удалось загрузить данные</li>'
  }
}

searchInput.addEventListener('input', () => {
  const text = searchInput.value.toLowerCase()
  const found = allUsers.filter(user => user.name.toLowerCase().includes(text))
  renderUsers(found, usersList)
})

main()