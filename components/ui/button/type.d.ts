type ButtonProps = {
  label?: string
  onPress?: (e: GestureResponderEvent) => void
  prefix?: React.ReactNode
  suffix?: React.ReactNode
  className?: string
  textClassName?: string
  disabled?: boolean
  colors?: readonly [string, string, ...string[]]
  rippleColor?: string
  padding?: string
  rounded?: string
}
