export const renderUsers = (users, container) => {
  container.innerHTML = ''

  if (users.length === 0) {
    container.innerHTML = '<li>Ничего не найдено</li>'
    return
  }

  users.forEach(user => {
    const li = document.createElement('li')
    li.textContent = `${user.name}: ${user.address.city}`
    container.append(li)
  })
}