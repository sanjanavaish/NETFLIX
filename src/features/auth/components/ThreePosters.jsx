import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function ThreePosters() {
  const containerRef = useRef(null)

  useEffect(() => {
    if (!containerRef.current) return

    let animationFrameId
    let assetGroupY = 0
    let scrollStatus = false
    let waitForIt
    let frameCount = 1

    const posterCollection = []
    const scene = new THREE.Scene()
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    const posterShape = new THREE.Shape()

    const posterSize = {
      h: 40,
      w: 27,
      padding: 2,
      cols: 11,
      rows: 10,
      resIndex: 2,
    }

    const getCanvasSize = () => {
      const width = window.innerWidth
      // Calculate height dynamically matching 1075 x 414 aspect ratio provided by user
      const height = (width * 414) / 1075
      return { w: width, h: height }
    }

    let canvasSize = getCanvasSize()
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(canvasSize.w, canvasSize.h)
    
    containerRef.current.appendChild(renderer.domElement)

    function roundedRect(ctx, x, y, width, height, radius) {
      ctx.moveTo(x, y + radius)
      ctx.lineTo(x, y + height - radius)
      ctx.quadraticCurveTo(x, y + height, x + radius, y + height)
      ctx.lineTo(x + width - radius, y + height)
      ctx.quadraticCurveTo(x + width, y + height, x + width, y + height - radius)
      ctx.lineTo(x + width, y + radius)
      ctx.quadraticCurveTo(x + width, y, x + width - radius, y)
      ctx.lineTo(x + radius, y)
      ctx.quadraticCurveTo(x, y, x, y + radius)
    }

    roundedRect(posterShape, 0, 0, posterSize.w, posterSize.h, 3)
    const posterGeometry = new THREE.ShapeGeometry(posterShape)

    const startingY = -posterSize.h - posterSize.padding
    const assetGroup = new THREE.Group()
    assetGroup.position.y = startingY
    assetGroup.position.x = -((posterSize.w * posterSize.cols) + (posterSize.padding * (posterSize.cols - 1))) / 2
    scene.add(assetGroup)

    const camera = new THREE.PerspectiveCamera(75, (canvasSize.w / canvasSize.h) * 0.5, 0.01, 1000)
    camera.rotation.x = 0.6
    camera.position.z = 100
    camera.position.y = posterSize.h * 1.5

    const spotLight = new THREE.PointLight(0xffffff, 2500, 500)
    spotLight.position.x = 0
    spotLight.position.y = posterSize.h * 1.5
    spotLight.position.z = 50
    scene.add(spotLight)

    const scrollPosters = (moveY = 0.1) => {
      if (assetGroup.position.y >= 0) {
        loopPosters()
        assetGroupY = startingY
      } else {
        assetGroupY += moveY
      }
    }

    const loopPosters = () => {
      if (posterCollection.length) {
        const lastY = (posterSize.h * posterCollection.length) + (posterSize.padding * (posterCollection.length - 1))
        for (let i = 0; i < posterCollection.length; i++) {
          const row = posterCollection[i]
          if (row.position.y >= lastY) {
            row.position.y = -startingY
          } else {
            row.position.y += -startingY
          }
        }
      }
    }

    const handleScroll = (e) => {
      clearTimeout(waitForIt)
      scrollStatus = true
      // Scale wheel delta to scroll distance
      scrollPosters(Math.abs(e.deltaY) * 0.08)

      waitForIt = setTimeout(() => {
        scrollStatus = false
      }, 50)
    }

    window.addEventListener('wheel', handleScroll, { passive: true })

    const animate = () => {
      if (frameCount % 3 === 0) {
        if (!scrollStatus) {
          scrollPosters(0.12)
        }
        frameCount = 1
        assetGroup.position.y = assetGroupY
        renderer.render(scene, camera)
      } else {
        frameCount++
      }
      animationFrameId = requestAnimationFrame(animate)
    }

    const netflixProvider = [8]
    const apiKey = '17f6c7973c2ed29ef001953add2d04d3'

    const fetchAndStore = (key, url) => {
      const storage = localStorage.getItem(key)
      if (storage) {
        return Promise.resolve(JSON.parse(storage))
      } else {
        return fetch(url)
          .then((res) => res.json())
          .then((data) => {
            localStorage.setItem(key, JSON.stringify(data))
            return data
          })
      }
    }

    const fetchConfig = () => fetchAndStore('tmdbConfig', `https://api.themoviedb.org/3/configuration?api_key=${apiKey}`)
    
    const fetchAssetList = (type = 'movie', page = 1) => {
      const url = `https://api.themoviedb.org/3/discover/${type}?api_key=${apiKey}&include_adult=true&sort_by=popularity.desc&language=en-US&page=${page}&watch_region=US&with_watch_providers=${netflixProvider.join('|')}`
      return fetchAndStore(`tmdbAssetList${type}${page}`, url)
    }

    const shuffleList = (list) => {
      const newList = []
      while (list.length > 0) {
        const random = Math.floor(Math.random() * list.length)
        newList.push(list.splice(random, 1)[0])
      }
      return newList
    }

    const renderPosters = (imagesConfig, list) => {
      let x = 0
      let y = 0
      const textureLoader = new THREE.TextureLoader()
      let rowGroup = null

      list.forEach((asset, i) => {
        if (i % posterSize.cols === 0) {
          y += posterSize.h + posterSize.padding
          x = 0

          rowGroup = new THREE.Group()
          rowGroup.position.y = y
          assetGroup.add(rowGroup)
          posterCollection.push(rowGroup)
        } else {
          x += posterSize.w + posterSize.padding
        }

        if (asset.poster_path) {
          const url = `${imagesConfig.secure_base_url}${imagesConfig.poster_sizes[posterSize.resIndex]}${asset.poster_path}`
          
          const posterTexture = textureLoader.load(url)
          posterTexture.colorSpace = THREE.SRGBColorSpace
          posterTexture.wrapS = posterTexture.wrapT = THREE.RepeatWrapping
          posterTexture.repeat.set(0.037, 0.025)

          const material = new THREE.MeshStandardMaterial({
            color: 0xffffff,
            map: posterTexture,
          })

          const poster = new THREE.Mesh(posterGeometry, material)
          poster.position.x = x
          poster.name = asset.name || asset.title
          rowGroup.add(poster)
        }
      })
    }

    const init = async () => {
      try {
        const configData = await fetchConfig()
        const [tv1, tv2, tv3, mv1, mv2, mv3] = await Promise.all([
          fetchAssetList('tv', 1),
          fetchAssetList('tv', 2),
          fetchAssetList('tv', 3),
          fetchAssetList('movie', 1),
          fetchAssetList('movie', 2),
          fetchAssetList('movie', 3),
        ])

        const rawList = [
          ...(tv1.results || []),
          ...(tv2.results || []),
          ...(tv3.results || []),
          ...(mv1.results || []),
          ...(mv2.results || []),
          ...(mv3.results || []),
        ]

        const assetList = shuffleList(rawList).slice(0, posterSize.cols * posterSize.rows)
        renderPosters(configData.images, assetList)
        animate()
      } catch (err) {
        console.error('Three.js poster init error', err)
      }
    }

    init()

    const handleResize = () => {
      canvasSize = getCanvasSize()
      renderer.setSize(canvasSize.w, canvasSize.h)
      camera.aspect = (canvasSize.w / canvasSize.h) * 0.5
      camera.updateProjectionMatrix()
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('wheel', handleScroll)
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(animationFrameId)

      posterGeometry.dispose()
      scene.traverse((object) => {
        if (object.isMesh) {
          object.geometry.dispose()
          if (object.material.isMaterial) {
            cleanMaterial(object.material)
          } else {
            for (const material of object.material) cleanMaterial(material)
          }
        }
      })

      function cleanMaterial(material) {
        material.dispose()
        if (material.map) material.map.dispose()
      }

      if (renderer) {
        renderer.dispose()
        if (renderer.domElement && containerRef.current) {
          // eslint-disable-next-line react-hooks/exhaustive-deps
          containerRef.current.removeChild(renderer.domElement)
        }
      }
    }
  }, [])

  return (
    <div 
      ref={containerRef} 
      className="posters absolute bottom-0 left-0 w-full z-0 pointer-events-none select-none"
    />
  )
}
