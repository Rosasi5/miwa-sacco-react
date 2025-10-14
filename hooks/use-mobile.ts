
//This is a custom hook that detects if the user's screen is mobile-sized or not

import * as React from 'react'

const MOBILE_BREAKPOINT = 768

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined)
    //isMobile stores the boolean value if device is mobile or not
    //setIsMobile updates the state of isMobile
    //useState is initially set to undefined because the hook does not know the screen size yet

  React.useEffect(() => { //runs after the component first renders
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`) //window.matchMedia creates a MediaQueryList that tracks when scren width matches a specific condition.
    const onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT) //when the screen width is less than the breakpoint setIsMobile is set to true
    }
    mql.addEventListener('change', onChange)
    setIsMobile(window.innerWidth < MOBILE_BREAKPOINT) //runs once the hook loads and sets the setIsMobile() to the current window width
    return () => mql.removeEventListener('change', onChange) //remove event listener to prevent memory leaks.
  }, []) //the empty [] array ensures it runs only once

  return !!isMobile //converts undefined or any falsy value to strictly boolean
}
