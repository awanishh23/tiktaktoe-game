"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

type Player = "X" | "O" | null
type Board = Player[]

const WINNING_COMBINATIONS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8], // rows
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8], // columns
  [0, 4, 8],
  [2, 4, 6], // diagonals
]

export default function TicTacToe() {
  const [board, setBoard] = useState<Board>(Array(9).fill(null))
  const [currentPlayer, setCurrentPlayer] = useState<Player>("X")
  const [winner, setWinner] = useState<Player | "tie" | null>(null)
  const [winningLine, setWinningLine] = useState<number[]>([])
  const [scores, setScores] = useState({ X: 0, O: 0, ties: 0 })
  const [playerNames, setPlayerNames] = useState({ X: "", O: "" })
  const [gameStarted, setGameStarted] = useState(false)

  const checkWinner = (board: Board): { winner: Player | "tie" | null; line: number[] } => {
    // Check for winning combinations
    for (const combination of WINNING_COMBINATIONS) {
      const [a, b, c] = combination
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return { winner: board[a], line: combination }
      }
    }

    // Check for tie
    if (board.every((cell) => cell !== null)) {
      return { winner: "tie", line: [] }
    }

    return { winner: null, line: [] }
  }

  const handleCellClick = (index: number) => {
    if (board[index] || winner) return

    const newBoard = [...board]
    newBoard[index] = currentPlayer
    setBoard(newBoard)

    const result = checkWinner(newBoard)
    if (result.winner) {
      setWinner(result.winner)
      setWinningLine(result.line)

      // Update scores
      setScores((prev) => ({
        ...prev,
        [result.winner === "tie" ? "ties" : result.winner]: prev[result.winner === "tie" ? "ties" : result.winner] + 1,
      }))
    } else {
      setCurrentPlayer(currentPlayer === "X" ? "O" : "X")
    }
  }

  const resetGame = () => {
    setBoard(Array(9).fill(null))
    setCurrentPlayer("X")
    setWinner(null)
    setWinningLine([])
  }

  const resetScores = () => {
    setScores({ X: 0, O: 0, ties: 0 })
  }

  const startGame = () => {
    if (playerNames.X.trim() && playerNames.O.trim()) {
      setGameStarted(true)
    }
  }

  const backToSetup = () => {
    setGameStarted(false)
    resetGame()
    resetScores()
  }

  const getCellClassName = (index: number) => {
    let baseClasses =
      "w-20 h-20 text-4xl font-bold border-3 rounded-xl transition-all duration-300 flex items-center justify-center transform hover:scale-105 active:scale-95 shadow-lg"

    if (winningLine.includes(index)) {
      baseClasses +=
        " bg-gradient-to-br from-yellow-400 to-orange-500 border-yellow-400 animate-pulse shadow-yellow-400/50"
    } else if (board[index]) {
      baseClasses += " shadow-md"
    } else {
      baseClasses +=
        " bg-gradient-to-br from-slate-100 to-slate-200 border-slate-300 hover:from-slate-200 hover:to-slate-300 cursor-pointer"
    }

    if (board[index] === "X") {
      baseClasses += " text-transparent bg-gradient-to-br from-blue-500 to-purple-600 bg-clip-text"
    } else if (board[index] === "O") {
      baseClasses += " text-transparent bg-gradient-to-br from-pink-500 to-red-600 bg-clip-text"
    }

    return baseClasses
  }

  if (!gameStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-4">
        <Card className="w-full max-w-md shadow-2xl border-0">
          <CardHeader className="text-center bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-t-lg">
            <CardTitle className="text-4xl font-bold">🎮 Tic Tac Toe</CardTitle>
            <p className="text-blue-100">Enter player names to start!</p>
          </CardHeader>
          <CardContent className="space-y-6 p-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="playerX" className="text-lg font-semibold text-blue-600">
                  Player X Name
                </Label>
                <Input
                  id="playerX"
                  placeholder="Enter name for X"
                  value={playerNames.X}
                  onChange={(e) => setPlayerNames((prev) => ({ ...prev, X: e.target.value }))}
                  className="border-2 border-blue-300 focus:border-blue-500 text-lg"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="playerO" className="text-lg font-semibold text-pink-600">
                  Player O Name
                </Label>
                <Input
                  id="playerO"
                  placeholder="Enter name for O"
                  value={playerNames.O}
                  onChange={(e) => setPlayerNames((prev) => ({ ...prev, O: e.target.value }))}
                  className="border-2 border-pink-300 focus:border-pink-500 text-lg"
                />
              </div>
            </div>
            <Button
              onClick={startGame}
              disabled={!playerNames.X.trim() || !playerNames.O.trim()}
              className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-3 text-lg shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              🚀 Start Game
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        <Card className="shadow-2xl border-0">
          <CardHeader className="text-center bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-t-lg">
            <CardTitle className="text-3xl font-bold">🎮 Tic Tac Toe</CardTitle>
            <Button
              variant="ghost"
              onClick={backToSetup}
              className="text-blue-100 hover:text-white hover:bg-white/20 mt-2"
              size="sm"
            >
              ← Change Names
            </Button>
          </CardHeader>
          <CardContent className="space-y-6 p-6">
            {/* Game Status */}
            <div className="text-center">
              {winner ? (
                <div className="space-y-4">
                  <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white p-4 rounded-xl shadow-lg">
                    <p className="text-2xl font-bold animate-bounce">
                      {winner === "tie" ? "🤝 It's a tie!" : `🎉 ${playerNames[winner]} wins!`}
                    </p>
                  </div>
                  <Button
                    onClick={resetGame}
                    className="w-full bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-bold py-3 shadow-lg transform hover:scale-105 transition-all duration-200"
                  >
                    🔄 Play Again
                  </Button>
                </div>
              ) : (
                <div className="bg-gradient-to-r from-slate-100 to-slate-200 p-4 rounded-xl shadow-inner">
                  <p className="text-xl font-semibold">
                    Current Turn:{" "}
                    <span className={`font-bold text-2xl ${currentPlayer === "X" ? "text-blue-600" : "text-pink-600"}`}>
                      {playerNames[currentPlayer]} ({currentPlayer})
                    </span>
                  </p>
                </div>
              )}
            </div>

            {/* Game Board */}
            <div className="grid grid-cols-3 gap-3 mx-auto w-fit p-4 bg-gradient-to-br from-slate-200 to-slate-300 rounded-2xl shadow-inner">
              {board.map((cell, index) => (
                <button
                  key={index}
                  onClick={() => handleCellClick(index)}
                  className={getCellClassName(index)}
                  disabled={!!cell || !!winner}
                >
                  {cell}
                </button>
              ))}
            </div>

            {/* Scoreboard */}
            <Card className="bg-gradient-to-r from-slate-50 to-slate-100 border-2 border-slate-200">
              <CardHeader>
                <CardTitle className="text-xl text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  🏆 Scoreboard
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="bg-gradient-to-br from-blue-100 to-blue-200 p-3 rounded-xl">
                    <p className="text-sm font-semibold text-blue-800">{playerNames.X}</p>
                    <p className="text-3xl font-bold text-blue-600">{scores.X}</p>
                  </div>
                  <div className="bg-gradient-to-br from-gray-100 to-gray-200 p-3 rounded-xl">
                    <p className="text-sm font-semibold text-gray-800">Ties</p>
                    <p className="text-3xl font-bold text-gray-600">{scores.ties}</p>
                  </div>
                  <div className="bg-gradient-to-br from-pink-100 to-pink-200 p-3 rounded-xl">
                    <p className="text-sm font-semibold text-pink-800">{playerNames.O}</p>
                    <p className="text-3xl font-bold text-pink-600">{scores.O}</p>
                  </div>
                </div>
                <Button
                  variant="outline"
                  onClick={resetScores}
                  className="w-full mt-4 border-2 border-slate-300 hover:bg-slate-100 font-semibold bg-transparent"
                  size="sm"
                >
                  🔄 Reset Scores
                </Button>
              </CardContent>
            </Card>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
