import React from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';

const MotionDiv = motion.div;
const MotionButton = motion.button;

const ProductCard = ({ product }) => {
  return (
    <MotionDiv
      className="product-card"
      whileHover={{ y: -10 }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <img src={product.image} alt={product.name} className="product-image" />
      <div className="product-info">
        <h3>{product.name}</h3>
        <p style={{ color: '#666', fontSize: '0.9rem', marginBottom: '1rem' }}>{product.category}</p>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontWeight: 700, fontSize: '1.2rem' }}>${product.price}</span>
          <MotionButton
            className="btn-add"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            style={{ 
              background: '#1a1a1a', 
              color: 'white', 
              width: '40px', 
              height: '40px', 
              borderRadius: '50%', 
              display: 'flex', 
              justifyContent: 'center', 
              alignItems: 'center' 
            }}
          >
            <Plus size={20} />
          </MotionButton>
        </div>
      </div>
    </MotionDiv>
  );
};

export default ProductCard;
