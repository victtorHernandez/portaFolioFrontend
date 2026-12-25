import {useState, type FormEvent} from 'react';
import type {AxiosError} from 'axios';
import toast from 'react-hot-toast';
import { portfolioApi } from '../api/portfolioApi';

interface ContactFormProps {
    lang?: string;
}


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
        <section className="contact-section" id="contact">
            <h2>{isEn ? 'Contact' : 'Contacto'}</h2>
            <p>
                {isEn
                ? 'Have a project or oportunnity  in mind? Send me a message.'
                : '¿Tienes un proyecto o una oportunidad en mente? Enviame un mensaje'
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
        </section>
    )
}