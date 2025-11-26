import React from 'react'
import type { EmblaOptionsType } from 'embla-carousel'
import { DotButton, useDotButton } from './EmblaCarouselDotButton'
import useEmblaCarousel from 'embla-carousel-react'
import type { IComment } from '../../../pages/about/components/Comment'
import Comment from '@/pages/about/components/Comment'
import './embla.css'

type PropType = {
  comments: IComment[]
  options?: EmblaOptionsType
}

const Carousel: React.FC<PropType> = (props) => {
  const { comments, options } = props
  const [emblaRef, emblaApi] = useEmblaCarousel(options)

  const { selectedIndex, scrollSnaps, onDotButtonClick } =
    useDotButton(emblaApi)

  return (
    <section className="embla" dir='ltr'>
      <div className="embla__viewport" ref={emblaRef}>
        <div className="embla__container">
          {comments.map((item, index) => (
            <div className="embla__slide" key={index}>
              <Comment comment={item.comment} username={item.username} position={item.position} />
            </div>
          ))}

        </div>
      </div>

      <div className="embla__controls">
        <div className="embla__dots">
          {scrollSnaps.map((_, index) => (
            <DotButton
              key={index}
              onClick={() => onDotButtonClick(index)}
              className={'embla__dot'.concat(
                index === selectedIndex ? ' embla__dot--selected' : ''
              )}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Carousel
