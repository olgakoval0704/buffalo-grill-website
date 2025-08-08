import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

// Import delle immagini dell'ambiente
import restaurantInterior from '../assets/OSOqNqYSYoeR.jpg';
import restaurantExterior from '../assets/nlPjAvweW733.jpg';
import internoTavoli from '../assets/interno_ristorante_tavoli.webp';
import internoTv from '../assets/interno_tv_ristorante.webp';
import restaurantInterior2 from '../assets/I5JsLHrAa51C.jpg';
import restaurantExterior2 from '../assets/FwYneslkvUQk.jpg';

// Import delle immagini dei piatti
import bisteccaPatate from '../assets/bistecca_patate_buffalo.webp';
import bisteccaSecondo from '../assets/bistecca_secondo_piatto.webp';
import pizzaRistorante from '../assets/pizza_ristorante.webp';
import pizzaMargherita from '../assets/pizza_margherita.webp';
import tagliereAffettati from '../assets/tagliere_affettati.webp';
import piattoPatate from '../assets/piatto_patate_carne.webp';
import bisteccaGriglia from '../assets/bistecca_griglia_specialita.webp';
import piattoCompleto from '../assets/piatto_completo_patate.webp';
import grilledMeat2 from '../assets/wVtWdsfNEybv.webp';
import buffaloMeat2 from '../assets/4mR48uKCQlg2.jpg';
import grillMixed2 from '../assets/mUnBGSQZRVdS.jpeg';
import pizzaNew from '../assets/8wpdR99y5HCH.jpg';
import frittoMisto from '../assets/V9PA973V0POW.jpg';
import antipasto from '../assets/woeeN5iRIX6f.jpg';

