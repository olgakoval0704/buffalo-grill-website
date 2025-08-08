import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const Reviews = () => {
  const reviews = [
    {
      name: "Luca",
      rating: 5,
      date: "6 mesi fa",
      platform: "Google",
      text: "Abbiamo mangiato una grigliata stupenda, abbondante saporita e cotta alla perfezione. Anche il tagliere di affettati formaggi e fritti era molto buono. Ristorante alla mano e di qualità, servizio casalingo ed efficiente. Rapporto qualità prezzo ottimo.",
      scores: {
        food: 5,
        service: 4,
        atmosphere: 4
      },
      mealType: "Pranzo"
    },
    {
      name: "Laura Ghio",
      rating: 5,
      date: "9 mesi fa",
      platform: "Google",
      text: "La padrona è fantastica, il cibo è abbondante e buono. Il costo del pranzo è calmierato. Che volete per 12 €? C'è primo, secondo con contorno ed acqua. Consigliatissimo",
      scores: {
        food: 5,
        service: 5,
        atmosphere: 5
      },
      mealType: "Pranzo",
      priceRange: "€10–20",
      recommendedDish: "Pizza Vegetariana"
    },
    {
      name: "Silvio Pamato",
      rating: 5,
      date: "9 mesi fa",
      platform: "Google",
      text: "Abbiamo cenato in questo ristorante di sabato sera. Pizza e carne alla brace davvero ottimi. Il proprietario è stato così gentile nel cambiare il pollo con due costine, in più il sabato c'è anche Zio Pino che anima la serata. Piatti generosi.",
      scores: {
        food: 5,
        service: 5,
        atmosphere: 5
      },
      mealType: "Cena",
      priceRange: "€10–20"
    }
  ];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`h-4 w-4 ${
          index < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  return (
    <section id="reviews" className="py-20 bg-gradient-to-b from-orange-50 to-amber-50">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          {...fadeInUp}
        >
          <h3 className="text-4xl font-bold text-gray-800 mb-4">Cosa Dicono i Nostri Clienti</h3>
          <p className="text-xl text-gray-600 mb-8">
            Le recensioni autentiche dei nostri ospiti
          </p>
          
          {/* Rating Summary */}
          <div className="flex justify-center items-center space-x-8 mb-8">
            <div className="text-center">
              <div className="flex items-center justify-center space-x-2 mb-2">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" 
                  alt="Google" 
                  className="h-6 w-6"
                />
                <span className="text-2xl font-bold text-gray-800">4.4</span>
                <div className="flex">{renderStars(4)}</div>
              </div>
              <p className="text-sm text-gray-600">113 recensioni</p>
            </div>
            
            <div className="text-center">
              <div className="flex items-center justify-center space-x-2 mb-2">
                <span className="text-lg font-semibold text-green-600">TripAdvisor</span>
                <span className="text-2xl font-bold text-gray-800">4.1</span>
                <div className="flex">{renderStars(4)}</div>
              </div>
              <p className="text-sm text-gray-600">26 recensioni</p>
            </div>
          </div>

          <div className="bg-orange-100 rounded-lg p-4 inline-block">
            <p className="text-orange-800 font-semibold">
              🏆 #14 di 84 ristoranti a Ceriale
            </p>
          </div>
        </motion.div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h4 className="font-bold text-gray-800 text-lg">{review.name}</h4>
                  <p className="text-sm text-gray-500">{review.date} su {review.platform}</p>
                </div>
                <div className="flex">{renderStars(review.rating)}</div>
              </div>

              {/* Quote Icon */}
              <Quote className="h-8 w-8 text-orange-300 mb-4" />

              {/* Review Text */}
              <p className="text-gray-700 mb-6 leading-relaxed">
                "{review.text}"
              </p>

              {/* Scores */}
              <div className="space-y-2 mb-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Cibo:</span>
                  <div className="flex">{renderStars(review.scores.food)}</div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Servizio:</span>
                  <div className="flex">{renderStars(review.scores.service)}</div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Atmosfera:</span>
                  <div className="flex">{renderStars(review.scores.atmosphere)}</div>
                </div>
              </div>

              {/* Additional Info */}
              <div className="border-t pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Tipo pasto:</span>
                  <span className="font-semibold text-gray-800">{review.mealType}</span>
                </div>
                {review.priceRange && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Prezzo:</span>
                    <span className="font-semibold text-gray-800">{review.priceRange}</span>
                  </div>
                )}
                {review.recommendedDish && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Piatto consigliato:</span>
                    <span className="font-semibold text-orange-600">{review.recommendedDish}</span>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div 
          className="text-center mt-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="bg-white rounded-xl shadow-lg p-8 max-w-2xl mx-auto">
            <h4 className="text-2xl font-bold text-gray-800 mb-4">
              Vuoi lasciare anche tu una recensione?
            </h4>
            <p className="text-gray-600 mb-6">
              La tua opinione è importante per noi e aiuta altri clienti a scoprire il Buffalo Grill
            </p>
            <div className="flex justify-center space-x-4">
              <a
                href="https://www.google.com/search?q=buffalo+grill+ceriale"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-300"
              >
                Recensisci su Google
              </a>
              <a
                href="https://www.tripadvisor.it/Restaurant_Review-g1184251-d23365922-Reviews-Buffalo_Grill-Ceriale_Italian_Riviera_Liguria.html"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-300"
              >
                Recensisci su TripAdvisor
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Reviews;

