export default class AccessibilityManager {
  constructor(experience) {
    this.experience = experience

    // Cargar estado inicial desde localStorage
    this.active = localStorage.getItem('accessibility_active') === 'true'
    this.language = localStorage.getItem('accessibility_language') || 'es'

    // Asegurar que las voces del sistema estén cargadas
    this.voices = []
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      this.voices = window.speechSynthesis.getVoices()
      window.speechSynthesis.onvoiceschanged = () => {
        this.voices = window.speechSynthesis.getVoices()
      }
    }

    // Modal de configuración (inicialmente nulo)
    this.modalElement = null

    console.log(`♿ AccessibilityManager cargado. Activo: ${this.active}, Idioma: ${this.language}`)
  }

  // Activa o desactiva la accesibilidad
  setActive(value) {
    this.active = !!value
    localStorage.setItem('accessibility_active', this.active)

    if (this.active) {
      this.speak(this.language === 'es' ? 'Narrador de voz activado.' : 'Screen reader enabled.', { interrupt: true })
    } else {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel()
      }
    }
  }

  // Cambia el idioma
  setLanguage(lang) {
    this.language = lang
    localStorage.setItem('accessibility_language', this.language)
    
    if (this.language === 'es') {
      this.speak('Idioma cambiado a español.', { interrupt: true })
    } else {
      this.speak('Language changed to English.', { interrupt: true })
    }
  }

  // Reproduce un texto mediante la API de síntesis de voz
  speak(text, options = {}) {
    if (!this.active) return
    if (!('speechSynthesis' in window)) {
      console.warn('⚠️ Síntesis de voz no soportada en este navegador.')
      return
    }

    const interrupt = options.interrupt !== false // Interrumpe por defecto

    if (interrupt) {
      window.speechSynthesis.cancel()
    }

    const utterance = new SpeechSynthesisUtterance(text)
    
    // Configurar velocidad (ligeramente ágil)
    utterance.rate = options.rate || 1.15
    utterance.pitch = options.pitch || 1.0

    // Buscar una voz adecuada para el idioma
    if (this.voices.length > 0) {
      let targetVoice = null
      
      if (this.language === 'es') {
        // Buscar voz en español
        targetVoice = this.voices.find(v => v.lang.startsWith('es-') || v.lang.startsWith('es_'))
      } else {
        // Buscar voz en inglés
        targetVoice = this.voices.find(v => v.lang.startsWith('en-') || v.lang.startsWith('en_'))
      }

      if (targetVoice) {
        utterance.voice = targetVoice
      }
    }

    window.speechSynthesis.speak(utterance)
  }

  // Muestra el modal futurista asimétrico de configuración
  showSettingsModal() {
    if (this.modalElement) return // Evitar duplicados

    this.modalElement = document.createElement('div')
    Object.assign(this.modalElement.style, {
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      background: 'rgba(3, 5, 10, 0.75)',
      backdropFilter: 'blur(12px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 10001,
      fontFamily: '"Rajdhani", sans-serif',
      letterSpacing: '1px',
      color: '#e2f1ff'
    })

    const panel = document.createElement('div')
    Object.assign(panel.style, {
      background: 'rgba(8, 15, 28, 0.9)',
      border: '1px solid rgba(0, 255, 247, 0.35)',
      boxShadow: '0 0 35px rgba(0, 255, 247, 0.25), inset 0 0 15px rgba(0, 255, 247, 0.05)',
      borderRadius: '28px 0px 28px 0px', // Estructura asimétrica
      padding: '40px 30px 30px',
      width: '90%',
      maxWidth: '360px',
      textAlign: 'center',
      position: 'relative',
      animation: 'fadeIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
    })

    panel.innerHTML = `
      <div style="font-family: 'Orbitron', sans-serif; font-size: 9px; font-weight: 700; color: #a020f0; text-shadow: 0 0 5px rgba(160, 32, 240, 0.5); position: absolute; top: 12px; left: 24px; letter-spacing: 2px;">
        [ ACCESSIBILITY ENGINE ]
      </div>
      <h2 style="font-family: 'Orbitron', sans-serif; font-size: 18px; color: #00fff7; margin-top: 10px; margin-bottom: 24px; text-transform: uppercase; letter-spacing: 1px; text-shadow: 0 0 10px rgba(0,255,247,0.3)">
        ♿ ACCESIBILIDAD POR VOZ
      </h2>
      
      <!-- Fila Narrador -->
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; border-bottom: 1px solid rgba(0, 255, 247, 0.1); padding-bottom: 12px;">
        <span style="font-size: 16px; font-weight: 700; text-transform: uppercase; color: #8ab4f8;">Narrador de Voz</span>
        <button id="narrator-toggle" style="
          padding: 8px 16px;
          font-family: 'Orbitron', sans-serif;
          font-weight: 700;
          font-size: 12px;
          border: 1px solid ${this.active ? '#00fff7' : 'rgba(255, 255, 255, 0.3)'};
          background: ${this.active ? 'rgba(0, 255, 247, 0.15)' : 'rgba(255, 255, 255, 0.05)'};
          color: ${this.active ? '#00fff7' : '#fff'};
          border-radius: 8px 0px 8px 0px;
          cursor: pointer;
          transition: all 0.3s ease;
        ">${this.active ? 'ENCENDIDO' : 'APAGADO'}</button>
      </div>

      <!-- Fila Idioma -->
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; border-bottom: 1px solid rgba(0, 255, 247, 0.1); padding-bottom: 12px;">
        <span style="font-size: 16px; font-weight: 700; text-transform: uppercase; color: #8ab4f8;">Idioma / Voice</span>
        <div style="display: flex; gap: 8px;">
          <button id="lang-es" style="
            padding: 6px 12px;
            font-family: 'Orbitron', sans-serif;
            font-weight: 700;
            font-size: 11px;
            border: 1px solid ${this.language === 'es' ? '#00fff7' : 'rgba(255, 255, 255, 0.2)'};
            background: ${this.language === 'es' ? 'rgba(0, 255, 247, 0.15)' : 'rgba(255, 255, 255, 0.03)'};
            color: ${this.language === 'es' ? '#00fff7' : '#8ea4c0'};
            border-radius: 6px 0px 6px 0px;
            cursor: pointer;
            transition: all 0.3s ease;
          ">ESP</button>
          <button id="lang-en" style="
            padding: 6px 12px;
            font-family: 'Orbitron', sans-serif;
            font-weight: 700;
            font-size: 11px;
            border: 1px solid ${this.language === 'en' ? '#00fff7' : 'rgba(255, 255, 255, 0.2)'};
            background: ${this.language === 'en' ? 'rgba(0, 255, 247, 0.15)' : 'rgba(255, 255, 255, 0.03)'};
            color: ${this.language === 'en' ? '#00fff7' : '#8ea4c0'};
            border-radius: 6px 0px 6px 0px;
            cursor: pointer;
            transition: all 0.3s ease;
          ">ENG</button>
        </div>
      </div>

      <button id="close-accessibility" style="
        padding: 10px 24px;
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
        width: 100%;
      ">Listo / Close</button>
    `

    this.modalElement.appendChild(panel)
    document.body.appendChild(this.modalElement)

    // Configurar controladores de eventos
    const toggleBtn = panel.querySelector('#narrator-toggle')
    toggleBtn.onclick = () => {
      this.setActive(!this.active)
      toggleBtn.innerText = this.active ? 'ENCENDIDO' : 'APAGADO'
      Object.assign(toggleBtn.style, {
        border: `1px solid ${this.active ? '#00fff7' : 'rgba(255, 255, 255, 0.3)'}`,
        background: this.active ? 'rgba(0, 255, 247, 0.15)' : 'rgba(255, 255, 255, 0.05)',
        color: this.active ? '#00fff7' : '#fff'
      })
    }

    const esBtn = panel.querySelector('#lang-es')
    const enBtn = panel.querySelector('#lang-en')

    esBtn.onclick = () => {
      this.setLanguage('es')
      this._updateLangButtons(esBtn, enBtn)
    }

    enBtn.onclick = () => {
      this.setLanguage('en')
      this._updateLangButtons(esBtn, enBtn)
    }

    const closeBtn = panel.querySelector('#close-accessibility')
    closeBtn.onclick = () => {
      this.modalElement.remove()
      this.modalElement = null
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
  }

  _updateLangButtons(esBtn, enBtn) {
    Object.assign(esBtn.style, {
      border: `1px solid ${this.language === 'es' ? '#00fff7' : 'rgba(255, 255, 255, 0.2)'}`,
      background: this.language === 'es' ? 'rgba(0, 255, 247, 0.15)' : 'rgba(255, 255, 255, 0.03)',
      color: this.language === 'es' ? '#00fff7' : '#8ea4c0'
    })
    Object.assign(enBtn.style, {
      border: `1px solid ${this.language === 'en' ? '#00fff7' : 'rgba(255, 255, 255, 0.2)'}`,
      background: this.language === 'en' ? 'rgba(0, 255, 247, 0.15)' : 'rgba(255, 255, 255, 0.03)',
      color: this.language === 'en' ? '#00fff7' : '#8ea4c0'
    })
  }
}
