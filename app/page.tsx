'use client'

import { useState } from 'react'

interface TeaData {
  name: string
  nameRu: string
  description: string
  brewing: string
  effects: string
  emoji: string
}

const teaDatabase: Record<string, TeaData[]> = {
  'relaxing-light': [
    {
      name: 'Bai Mu Dan (白牡丹)',
      nameRu: 'Белый Пион',
      description: 'Нежный белый чай с цветочным ароматом и сладковатым вкусом. Идеален для спокойного вечера.',
      brewing: '75-80°C, 3-4 минуты',
      effects: 'Успокаивает нервную систему, помогает расслабиться перед сном, содержит минимум кофеина.',
      emoji: '🤍'
    },
    {
      name: 'Huang Shan Mao Feng (黄山毛峰)',
      nameRu: 'Ворсистые пики Жёлтых гор',
      description: 'Легкий зеленый чай с орхидейным ароматом и свежим вкусом.',
      brewing: '75-80°C, 2-3 минуты',
      effects: 'Мягко тонизирует, снимает усталость, не перевозбуждает.',
      emoji: '🌱'
    }
  ],
  'relaxing-rich': [
    {
      name: 'Da Hong Pao (大红袍)',
      nameRu: 'Большой Красный Халат',
      description: 'Легендарный улун с богатым минеральным вкусом и фруктовыми нотами.',
      brewing: '95°C, 3-5 минут',
      effects: 'Согревает, расслабляет, создает медитативное настроение.',
      emoji: '🧧'
    },
    {
      name: 'Tie Guan Yin (铁观音)',
      nameRu: 'Железная Богиня Милосердия',
      description: 'Классический улун с насыщенным цветочным ароматом и долгим послевкусием.',
      brewing: '90-95°C, 2-3 минуты',
      effects: 'Умиротворяет, помогает сосредоточиться на настоящем моменте.',
      emoji: '🍃'
    }
  ],
  'energizing-light': [
    {
      name: 'Long Jing (龙井)',
      nameRu: 'Колодец Дракона',
      description: 'Знаменитый зеленый чай с нежным каштановым ароматом и сладковатым вкусом.',
      brewing: '80-85°C, 2-3 минуты',
      effects: 'Бодрит, освежает мысли, улучшает концентрацию.',
      emoji: '🐉'
    },
    {
      name: 'Bi Luo Chun (碧螺春)',
      nameRu: 'Изумрудные спирали весны',
      description: 'Легкий зеленый чай с фруктово-цветочным ароматом.',
      brewing: '75-80°C, 2-3 минуты',
      effects: 'Мягко тонизирует, поднимает настроение.',
      emoji: '🌸'
    }
  ],
  'energizing-rich': [
    {
      name: 'Lapsang Souchong (正山小种)',
      nameRu: 'Чжэн Шань Сяо Чжун',
      description: 'Копченый черный чай с насыщенным дымным ароматом и сладкими нотами.',
      brewing: '95°C, 3-4 минуты',
      effects: 'Сильно бодрит, согревает, придает сил.',
      emoji: '🔥'
    },
    {
      name: 'Jin Jun Mei (金骏眉)',
      nameRu: 'Золотые брови',
      description: 'Премиальный черный чай с медовым вкусом и фруктовыми нотами.',
      brewing: '90-95°C, 3-4 минуты',
      effects: 'Придает энергию, улучшает настроение, согревает.',
      emoji: '✨'
    }
  ],
  'digestive-light': [
    {
      name: 'Shou Mei (寿眉)',
      nameRu: 'Брови старца',
      description: 'Зрелый белый чай с мягким, сладковатым вкусом.',
      brewing: '85-90°C, 4-5 минут',
      effects: 'Помогает пищеварению, успокаивает желудок.',
      emoji: '👴'
    }
  ],
  'digestive-rich': [
    {
      name: 'Shu Puer (熟普洱)',
      nameRu: 'Шу Пуэр',
      description: 'Ферментированный чай с землистым, глубоким вкусом.',
      brewing: '95-100°C, 3-5 минут',
      effects: 'Отлично помогает пищеварению, очищает, согревает.',
      emoji: '🍂'
    },
    {
      name: 'Liu Bao Cha (六堡茶)',
      nameRu: 'Лю Бао Ча',
      description: 'Темный ферментированный чай с древесными и ореховыми нотами.',
      brewing: '95-100°C, 3-5 минут',
      effects: 'Способствует пищеварению, очищает организм.',
      emoji: '🌰'
    }
  ]
}

export default function Home() {
  const [mood, setMood] = useState<string>('')
  const [taste, setTaste] = useState<string>('')
  const [recommendation, setRecommendation] = useState<TeaData | null>(null)

  const getMoodOptions = () => [
    { value: 'relaxing', label: 'Расслабиться и отдохнуть' },
    { value: 'energizing', label: 'Взбодриться' },
    { value: 'digestive', label: 'Помочь пищеварению после ужина' }
  ]

  const getTasteOptions = () => [
    { value: 'light', label: 'Легкий и нежный' },
    { value: 'rich', label: 'Насыщенный и крепкий' }
  ]

  const getRecommendation = () => {
    const key = `${mood}-${taste}`
    const options = teaDatabase[key]
    if (options && options.length > 0) {
      const randomTea = options[Math.floor(Math.random() * options.length)]
      setRecommendation(randomTea)
    }
  }

  const reset = () => {
    setMood('')
    setTaste('')
    setRecommendation(null)
  }

  return (
    <div className="container">
      <div className="header">
        <h1>🍵 Советник по китайскому чаю</h1>
        <p>Найдите идеальный чай для вашего вечера</p>
      </div>

      <div className="content">
        {!recommendation ? (
          <>
            <div className="question-section">
              <h2>Как вы хотите себя чувствовать?</h2>
              <div className="options">
                {getMoodOptions().map(option => (
                  <div
                    key={option.value}
                    className={`option ${mood === option.value ? 'selected' : ''}`}
                    onClick={() => setMood(option.value)}
                  >
                    {option.label}
                  </div>
                ))}
              </div>
            </div>

            {mood && (
              <div className="question-section">
                <h2>Какой вкус вы предпочитаете?</h2>
                <div className="options">
                  {getTasteOptions().map(option => (
                    <div
                      key={option.value}
                      className={`option ${taste === option.value ? 'selected' : ''}`}
                      onClick={() => setTaste(option.value)}
                    >
                      {option.label}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <button
              className="button"
              onClick={getRecommendation}
              disabled={!mood || !taste}
            >
              Получить рекомендацию
            </button>
          </>
        ) : (
          <div className="result">
            <div className="emoji">{recommendation.emoji}</div>
            <h2>Ваш идеальный чай:</h2>
            <div className="tea-name">
              {recommendation.name}
              <br />
              {recommendation.nameRu}
            </div>
            <p>{recommendation.description}</p>
            <p><strong>Заваривание:</strong> {recommendation.brewing}</p>
            <p><strong>Эффект:</strong> {recommendation.effects}</p>
            <button className="button reset-button" onClick={reset}>
              Выбрать другой чай
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
