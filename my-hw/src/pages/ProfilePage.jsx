import { useState, useEffect } from 'react'

function ProfilePage() {
  const [userName, setUserName] = useState('')
  const [userBio, setUserBio] = useState('')

  useEffect(() => {
    if (userName) {
      document.title = `Профиль: ${userName}`
    } else {
      document.title = 'Профиль'
    }
  }, [userName])

  const handleNameChange = (e) => {
    setUserName(e.target.value)
  }

  const handleBioChange = (e) => {
    setUserBio(e.target.value)
  }

  return (
    <div>
      <h2>Редактирование профиля</h2>
      <form>
        <label>
          Имя:
          <input
            type="text"
            value={userName}
            onChange={handleNameChange}
            placeholder="Введите имя"
          />
        </label>
        <label>
          Биография:
          <textarea
            value={userBio}
            onChange={handleBioChange}
            placeholder="Введите биографию"
            rows="4"
          />
        </label>
        <button type="submit">Сохранить</button>
      </form>
      <div className="preview">
        <p>Имя: {userName || 'не указано'}</p>
        <p>Биография: {userBio || 'не указана'}</p>
      </div>
    </div>
  )
}

export default ProfilePage