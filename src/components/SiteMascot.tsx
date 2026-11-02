import { Mascot } from 'page-mascot'

interface Props {
  size?: number
}

export default function SiteMascot({ size = 88 }: Props) {
  return (
    <div className="site-mascot">
      <Mascot
        directions="/mascots/jace-li-directions.webp"
        reactions="/mascots/jace-li-reactions.webp"
        size={size}
        className="mascot-button"
        label="little Jace"
      />
    </div>
  )
}
