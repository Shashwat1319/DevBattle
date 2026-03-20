import React, { useState } from 'react'

const Game = () => {
    const [currentIndex, setCurrentIndex] = useState(0)
    const [selected, setSelected] = useState(null)
    const [result, setResult] = useState("")

    const questions = [
        {
            text: "What is a Closure in JavaScript?",
            options: [
                "A function having access to its own scope only",
                "A function having access to outer function scope",
            ],
            correct: 1
        },
        {
            text: "What is React?",
            options: [
                "A backend framework",
                "A frontend library",
            ],
            correct: 1
        },
        {
            text: "Which is used to style React apps?",
            options: [
                "CSS",
                "Node.js",
            ],
            correct: 0
        }
    ]

    const question = questions[currentIndex]

    const handleClick = (index) => {
        setSelected(index)

        if (index === question.correct) {
            setResult("Correct ✅")
        } else {
            setResult("Wrong ❌")
        }
    }

    const handleNext = () => {
        if (currentIndex < questions.length - 1) {
            setCurrentIndex(currentIndex + 1)
            setSelected(null)
            setResult("")
        }
    }

    const handlePrev = () => {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1)
            setSelected(null)
            setResult("")
        }
    }

    return (
        <>
            <h1 className='text-4xl text-center mt-5'>DevBattle</h1>

            <h2 className='text-2xl text-blue-400 text-center mt-10'>
                Q{currentIndex + 1}. {question.text}
            </h2>

            <div className="flex justify-center gap-6 mt-6">
                {question.options.map((opt, index) => (
                    <div
                        key={index}
                        onClick={() => handleClick(index)}
                        className={`border-2 p-4 cursor-pointer rounded
                        ${selected === index ? "bg-gray-200" : ""}`}
                    >
                        {opt}
                    </div>
                ))}
            </div>

            <div className="flex justify-between px-10 mt-6">
                <button
                    onClick={handlePrev}
                    className="p-2 border-2 bg-emerald-500 w-20"
                >
                    Prev
                </button>

                <button
                    onClick={handleNext}
                    className="p-2 border-2 bg-emerald-500 w-20"
                >
                    Next
                </button>
            </div>

            {result && (
                <h3 className="mt-6 text-2xl text-center">{result}</h3>
            )}
        </>
    )
}

export default Game