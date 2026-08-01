//import './style.css'
import * as THREE from 'three'

//canvas
const canvas = document.querySelector('canvas.webgl')

// sizes
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

// scene
const scene = new THREE.Scene()

// objects
//const geometry = new THREE.BoxGeometry(1, 1, 1)
//const material = new THREE.MeshBasicMaterial({ color: 0xff0000 })
const mesh = new THREE.Mesh(
    new THREE.BoxGeometry(1, 1, 1, 5, 5, 5),
    new THREE.MeshBasicMaterial({ color: 0x008000, wireframe: true })
)

scene.add(mesh)


// camera
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height)
camera.position.x = 2
camera.position.y = 2
camera.position.z = 3
camera.lookAt(mesh.position)
scene.add(camera)

// renderer
const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)

//Animations
const timer = new THREE.Timer()
const tick = () => {
    timer.update()
    const elapsedTime = timer.getElapsed()

    //Update objects
    mesh.rotation.y = elapsedTime * 0.25

    //render
    renderer.render(scene, camera)

    //call tick again on the next frame
    window.requestAnimationFrame(tick)
}

tick()
