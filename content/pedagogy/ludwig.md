---
title: Ludwig
context: Software demonstrator for an aerodynamic digital twin (JENII project), in CUDA/C++, developed during my PhD with N. Taibi. For teaching, exploratory research and first-order design
period: 2022–2026
order: 1
question: Can a physics-based solver let students change a 3D flow and see the response within a short delay, so that they relate wake structures to drag and lift?
method: A single-buffer D3Q19 lattice Boltzmann kernel. The flow stays on one GPU; slices or ray-marched isosurfaces are rendered in situ, compressed to JPEG and streamed to a remote viewer, apart from the force telemetry and the command protocol. Validated on the Taylor–Green vortex, the sphere wake and NACA0012 up to Re = 10⁴.
result: On an NVIDIA A100, the interactive case (3.4 × 10⁷ nodes) runs at 9.7 GLUPS in single precision, and at 8.8 GLUPS while streaming 1920 × 1080 3D frames at 13 frames per second; a command reaches the GPU 37 ms after its reception on average. Interactivity is limited by the flow speed, not by rendering or the network; one convective time per wall-clock second is reached up to about 3 × 10⁷ nodes.
media:
  poster: media/ludwig-demo.jpg
  video:
    - { src: media/ludwig-demo.mp4, type: video/mp4 }
    - { src: media/ludwig-demo.webm, type: video/webm }
  width: 960
  height: 600
caption: "Ludwig in use (screen recording, 25 s, no sound): isosurfaces of the streamwise velocity around two spheres in tandem while one sphere is moved, then a close-up of Ω-criterion isosurfaces in the wake, with the drag and lift coefficients plotted live."
publications:
  - zamoramedina2026pedagogical
# The repository is not public yet (GitLab asks to sign in). Uncomment once it is.
# links:
#   - label: Source code (GitLab)
#     href: https://gitlab.com/erwanzamora/interactivelbm
fr:
  context: Démonstrateur logiciel d’un jumeau numérique aérodynamique (projet JENII), en CUDA/C++, développé pendant ma thèse avec N. Taibi. Pour l’enseignement, la recherche exploratoire et la conception préliminaire
  question: Un solveur fondé sur la physique peut-il permettre à des étudiants de modifier un écoulement 3D et d’en voir la réponse avec un court délai, pour relier les structures de sillage à la traînée et à la portance ?
  method: Un noyau de Boltzmann sur réseau D3Q19 à tampon unique. L’écoulement reste sur un GPU ; des coupes ou des isosurfaces calculées par lancer de rayons sont rendues sur place, compressées en JPEG et envoyées à un visualiseur distant, séparément de la télémétrie des efforts et du protocole de commandes. Validé sur le tourbillon de Taylor–Green, le sillage de la sphère et le NACA0012 jusqu’à Re = 10⁴.
  caption: "Ludwig en cours d’utilisation (capture d’écran vidéo, 25 s, sans son) : isosurfaces de la vitesse longitudinale autour de deux sphères en tandem pendant qu’on déplace l’une d’elles, puis gros plan sur des isosurfaces du critère Ω dans le sillage, avec les coefficients de traînée et de portance tracés en direct."
  result: Sur une NVIDIA A100, le cas interactif (3,4 × 10⁷ nœuds) tourne à 9,7 GLUPS en simple précision, et à 8,8 GLUPS en diffusant des images 3D de 1920 × 1080 à 13 images par seconde ; une commande atteint le GPU 37 ms en moyenne après sa réception. L’interactivité est limitée par la vitesse de l’écoulement, non par le rendu ou le réseau ; un temps convectif par seconde réelle est atteint jusqu’à environ 3 × 10⁷ nœuds.
---
