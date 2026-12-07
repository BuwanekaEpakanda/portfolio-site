import type { Project } from "../data";

export const hai: Project =   {
      name: "Heritage AI",
      description: "Restoring archival photographs with neural fields and bringing colour to greyscale images with a few human-guided hints.",
      tags: [ "Image Colourisation", "Neural Fields", "Digital Heritage" , "Inverse Problems" ],
      image: "projects/heritage_ai/hai_pera.gif",//"projects/heritage_ai/Heritage_AI_1.jpeg",
      content: [
                // Summary
                { type: "heading", text: "Research Overview" },
                { type: "paragraph", text: "Supported by an NVIDIA academic grant, this project applies implicit neural representations (INRs) to restore and enhance historical images through denoising, super-resolution, and colourisation. The project brings together AI researchers, historians, and archaeologists to study and restore images of historical Ceylon. The collection contains approximately 200 images, including albumen photographs, illustrations from old books, paintings, and colour photographs. The colourisation method uses sparse, user-provided colour hints to guide the colours assigned to different regions of a greyscale image." },

                // dataset
                { type: "heading", text: "Historical Image Dataset"},
                { type: "paragraph", text: "A dedicated imaging setup was used to digitise approximately 200 images of historical Ceylon at high resolution. The collection spans the 1880s to the 1950s and includes albumen photographs, paintings, images from old books, and colour photographs from the period. Historical colour photographs provide references for choosing colour hints. Modern photographs of similar subjects can also guide colour choices where historical references are limited."},

                {
                  type: "image-row",
                  images: [
                    { src: "projects/heritage_ai/hai_dataset.png", caption: "Heritage AI dataset" },
                  ],

                },
                
                // coolourisation
                { type: "heading", text: "Hint-Based Image Colourisation"},
                { type: "paragraph", text: "Image colourisation is an inverse problem because several colour images can produce the same greyscale image. A small set of user-provided colour hints guides the model towards a plausible result. Some colourisation methods downsample images to reduce computational cost. The proposed method uses implicit neural representations (INRs) to colourise images at their original resolution."},
                { type: "paragraph", text: "A hint loss encourages the model to match the supplied colours at selected locations, while edge-aware smoothing reduces colour leakage across boundaries. Hidden-layer features from an INR fitted to the greyscale intensity map condition the colour predictions, allowing the model to learn nonlinear relationships between local texture and colour. The work is currently under review."},

                {
                  type: "image-row",
                  images: [
                    { src: "projects/heritage_ai/hai_gray.png", caption: "Gray scale old image." },
                    { src: "projects/heritage_ai/hai_hints.png", caption: "Colour hints" },
                    { src: "projects/heritage_ai/hai_color.png", caption: "Colourised image" },
                  ],

                },

                
                { 
                  type: "image",
                  src: "projects/heritage_ai/hai_kodim23.gif",
                  caption: "Colourisation process",
                },
                
                { type: "heading", text: "Imaging setup"},


                {
                  type: "image-row",
                  images: [
                    { src: "projects/heritage_ai/hai_setup.jpeg", caption: "High resolution camera with eqaul lighting conditions" },
                  ],

                },
                
              ],
  }
