AFRAME.registerComponent('hdr-environment', {
  init: function () {
    const sceneEl = this.el.sceneEl

    const loadHDR = () => {
      if (!window.THREE || !window.THREE.RGBELoader) {
        console.warn('THREE.RGBELoader is not available.')
        return
      }

      const renderer = sceneEl.renderer
      const pmremGenerator = new window.THREE.PMREMGenerator(renderer)
      pmremGenerator.compileEquirectangularShader()

      const loader = new window.THREE.RGBELoader()
      loader.setDataType(window.THREE.UnsignedByteType)
      loader.load('assets/royal_esplanade_1k.hdr', (texture) => {
        console.log('HDR loaded successfully')
        texture.mapping = window.THREE.EquirectangularReflectionMapping

        const envMap = pmremGenerator.fromEquirectangular(texture).texture
        sceneEl.object3D.background = envMap
        sceneEl.object3D.environment = envMap

        texture.dispose()
        pmremGenerator.dispose()
      }, undefined, (error) => {
        console.error('Error loading HDR:', error)
      })
    }

    if (sceneEl.hasLoaded) {
      loadHDR()
    } else {
      sceneEl.addEventListener('loaded', loadHDR)
    }
  }
})
