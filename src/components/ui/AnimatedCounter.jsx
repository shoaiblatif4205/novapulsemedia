import CountUp from 'react-countup'
import { useInView } from 'react-intersection-observer'

export default function AnimatedCounter({ value, suffix = '', duration = 2.5 }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 })
  return (
    <span ref={ref}>
      {inView ? <CountUp end={value} duration={duration} suffix={suffix} /> : `0${suffix}`}
    </span>
  )
}
