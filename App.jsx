import React from 'react';
import './App.css';
import { MapPin, Phone, Clock, Star, Utensils, Flame, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';

// Import delle immagini
import restaurantInterior from './assets/OSOqNqYSYoeR.jpg';
import grilledMeat from './assets/wVtWdsfNEybv.webp';
import buffaloMeat from './assets/4mR48uKCQlg2.jpg';
import grillMixed from './assets/mUnBGSQZRVdS.jpeg';
import buffaloGrillLogo from './assets/buffalo_grill_logo.png';
import heroBackground from './assets/buffalo.jpg';
import heroBackground from './assets/buffalo.jpg';    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-orange-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-amber-900 to-orange-800 text-white shadow-2xl">
        <div className="container mx-auto px-4 py-6">
          <motion.div 
            className="flex items-center justify-between"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center space-x-3">
              <img src={buffaloGrillLogo} alt="Buffalo Grill Logo" className="h-12" />
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#home" className="hover:text-orange-300 transition-colors duration-300">Home</a>
              <a href="#menu" className="hover:text-orange-300 transition-colors duration-300">Menu</a>
              <a href="#about" className="hover:text-orange-300 transition-colors duration-300">Chi Siamo</a>
              <a href="#gallery" className="hover:text-orange-300 transition-colors duration-300">Galleria</a>
              <a href="#reviews" className="hover:text-orange-300 transition-colors duration-300">Recensioni</a>
              <a href="#contact" className="hover:text-orange-300 transition-colors duration-300">Contatti</a>
            </nav>
          </motion.div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${heroBackground})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        </div>
        
        <motion.div 
          className="relative z-10 text-center text-white px-4"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <h2 className="text-6xl md:text-8xl font-bold mb-6 text-shadow-lg">
            Buffalo Grill
          </h2>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
            Ristorante Pizzeria Bar specializzato in carne alla griglia
          </p>
          <p className="text-lg md:text-xl mb-8 text-orange-300">
            Ceriale, Liguria - Specialità: Carne di Bufalo
          </p>
          <motion.button 
            className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Scopri il Menu
          </motion.button>
        </motion.div>
      </section>

      {/* About Section */}
      <section 
        id="about" 
        className="relative py-20 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${buffaloBackground})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-60"></div>
        <div className="container mx-auto px-4 relative z-10 text-white">
          <motion.div 
            className="text-center mb-16"
            {...fadeInUp}
          >
            <h3 className="text-4xl font-bold mb-4">Chi Siamo</h3>
            <p className="text-xl max-w-3xl mx-auto">
              Situato nel cuore di Ceriale, in Liguria, il Buffalo Grill è un ristorante pizzeria bar 
              che si distingue per la sua specializzazione nella preparazione di carni alla griglia, 
              con particolare attenzione alla pregiata carne di bufalo.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div {...fadeInUp}>
              <img 
                src={restaurantInterior} 
                alt="Interno del ristorante" 
                className="rounded-lg shadow-xl w-full h-96 object-cover"
              />
            </motion.div>
            
            <motion.div 
              className="space-y-6"
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              <motion.div className="flex items-start space-x-4" variants={fadeInUp}>
                <Utensils className="h-8 w-8 text-orange-400 mt-1" />
                <div>
                  <h4 className="text-xl font-semibold mb-2">Cucina Italiana Autentica</h4>
                  <p>
                    Offriamo una cucina italiana tradizionale con un focus particolare sulla grigliata 
                    e sulla qualità delle materie prime.
                  </p>
                </div>
              </motion.div>

              <motion.div className="flex items-start space-x-4" variants={fadeInUp}>
                <Flame className="h-8 w-8 text-orange-400 mt-1" />
                <div>
                  <h4 className="text-xl font-semibold mb-2">Specialità alla Griglia</h4>
                  <p>
                    La nostra specialità è la carne di bufalo alla griglia, preparata con tecniche 
                    tradizionali e servita con contorni freschi.
                  </p>
                </div>
              </motion.div>

              <motion.div className="flex items-start space-x-4" variants={fadeInUp}>
                <Users className="h-8 w-8 text-orange-400 mt-1" />
                <div>
                  <h4 className="text-xl font-semibold mb-2">Atmosfera Familiare</h4>
                  <p>
                    Un ambiente accogliente e familiare dove gustare ottimi piatti in compagnia, 
                    con un servizio attento e cordiale.
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-20 bg-gradient-to-b from-orange-50 to-amber-50">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            {...fadeInUp}
          >
            <h3 className="text-4xl font-bold text-gray-800 mb-4">Il Nostro Menu</h3>
            <p className="text-xl text-gray-600">
              Scopri le nostre specialità alla griglia e i piatti della tradizione italiana
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div 
              className="bg-white rounded-lg shadow-xl overflow-hidden transform hover:scale-105 transition-all duration-300"
              {...fadeInUp}
            >
              <img 
                src={buffaloMeat} 
                alt="Carne di bufalo" 
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h4 className="text-2xl font-bold text-gray-800 mb-3">Carne di Bufalo</h4>
                <p className="text-gray-600 mb-4">
                  La nostra specialità: carne di bufalo italiana alla griglia, 
                  tenera e saporita, cotta alla perfezione.
                </p>
                <div className="flex items-center text-orange-600">
                  <Star className="h-5 w-5 fill-current" />
                  <span className="ml-2 font-semibold">Specialità della Casa</span>
                </div>
              </div>
            </motion.div>

            <motion.div 
              className="bg-white rounded-lg shadow-xl overflow-hidden transform hover:scale-105 transition-all duration-300"
              {...fadeInUp}
              transition={{ delay: 0.1 }}
            >
              <img 
                src={grillMixed} 
                alt="Grigliata mista" 
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h4 className="text-2xl font-bold text-gray-800 mb-3">Grigliata Mista</h4>
                <p className="text-gray-600 mb-4">
                  Una selezione delle migliori carni alla griglia, 
                  servita con verdure fresche e contorni di stagione.
                </p>
                <div className="flex items-center text-orange-600">
                  <Flame className="h-5 w-5" />
                  <span className="ml-2 font-semibold">Cotta alla Brace</span>
                </div>
              </div>
            </motion.div>

            <motion.div 
              className="bg-white rounded-lg shadow-xl overflow-hidden transform hover:scale-105 transition-all duration-300"
              {...fadeInUp}
              transition={{ delay: 0.2 }}
            >
              <img 
                src={grilledMeat} 
                alt="Pizza e altro" 
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h4 className="text-2xl font-bold text-gray-800 mb-3">Pizza e Altro</h4>
                <p className="text-gray-600 mb-4">
                  Oltre alle specialità alla griglia, offriamo anche 
                  pizze tradizionali e piatti della cucina italiana.
                </p>
                <div className="flex items-center text-orange-600">
                  <Utensils className="h-5 w-5" />
                  <span className="ml-2 font-semibold">Cucina Tradizionale</span>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div 
            className="text-center mt-12"
            {...fadeInUp}
          >
            <p className="text-lg text-gray-700 mb-4">
              <strong>Fascia di prezzo:</strong> €10 - €20 a persona
            </p>
            <p className="text-gray-600">
              Menu completo con primo, secondo, contorno e acqua disponibile a pranzo
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery Section */}
      <Gallery />

      {/* Reviews Section */}
      <Reviews />

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            {...fadeInUp}
          >
            <h3 className="text-4xl font-bold mb-4">Contatti e Informazioni</h3>
            <p className="text-xl text-gray-300">
              Vieni a trovarci a Ceriale, ti aspettiamo!
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12">
            <motion.div 
              className="space-y-8"
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              <motion.div className="flex items-start space-x-4" variants={fadeInUp}>
                <MapPin className="h-6 w-6 text-orange-400 mt-1" />
                <div>
                  <h4 className="text-xl font-semibold mb-2">Indirizzo</h4>
                  <p className="text-gray-300">
                    SS 1, 269<br />
                    Ceriale, Liguria, Italia
                  </p>
                </div>
              </motion.div>

              <motion.div className="flex items-start space-x-4" variants={fadeInUp}>
                <Clock className="h-6 w-6 text-orange-400 mt-1" />
                <div>
                  <h4 className="text-xl font-semibold mb-2">Orari di Apertura</h4>
                  <div className="text-gray-300 space-y-1">
                    <p><strong>Lunedì:</strong> Chiuso</p>
                    <p><strong>Martedì - Domenica:</strong></p>
                    <p>12:00-14:30 | 19:00-23:00</p>
                    <p className="text-sm text-gray-400">
                      (Mercoledì chiusura alle 22:00)
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div className="flex items-start space-x-4" variants={fadeInUp}>
                <Star className="h-6 w-6 text-orange-400 mt-1" />
                <div>
                  <h4 className="text-xl font-semibold mb-2">Valutazioni</h4>
                  <div className="text-gray-300">
                    <p>⭐ Google: 4.4/5 (113 recensioni)</p>
                    <p>⭐ TripAdvisor: 4.1/5 (26 recensioni)</p>
                    <p className="text-sm text-orange-400 mt-2">
                      #14 di 84 ristoranti a Ceriale
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            <motion.div 
              className="bg-gray-800 rounded-lg p-8"
              {...fadeInUp}
            >
              <h4 className="text-2xl font-bold mb-6">Servizi Disponibili</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                  <span>Posti a sedere all'aperto</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                  <span>Carte di credito</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                  <span>Cibo da asporto</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                  <span>Prenotazione</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                  <span>Accessibile</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                  <span>Wi-Fi gratuito</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                  <span>Parcheggio</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                  <span>TV</span>
                </div>
              </div>

              <div className="mt-8 p-4 bg-orange-600 rounded-lg">
                <p className="text-center font-semibold">
                  "Grigliata stupenda, abbondante e saporita. 
                  Ristorante di qualità con servizio casalingo ed efficiente!"
                </p>
                <p className="text-center text-sm mt-2 text-orange-200">
                  - Recensione cliente
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Flame className="h-6 w-6 text-orange-400" />
            <h5 className="text-xl font-bold">Buffalo Grill</h5>
          </div>
          <p className="text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} Buffalo Grill. Tutti i diritti riservati.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;

