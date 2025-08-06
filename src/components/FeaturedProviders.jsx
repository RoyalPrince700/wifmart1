// src/components/FeaturedProvidersSection.jsx
import React from 'react';
import avatar1 from '../assets/avatars/avatar_1.jpg';
import avatar2 from '../assets/avatars/avatar_2.jpg';
import avatar3 from '../assets/avatars/avatar_3.jpg';
import avatar4 from '../assets/avatars/avatar_4.jpg';
import avatar5 from '../assets/avatars/avatar_5.jpg';
import avatar6 from '../assets/avatars/avatar_6.jpg';
import avatar7 from '../assets/avatars/avatar_7.jpg';
import avatar8 from '../assets/avatars/avatar_8.jpg';
import avatar9 from '../assets/avatars/avatar_9.jpg';
import { FiStar } from 'react-icons/fi';

const providers = [
  { id: 1, name: 'Aisha Bello',   skill: 'Web Developer',    avatar: avatar1 },
  { id: 2, name: 'Chidi Okeke',   skill: 'Graphic Designer', avatar: avatar2 },
  { id: 3, name: 'Funke Ade',     skill: 'Makeup Artist',    avatar: avatar3 },
  { id: 4, name: 'Emeka Nnamdi',  skill: 'Nail Technician',   avatar: avatar4 },
  { id: 5, name: 'Halima Yusuf',  skill: 'Fashion Designer',  avatar: avatar5 },
  { id: 6, name: 'Ibrahim Musa',  skill: 'Photographer',      avatar: avatar6 },
  { id: 7, name: 'Joyce Nwosu',   skill: 'Content Writer',    avatar: avatar7 },
  { id: 8, name: 'Kofi Mensah',   skill: 'Digital Marketer',  avatar: avatar8 },
  { id: 9, name: 'Laila Hassan',  skill: 'UI/UX Designer',    avatar: avatar9 },
];

export const FeaturedProviders = () => (
  <section className="py-16 bg-emerald-50">
    <div className="container mx-auto px-4">
      <h2 className="text-3xl font-bold text-emerald-800 mb-8 text-center">
        4️⃣ Featured Service Providers
      </h2>
      
      <div className="flex space-x-4 overflow-x-auto md:grid md:grid-cols-3 md:gap-6 md:overflow-visible">
        {providers.map(p => (
          <div
            key={p.id}
            className="relative bg-white rounded-2xl shadow-lg p-4 w-50 border border-slate-200 flex-shrink-0"
          >
            <div className="flex items-center">
              <img
                src={p.avatar}
                alt={p.name}
                className="w-10 h-10 rounded-full object-cover border-2 border-green-100"
              />
              <div className="ml-3">
                <h4 className="font-medium text-slate-900 text-sm">{p.name}</h4>
                <p className="text-slate-600 text-xs">{p.skill}</p>
              </div>
            </div>

            {/* Rating Stars */}
            <div className="flex justify-center mt-3 mb-1">
              {[...Array(5)].map((_, i) => (
                <FiStar key={i} className="text-green-500 w-4 h-4" />
              ))}
            </div>

            {/* Progress Bar */}
            <div className="h-1.5 bg-green-100 rounded-full overflow-hidden mx-6">
              <div className="h-full bg-green-500" style={{ width: '80%' }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default FeaturedProviders;
