const tapPlaceComponent = {

  init() {

    // ELEMENTS
    const ground = document.getElementById('ground')
    const tapHint = document.getElementById('tapHint')
    const playBtn = document.getElementById('play')
    const startBtn = document.getElementById('startBtn')
    const startScreen = document.getElementById('startScreen')

    this.model = document.getElementById('model')

    // VARIABLES
    let placed = false
    let animationPlayed = false

    // HIDE TAP TEXT
    tapHint.style.display = 'none'

    // HIDE PLAY BUTTON
    playBtn.style.display = 'none'

    // START BUTTON
    startBtn.addEventListener('click', () => {

      startScreen.style.display = 'none'

      tapHint.style.display = 'block'
    })

    // MODEL LOADED
    this.model.addEventListener('model-loaded', () => {

      console.log('Model Loaded')

      const mesh = this.model.getObject3D('mesh')

      if (!mesh) {
        console.log('No mesh found')
        return
      }

      if (!mesh.animations || mesh.animations.length === 0) {
        console.log('No animations found')
        return
      }

      const clip = mesh.animations[0]

      console.log('Animation Found:', clip.name)

      // PREPARE ANIMATION
      this.model.setAttribute(
        'animation-mixer',
        `
        clip:${clip.name};
        loop:once;
        clampWhenFinished:true;
        timeScale:0;
        `
      )
    })

    // TAP TO PLACE
    ground.addEventListener('click', (event) => {

      if (placed) return

      const intersection = event.detail.intersection

      if (!intersection) return

      const point = intersection.point

      if (!point) return

      // PLACE MODEL
      this.model.setAttribute(
        'position',
        `${point.x} ${point.y} ${point.z}`
      )

      // SHOW MODEL
      this.model.setAttribute('visible', true)

      // HIDE TAP TEXT
      tapHint.style.display = 'none'

      // SHOW PLAY BUTTON
      playBtn.style.display = 'block'

      // ENABLE SCALE
      this.model.setAttribute(
        'xrextras-pinch-scale',
        'min:0.5; max:5'
      )

      // ENABLE ROTATE
      this.model.setAttribute(
        'xrextras-one-finger-rotate',
        'factor:8'
      )

      placed = true

      console.log('Model Placed')
    })

    // PLAY ANIMATION
    playBtn.addEventListener('click', () => {

      if (!placed) return

      if (animationPlayed) return

      animationPlayed = true

      playBtn.style.opacity = '0.5'
      playBtn.style.pointerEvents = 'none'

      const mixerComp =
        this.model.components['animation-mixer']

      if (!mixerComp || !mixerComp.mixer) {

        console.log('Animation mixer not ready')

        return
      }

      const mesh = this.model.getObject3D('mesh')

      if (!mesh.animations.length) {

        console.log('No animation clip')

        return
      }

      const clip = mesh.animations[0]

      const action =
        mixerComp.mixer.clipAction(clip)

      action.reset()

      action.setLoop(THREE.LoopOnce)

      action.clampWhenFinished = true

      action.enabled = true

      action.timeScale = 1

      action.play()

      console.log('Animation Playing')
    })
  }
}

// REGISTER COMPONENT
AFRAME.registerComponent(
  'tap-place',
  tapPlaceComponent
)