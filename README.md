# Three.js Fundamentals

A hands-on learning repository documenting my journey into Three.js and WebGL.

This repository contains my notes, experiments, and practical exercises while learning the fundamentals of Three.js.

## 📚 Topics Covered

* Introduction to Three.js
* WebGL and Three.js
* Three.js core concepts
* Transform Objects
* Animation
* Cameras

## 🎯 Learning Goals

The goal of this repository is to build a solid understanding of the fundamentals required to work with Three.js and interactive 3D experiences on the web.

The learning process focuses on understanding the concepts through practical implementation rather than only following theoretical examples.

## 🧩 Current Progress

| Topic                 | Status      |
| --------------------- | ----------- |
| Introduction          | ✅ Completed |
| WebGL and Three.js    | ✅ Completed |
| Three.js Fundamentals | ✅ Completed |
| Transform Objects     | ✅ Completed |
| Animation             | ✅ Completed |
| Cameras               | ✅ Completed |

## 🛠️ Technologies

* JavaScript
* Three.js
* WebGL
* Vite
* HTML
* CSS

## 🚀 Getting Started

Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/threejs-fundamentals.git
cd threejs-fundamentals
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## 🧪 Current Experiment

The current experiment is a simple 3D scene built with Three.js.

It includes:

* A Three.js scene
* A perspective camera
* A WebGL renderer
* A 3D box geometry
* A basic material
* Object transformations
* Animation using a render loop
* Time-based rotation using `THREE.Timer`

### Example

The current experiment creates a 3D cube and continuously rotates it around the Y axis.

```js
const timer = new THREE.Timer()

const tick = () => {
    timer.update()

    const elapsedTime = timer.getElapsed()

    mesh.rotation.y = elapsedTime * 0.1

    renderer.render(scene, camera)

    window.requestAnimationFrame(tick)
}

tick()
```

## 📈 Progress

This repository will be continuously updated as I learn more advanced Three.js concepts and build more complex experiments and projects.

Future topics will include:

* Geometries
* Materials
* Textures
* Lights
* Shadows
* Particles
* 3D Models
* Environment
* Post-processing
* Interactions
* Performance Optimization
* Shaders

---

## About

This repository is part of my transition into interactive 3D web development, combining my previous background in 3D/CG with JavaScript and Three.js.
