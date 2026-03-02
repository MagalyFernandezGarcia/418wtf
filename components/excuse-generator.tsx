'use client'

import { CaseSelector } from '@/components/case-selector'
import { useState } from 'react'

export enum ContextEnum {
  PRO = 'pro',
  PERSO = 'perso',
}

export const ExcuseGenerator = () => {
  const [context, setContext] = useState<ContextEnum>(ContextEnum.PERSO)
  const [caseId, setCaseId] = useState<string>()
  console.log(caseId)
  return <CaseSelector context={context} onValueChange={setCaseId} />
}
