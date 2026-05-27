import gsap from 'gsap'

export default class CircularMenu {
  constructor({ container, vrIntegration, onAudioToggle, onWalkMode, onFullscreen, onCancelGame }) {
    this.container = container
    this.vrIntegration = vrIntegration
    this.isOpen = false
    this.actionButtons = []

    // Asegurar que las tipografías de Google Fonts estén disponibles
    if (!document.getElementById('futuristic-fonts')) {
      const link = document.createElement('link')
      link.id = 'futuristic-fonts'
      link.rel = 'stylesheet'
      link.href = 'https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Rajdhani:wght@500;700&display=swap'
      document.head.appendChild(link)
    }

    // Estilo base de los botones (Estructura Cyber-Asimétrica Rombo/Cuadrada)
    const baseStyle = `
      position: fixed;
      width: 62px;
      height: 62px;
      border-radius: 16px 0px 16px 0px;
      background: rgba(8, 15, 28, 0.7);
      color: #00fff7;
      font-size: 24px;
      border: 1px solid rgba(0, 255, 247, 0.35);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 0 15px rgba(0, 255, 247, 0.2), inset 0 0 5px rgba(0, 255, 247, 0.05);
      backdrop-filter: blur(8px);
      z-index: 9999;
      transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
    `

    const hoverStyle = `
      background: linear-gradient(135deg, #00fff7 0%, #a020f0 100%) !important;
      color: #000 !important;
      border-color: transparent !important;
      border-radius: 0px 16px 0px 16px !important;
      box-shadow: 0 0 22px rgba(0, 255, 247, 0.6), 0 0 40px rgba(160, 32, 240, 0.35) !important;
      transform: scale(1.1) rotate(5deg) !important;
    `

    // Botón flotante principal ⚙️
    this.toggleButton = document.createElement('button')
    this.toggleButton.innerText = '⚙️'
    this.toggleButton.title = 'Mostrar menú'
    this.toggleButton.setAttribute('aria-label', 'Mostrar menú')
    this.toggleButton.style.cssText = baseStyle + 'top: 90px; right: 20px;'
    
    this.toggleButton.addEventListener('mouseenter', () => {
      this.toggleButton.style.cssText += hoverStyle
    })
    this.toggleButton.addEventListener('mouseleave', () => {
      this.toggleButton.style.cssText = baseStyle + 'top: 90px; right: 20px;'
      if (this.isOpen) {
        this.toggleButton.style.borderRadius = '0px 16px 0px 16px'
        this.toggleButton.style.boxShadow = '0 0 20px rgba(160, 32, 240, 0.5)'
        this.toggleButton.style.borderColor = 'rgba(160, 32, 240, 0.5)'
        this.toggleButton.style.color = '#a020f0'
      }
    })

    container.appendChild(this.toggleButton)
    // Ocultar inicialmente
    this.toggleButton.style.display = 'none'
    this.toggleButton.addEventListener('click', () => this.toggleMenu())

    // Lista de botones de acción
    const actions = [
      { icon: '🔊', title: 'Audio', onClick: onAudioToggle },
      { icon: '🚶', title: 'Modo Caminata', onClick: onWalkMode },
      { icon: '🖥️', title: 'Pantalla Completa', onClick: onFullscreen },
      { icon: '🥽', title: 'Modo VR', onClick: () => this.vrIntegration.toggleVR() },
      { icon: '♿', title: 'Accesibilidad', onClick: () => this.showAccessibilityModal() },
      { icon: '👨‍💻', title: 'Acerca de', onClick: () => this.showAboutModal() },
      { icon: '❌', title: 'Cancelar Juego', onClick: onCancelGame }
    ]

    actions.forEach((action, index) => {
      const btn = document.createElement('button')
      btn.innerText = action.icon
      btn.title = action.title
      btn.setAttribute('aria-label', action.title)

      Object.assign(btn.style, {
        position: 'fixed',
        width: '62px',
        height: '62px',
        borderRadius: '16px 0px 16px 0px',
        background: 'rgba(8, 15, 28, 0.7)',
        color: '#00fff7',
        fontSize: '24px',
        border: '1px solid rgba(0, 255, 247, 0.35)',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 0 15px rgba(0, 255, 247, 0.15)',
        backdropFilter: 'blur(8px)',
        zIndex: 9999,
        top: `${165 + index * 70}px`,
        right: '20px',
        opacity: '0',
        pointerEvents: 'none',
        transition: 'all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)'
      })

      btn.addEventListener('click', () => {
        action.onClick()
        this.toggleMenu()
      })

      btn.addEventListener('mouseenter', () => {
        btn.style.background = 'linear-gradient(135deg, #00fff7 0%, #a020f0 100%)'
        btn.style.color = '#000'
        btn.style.borderColor = 'transparent'
        btn.style.borderRadius = '0px 16px 0px 16px'
        btn.style.boxShadow = '0 0 20px rgba(0, 255, 247, 0.6), 0 0 35px rgba(160, 32, 240, 0.3)'
        btn.style.transform = 'scale(1.1) rotate(5deg)'
      })
      btn.addEventListener('mouseleave', () => {
        btn.style.background = 'rgba(8, 15, 28, 0.7)'
        btn.style.color = '#00fff7'
        btn.style.borderColor = 'rgba(0, 255, 247, 0.35)'
        btn.style.borderRadius = '16px 0px 16px 0px'
        btn.style.boxShadow = '0 0 15px rgba(0, 255, 247, 0.15)'
        btn.style.transform = 'scale(1) rotate(0deg)'
      })

      this.container.appendChild(btn)
      this.actionButtons.push(btn)
    })

    // HUD Dashboard Bar (Cockpit unificado asimétrico)
    this.hudContainer = document.createElement('div')
    this.hudContainer.id = 'hud-container'
    Object.assign(this.hudContainer.style, {
      position: 'fixed',
      top: '16px',
      right: '20px',
      display: 'flex',
      alignItems: 'center',
      background: 'rgba(8, 15, 28, 0.65)',
      border: '1px solid rgba(0, 255, 247, 0.35)',
      borderRadius: '24px 0px 24px 0px', // Corte diagonal futurista
      boxShadow: '0 0 25px rgba(0, 255, 247, 0.2), inset 0 0 15px rgba(0, 255, 247, 0.05)',
      backdropFilter: 'blur(12px)',
      padding: '4px 10px',
      zIndex: 9999,
      fontFamily: '"Orbitron", sans-serif',
      pointerEvents: 'none'
    })
    document.body.appendChild(this.hudContainer)

    // HUD: Tiempo
    this.timer = document.createElement('div')
    this.timer.id = 'hud-timer'
    this.timer.innerText = '⏱ 0s'
    Object.assign(this.timer.style, {
      fontSize: '16px',
      fontWeight: 'bold',
      color: '#00fff7',
      padding: '10px 18px',
      borderRight: '1px solid rgba(0, 255, 247, 0.25)',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      letterSpacing: '1px'
    })
    this.hudContainer.appendChild(this.timer)

    // HUD: Jugadores
    this.playersLabel = document.createElement('div')
    this.playersLabel.id = 'hud-players'
    this.playersLabel.innerText = '👥 1'
    Object.assign(this.playersLabel.style, {
      fontSize: '16px',
      fontWeight: 'bold',
      color: '#00fff7',
      padding: '10px 18px',
      borderRight: '1px solid rgba(0, 255, 247, 0.25)',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      letterSpacing: '1px'
    })
    this.hudContainer.appendChild(this.playersLabel)

    // HUD: Puntos
    this.status = document.createElement('div')
    this.status.id = 'hud-points'
    this.status.innerText = '🪙 0'
    Object.assign(this.status.style, {
      fontSize: '16px',
      fontWeight: 'bold',
      color: '#00fff7',
      padding: '10px 18px',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      letterSpacing: '1px'
    })
    this.hudContainer.appendChild(this.status)
  }

