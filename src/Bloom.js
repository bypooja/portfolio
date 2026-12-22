import {
  Scene,
  OrthographicCamera,
  WebGLRenderer,
  SphereGeometry,
  MeshPhongMaterial,
  Mesh,
  Group,
  HemisphereLight,
  DirectionalLight,
} from 'three'

// Petals pivot at the stem. Render only on scroll/resize to keep the GPU idle.
export function createBloom(container) {
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true })
  if (!context) return
  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true })
  renderer.setSize(48, 48)
  renderer.setPixelRatio(2)
  const scene = new Scene()
  const camera = new OrthographicCamera(-1.24, 1.24, 1.24, -1.24, 0.1, 20)
  camera.position.z = 5
  const flower = new Group()
  const bulb = new SphereGeometry(1, 24, 18)
  const pink = new MeshPhongMaterial({ color: 0xff83ac, specular: 0xffffff, shininess: 35 })
  const chrome = new MeshPhongMaterial({ color: 0xb6a7b5, specular: 0xffffff, shininess: 10 })
  const center = new Mesh(bulb, chrome)
  center.scale.set(0.31, 0.31, 0.28)
  center.position.z = 0.16
  flower.add(center)
  const joints = Array.from({ length: 5 }, (_, i) => {
    const pivot = new Group()
    pivot.rotation.z = (i * Math.PI * 2) / 5
    const petal = new Mesh(bulb, pink)
    petal.scale.set(0.4, 0.56, 0.29)
    petal.position.y = 0.56
    const hinge = new Group()
    hinge.add(petal)
    pivot.add(hinge)
    flower.add(pivot)
    return hinge
  })
  const key = new DirectionalLight(0xfffaff, 2.6)
  key.position.set(-3, 5, 3)
  scene.add(flower, new HemisphereLight(0xfff4ff, 0xd25b96, 1.6), key)
  function draw() {
    const t = Math.min(1, Math.max(0, scrollY / (document.documentElement.scrollHeight - innerHeight)))
    flower.rotation.x = -0.82 * (1 - t)
    flower.rotation.z = 0.6 * t
    flower.scale.setScalar(0.73 + 0.27 * t)
    joints.forEach((p) => (p.rotation.x = 1.02 * (1 - t)))
    renderer.render(scene, camera)
  }
  draw()
  container.append(canvas)
  window.addEventListener('scroll', draw, { passive: true })
  window.addEventListener('resize', draw)
  return () => {
    window.removeEventListener('scroll', draw)
    window.removeEventListener('resize', draw)
    bulb.dispose()
    chrome.dispose()
    pink.dispose()
    renderer.dispose()
    canvas.remove()
  }
}
