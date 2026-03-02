'use client'

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { ContextEnum } from '@/components/excuse-generator'
import { Dispatch, SetStateAction } from 'react'

export const CaseSelector = ({
  context,
  onValueChange,
}: {
  context: ContextEnum
  onValueChange: (value: string) => void
}) => {
  return (
    <Select onValueChange={onValueChange}>
      <SelectTrigger>
        <SelectValue placeholder="What mess are you in?" />
      </SelectTrigger>
      <SelectContent>
        {context === ContextEnum.PRO && (
          <>
            <SelectGroup>
              <SelectLabel>Work disasters</SelectLabel>
              <SelectItem value="late-for-work">
                Late for work... again
              </SelectItem>
              <SelectItem value="absent-from-work">
                Called in sick (but weren't)
              </SelectItem>
              <SelectItem value="missed-meeting">
                Missed a meeting you organized
              </SelectItem>
              <SelectItem value="late-deadline">
                Delivered a project 3 weeks late
              </SelectItem>
              <SelectItem value="fell-asleep-meeting">
                Fell asleep during a meeting
              </SelectItem>
              <SelectItem value="replied-all">
                Hit "Reply All" on something embarrassing
              </SelectItem>
              <SelectItem value="muted-presentation">
                Talked for 5 min while muted on a call
              </SelectItem>
            </SelectGroup>
            <SelectSeparator />
            <SelectGroup>
              <SelectLabel>Academic failures</SelectLabel>
              <SelectItem value="missed-class">
                Missed a class (professor noticed)
              </SelectItem>
              <SelectItem value="late-assignment">
                Submitted assignment 2 weeks late
              </SelectItem>
              <SelectItem value="skipped-exam">Missed an exam</SelectItem>
              <SelectItem value="wrong-essay">
                Submitted the wrong essay
              </SelectItem>
              <SelectItem value="plagiarism-oops">
                Got caught copy-pasting Wikipedia
              </SelectItem>
            </SelectGroup>
          </>
        )}
        {context === ContextEnum.PERSO && (
          <>
            <SelectGroup>
              <SelectLabel>Social crimes</SelectLabel>
              <SelectItem value="forgot-birthday">Forgot a birthday</SelectItem>
              <SelectItem value="forgot-anniversary">
                Forgot an anniversary
              </SelectItem>
              <SelectItem value="wrong-name">
                Called someone by the wrong name
              </SelectItem>
              <SelectItem value="wrong-name-partner">
                Called your partner by an ex's name
              </SelectItem>
              <SelectItem value="cancelled-plans">
                Cancelled plans 10 min before
              </SelectItem>
              <SelectItem value="no-show-wedding">
                No-showed a wedding
              </SelectItem>
              <SelectItem value="forgot-gift">
                Showed up to a birthday with no gift
              </SelectItem>
              <SelectItem value="told-secret">
                Accidentally spilled someone's secret
              </SelectItem>
              <SelectItem value="liked-old-post">
                Liked a 4-year-old Instagram post
              </SelectItem>
            </SelectGroup>
            <SelectSeparator />
            <SelectGroup>
              <SelectLabel>Chaotic situations</SelectLabel>
              <SelectItem value="ghosted">
                Accidentally ghosted someone for a month
              </SelectItem>
              <SelectItem value="wrong-chat">
                Sent a rant to the person you were ranting about
              </SelectItem>
              <SelectItem value="drunk-text">
                Sent a very regrettable late-night text
              </SelectItem>
              <SelectItem value="stood-up-date">
                Stood someone up on a date
              </SelectItem>
              <SelectItem value="broke-something">
                Broke something valuable at someone's house
              </SelectItem>
              <SelectItem value="ate-lunch">
                Ate someone's lunch from the office fridge
              </SelectItem>
            </SelectGroup>
          </>
        )}
      </SelectContent>
    </Select>
  )
}
