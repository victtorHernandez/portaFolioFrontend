import {useState, type FormEvent} from 'react';
import type {AxiosError} from 'axios';
import toast from 'react-hot-toast';
import { portfolioApi } from '../api/portfolioApi';
import '../styles/components/ContactForm.css';

interface ContactFormProps {
    lang?: string;
}

const CONTACT_VISUAL_URL =
    'https://res.cloudinary.com/tixdsxh7/video/upload/so_0,f_jpg/v1798323567/157540-815078265.jpg';

export const ContactForm = ({lang = 'es'} : ContactFormProps)=>{
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [sending, setSending] = useState(false);

    const isEn = lang === 'en';

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) =>{
        e.preventDefault();

        if(message.trim().length < 10){
            toast.error(
                isEn
                ? 'Message must be at least 10 characters.'
                : 'El mensaje debe tener al menos 10 caracteres'
            );
            return;
        }
        setSending(true);
        try{
            await portfolioApi.post('/contact',{
                name: name.trim(),
                email: email.trim(),
                message: message.trim(),
            });

            toast.success(
                isEn
                ? 'Message sent! Thanks for reaching out.'
                : '¡Mensaje enviado correctamente!, Gracias por escribirme.'
            );
            setName('');
            setEmail('');
            setMessage('');
        }catch(err){
            const error = err as AxiosError<{ msg?: string}>;
            toast.error(
                error.response?.data?.msg ||
                (isEn
                    ? 'Could not send message. Please try again.'
                    : 'No se pudo enviar el mensaje. Intentalo mas tarde.'
                )
            );
        }finally{
            setSending(false);
        }
    };



    return (
        <section className="contact-section">
            <div className="contact-section__form">
                <span className="contact-section__eyebrow">
                    {isEn ? 'LET’S TALK' : 'HABLEMOS'}
                </span>
                <h2>{isEn ? 'Contact' : 'Contacto'}</h2>
                <p className="contact-section__intro">
                    {isEn
                    ? 'Have a project or opportunity in mind? Send me a message.'
                    : '¿Tienes un proyecto o una oportunidad en mente? Envíame un mensaje.'
                }
                </p>

                <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="contact-name">{isEn ?  'Name' : 'Nombre'}</label>
                    <input 
                    id="contact-name"
                    type="text" 
                    required
                    minLength={2}
                    maxLength={100}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={isEn ? 'Your name' : 'Tu nombre'}
                    />
                </div>


                <div className="form-group">
                    <label htmlFor="contact-email">{isEn ? 'Email' : 'Correo electronico'}</label>
                    <input 
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="tu@correo.com" 
                    />
                </div>
                
                <div className="form-group">
                    <label htmlFor="contact-message">{isEn ? 'Message' : 'Mensaje'}</label>
                    <textarea  
                    id="contact-message"
                    rows={5}
                    required
                    minLength={10}
                    maxLength={2000}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={
                        isEn ? 'Tell me about your project...' : 'Cuentame sobre tu proyecto...'
                    }
                    />
                </div>
                <button type="submit" className="btn-primary" disabled={sending}>
                    {sending
                    ? isEn
                        ? 'Sending...'
                        : 'Enviando...'
                    : isEn
                        ? 'Send message'
                        : 'Enviar mensaje'}
                </button>
                </form>
            </div>

            <aside className="contact-section__visual" aria-label={isEn ? 'Contact visual' : 'Visual de contacto'}>
                <img src={CONTACT_VISUAL_URL} alt="" aria-hidden="true" />
                <div className="contact-section__visual-overlay" />
                <div className="contact-section__visual-copy">
                    <span>{isEn ? 'Available for' : 'Disponible para'}</span>
                    <strong>{isEn ? 'New projects' : 'Nuevos proyectos'}</strong>
                </div>
            </aside>
        </section>
    )
}