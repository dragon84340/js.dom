
    const boxes = document.querySelectorAll('.box');

   
    document.querySelectorAll('.color-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const color = btn.dataset.color;

     
        boxes.forEach(box => {
          box.style.backgroundColor = color;
        });

        
        document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
      });
    });

    
    document.querySelector('.clear-btn').addEventListener('click', () => {
      boxes.forEach(box => {
        box.style.backgroundColor = 'white';
      });
      document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('selected'));
    });


  
  

