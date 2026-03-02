'use client'

import { CaseSelector } from '@/components/case-selector'
import { useState } from 'react'
import { ContextSwitch } from '@/components/context-switch'

export enum ContextEnum {
  PRO = 'pro',
  PERSO = 'perso',
}

export const ExcuseGenerator = () => {
  const [context, setContext] = useState<ContextEnum>(ContextEnum.PERSO)
  const [caseId, setCaseId] = useState<string>()

  return (
    <>
      <CaseSelector context={context} onValueChange={setCaseId} />
      <ContextSwitch context={context} onSetContext={setContext} />
    </>
  )
}
