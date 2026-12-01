import { useThemeUI } from 'theme-ui'

const Logo = () => {
  const context = useThemeUI()
  const { yellow, purple, grey } = context.theme.colors

  return (
    <svg
      width='100%'
      height='100%'
      viewBox='0 0 150 100'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M0 86.0082L12.5 93.4156L25 84.3621L37.5 88.8889L50 84.7737L62.5 80.6585L75 80.2469L87.5 72.8395L100 71.1934L112.5 72.8395L125 60.9054L137.5 56.7901L150 33.3333'
        stroke={yellow}
        strokeWidth={2}
      />
      <path
        d='M0 88.0658L12.5 96.2963L25 90.1235L37.5 94.6502L50 87.2428H62.5L75 88.4774L87.5 81.07L100 74.8971L112.5 50.2058L125 7.40741L137.5 27.572L150 16.0494'
        stroke={purple}
        strokeWidth={2}
      />
      <path
        d='M0 98.3539L12.5 96.7078L25 97.9424L37.5 96.7078L50 98.3539L62.5 97.1193L75 95.0617L87.5 95.4733L100 96.7078L112.5 90.9465L125 82.3045L137.5 85.5967L150 82.3045'
        stroke={grey}
        strokeWidth={2}
      />
    </svg>
  )
}

export default Logo
