import { Fragment } from 'react'
import { services } from '../data/services'
import { Hairline } from './Hairline'
import { RevealText } from './RevealText'
import { ServiceEntry } from './ServiceEntry'

export function Services() {
  return (
    <section id="producoes" aria-label="Produções" className="gutter bg-sand py-24 lg:py-40">
      <div className="lg:grid lg:grid-cols-12 lg:gap-8">
        <p className="label text-taupe lg:col-span-3 lg:pt-4">Produções</p>
        <div className="mt-6 lg:col-span-9 lg:mt-0">
          <RevealText
            className="display text-[clamp(2.6rem,9vw,6rem)] leading-[0.98]"
            lines={['Três produções,', <em className="text-rose">uma para cada momento.</em>]}
          />
          <p className="mt-8 max-w-lg leading-relaxed text-taupe">
            Cada maquiagem é pensada para a sua ocasião, o seu tom de pele e o resultado que você imagina.
            Escolha a sua e consulte a disponibilidade para atendimento em casa.
          </p>
        </div>
      </div>

      <div className="mt-20 lg:mt-32">
        {services.map((service, i) => (
          <Fragment key={service.id}>
            <ServiceEntry service={service} index={i} />
            {i < services.length - 1 && <Hairline className="my-24 lg:my-36" tone="bg-espresso/10" />}
          </Fragment>
        ))}
      </div>
    </section>
  )
}
