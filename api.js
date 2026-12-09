export const getUsers = async () => {
  const response = await fetch('https://jsonplaceholder.typicode.com/users')
  if (!response.ok) throw new Error('Ошибка сервера')
  const users = await response.json()
  return users
}