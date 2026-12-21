---
title: Ludwig
context: Software demonstrator for an aerodynamic digital twin (JENII project), in CUDA/C++, developed during my PhD with N. Taibi. For teaching, exploratory research and first-order design
period: 2022–2026
order: 1
question: Can a physics-based solver let students change a 3D flow and see the response within a short delay, so that they relate wake structures to drag and lift?
method: A single-buffer D3Q19 lattice Boltzmann kernel. The flow stays on one GPU; slices or ray-marched isosurfaces are rendered in situ, compressed to JPEG and streamed to a remote viewer, apart from the force telemetry and the command protocol. Validated on the Taylor–Green vortex, the sphere wake and NACA0012 up to Re = 10⁴.
result: On an NVIDIA A100, the interactive case (3.4 × 10⁷ nodes) runs at 9.7 GLUPS in single precision, and at 8.8 GLUPS while streaming 1920 × 1080 3D frames at 13 frames per second; a command reaches the GPU 37 ms after its reception on average. Interactivity is limited by the flow speed, not by rendering or the network; one convective time per wall-clock second is reached up to about 3 × 10⁷ nodes.
publications:
  - zamoramedina2026pedagogical
# The repository is not public yet (GitLab asks to sign in). Uncomment once it is.
# links:
#   - label: Source code (GitLab)
#     href: https://gitlab.com/erwanzamora/interactivelbm
---
