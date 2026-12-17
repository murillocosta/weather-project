import {
  FiGithub,
  FiLinkedin,
  FiMail,
} from 'react-icons/fi';

import imageLucas from '../assets/lucaspassos.jfif';
import imageMurillo from '../assets/murillocosta.jpg';

const desenvolvedores = [
  {
    nome: 'Lucas Passos',
    imagem: imageLucas,
    github: 'https://github.com/LucasBinho',
    linkedin: 'https://www.linkedin.com/in/lucas--passos/',
    email: 'lucas_passos@msn.com',
  },
  {
    nome: 'Murillo Costa',
    imagem: imageMurillo,
    github: 'https://github.com/murillocosta',
    linkedin: 'https://www.linkedin.com/in/murillocosta/',
    email: 'murilloalcosta@gmail.com',
  },
];

export default function Devs() {
  return (
    <main className="developers-page">

      <section className="developers-heading">

        <h1>Por trás do Vai Chuvê?</h1>

        <p>
          Um projeto que conecta tecnologia,
          meteorologia e o cotidiano.
        </p>

      </section>

      <div className="developers-grid">

        {desenvolvedores.map(dev => (

          <article
            className="developer-card"
            key={dev.nome}
          >

            <img
              src={dev.imagem}
              alt={`Foto de ${dev.nome}`}
              loading="lazy"
            />

            <h2>{dev.nome}</h2>

            <p>Co-developer</p>

            <div className="developer-links">

              <a
                href={dev.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`GitHub de ${dev.nome}`}
                title="GitHub"
              >
                <FiGithub />
              </a>

              <a
                href={dev.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`LinkedIn de ${dev.nome}`}
                title="LinkedIn"
              >
                <FiLinkedin />
              </a>

              <a
                href={`mailto:${dev.email}`}
                aria-label={`Email de ${dev.nome}`}
                title="Email"
              >
                <FiMail />
              </a>

            </div>

          </article>

        ))}

      </div>

    </main>
  );
}
