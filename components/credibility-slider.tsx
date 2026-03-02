import { Slider } from '@/components/ui/slider'
import { CategoryEnum } from '@/components/excuse-generator'

export const CredibilitySlider = ({
  onSetRange,
  category,
}: {
  onSetRange: (value: number) => void
  category: CategoryEnum
}) => {
  return (
    <>
      <label>How believable should it be ?</label>
      <Slider
        min={0}
        max={100}
        step={5}
        id="credibility slider"
        className="max-w-40"
        onValueChange={([value]) => onSetRange(value)}
      />
      {category === CategoryEnum.LOW && <p>It can be totally bullshit</p>}
      {category === CategoryEnum.MEDIUM && (
        <p>It would be nice don't being caught</p>
      )}
      {category === CategoryEnum.HIGH && <p>OMFG please save my life</p>}
    </>
  )
}
