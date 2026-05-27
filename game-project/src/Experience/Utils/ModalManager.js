// src/Utils/ModalManager.js
export default class ModalManager {
  constructor({ container = document.body } = {}) {
    this.container = container
    this._createModal()
  }

  _createModal() {
    // Asegurar que las tipografías de Google Fonts estén disponibles
    if (!document.getElementById('futuristic-fonts')) {
      const link = document.createElement('link')
      link.id = 'futuristic-fonts'
      link.rel = 'stylesheet'
      link.href = 'https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Rajdhani:wght@500;700&display=swap'
      document.head.appendChild(link)
    }

    // Overlay
    this.overlay = document.createElement('div')
    Object.assign(this.overlay.style, {
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      background: 'rgba(3, 5, 10, 0.75)',
      backdropFilter: 'blur(10px)',
      display: 'none',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 10000,
      transition: 'all 0.3s ease'
    })
    this.container.appendChild(this.overlay)

    // Modal box (Diseño Asimétrico Cyberpunk Diamante)
    this.box = document.createElement('div')
    Object.assign(this.box.style, {
      background: 'rgba(8, 15, 28, 0.85)',
      color: '#e2f1ff',
      padding: '40px 32px 32px',
      borderRadius: '28px 0px 28px 0px', // Corte asimétrico
      border: '1px solid rgba(0, 255, 247, 0.35)',
      boxShadow: '0 0 35px rgba(0, 255, 247, 0.25), inset 0 0 15px rgba(0, 255, 247, 0.05)',
      backdropFilter: 'blur(20px)',
      width: '90%',
      maxWidth: '360px',
      textAlign: 'center',
      position: 'relative',
      fontFamily: '"Rajdhani", sans-serif',
      letterSpacing: '1px',
      animation: 'fadeIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
    })
    this.overlay.appendChild(this.box)

    // Etiqueta decorativa holográfica
    this.techTag = document.createElement('div')
    this.techTag.innerText = '[ SYSTEM TELEMETRY ]'
    Object.assign(this.techTag.style, {
      fontFamily: '"Orbitron", sans-serif',
      fontSize: '9px',
      fontWeight: '700',
      color: '#a020f0',
      textShadow: '0 0 5px rgba(160, 32, 240, 0.5)',
      position: 'absolute',
      top: '12px',
      left: '24px',
      letterSpacing: '2px',
      pointerEvents: 'none'
    })
    this.box.appendChild(this.techTag)

    // Agregar estilo CSS para animación de aparición
    const styleSheet = document.createElement("style")
    styleSheet.innerText = `
      @keyframes fadeIn {
        from { opacity: 0; transform: scale(0.9) translateY(20px); }
        to { opacity: 1; transform: scale(1) translateY(0); }
      }
    `
    document.head.appendChild(styleSheet)

    // Icon
    this.icon = document.createElement('div')
    Object.assign(this.icon.style, {
      fontSize: '48px',
      marginBottom: '16px',
      filter: 'drop-shadow(0 0 10px rgba(0, 255, 247, 0.4))'
    })
    this.box.appendChild(this.icon)

    // Message text
    this.text = document.createElement('div')
    Object.assign(this.text.style, {
      fontSize: '18px',
      fontWeight: '600',
      marginBottom: '24px',
      whiteSpace: 'pre-line',
      lineHeight: '1.4',
      textShadow: '0 0 5px rgba(226, 241, 255, 0.2)'
    })
    this.box.appendChild(this.text)

    // Dynamic buttons container
    this.buttonsContainer = document.createElement('div')
    Object.assign(this.buttonsContainer.style, {
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
      marginBottom: '12px'
    })
    this.box.appendChild(this.buttonsContainer)

    // Close button
    this.closeBtn = document.createElement('button')
    this.closeBtn.innerText = 'Cerrar'
    this._styleButton(this.closeBtn)
    this.closeBtn.onclick = () => this.hide()
    this.box.appendChild(this.closeBtn)
  }

  _styleButton(button) {
    Object.assign(button.style, {
      padding: '12px 20px',
      border: '1px solid rgba(0, 255, 247, 0.5)',
      borderRadius: '12px 0px 12px 0px', // Corte asimétrico
      background: 'linear-gradient(135deg, rgba(0, 255, 247, 0.15) 0%, rgba(160, 32, 240, 0.15) 100%)',
      color: '#00fff7',
      fontFamily: '"Orbitron", sans-serif',
      fontSize: '13px',
      fontWeight: '700',
      letterSpacing: '2px',
      textTransform: 'uppercase',
      cursor: 'pointer',
      transition: 'all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)',
      outline: 'none',
      boxShadow: '0 0 10px rgba(0, 255, 247, 0.15)',
      backdropFilter: 'blur(4px)'
    })

    button.addEventListener('mouseenter', () => {
      button.style.background = 'linear-gradient(135deg, #00fff7 0%, #a020f0 100%)'
      button.style.color = '#000'
      button.style.borderColor = 'transparent'
      button.style.borderRadius = '0px 12px 0px 12px' // Invertir esquinas
      button.style.boxShadow = '0 0 15px rgba(0, 255, 247, 0.5), 0 0 30px rgba(160, 32, 240, 0.2)'
      button.style.transform = 'translateY(-2px)'
    })

    button.addEventListener('mouseleave', () => {
      button.style.background = 'linear-gradient(135deg, rgba(0, 255, 247, 0.15) 0%, rgba(160, 32, 240, 0.15) 100%)'
      button.style.color = '#00fff7'
      button.style.borderColor = 'rgba(0, 255, 247, 0.5)'
      button.style.borderRadius = '12px 0px 12px 0px'
      button.style.boxShadow = '0 0 10px rgba(0, 255, 247, 0.15)'
      button.style.transform = 'translateY(0)'
    })
  }

  show({ icon = 'ℹ️', message = '', buttons = [] } = {}) {
    this.icon.innerText = icon
    this.text.innerText = message
    this.overlay.style.display = 'flex'

    // Actualizar etiqueta del sistema según contexto
    if (icon === '💀' || icon === '🏁') {
      this.techTag.innerText = '[ CORE PROCESSOR TERMINATED ]'
      this.techTag.style.color = '#ff3333'
      this.techTag.style.textShadow = '0 0 5px rgba(255, 51, 51, 0.5)'
    } else if (icon === '🚀') {
      this.techTag.innerText = '[ INITIALIZING SYSTEM ]'
      this.techTag.style.color = '#00fff7'
      this.techTag.style.textShadow = '0 0 5px rgba(0, 255, 247, 0.5)'
    } else {
      this.techTag.innerText = '[ SYSTEM TELEMETRY ]'
      this.techTag.style.color = '#a020f0'
      this.techTag.style.textShadow = '0 0 5px rgba(160, 32, 240, 0.5)'
    }

    // Limpiar botones anteriores
    this.buttonsContainer.innerHTML = ''

    // Agregar botones personalizados si se proporcionan
    if (Array.isArray(buttons) && buttons.length > 0) {
      buttons.forEach(btn => {
        const button = document.createElement('button')
        button.innerText = btn.text || 'Aceptar'
        this._styleButton(button)
        button.onclick = () => {
          btn.onClick?.()
          this.hide()
        }
        this.buttonsContainer.appendChild(button)
      })
      this.closeBtn.style.display = 'none'
    } else {
      this.closeBtn.style.display = 'inline-block'
    }
  }

  hide() {
    this.overlay.style.display = 'none'
  }
}
