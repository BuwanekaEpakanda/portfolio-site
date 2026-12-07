import type { Project } from "../data";

export const inr : Project = {
    name: " Implicit Neural Representations (INRs)",
    description: "Why do neural networks learn some parts of a signal before others? This project explores how implicit neural representations (INRs) learn fine details and develops methods to recover those details from incomplete measurements. It includes COSMO-INR, accepted at ICLR 2026.",
    tags: [ "Spectral Bias", "Chebyshev Polynomials", "Specialised Learning" ,"Learning Dynamics" ],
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

            // Spectral Bias
            { type: "heading", text: "Spectral Bias through Chebyshev Polynomials" },
            { type: "paragraph", text: "The activation function influences which frequencies an implicit neural representation (INR) can learn. A Chebyshev expansion makes this effect visible. When the input is a sinusoid, each Chebyshev term produces an integer harmonic of the input frequency, and its coefficient determines the strength of that harmonic. Small or zero coefficients therefore limit the range of frequencies that a single activation can produce strongly."},
            { type: "paragraph", text: "The analysis showed that symmetry restricts the harmonic content of several common activation functions. Odd activations produce only odd harmonics, while even activations produce only even harmonics, apart from a possible constant term. Interactions across layers can generate additional frequencies, but the suppression of one set of harmonics at the activation level can contribute to spectral attenuation, making some signal details harder to represent."},
            { type: "paragraph", text: "COSMO-INR addresses this limitation through complex sinusoidal modulation. The resulting activation retains both odd and even components in its Chebyshev expansion, broadening the range of harmonics available to the network and improving its ability to represent fine signal details."},
            { type: "image", src: "projects/inr/INR_2_ICLR_Poster.png", caption: "COSMO-INR (ICLR 2026)"},

            // coordinate scaling and branch specialisation
            { type: "heading", text: "Coordinate Scaling and Branch Specialisation" },
            { type: "paragraph", text: "Two signal-side approaches improve how implicit neural representations (INRs) capture different frequency components. The first, coordinate scaling, adjusts the input coordinates before they enter the network. This changes how the network responds to different frequencies and can speed up convergence and reduce delayed learning in signals such as audio."},
            { type: "paragraph", text: "The second approach uses parallel INR branches that specialise in different frequency components. Each branch learns a part of the signal, from broad structure to fine details. Combining the branch outputs improves the representation across frequency ranges."},

            // INR learning
            { type: "heading", text: "Understanding How INRs Learn"},
            { type: "paragraph", text: "During training, some signal components are fitted early, while others begin to improve only after a period of little progress. This delayed learning can slow convergence. Ongoing research tests whether signal complexity and the network’s learning dynamics explain when this delay occurs and which frequency components are affected."},
            { type: "image", src: "projects/inr/INR_03_CoreINR.png", caption: "Change in the delayed learnign dynamics of the INR in audio signal representation."},
            
    ]

    
  }