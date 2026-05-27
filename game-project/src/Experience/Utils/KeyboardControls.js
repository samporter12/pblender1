// Experience/Utils/KeyboardControls.js
import EventEmitter from './EventEmitter.js'

export default class KeyboardControls extends EventEmitter {
    constructor() {
        super()

        this.keys = {
            up: false,
            down: false,
            left: false,
            right: false,
            space: false,
            shift: false
        }

        this.setListeners()
    }

    setListeners() {
        window.addEventListener('keydown', (event) => {
            const prev = { ...this.keys }

            let isUp = event.key === 'ArrowUp' || event.key.toLowerCase() === 'w'
            let isDown = event.key === 'ArrowDown' || event.key.toLowerCase() === 's'
            let isLeft = event.key === 'ArrowLeft' || event.key.toLowerCase() === 'a'
            let isRight = event.key === 'ArrowRight' || event.key.toLowerCase() === 'd'
            let isSpace = event.code === 'Space'
            let isShift = event.code === 'ShiftLeft' || event.code === 'ShiftRight'

            if (isUp) this.keys.up = true
            if (isDown) this.keys.down = true
            if (isLeft) this.keys.left = true
            if (isRight) this.keys.right = true
            if (isSpace) this.keys.space = true
            if (isShift) this.keys.shift = true

            // Accesibilidad: sólo anunciar si el estado cambia de false a true
            if (window.experience?.accessibility?.active) {
                let text = ""
                const isEs = window.experience.accessibility.language === 'es'
                
                if (isUp && !prev.up) text = isEs ? "W, avanzar" : "W, forward"
                else if (isDown && !prev.down) text = isEs ? "S, retroceder" : "S, backward"
                else if (isLeft && !prev.left) text = isEs ? "A, girar a la izquierda" : "A, turn left"
                else if (isRight && !prev.right) text = isEs ? "D, girar a la derecha" : "D, turn right"
                else if (isSpace && !prev.space) text = isEs ? "Espacio, saltar" : "Space, jump"
                else if (isShift && !prev.shift) text = isEs ? "Shift, correr" : "Shift, sprint"

                if (text) {
                    window.experience.accessibility.speak(text, { interrupt: true })
                }
            }

            this.trigger('change', this.keys)
        })

        window.addEventListener('keyup', (event) => {
            if (event.key === 'ArrowUp' || event.key.toLowerCase() === 'w') this.keys.up = false
            if (event.key === 'ArrowDown' || event.key.toLowerCase() === 's') this.keys.down = false
            if (event.key === 'ArrowLeft' || event.key.toLowerCase() === 'a') this.keys.left = false
            if (event.key === 'ArrowRight' || event.key.toLowerCase() === 'd') this.keys.right = false
            if (event.code === 'Space') this.keys.space = false
            if (event.code === 'ShiftLeft' || event.code === 'ShiftRight') this.keys.shift = false
            this.trigger('change', this.keys)
        })
    }

    getState() {
        return this.keys
    }
}
