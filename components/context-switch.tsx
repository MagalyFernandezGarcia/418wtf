import { ContextEnum } from '@/components/excuse-generator'
import { Switch } from '@/components/ui/switch'

export const ContextSwitch = ({
  context,
  onSetContext,
}: {
  context: ContextEnum
  onSetContext: (value: ContextEnum) => void
}) => {
  return (
    <div className="flex gap-2 items-center">
      <p>{ContextEnum.PERSO}</p>
      <Switch
        id="context"
        checked={context === ContextEnum.PRO}
        onCheckedChange={(checked) =>
          onSetContext(checked ? ContextEnum.PRO : ContextEnum.PERSO)
        }
      />
      <p>{ContextEnum.PRO}</p>
    </div>
  )
}