  showAccessibilityModal() {
    if (window.experience?.accessibility) {
      window.experience.accessibility.showSettingsModal()
    } else {
      console.warn('⚠️ AccessibilityManager no cargado todavía en window.experience.')
    }
  }

  // Mostrar modal acerca de futurista asimétrico
  showAboutModal() {
    if (this.aboutContainer) return // evita duplicados

    this.aboutContainer = document.createElement('div')
    Object.assign(this.aboutContainer.style, {
      position: 'fixed',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      background: 'rgba(8, 15, 28, 0.9)',
      border: '1px solid rgba(0, 255, 247, 0.35)',
      boxShadow: '0 0 30px rgba(0, 255, 247, 0.25), inset 0 0 15px rgba(0, 255, 247, 0.05)',
      backdropFilter: 'blur(16px)',
      padding: '36px 30px 30px',
      borderRadius: '28px 0px 28px 0px', // Corte asimétrico diagonal
      color: '#e2f1ff',
      zIndex: 10000,
      textAlign: 'center',
      fontFamily: '"Rajdhani", sans-serif',
      letterSpacing: '1px',
      maxWidth: '320px',
      animation: 'fadeIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
    })

    this.aboutContainer.innerHTML = `
          <div style="font-family: 'Orbitron', sans-serif; font-size: 10px; font-weight: 700; color: #a020f0; text-shadow: 0 0 5px rgba(160, 32, 240, 0.5); position: absolute; top: 12px; left: 20px; letter-spacing: 2px;">
            [ DEV_DATA ]
          </div>
          <h2 style="font-family: 'Orbitron', sans-serif; color: #00fff7; font-size: 20px; text-transform: uppercase; margin-top: 10px; margin-bottom: 15px; letter-spacing: 1px; text-shadow: 0 0 8px rgba(0,255,247,0.4)">👨‍💻 Desarrollador</h2>
          <p style="margin: 0; font-size: 18px; font-weight: 700;">Gustavo Sánchez Rodríguez</p>
          <p style="margin: 4px 0 0; font-size: 14px; color: #8ab4f8; font-weight: 600;">Universidad Cooperativa de Colombia</p>
          <p style="margin: 14px 0 0; font-size: 13px; color: #bbb;">Proyecto interactivo educativo con Three.js</p>
          <p style="margin: 6px 0 0; font-size: 13px; color: #00fff7;">guswillsan@gmail.com</p>
          <button style="
            margin-top: 20px;
            padding: 10px 20px;
            font-family: 'Orbitron', sans-serif;
            font-size: 12px;
            font-weight: 700;
            background: linear-gradient(135deg, rgba(0, 255, 247, 0.15) 0%, rgba(160, 32, 240, 0.15) 100%);
            color: #00fff7;
            border: 1px solid rgba(0, 255, 247, 0.5);
            border-radius: 12px 0px 12px 0px;
            cursor: pointer;
            text-transform: uppercase;
            letter-spacing: 1px;
            transition: all 0.3s ease;
          ">Cerrar</button>
        `

    const closeBtn = this.aboutContainer.querySelector('button')
    closeBtn.onclick = () => {
      this.aboutContainer.remove()
      this.aboutContainer = null
    }

    closeBtn.addEventListener('mouseenter', () => {
      closeBtn.style.background = 'linear-gradient(135deg, #00fff7 0%, #a020f0 100%)'
      closeBtn.style.color = '#000'
      closeBtn.style.borderColor = 'transparent'
      closeBtn.style.borderRadius = '0px 12px 0px 12px'
      closeBtn.style.boxShadow = '0 0 15px rgba(0, 255, 247, 0.4)'
    })
    closeBtn.addEventListener('mouseleave', () => {
      closeBtn.style.background = 'linear-gradient(135deg, rgba(0, 255, 247, 0.15) 0%, rgba(160, 32, 240, 0.15) 100%)'
      closeBtn.style.color = '#00fff7'
      closeBtn.style.borderColor = 'rgba(0, 255, 247, 0.5)'
      closeBtn.style.borderRadius = '12px 0px 12px 0px'
      closeBtn.style.boxShadow = 'none'
    })

    document.body.appendChild(this.aboutContainer)
  }

