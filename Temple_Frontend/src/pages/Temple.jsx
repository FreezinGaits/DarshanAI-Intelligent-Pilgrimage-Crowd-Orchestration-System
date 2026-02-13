import React from 'react';

// You can replace this with your actual temple data
const temples = [
  {
    name: "Golden Temple",
    location: "Amritsar, India",
    description: "The holiest Gurdwara and the most important pilgrimage site of Sikhism.",
    imageUrl: "https://images.unsplash.com/photo-1587899765386-44485597d025?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%D&auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Angkor Wat",
    location: "Siem Reap, Cambodia",
    description: "A massive stone temple complex built during the Khmer Empire.",
    imageUrl: "https://images.unsplash.com/photo-1569952186980-5a3d0b3a31f3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%D&auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Kinkaku-ji",
    location: "Kyoto, Japan",
    description: "A Zen Buddhist temple, with its top two floors completely covered in gold leaf.",
    imageUrl: "https://images.unsplash.com/photo-1526481280643-33c94665b6dc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%D&auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Paro Taktsang",
    location: "Paro, Bhutan",
    description: "Known as the Tiger's Nest, a sacred Vajrayana Himalayan Buddhist site.",
    imageUrl: "https://images.unsplash.com/photo-1605300171257-236b23d13146?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%D&auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Wat Rong Khun",
    location: "Chiang Rai, Thailand",
    description: "The White Temple, a unique contemporary, unconventional Buddhist temple.",
    imageUrl: "https://images.unsplash.com/photo-1596540941585-611723f6d773?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%D&auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Borobudur",
    location: "Java, Indonesia",
    description: "The world's largest Buddhist temple, with nine stacked platforms and a central dome.",
    imageUrl: "https://images.unsplash.com/photo-1611625995133-a249c53835f1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%D&auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Tanah Lot",
    location: "Bali, Indonesia",
    description: "A stunning rock formation off the Indonesian island of Bali, home to a Hindu pilgrimage temple.",
    imageUrl: "https://images.unsplash.com/photo-1587542981691-1c20e5c91b15?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%D&auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Meenakshi Temple",
    location: "Madurai, India",
    description: "A historic Hindu temple famous for its towering gopurams covered in colorful figures.",
    imageUrl: "https://images.unsplash.com/photo-1596163353462-8b6f3a38d223?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%D&auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Bagan Temples",
    location: "Bagan, Myanmar",
    description: "An ancient city with over 2,000 Buddhist temples and pagodas.",
    imageUrl: "https://images.unsplash.com/photo-1589912803885-a7b05b38778f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%D&auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Prambanan",
    location: "Java, Indonesia",
    description: "A magnificent 9th-century Hindu temple compound, a UNESCO World Heritage site.",
    imageUrl: "https://images.unsplash.com/photo-1621383849111-91d848411b23?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%D&auto=format&fit=crop&w=800&q=80"
  }
];

export default function Temple() {
  return (
    <section className="w-full min-h-screen bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900">Sacred Architectures</h1>
        <p className="mt-4 text-lg text-gray-600">Explore majestic temples from around the world.</p>
      </div>
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {temples.map((temple, index) => (
          <div key={index} className="bg-white rounded-2xl shadow-lg group overflow-hidden transition-shadow duration-300 hover:shadow-xl">
            <div className="relative overflow-hidden aspect-video">
              <img 
                src={temple.imageUrl} 
                alt={temple.name} 
                className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110" 
                onError={(e) => { e.target.onerror = null; e.target.src='https://placehold.co/800x450/cccccc/e0e0e0?text=Image+Not+Found'; }}
              />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-1">{temple.name}</h3>
              <p className="text-sm text-gray-500 mb-3">{temple.location}</p>
              <p className="text-sm text-gray-700 leading-relaxed">{temple.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}