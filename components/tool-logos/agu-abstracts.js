import { useThemeUI } from 'theme-ui'

const Logo = () => {
  const context = useThemeUI()
  const { yellow, purple, grey } = context.theme.colors

  return (
    <svg
      width='100%'
      height='100%'
      viewBox='0 0 150 100'
      preserveAspectRatio='xMidYMid slice'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <g>
        <path
          d='M0 23.28L12.5 24.72L25 22.96L37.5 23.84L50 23.04L62.5 22.24L75 22.16L87.5 20.72L100 20.4L112.5 20.72L125 18.4L137.5 17.6L150 13.04'
          stroke={yellow}
          strokeWidth={2}
        />
        <path
          d='M0 23.68L12.5 25.28L25 24.08L37.5 24.96L50 23.52L62.5 23.52L75 23.76L87.5 22.32L100 21.12L112.5 16.32L125 8L137.5 11.92L150 9.68'
          stroke={purple}
          strokeWidth={2}
        />
        <path
          d='M0 25.68L12.5 25.36L25 25.6L37.5 25.36L50 25.68L62.5 25.44L75 25.04L87.5 25.12L100 25.36L112.5 24.24L125 22.56L137.5 23.2L150 22.56'
          stroke={grey}
          strokeWidth={2}
        />
      </g>
      <g>
        <path
          d='M0 44.69L12.5 46.52L25 44.44L37.5 45.43L50 44.99L62.5 44.3L75 42.64L87.5 41.6L100 40.87L112.5 42.46L125 40.95L137.5 37.28L150 33.71'
          stroke={yellow}
          strokeWidth={2}
        />
        <path
          d='M0 45.18L12.5 47.17L25 45.75L37.5 46.76L50 45.48L62.5 45.56L75 44.88L87.5 43.54L100 41.79L112.5 37.84L125 31.3L137.5 30.04L150 30'
          stroke={purple}
          strokeWidth={2}
        />
        <path
          d='M0 47.61L12.5 47.26L25 47.53L37.5 47.24L50 47.67L62.5 47.45L75 46.66L87.5 46.93L100 47.19L112.5 46.15L125 44.81L137.5 44.43L150 44.21'
          stroke={grey}
          strokeWidth={2}
        />
      </g>
      <g>
        <path
          d='M0 62.9L12.5 68.38L25 61.55L37.5 65.06L50 63.95L62.5 61.29L75 59.62L87.5 59.5L100 59.65L112.5 63.93L125 62.69L137.5 56.28L150 53.32'
          stroke={yellow}
          strokeWidth={2}
        />
        <path
          d='M0 66.02L12.5 68.11L25 62.11L37.5 64.75L50 63.45L62.5 66.2L75 64.65L87.5 63L100 64.15L112.5 58.93L125 52L137.5 52.62L150 57.67'
          stroke={purple}
          strokeWidth={2}
        />
        <path
          d='M0 69.72L12.5 69.73L25 70L37.5 69.38L50 70L62.5 69.55L75 67.17L87.5 68.12L100 69.33L112.5 69.64L125 69.05L137.5 68.4L150 67.64'
          stroke={grey}
          strokeWidth={2}
        />
      </g>
      <g>
        <path
          d='M0 88.62L12.5 91.19L25 87.94L37.5 89.83L50 88.75L62.5 86.72L75 87.53L87.5 86.72L100 85.77L112.5 87.4L125 84.69L137.5 83.88L150 79.55'
          stroke={yellow}
          strokeWidth={2}
        />
        <path
          d='M0 90.11L12.5 91.05L25 88.21L37.5 89.7L50 88.48L62.5 89.7L75 89.7L87.5 88.48L100 88.48L112.5 83.61L125 74L137.5 81.71L150 82.8'
          stroke={purple}
          strokeWidth={2}
        />
        <path
          d='M0 91.86L12.5 91.86L25 92L37.5 91.73L50 92L62.5 91.73L75 90.78L87.5 91.05L100 91.59L112.5 91.73L125 91.05L137.5 91.05L150 90.24'
          stroke={grey}
          strokeWidth={2}
        />
      </g>
    </svg>
  )
}

export default Logo
