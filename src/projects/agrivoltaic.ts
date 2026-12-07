import type { Project } from "../data";

export const agrivoltaic : Project =   {
    name: "Agrivoltaics and Digital Twins for Agriculture",
    description: "From solar-shaded tea fields to agricultural digital twins. We used over 15,000 field images and continuous neural models to uncover how tea shoots grow over time.",
    tags: [ "Plant Phenotyping" , "Spatio Temporal Data", "Digital Twins" ],
    image: "projects/agrivoltaic/Agrivoltaic_03_Site.jpg",
    content:[
                // Summary
                { type: "heading", text: "Research Overview" },
                { type: "paragraph", text: "At the Hanthana agrivoltaic tea plantation, we developed a monitoring system and collected more than **15,000** field images to track harvestable tea shoots, blister blight and canopy cover. Using an implicit neural representation (INR), we modelled how tea shoots evolved across space and time and identified three growth patterns: rapid, delayed and stunted. The project received national and faculty awards and led to an IEEE conference paper, with a journal manuscript currently under review. With support from Sri Lanka’s National Research Council (NRC), we are now extending this work towards digital twins for tea and other crops and developing controlled-environment growth chambers in collaboration with botany and crop science experts." },

                // Agrivoltaics
                { type: "heading", text: "Agrivoltaics" },
                { type : "paragraph", text : "The research takes place at a tea plantation in [Hanthana](https://maps.app.goo.gl/fJ6cmzo2etNd54Mt8), Kandy, where Sri Lanka’s first agrivoltaic pilot using semi-transparent solar panels was installed. The Asian Development Bank (ADB) funded the installation. The panels generate electricity while allowing some sunlight to reach the tea plants below."},
                {
                  type: "image-row",
                  images: [
                    { src: "projects/agrivoltaic/Agrivoltaic_02_Site.jpg", caption: "Site." },
                    { src: "projects/agrivoltaic/Agrivoltaic_03_Site.jpg", caption: "Site." },
                    { src: "projects/agrivoltaic/Agrivoltaic_03_Site.jpg", caption: "Site." },
                  ],

                },

                // Monitoring System
                { type: "heading", text: "Monitoring System" },
                { type: "paragraph", text: "The monitoring system uses environmental sensors to record air temperature, humidity and light intensity. A network of field cameras captures images every hour. More than 15,000 images have been collected from plots beneath and outside the solar panels to monitor the status of tea plants." },


                // Growth Information
                { type: "heading", text: "Growth Information" },
                { type: "paragraph", text:"The growth analysis focuses on young tea shoots because they are the part of the plant that is harvested. A dataset with pixel-level annotations was created to compare existing image segmentation models for detecting these shoots. Each image was analysed independently, so changes in lighting or leaves hiding the shoots could make detections vary between frames. This made it difficult to track growth over time from the individual results."},

                // Tea Shoot Modeling
                { type: "heading", text: "Tea Shoot Modeling" },
                { type: "paragraph", text:"A single image shows where harvestable tea shoots are visible at one moment. Understanding how a crop develops requires tracking where shoots emerge, when growth begins and how quickly it progresses across the plantation. Changes in lighting and shoots hidden by leaves can also cause gaps and fluctuations in frame-by-frame detections."},
                { type:"paragraph", text:"Continuous spatio-temporal modelling uses the sequence of shoot detections to estimate how shoot coverage changes across each plot, including between captured images. The resulting growth curves revealed three distinct patterns: rapid, delayed and stunted growth. This made it possible to distinguish plots where shoots developed later from plots where growth remained limited throughout the observation period."},
    

                // Research Expansion
                { type: "heading", text: "Research Expansion" },
                { type: "paragraph", text:"A targeted oriented research grant from the National Research Council (NRC)of Sri Lanka supports the development of digital twins for tea and other crops. The next step is to include environmental measurements in the growth model. Growth chambers are also being designed in collaboration with the Departments of Botany and Crop Science. These chambers will allow growing conditions to be controlled and plant responses to be measured over time. This follows a systems theory approach in which changes in environmental inputs and the resulting plant responses are used to develop and test growth models."},

                // Achivements
                { type: "heading", text: "Recognition and Field Experience" },
                { type: "paragraph", text: "The project received national and faculty awards and led to an IEEE conference paper. A journal manuscript is currently under review. The fieldwork provided practical experience in installing and maintaining equipment in an active tea plantation, keeping the monitoring system running through heavy rain, and resolving problems with equipment and data collection on-site."}

                
              ],
    
  }