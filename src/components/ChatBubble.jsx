import { useState } from 'react';
import './ChatBubble.css';

function ChatBubble() {
  const [isOpen, setIsOpen] = useState(false);
  const [nombre, setNombre] = useState('');
  const [asunto, setAsunto] = useState('');
  const [mensaje, setMensaje] = useState('');

  const handleWhatsApp = () => {
    const texto = `Hola, soy ${nombre}. Asunto: ${asunto}. ${mensaje}`;
    const url = `https://wa.me/5215512345678?text=${encodeURIComponent(texto)}`; // Reemplaza con tu número real
    window.open(url, '_blank');
  };

  const handleEmail = () => {
    const subject = encodeURIComponent(asunto);
    const body = encodeURIComponent(`Nombre: ${nombre}\n\n${mensaje}`);
    window.location.href = `mailto:contacto@maipu.mx?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <button className="chat-toggle-btn" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? '✕' : '💬'}
      </button>

      {isOpen && (
        <div className="chat-window">
          <div className="chat-header">
            <h3>¿Tienes dudas? ¡Escríbenos!</h3>
            <p>Elige cómo quieres contactarnos</p>
          </div>

          <div className="chat-body">
            <input 
              type="text" 
              placeholder="Tu nombre" 
              value={nombre} 
              onChange={(e) => setNombre(e.target.value)} 
            />
            <input 
              type="text" 
              placeholder="Asunto" 
              value={asunto} 
              onChange={(e) => setAsunto(e.target.value)} 
            />
            <textarea 
              placeholder="Escribe tu mensaje..." 
              value={mensaje} 
              onChange={(e) => setMensaje(e.target.value)} 
              rows="4"
            ></textarea>
          </div>

          <div className="chat-actions">
            <button className="btn-wa" onClick={handleWhatsApp}>WhatsApp</button>
            <button className="btn-email" onClick={handleEmail}>Correo</button>
          </div>
        </div>
      )}
    </>
  );
}

export default ChatBubble;