import React, { useState, useEffect } from 'react';
import { 
  Mountain, 
  Waves, 
  Tent, 
  Backpack, 
  Compass, 
  Camera, 
  ShoppingCart, 
  Heart, 
  Star, 
  MapPin, 
  Calendar, 
  Users, 
  ArrowRight,
  Menu,
  X,
  Search,
  Filter,
  Clock,
  DollarSign,
  Play,
  ChevronDown,
  ChevronUp,
  Phone,
  Mail,
  Instagram,
  Facebook
} from 'lucide-react';

// Import data
import { destinations } from '../data/destinations';
import { products } from '../data/products';

const OutdoorGearWebsite = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedLocation, setExpandedLocation] = useState(null);

  // Cart functionality
  const addToCart = (product, type, days = 1) => {
    const cartItem = {
      ...product,
      cartType: type,
      days: type === 'rent' ? days : 1,
      totalPrice: type === 'rent' ? product.rentPrice * days : product.price,
      id: `${product.id}-${type}-${Date.now()}`
    };
    setCart([...cart, cartItem]);
  };

  const removeFromCart = (itemId) => {
    setCart(cart.filter(item => item.id !== itemId));
  };

  const toggleFavorite = (productId) => {
    setFavorites(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Navigation Component
  const Navigation = () => (
    <nav className="fixed top-0 w-full bg-[#2C3639]/95 backdrop-blur-sm z-50 border-b border-[#3F4E4F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <Mountain className="w-8 h-8 text-[#A27B5C]" />
            <span className="text-xl font-bold text-[#DCD7C9]">WildGear</span>
          </div>
          
          <div className="hidden md:flex space-x-8">
            {['home', 'destinations', 'gear', 'education', 'about'].map((section) => (
              <button
                key={section}
                onClick={() => setActiveSection(section)}
                className={`px-3 py-2 text-sm font-medium transition-colors capitalize ${
                  activeSection === section 
                    ? 'text-[#A27B5C] border-b-2 border-[#A27B5C]' 
                    : 'text-[#DCD7C9] hover:text-[#A27B5C]'
                }`}
              >
                {section}
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-4">
            <button className="relative">
              <ShoppingCart className="w-6 h-6 text-[#DCD7C9]" />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#A27B5C] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cart.length}
                </span>
              )}
            </button>
            
            <button 
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6 text-[#DCD7C9]" /> : <Menu className="w-6 h-6 text-[#DCD7C9]" />}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-[#2C3639] border-t border-[#3F4E4F]">
          <div className="px-4 py-2 space-y-2">
            {['home', 'destinations', 'gear', 'education', 'about'].map((section) => (
              <button
                key={section}
                onClick={() => {
                  setActiveSection(section);
                  setIsMenuOpen(false);
                }}
                className={`block w-full text-left px-3 py-2 text-sm font-medium transition-colors capitalize ${
                  activeSection === section ? 'text-[#A27B5C]' : 'text-[#DCD7C9] hover:text-[#A27B5C]'
                }`}
              >
                {section}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );

  // Hero Section
  const HeroSection = () => (
    <section className="relative h-screen flex items-center justify-center bg-gradient-to-br from-[#2C3639] to-[#3F4E4F]">
      <div className="absolute inset-0 bg-black/30"></div>
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1464822759844-d150f6970431?w=1920&h=1080&fit=crop')"
        }}
      ></div>
      
      <div className="relative z-10 text-center max-w-4xl mx-auto px-4 fade-in-up">
        <h1 className="hero-title text-5xl md:text-7xl font-bold text-white mb-6">
          Jelajahi <span className="text-[#A27B5C]">Alam</span> Indonesia
        </h1>
        <p className="hero-subtitle text-xl md:text-2xl text-[#DCD7C9] mb-8 max-w-2xl mx-auto">
          Temukan destinasi outdoor terbaik, gear berkualitas, dan pengetahuan mendalam tentang alam Indonesia
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={() => setActiveSection('destinations')}
            className="btn-primary bg-[#A27B5C] hover:bg-[#A27B5C]/80 text-white px-8 py-4 rounded-lg font-semibold flex items-center justify-center space-x-2 transition-all"
          >
            <Compass className="w-5 h-5" />
            <span>Eksplorasi Destinasi</span>
          </button>
          <button 
            onClick={() => setActiveSection('gear')}
            className="border-2 border-[#A27B5C] text-[#A27B5C] hover:bg-[#A27B5C] hover:text-white px-8 py-4 rounded-lg font-semibold flex items-center justify-center space-x-2 transition-all"
          >
            <Backpack className="w-5 h-5" />
            <span>Lihat Gear</span>
          </button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-8 h-8 text-[#A27B5C]" />
      </div>
    </section>
  );

  // Destinations Section
  const DestinationsSection = () => (
    <section className="py-20 bg-[#DCD7C9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-4xl font-bold text-[#2C3639] mb-4">Destinasi Pilihan</h2>
          <p className="text-xl text-[#3F4E4F] max-w-2xl mx-auto">
            Jelajahi keindahan alam Indonesia dari puncak gunung hingga pantai eksotis
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((destination, index) => (
            <div key={destination.id} className="card-hover bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="relative">
                <img 
                  src={destination.image} 
                  alt={destination.name}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    destination.type === 'mountain' 
                      ? 'bg-[#A27B5C] text-white' 
                      : destination.type === 'beach'
                      ? 'bg-blue-500 text-white'
                      : 'bg-green-500 text-white'
                  }`}>
                    {destination.type === 'mountain' ? <Mountain className="w-3 h-3 inline mr-1" /> 
                     : destination.type === 'beach' ? <Waves className="w-3 h-3 inline mr-1" />
                     : <MapPin className="w-3 h-3 inline mr-1" />}
                    {destination.type === 'mountain' ? 'Gunung' 
                     : destination.type === 'beach' ? 'Pantai' 
                     : 'Danau'}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-[#2C3639] mb-2">{destination.name}</h3>
                <div className="flex items-center text-[#3F4E4F] mb-2">
                  <MapPin className="w-4 h-4 mr-1" />
                  <span className="text-sm">{destination.location}</span>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <span className="text-xs text-[#3F4E4F]">Tingkat</span>
                    <p className="font-semibold text-[#2C3639]">{destination.difficulty}</p>
                  </div>
                  <div>
                    <span className="text-xs text-[#3F4E4F]">Durasi</span>
                    <p className="font-semibold text-[#2C3639]">{destination.duration}</p>
                  </div>
                </div>

                <p className="text-[#3F4E4F] text-sm mb-4">{destination.description}</p>

                <button 
                  onClick={() => setExpandedLocation(expandedLocation === destination.id ? null : destination.id)}
                  className="w-full bg-[#A27B5C] hover:bg-[#A27B5C]/80 text-white py-2 px-4 rounded-lg font-semibold flex items-center justify-center space-x-2 transition-all"
                >
                  <span>Detail & Tips</span>
                  {expandedLocation === destination.id ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>

                {expandedLocation === destination.id && (
                  <div className="mt-4 p-4 bg-[#DCD7C9] rounded-lg fade-in-up">
                    <h4 className="font-semibold text-[#2C3639] mb-2">Tips Perjalanan:</h4>
                    <ul className="space-y-1 mb-4">
                      {destination.tips.map((tip, index) => (
                        <li key={index} className="text-sm text-[#3F4E4F] flex items-start">
                          <span className="w-1 h-1 bg-[#A27B5C] rounded-full mt-2 mr-2 flex-shrink-0"></span>
                          {tip}
                        </li>
                      ))}
                    </ul>
                    
                    <div className="grid grid-cols-2 gap-4 text-xs">
                      <div>
                        <span className="font-semibold text-[#2C3639]">Waktu Terbaik:</span>
                        <p className="text-[#3F4E4F]">{destination.bestTime?.join(', ')}</p>
                      </div>
                      <div>
                        <span className="font-semibold text-[#2C3639]">Izin:</span>
                        <p className="text-[#3F4E4F]">{destination.permits}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  // Gear Section
  const GearSection = () => (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-4xl font-bold text-[#2C3639] mb-4">Gear & Equipment</h2>
          <p className="text-xl text-[#3F4E4F] max-w-2xl mx-auto">
            Sewa atau beli peralatan outdoor berkualitas tinggi untuk petualangan Anda
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 mb-8">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#3F4E4F] w-5 h-5" />
              <input
                type="text"
                placeholder="Cari gear..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-[#3F4E4F]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A27B5C]"
              />
            </div>
          </div>
          
          <div className="flex gap-2 overflow-x-auto pb-2">
            {[
              { id: 'all', name: 'Semua', icon: Filter },
              { id: 'tent', name: 'Tenda', icon: Tent },
              { id: 'backpack', name: 'Tas', icon: Backpack },
              { id: 'sleeping-bag', name: 'Sleeping Bag', icon: Clock },
              { id: 'hiking-boots', name: 'Sepatu', icon: Mountain },
              { id: 'cooking', name: 'Masak', icon: DollarSign },
              { id: 'lighting', name: 'Lampu', icon: Star },
              { id: 'clothing', name: 'Pakaian', icon: Users }
            ].map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all ${
                    selectedCategory === category.id
                      ? 'bg-[#A27B5C] text-white'
                      : 'bg-[#DCD7C9] text-[#2C3639] hover:bg-[#A27B5C]/10'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{category.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div key={product.id} className="card-hover bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-[#DCD7C9]">
              <div className="relative">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-48 object-cover"
                />
                <button 
                  onClick={() => toggleFavorite(product.id)}
                  className="absolute top-3 right-3 p-2 bg-white/80 rounded-full hover:bg-white transition-all"
                >
                  <Heart className={`w-5 h-5 ${favorites.includes(product.id) ? 'text-red-500 fill-current' : 'text-[#3F4E4F]'}`} />
                </button>
                <div className="absolute bottom-3 left-3">
                  <div className="flex items-center space-x-1 bg-white/90 px-2 py-1 rounded">
                    <Star className="w-3 h-3 text-yellow-500 fill-current" />
                    <span className="text-xs font-semibold">{product.rating}</span>
                    <span className="text-xs text-gray-500">({product.reviews || 0})</span>
                  </div>
                </div>
                
                {!product.inStock && (
                  <div className="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded text-xs font-semibold">
                    Stok Habis
                  </div>
                )}
              </div>
              
              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-bold text-[#2C3639]">{product.name}</h3>
                  <span className="text-xs bg-[#DCD7C9] text-[#2C3639] px-2 py-1 rounded">{product.brand}</span>
                </div>
                <p className="text-[#3F4E4F] text-sm mb-3">{product.description}</p>
                
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-[#2C3639] mb-1">Fitur Utama:</h4>
                  <ul className="text-xs text-[#3F4E4F] space-y-1">
                    {product.features?.slice(0, 3).map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <span className="w-1 h-1 bg-[#A27B5C] rounded-full mt-2 mr-2 flex-shrink-0"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-[#3F4E4F]">Beli:</span>
                    <span className="font-bold text-[#2C3639]">Rp {product.price.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-[#3F4E4F]">Sewa/hari:</span>
                    <span className="font-bold text-[#A27B5C]">Rp {product.rentPrice.toLocaleString()}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <button 
                    onClick={() => addToCart(product, 'buy')}
                    disabled={!product.inStock}
                    className={`w-full py-2 px-4 rounded-lg font-semibold flex items-center justify-center space-x-2 transition-all ${
                      product.inStock 
                        ? 'bg-[#2C3639] hover:bg-[#2C3639]/80 text-white' 
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    <ShoppingCart className="w-4 h-4" />
                    <span>{product.inStock ? 'Beli Sekarang' : 'Stok Habis'}</span>
                  </button>
                  <button 
                    onClick={() => addToCart(product, 'rent', 3)}
                    disabled={!product.inStock}
                    className={`w-full py-2 px-4 rounded-lg font-semibold flex items-center justify-center space-x-2 transition-all ${
                      product.inStock 
                        ? 'bg-[#A27B5C] hover:bg-[#A27B5C]/80 text-white' 
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    <Clock className="w-4 h-4" />
                    <span>{product.inStock ? 'Sewa 3 Hari' : 'Tidak Tersedia'}</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <Search className="w-12 h-12 text-[#3F4E4F] mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-[#2C3639] mb-2">Produk tidak ditemukan</h3>
            <p className="text-[#3F4E4F]">Coba ubah kata kunci pencarian atau kategori</p>
          </div>
        )}
      </div>
    </section>
  );

  // Education Section
  const EducationSection = () => (
    <section className="py-20 bg-[#3F4E4F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-4xl font-bold text-[#DCD7C9] mb-4">Edukasi Alam</h2>
          <p className="text-xl text-[#DCD7C9]/80 max-w-2xl mx-auto">
            Pelajari teknik outdoor, keselamatan, dan pelestarian alam Indonesia
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              title: 'Teknik Mendaki Gunung',
              description: 'Pelajari teknik dasar mendaki yang aman dan efisien',
              icon: Mountain,
              lessons: ['Persiapan fisik', 'Teknik berjalan', 'Navigasi dasar'],
              duration: '45 menit',
              level: 'Pemula',
              students: 1250
            },
            {
              title: 'Survival di Alam Liar',
              description: 'Keterampilan bertahan hidup dalam situasi darurat',
              icon: Compass,
              lessons: ['Mencari air', 'Membuat shelter', 'Sinyal darurat'],
              duration: '60 menit',
              level: 'Menengah',
              students: 890
            },
            {
              title: 'Fotografi Alam',
              description: 'Teknik mengabadikan keindahan alam Indonesia',
              icon: Camera,
              lessons: ['Komposisi landscape', 'Golden hour', 'Wildlife photography'],
              duration: '30 menit',
              level: 'Pemula',
              students: 2100
            },
            {
              title: 'Leave No Trace',
              description: 'Prinsip menjaga kelestarian alam untuk generasi mendatang',
              icon: Heart,
              lessons: ['Etika outdoor', 'Waste management', 'Konservasi alam'],
              duration: '25 menit',
              level: 'Semua Level',
              students: 3400
            },
            {
              title: 'Cuaca & Iklim',
              description: 'Memahami pola cuaca untuk perencanaan trip yang aman',
              icon: Calendar,
              lessons: ['Membaca cuaca', 'Musim hujan vs kemarau', 'Antisipasi badai'],
              duration: '35 menit',
              level: 'Menengah',
              students: 567
            },
            {
              title: 'Pertolongan Pertama',
              description: 'Penanganan medis dasar di lokasi terpencil',
              icon: Users,
              lessons: ['Luka ringan', 'Hipotermia', 'Altitude sickness'],
              duration: '50 menit',
              level: 'Penting',
              students: 1890
            }
          ].map((course, index) => {
            const Icon = course.icon;
            return (
              <div key={index} className="card-hover bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="bg-[#A27B5C] p-3 rounded-lg">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-[#2C3639]">{course.title}</h3>
                    <div className="flex items-center space-x-3 text-sm text-[#3F4E4F]">
                      <div className="flex items-center">
                        <Clock className="w-3 h-3 mr-1" />
                        <span>{course.duration}</span>
                      </div>
                      <div className="flex items-center">
                        <Users className="w-3 h-3 mr-1" />
                        <span>{course.students} siswa</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="mb-4">
                  <span className={`inline-block px-2 py-1 rounded text-xs font-semibold ${
                    course.level === 'Pemula' ? 'bg-green-100 text-green-800' :
                    course.level === 'Menengah' ? 'bg-yellow-100 text-yellow-800' :
                    course.level === 'Penting' ? 'bg-red-100 text-red-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {course.level}
                  </span>
                </div>
                
                <p className="text-[#3F4E4F] mb-4">{course.description}</p>
                
                <div className="mb-6">
                  <h4 className="font-semibold text-[#2C3639] mb-2">Yang akan dipelajari:</h4>
                  <ul className="space-y-1">
                    {course.lessons.map((lesson, lessonIndex) => (
                      <li key={lessonIndex} className="text-sm text-[#3F4E4F] flex items-start">
                        <span className="w-1 h-1 bg-[#A27B5C] rounded-full mt-2 mr-2 flex-shrink-0"></span>
                        {lesson}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <button className="w-full btn-primary bg-[#A27B5C] hover:bg-[#A27B5C]/80 text-white py-3 px-4 rounded-lg font-semibold flex items-center justify-center space-x-2 transition-all">
                  <Play className="w-4 h-4" />
                  <span>Mulai Belajar</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );

  // About Section
  const AboutSection = () => (
    <section className="py-20 bg-[#DCD7C9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="fade-in-up">
            <h2 className="text-4xl font-bold text-[#2C3639] mb-6">Tentang WildGear</h2>
            <p className="text-lg text-[#3F4E4F] mb-6">
              WildGear adalah platform lengkap untuk para pecinta alam Indonesia. Kami menyediakan informasi destinasi, 
              gear berkualitas, dan edukasi komprehensif untuk mendukung petualangan outdoor yang aman dan bertanggung jawab.
            </p>
            <p className="text-lg text-[#3F4E4F] mb-8">
              Dengan pengalaman lebih dari 10 tahun di industri outdoor, kami berkomitmen untuk melestarikan keindahan 
              alam Indonesia sambil memfasilitasi eksplorasi yang bertanggung jawab.
            </p>
            
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-[#A27B5C] mb-2">500+</div>
                <div className="text-[#3F4E4F]">Destinasi Terdaftar</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#A27B5C] mb-2">10K+</div>
                <div className="text-[#3F4E4F]">Petualang Bergabung</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#A27B5C] mb-2">1000+</div>
                <div className="text-[#3F4E4F]">Gear Tersedia</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#A27B5C] mb-2">50+</div>
                <div className="text-[#3F4E4F]">Materi Edukasi</div>
              </div>
            </div>

            <div className="flex space-x-4">
              <button className="btn-primary bg-[#A27B5C] hover:bg-[#A27B5C]/80 text-white px-6 py-3 rounded-lg font-semibold flex items-center space-x-2 transition-all">
                <Users className="w-5 h-5" />
                <span>Bergabung Sekarang</span>
              </button>
              <button className="border-2 border-[#A27B5C] text-[#A27B5C] hover:bg-[#A27B5C] hover:text-white px-6 py-3 rounded-lg font-semibold transition-all">
                Hubungi Kami
              </button>
            </div>
          </div>
          
          <div className="relative fade-in-up">
            <img 
              src="https://images.unsplash.com/photo-1551632811-561732d1e306?w=600&h=400&fit=crop" 
              alt="Tim WildGear"
              className="rounded-xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -left-6 bg-[#A27B5C] text-white p-6 rounded-xl shadow-lg">
              <div className="text-2xl font-bold">Sejak 2014</div>
              <div className="text-sm opacity-90">Melayani Petualang Indonesia</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  // Footer
  const Footer = () => (
    <footer className="bg-[#2C3639] text-[#DCD7C9] py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Mountain className="w-8 h-8 text-[#A27B5C]" />
              <span className="text-xl font-bold">WildGear</span>
            </div>
            <p className="text-[#DCD7C9]/80 mb-4">
              Platform terpercaya untuk petualangan outdoor Indonesia. Jelajahi, belajar, dan lestarikan alam bersama kami.
            </p>
            <div className="flex space-x-4">
              <button className="bg-[#3F4E4F] hover:bg-[#A27B5C] p-2 rounded-lg transition-all">
                <Instagram className="w-5 h-5" />
              </button>
              <button className="bg-[#3F4E4F] hover:bg-[#A27B5C] p-2 rounded-lg transition-all">
                <Facebook className="w-5 h-5" />
              </button>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Destinasi</h3>
            <ul className="space-y-2 text-[#DCD7C9]/80">
              <li><a href="#" className="hover:text-[#A27B5C] transition-colors">Gunung Indonesia</a></li>
              <li><a href="#" className="hover:text-[#A27B5C] transition-colors">Pantai Eksotis</a></li>
              <li><a href="#" className="hover:text-[#A27B5C] transition-colors">Hutan Tropis</a></li>
              <li><a href="#" className="hover:text-[#A27B5C] transition-colors">Danau & Air Terjun</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Layanan</h3>
            <ul className="space-y-2 text-[#DCD7C9]/80">
              <li><a href="#" className="hover:text-[#A27B5C] transition-colors">Sewa Gear</a></li>
              <li><a href="#" className="hover:text-[#A27B5C] transition-colors">Jual Gear</a></li>
              <li><a href="#" className="hover:text-[#A27B5C] transition-colors">Trip Organizer</a></li>
              <li><a href="#" className="hover:text-[#A27B5C] transition-colors">Edukasi Online</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Kontak</h3>
            <div className="space-y-3 text-[#DCD7C9]/80">
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>+62 812-3456-7890</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>info@wildgear.id</span>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 mt-1" />
                <span>Jakarta, Indonesia</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-[#3F4E4F] mt-12 pt-8 text-center text-[#DCD7C9]/60">
          <p>&copy; 2025 WildGear Indonesia. Semua hak dilindungi undang-undang.</p>
        </div>
      </div>
    </footer>
  );

  // Shopping Cart Sidebar
  const CartSidebar = () => {
    if (cart.length === 0) return null;

    return (
      <div className="fixed bottom-4 right-4 bg-[#A27B5C] text-white p-4 rounded-lg shadow-lg z-40 max-w-sm">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-2">
            <ShoppingCart className="w-5 h-5" />
            <span className="font-semibold">{cart.length} item dalam keranjang</span>
          </div>
          <button 
            onClick={() => setCart([])}
            className="text-white/80 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        
        <div className="max-h-48 overflow-y-auto mb-3 space-y-2">
          {cart.slice(-3).map((item) => (
            <div key={item.id} className="bg-white/10 p-2 rounded text-sm">
              <div className="font-medium">{item.name}</div>
              <div className="text-xs opacity-90">
                {item.cartType === 'rent' ? `Sewa ${item.days} hari` : 'Beli'} - 
                Rp {item.totalPrice.toLocaleString()}
              </div>
            </div>
          ))}
          {cart.length > 3 && (
            <div className="text-xs opacity-75 text-center">
              +{cart.length - 3} item lainnya
            </div>
          )}
        </div>
        
        <div className="text-sm opacity-90 mb-3">
          Total: Rp {cart.reduce((sum, item) => sum + item.totalPrice, 0).toLocaleString()}
        </div>
        
        <div className="flex space-x-2">
          <button className="flex-1 bg-white text-[#A27B5C] px-3 py-2 rounded font-semibold text-sm hover:bg-gray-100 transition-all">
            Lihat Keranjang
          </button>
          <button className="flex-1 bg-[#2C3639] text-white px-3 py-2 rounded font-semibold text-sm hover:bg-[#2C3639]/80 transition-all">
            Checkout
          </button>
        </div>
      </div>
    );
  };

  // Main render function
  const renderActiveSection = () => {
    switch(activeSection) {
      case 'home':
        return (
          <>
            <HeroSection />
            <DestinationsSection />
            <GearSection />
            <EducationSection />
            <AboutSection />
          </>
        );
      case 'destinations':
        return (
          <div className="pt-8">
            <DestinationsSection />
          </div>
        );
      case 'gear':
        return (
          <div className="pt-8">
            <GearSection />
          </div>
        );
      case 'education':
        return (
          <div className="pt-8">
            <EducationSection />
          </div>
        );
      case 'about':
        return (
          <div className="pt-8">
            <AboutSection />
          </div>
        );
      default:
        return (
          <>
            <HeroSection />
            <DestinationsSection />
            <GearSection />
            <EducationSection />
            <AboutSection />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main className="pt-16">
        {renderActiveSection()}
      </main>
      <Footer />
      <CartSidebar />
    </div>
  );
};

export default OutdoorGearWebsite;