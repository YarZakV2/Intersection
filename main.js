 function loadImage(img) {
      const src = img.getAttribute('data-src');
      if (!src) return;

      img.src = src; 
      img.onload = () => {
        img.classList.add('loaded');
      };
      

      observer.unobserve(img);
    }


    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          loadImage(entry.target);
        }
      });
    });

  
    document.querySelectorAll('img[data-src]').forEach(img => {
      observer.observe(img);
    });


    document.getElementById('loadImagesBtn').addEventListener('click', () => {
      document.querySelectorAll('img[data-src]').forEach(img => {
        loadImage(img);
      });
    });
