import type { Project } from "../data";

export const hai: Project =   {
      name: "Heritage AI",
      description: "Conduct research under an NVIDIA academic grant to restore and colourise historical Ceylon images in collaboration with historians and archaeologists.",
      tags: [ "Image Restoration", "Colourisation", "Historical Preservation" ],
      image: "projects/heritage_ai/Heritage_AI_1.jpeg",
      content: [
                { type: "paragraph", text: " " },
                {
                  type: "image",
                  src: "projects/heritage_ai/Heritage_AI_1.jpeg",
                  caption: "Colourisation results.",
                },
                { type: "paragraph", text: " " },
                {
                  type: "image",
                  src: "projects/heritage_ai/Heritage_AI_2.jpeg",
                  caption: "Colourisation results.",
                },
                // {
                //   type: "image-row",
                //   images: [
                //     { src: "projects/heritage_ai/Heritage_AI_1.jpeg", caption: "Colourisation results." },
                //     { src: "projects/heritage_ai/Heritage_AI_2.jpeg", caption: "Colourisation results." },
                //     { src: "projects/heritage_ai/Heritage_AI_2.jpeg", caption: "Colourisation results." },


                //     { src: "projects/agrivoltaic/Time_Lapse.gif", caption: "Colourisation results." },
                //   ],

                // },
                
              ],
  }
