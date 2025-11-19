import React, { useState } from 'react';
import { MenuItem } from '../types';

const MEATS: MenuItem[] = [
  { id: '1', name: 'Atlas Beef Rib', description: 'Slow-smoked for 12 hours over oak, za\'atar crust, pomegranate molasses glaze.', price: '48', category: 'meats' },
  { id: '2', name: 'Cedar Plank Salmon', description: 'Wild-caught, sumac rub, preserved lemon butter, charred skin.', price: '36', category: 'meats' },
  { id: '3', name: 'Lamb Shoulder 12h', description: 'Pulled lamb, harissa infusion, apricot wood smoke, mint yogurt.', price: '42', category: 'meats' },
  { id: '4', name: 'Wagyu Brisket', description: 'Texas style with an Agadir twist. Coffee and cardamom rub.', price: '55', category: 'meats' },
];

const SIDES: MenuItem[] = [
  { id: '5', name: 'Charred Eggplant', description: 'Smoked puree, tahini, pine nuts, olive oil.', price: '14', category: 'sides' },
  { id: '6', name: 'Truffle Mac & Cheese', description: 'Aged cheddar, smoked gouda, black truffle crumb.', price: '18', category: 'sides' },
  { id: '7', name: 'Heirloom Carrots', description: 'Roasted in embers, honey-cumin glaze, labneh.', price: '12', category: 'sides' },
];

const SPIRITS: MenuItem[] = [
  { id: '8', name: 'The Marrakesh Express', description: 'Rye whiskey, fig syrup, walnut bitters, smoke bubble.', price: '22', category: 'spirits' },
  { id: '9', name: 'Desert Mirage', description: 'Mezcal, prickly pear, lime, agave, chili salt rim.', price: '20', category: 'spirits' },
  { id: '10', name: 'Old Ember', description: 'Bourbon, maple, orange peel, torched cinnamon stick.', price: '18', category: 'spirits' },
];

const Menu: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'meats' | 'sides' | 'spirits'>('meats');

  const items = activeCategory === 'meats' ? MEATS : activeCategory === 'sides' ? SIDES : SPIRITS;

  return (
    <section className="py-32 bg-smoke-950 relative" id="menu">
       {/* Decorative background elements */}
       <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-amber-900/5 to-transparent pointer-events-none"></div>
       
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-amber-600 font-sans text-xs tracking-[0.4em] uppercase">Gastronomy</span>
          <h2 className="font-display text-5xl text-ember-50 mt-4 mb-8">The Menu</h2>
          
          <div className="flex justify-center gap-8 border-b border-neutral-800 pb-1">
            {['meats', 'sides', 'spirits'].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat as any)}
                className={`pb-4 text-sm tracking-widest uppercase transition-all duration-300 relative ${
                  activeCategory === cat ? 'text-amber-500' : 'text-neutral-500 hover:text-neutral-300'
                }`}
              >
                {cat}
                {activeCategory === cat && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]"></span>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-12">
          {items.map((item) => (
            <div key={item.id} className="flex flex-col md:flex-row md:justify-between md:items-end group border-b border-neutral-900 pb-6 hover:border-neutral-800 transition-colors">
              <div className="mb-2 md:mb-0">
                <h3 className="font-display text-2xl text-ember-100 group-hover:text-amber-500 transition-colors duration-300 flex items-center gap-4">
                  {item.name}
                </h3>
                <p className="font-serif text-neutral-400 italic mt-1 max-w-md">{item.description}</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="hidden md:block h-[1px] w-32 bg-neutral-800"></div>
                <span className="font-sans text-xl font-light text-amber-500">${item.price}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;