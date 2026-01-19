import { About } from "./About"
import { Products } from "./Products"
import { Slider } from "./Slider"
import { Sortex } from "./Sortex"


export const Main = () => {
  return (
    <main>
      <Slider />
      <Products />
      <About />
      <Sortex />
    </main>
  )
}