  toggleMenu() {
    this.isOpen = !this.isOpen

    // Cambiar aspecto del botón principal según estado
    if (this.isOpen) {
      this.toggleButton.style.borderRadius = '0px 16px 0px 16px'
      this.toggleButton.style.boxShadow = '0 0 20px rgba(160, 32, 240, 0.5)'
      this.toggleButton.style.borderColor = 'rgba(160, 32, 240, 0.5)'
      this.toggleButton.style.color = '#a020f0'
    } else {
      this.toggleButton.style.borderRadius = '16px 0px 16px 0px'
      this.toggleButton.style.boxShadow = '0 0 15px rgba(0, 255, 247, 0.2)'
      this.toggleButton.style.borderColor = 'rgba(0, 255, 247, 0.35)'
      this.toggleButton.style.color = '#00fff7'
    }

    this.actionButtons.forEach((btn, index) => {
      const delay = index * 0.04
      if (this.isOpen) {
        gsap.to(btn, {
          opacity: 1,
          y: 0,
          pointerEvents: 'auto',
          delay,
          duration: 0.3,
          ease: 'power2.out'
        })
      } else {
        gsap.to(btn, {
          opacity: 0,
          y: -10,
          pointerEvents: 'none',
          delay,
          duration: 0.2,
          ease: 'power2.in'
        })
      }
    })
  }

  setStatus(text) {
    if (this.status) this.status.innerText = text
  }

  setTimer(seconds) {
    if (this.timer) this.timer.innerText = `⏱ ${seconds}s`
  }

  // Contador jugadores
  setPlayerCount(count) {
    if (this.playersLabel) {
      this.playersLabel.innerText = `👥 ${count}`
    }
  }

  destroy() {
    this.toggleButton?.remove()
    this.actionButtons?.forEach(btn => btn.remove())
    this.hudContainer?.remove()
    this.aboutContainer?.remove()
  }
}
