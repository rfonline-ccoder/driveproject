import { CustomEvent } from './custom.event'
import { hudBar } from './hudBar'
import { FIGHT_PREPARE_TIME_IN_MIN } from '../../shared/fightClub'
import { TextTimerBar } from './bars/classes/TextTimerBar'

let timer: TextTimerBar

CustomEvent.registerServer('fightClub:startPreparation', (enemyName: string) => {
    timer?.destroy()
    timer = hudBar.timer(`Подготовка к бою против ${enemyName}`, FIGHT_PREPARE_TIME_IN_MIN * 60)
})

CustomEvent.registerServer('fightClub:stopPreparation', () => {
    timer.destroy()
})

export let isFightingInFightClub: boolean = false
CustomEvent.registerServer('fightClub:startFight', () => {
    isFightingInFightClub = true
})

CustomEvent.registerServer('fightClub:stopFight', () => {
    isFightingInFightClub = false
})