// Import delle nuove immagini estratte
import antipastoMisto1 from '../assets/antipasto_misto_1.png';
import hamburgerPanino from '../assets/hamburger_panino.png';
import pizzaCipolle from '../assets/pizza_cipolle.png';
import bruschette from '../assets/bruschette.png';
import grigliataVerdure from '../assets/grigliata_mista_2.png';
import carnePatate from '../assets/carne_patate.png';
import antipastoPesce from '../assets/antipasto_pesce.png';
import pastaFruttiMare from '../assets/pasta_frutti_mare.png';
import antipastoMisto2 from '../assets/antipasto_misto_2.png';
import hamburgerPanino2 from '../assets/hamburger_panino_2.png';
import oysters from '../assets/oysters.jpg';
import grilledMeatPlatter from '../assets/grilled_meat_platter.jpg';

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState('ambiente');
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const galleries = {
    ambiente: {
      title: "L'Ambiente",
      images: [
        { src: restaurantInterior, alt: "Interno elegante del ristorante", caption: "Sala principale con atmosfera accogliente" },
        { src: restaurantExterior, alt: "Esterno del ristorante", caption: "Posti a sedere all'aperto" },
        { src: internoTavoli, alt: "Sala con tavoli", caption: "Area pranzo spaziosa" },
        { src: internoTv, alt: "Area con TV", caption: "Zona relax con intrattenimento" },
        { src: restaurantInterior2, alt: "Interno del ristorante con luci", caption: "Atmosfera calda e accogliente" },
        { src: restaurantExterior2, alt: "Esterno del ristorante di sera", caption: "Ingresso serale" }
      ]
    },
    piatti: {
      title: "I Nostri Piatti",
      images: [
        { src: bisteccaPatate, alt: "Bistecca con patate", caption: "Bistecca di bufalo con patate arrosto" },
        { src: bisteccaSecondo, alt: "Seconda bistecca", caption: "Carne alla griglia cotta alla perfezione" },
        { src: pizzaRistorante, alt: "Pizza del ristorante", caption: "Pizza tradizionale italiana" },
        { src: pizzaMargherita, alt: "Pizza Margherita", caption: "Classica Pizza Margherita" },
        { src: tagliereAffettati, alt: "Tagliere di affettati", caption: "Selezione di salumi e formaggi locali" },
        { src: piattoPatate, alt: "Piatto con patate", caption: "Secondo piatto con contorno" },
        { src: bisteccaGriglia, alt: "Bistecca alla griglia", caption: "Specialità della casa: carne di bufalo" },
        { src: piattoCompleto, alt: "Piatto completo", caption: "Menu completo con contorni" },
        { src: grilledMeat2, alt: "Carne alla griglia", caption: "Vasta selezione di carni alla griglia" },
        { src: buffaloMeat2, alt: "Carne di bufalo cruda", caption: "La nostra pregiata carne di bufalo" },
        { src: grillMixed2, alt: "Grigliata mista abbondante", caption: "Grigliata mista per tutti i gusti" },
        { src: pizzaNew, alt: "Pizza con cipolle e olive", caption: "Pizza fresca con ingredienti di stagione" },
        { src: frittoMisto, alt: "Fritto misto di pesce", caption: "Fritto misto croccante e leggero" },
        { src: antipasto, alt: "Antipasto misto", caption: "Antipasto con salumi, formaggi e verdure" },
        { src: antipastoMisto1, alt: "Antipasto misto con salumi", caption: "Selezione di salumi e formaggi della casa" },
        { src: hamburgerPanino, alt: "Hamburger gourmet", caption: "Hamburger di bufalo con verdure fresche" },
        { src: pizzaCipolle, alt: "Pizza con cipolle", caption: "Pizza con cipolle rosse e olive nere" },
        { src: bruschette, alt: "Bruschette al pomodoro", caption: "Bruschette fresche con pomodori e basilico" },
        { src: grigliataVerdure, alt: "Grigliata mista con verdure", caption: "Grigliata mista con verdure di stagione" },
        { src: carnePatate, alt: "Carne grigliata con patate", caption: "Carne alla griglia con patate dorate" },
        { src: antipastoPesce, alt: "Antipasto di pesce", caption: "Antipasto di mare con caviale e salmone" },
        { src: pastaFruttiMare, alt: "Pasta ai frutti di mare", caption: "Pasta fresca con frutti di mare" },
        { src: antipastoMisto2, alt: "Secondo antipasto misto", caption: "Ricca selezione di antipasti misti" },
        { src: hamburgerPanino2, alt: "Hamburger speciale", caption: "Hamburger speciale della casa" },
        { src: oysters, alt: "Ostriche fresche", caption: "Ostriche fresche con limone" },
        { src: grilledMeatPlatter, alt: "Piatto di carne alla griglia", caption: "Piatto misto di carne alla griglia" }
      ]
    }
  };

  const categories = Object.keys(galleries);
  const currentGallery = galleries[selectedCategory];

  const openLightbox = (imageIndex) => {
    setCurrentImageIndex(imageIndex);
    setSelectedImage(currentGallery.images[imageIndex]);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const navigateImage = (direction) => {
    const newIndex = direction === 'next' 
      ? (currentImageIndex + 1) % currentGallery.images.length
      : (currentImageIndex - 1 + currentGallery.images.length) % currentGallery.images.length;
    
    setCurrentImageIndex(newIndex);
    setSelectedImage(currentGallery.images[newIndex]);
  };

  return (
    <section id="gallery" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-4xl font-bold text-gray-800 mb-4">Galleria Fotografica</h3>
          <p className="text-xl text-gray-600">
            Scopri l'atmosfera e i piatti del Buffalo Grill
          </p>
        </motion.div>

        {/* Category Tabs */}
        <div className="flex justify-center mb-12">
          <div className="bg-white rounded-full p-2 shadow-lg">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-orange-600 text-white shadow-md'
                    : 'text-gray-600 hover:text-orange-600'
                }`}
              >
                {galleries[category].title}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <motion.div 
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
          key={selectedCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {currentGallery.images.map((image, index) => (
            <motion.div
              key={index}
              className="relative group cursor-pointer overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              onClick={() => openLightbox(index)}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                <div className="text-white text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-sm font-semibold">{image.caption}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Lightbox */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeLightbox}
            >
              <motion.div
                className="relative max-w-4xl max-h-full"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={selectedImage.src}
                  alt={selectedImage.alt}
                  className="max-w-full max-h-[80vh] object-contain rounded-lg"
                />
                
                {/* Navigation Buttons */}
                <button
                  onClick={() => navigateImage('prev')}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-full transition-all duration-300"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                
                <button
                  onClick={() => navigateImage('next')}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-full transition-all duration-300"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>

                {/* Close Button */}
                <button
                  onClick={closeLightbox}
                  className="absolute top-4 right-4 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-full transition-all duration-300"
                >
                  <X className="h-6 w-6" />
                </button>

                {/* Caption */}
                <div className="absolute bottom-4 left-4 right-4 text-center">
                  <p className="text-white text-lg font-semibold bg-black bg-opacity-50 rounded-lg px-4 py-2">
                    {selectedImage.caption}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Gallery;

