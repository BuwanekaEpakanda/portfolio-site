import type { Project } from "../data";

export const inr : Project = {
    name: " Implicit Neural Representations (INRs)",
    description: "Why do neural networks learn some parts of a signal before others? This project explores how implicit neural representations (INRs) learn fine details and develops methods to recover those details from incomplete measurements. It includes COSMO-INR, accepted at ICLR 2026.",
    tags: [ "Spectral Bias", "Chebyshev Polynomials", "Learning Theory" ],
    //link: "https://cosmo-inr.github.io/",
    image: "projects/inr/INR_1.jpeg",
    details: [
      " Show that the symmetry of common activation functions restricts their Chebyshev expansions to predominantly odd or even components, contributing to high-frequency attenuation.",
      "Develop COSMO-INR, which introduces complex sinusoidal modulation to preserve both components and improve signal representation and inverse-problem modelling.",
      " Co-author an ICLR 2026 publication as part of the first fully Sri Lankan-affiliated research group to publish at a top-tier AI conference.",
      "Extend the research towards coordinate scaling, branch-specialised spectral decomposition, and delayed-learning phenomena in INR optimisation."
    ],
    content: [
            // Summary
            { type: "heading", text: "Research Overview" },
            { type: "paragraph", text: "An implicit neural representation (INR) is a neural network that represents a signal by learning a mapping from coordinates to signal values. For an image, the network takes a position and predicts the colour or intensity at that point. This research explores how INRs learn signals and how that understanding can improve inverse problem modelling"},
            { type: "paragraph", text: "A central focus is spectral bias, the tendency of INRs to learn broad patterns more readily than fine details. The first approach examined the model itself. An analysis of the Chebyshev coefficients of common activation functions showed that odd or even terms can be suppressed, weakening the network’s ability to represent certain frequencies. This finding led to COSMO-INR, which uses complex sinusoidal modulation to preserve both odd and even components. The paper was accepted at ICLR 2026, marking the first publication at a top-tier AI conference by a research team whose authors were all Sri Lankan affiliated"},
            { type: "paragraph", text: "A second approach focuses on the signal. By scaling its coordinates, parallel INR branches can specialise in different signal components, improving signal representation and supporting inverse problems. Ongoing research also examines delayed learning, where some signal components only begin to be captured later in training, and investigates how this behaviour depends on the signal."},

    ]

    
  }