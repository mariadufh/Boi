// Initialize when page loads
onload = () => {
  document.body.classList.remove("container");
  initFlowerInteractions();
  addMouseTrackingEffect();
  initEnvelopeModal();
};

// Initialize envelope modal
function initEnvelopeModal() {
  const envelopeModal = document.getElementById('envelopeModal');
  const closeButton = document.getElementById('closeEnvelope');
  
  if (closeButton) {
    closeButton.addEventListener('click', closeEnvelope);
  }
  
  // Close envelope when clicking on backdrop
  const backdrop = document.querySelector('.envelope-backdrop');
  if (backdrop) {
    backdrop.addEventListener('click', closeEnvelope);
  }
  
  // Close envelope with Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && envelopeModal.classList.contains('open')) {
      closeEnvelope();
    }
  });
}

// Open envelope
function openEnvelope() {
  const envelopeModal = document.getElementById('envelopeModal');
  if (envelopeModal) {
    envelopeModal.classList.add('open');
  }
}

// Close envelope
function closeEnvelope() {
  const envelopeModal = document.getElementById('envelopeModal');
  if (envelopeModal) {
    envelopeModal.classList.remove('open');
  }
}

// Add interactive effects to flowers
function initFlowerInteractions() {
  const flowers = document.querySelectorAll('.flower');
  
  flowers.forEach((flower, index) => {
    flower.addEventListener('click', function(e) {
      e.preventDefault();
      // Open envelope when flower is clicked
      openEnvelope();
      
      // Add a subtle animation restart
      const rect = this.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      
      // Create a bloom effect at click point
      createBloomEffect(x, y);
    });
    
    flower.addEventListener('mouseenter', function() {
      this.style.filter = 'drop-shadow(0 0 20px rgba(107, 240, 255, 0.8))';
    });
    
    flower.addEventListener('mouseleave', function() {
      this.style.filter = 'drop-shadow(0 0 10px rgba(107, 240, 255, 0.3))';
    });
  });
}

// Create a bloom particle effect on click
function createBloomEffect(x, y) {
  const colors = ['#f672b0', '#6bf0ff', '#ffff00', '#ffffff'];
  
  for (let i = 0; i < 8; i++) {
    const particle = document.createElement('div');
    particle.className = 'bloom-particle';
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    
    const tx = (Math.random() - 0.5) * 200;
    const ty = (Math.random() - 0.5) * 200;
    particle.style.setProperty('--tx', tx + 'px');
    particle.style.setProperty('--ty', ty + 'px');
    
    document.body.appendChild(particle);
    
    // Remove particle after animation
    setTimeout(() => {
      particle.remove();
    }, 800);
  }
}

// Add smooth mouse tracking parallax effect
function addMouseTrackingEffect() {
  const flowers = document.querySelector('.flowers');
  const night = document.querySelector('.night');
  
  document.addEventListener('mousemove', (e) => {
    if (!flowers) return;
    
    const x = (window.innerWidth / 2 - e.clientX) * 0.01;
    const y = (window.innerHeight / 2 - e.clientY) * 0.01;
    
    flowers.style.transform = `scale(0.9) rotateX(${y}deg) rotateY(${x}deg)`;
    
    // Subtle night brightness change based on mouse position
    const brightness = 1 + (e.clientY / window.innerHeight) * 0.1;
    if (night) {
      night.style.filter = `blur(0.1vmin) brightness(${brightness})`;
    }
  });
}

// Add touch device support
if (window.matchMedia("(hover: none)").matches) {
  const flowers = document.querySelectorAll('.flower');
  flowers.forEach(flower => {
    flower.style.cursor = 'pointer';
  });
}
