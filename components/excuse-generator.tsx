'use client'

import { CaseSelector } from '@/components/case-selector'
import { useState } from 'react'
import { ContextSwitch } from '@/components/context-switch'
import { CredibilitySlider } from '@/components/credibility-slider'

export enum ContextEnum {
  PRO = 'pro',
  PERSO = 'perso',
}
export enum CategoryEnum {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High',
}

export const ExcuseGenerator = () => {
  const [context, setContext] = useState<ContextEnum>(ContextEnum.PERSO)
  const [caseId, setCaseId] = useState<string>()
  const [range, setRange] = useState<number>(0)

  const rangeCategories = () => {
    if (range > 33 && range < 66) return CategoryEnum.MEDIUM
    if (range > 66) return CategoryEnum.HIGH
    return CategoryEnum.LOW
  }

  return (
    <>
      <CaseSelector context={context} onValueChange={setCaseId} />
      <ContextSwitch context={context} onSetContext={setContext} />
      <CredibilitySlider onSetRange={setRange} category={rangeCategories()} />
    </>
  )
}
