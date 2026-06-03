export default function Privacidad() {
  return (
    <div className="w-full flex-grow flex flex-col pt-32 pb-24 bg-warmwhite min-h-screen">
      <div className="max-w-[800px] mx-auto px-6 lg:px-12 w-full space-y-8">
        <h1 className="font-serif text-4xl md:text-5xl text-navy font-medium">Política de Privacidad</h1>
        <div className="w-12 h-px bg-gold mb-8"></div>
        <div className="prose prose-lg text-elegantgray font-light leading-relaxed">
          <p>
            En Beit LaAmim valoramos la privacidad y la confianza de nuestra comunidad. 
            Esta página describe cómo utilizamos y protegemos cualquier información recopilada mediante 
            esta plataforma.
          </p>
          <p>
            Cualquier dato proporcionado a través de nuestros formularios de contacto, suscripción o 
            descargas será utilizado única y exclusivamente para los fines comunicados en dicho 
            formulario (por ejemplo: enviar materiales formacionales, responder consultas o enviar actualizaciones).
          </p>
          <p>
            No vendemos, intercambiamos ni transferimos información a terceros. Protegemos los 
            datos con mucha responsabilidad y cautela, entendiendo esto como parte de nuestra 
            ética y midot.
          </p>
        </div>
      </div>
    </div>
  );
}
