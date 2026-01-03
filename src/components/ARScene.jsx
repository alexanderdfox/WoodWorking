import { useEffect, useRef } from 'react'

function ARScene({ project, scale = 1 }) {
  const containerRef = useRef(null)

  useEffect(() => {
    // Load A-Frame and AR.js from CDN
    const loadARScripts = () => {
      return new Promise((resolve) => {
        if (window.AFRAME) {
          resolve()
          return
        }

        const aframeScript = document.createElement('script')
        aframeScript.src = 'https://aframe.io/releases/1.4.2/aframe.min.js'
        document.head.appendChild(aframeScript)

        aframeScript.onload = () => {
          const arjsScript = document.createElement('script')
          arjsScript.src = 'https://cdn.jsdelivr.net/gh/AR-js-org/AR.js@3.4.4/aframe/build/aframe-ar-nft.js'
          document.head.appendChild(arjsScript)
          arjsScript.onload = resolve
        }
      })
    }

    const createScene = async () => {
      await loadARScripts()

      if (!containerRef.current) return

      // Generate 3D geometry based on project type
      let geometryAttrs = ''
      let color = '#8B6F47'

      switch (project.id) {
        case 1: // Noah's Ark - rectangular box
          geometryAttrs = `primitive: box; width: ${3 * scale}; height: ${0.3 * scale}; depth: ${0.5 * scale}`
          color = '#8B6F47'
          break
        case 2: // Temple Table - box
          geometryAttrs = `primitive: box; width: ${1.5 * scale}; height: ${0.05 * scale}; depth: ${0.8 * scale}`
          color = '#D4AF37'
          break
        case 3: // Altar - square box
          geometryAttrs = `primitive: box; width: ${1 * scale}; height: ${0.6 * scale}; depth: ${1 * scale}`
          color = '#6B4E2F'
          break
        case 4: // Bowl - cylinder
          geometryAttrs = `primitive: cylinder; radius: ${0.15 * scale}; height: ${0.1 * scale}`
          color = '#8B7355'
          break
        default:
          geometryAttrs = `primitive: box; width: ${1 * scale}; height: ${1 * scale}; depth: ${1 * scale}`
      }

      const sceneHTML = `
        <a-scene
          embedded
          arjs="trackingMethod: best; sourceType: webcam; debugUIEnabled: false;"
          vr-mode-ui="enabled: false"
          renderer="logarithmicDepthBuffer: true;"
          style="width: 100%; height: 100%;"
        >
          <a-marker
            type="pattern"
            preset="hiro"
            raycaster="objects: .clickable"
            emitevents="true"
            cursor="fuse: false; rayOrigin: mouse;"
          >
            <a-entity
              geometry="${geometryAttrs}"
              material="color: ${color}; metalness: 0.3; roughness: 0.7"
              position="0 0 0"
              rotation="0 0 0"
              class="clickable"
            ></a-entity>
          </a-marker>
          <a-entity camera></a-entity>
        </a-scene>
      `

      containerRef.current.innerHTML = sceneHTML
    }

    createScene()

    return () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = ''
      }
    }
  }, [project, scale])

  return <div ref={containerRef} style={{ width: '100%', height: '100%' }} />
}

export default ARScene
