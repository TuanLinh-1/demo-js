const PIECES = [
  {id:'top',    src:'assets/letter_top.png'},
  {id:'left',   src:'assets/letter_left.png'},
  {id:'right',  src:'assets/letter_right.png'},
  {id:'bottom', src:'assets/letter_bottom.png'}
];

const tray = document.getElementById('tray');
const slots = Array.from(document.querySelectorAll('#board .slot'));
const statusBox = document.getElementById('status');
const resetBtn = document.getElementById('reset');

function initGame(){
  // Reset tray
  tray.innerHTML = '';
  statusBox.textContent = '';
  // Create tray pieces
  PIECES.slice().sort(()=>Math.random()-0.5).forEach(p=>{
    const img = document.createElement('img');
    img.src = p.src;
    img.alt = p.id;
    img.id = 'drag-'+p.id;
    img.draggable = true;
    img.dataset.piece = p.id;
    img.addEventListener('dragstart', (e)=>{
      e.dataTransfer.setData('text/plain', p.id);
      // optional drag image
      // e.dataTransfer.setDragImage(img, img.width/2, img.height/2);
    });
    tray.appendChild(img);
  });

  // Reset slots
  slots.forEach(slot=>{
    slot.classList.remove('filled','hover');
    // restore background image outline
    const id = slot.dataset.slot;
    slot.style.backgroundImage = `url('assets/letter_${id}.png')`;
    // remove placed content if any
    while (slot.firstChild) slot.removeChild(slot.firstChild);

    slot.addEventListener('dragover', (e)=>{
      e.preventDefault();
      slot.classList.add('hover');
    });
    slot.addEventListener('dragleave', ()=>slot.classList.remove('hover'));
    slot.addEventListener('drop', (e)=>{
      e.preventDefault();
      slot.classList.remove('hover');
      const pieceId = e.dataTransfer.getData('text/plain');
      if(!pieceId) return;
      if (slot.classList.contains('filled')) return;

      if (pieceId === slot.dataset.slot){
        // Correct: place the piece into slot
        const placed = document.createElement('img');
        placed.src = `assets/letter_${pieceId}.png`;
        placed.alt = pieceId;
        slot.appendChild(placed);
        slot.classList.add('filled');
        slot.style.backgroundImage = 'none'; // remove faint outline under the real piece
        // remove from tray
        const trayPiece = document.getElementById('drag-'+pieceId);
        if (trayPiece) trayPiece.remove();
        checkWin();
      } else {
        statusBox.textContent = 'Sai vị trí, thử lại.';
      }
    });
  });
}

function checkWin(){
  const filled = document.querySelectorAll('#board .slot.filled').length;
  if (filled === PIECES.length){
    statusBox.innerHTML = 'Hoàn thành! 🎉 Bạn đã ghép xong bức thư.';
    confetti();
  } else {
    statusBox.textContent = `Đã đặt đúng ${filled}/${PIECES.length} mảnh.`;
  }
}

function confetti(){
  const n = 80;
  for (let i=0;i<n;i++){
    const s = document.createElement('div');
    s.style.position='fixed';
    s.style.width = s.style.height = (4 + Math.random()*6) + 'px';
    s.style.left = (Math.random()*100) + 'vw';
    s.style.top  = '-10px';
    s.style.background = `hsl(${Math.random()*360},100%,70%)`;
    s.style.opacity = '0.9';
    s.style.pointerEvents='none';
    s.style.transition='top 2s linear, transform 2s linear';
    document.body.appendChild(s);
    requestAnimationFrame(()=>{
      s.style.top = '110vh';
      s.style.transform = `translateY(${100+Math.random()*40}vh) rotate(${720+Math.random()*720}deg)`;
      setTimeout(()=>s.remove(), 2200);
    });
  }
}

resetBtn.addEventListener('click', initGame);
window.addEventListener('load', initGame);
