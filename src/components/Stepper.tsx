import { CheckIcon } from './Icons'

interface StepperProps {
  steps: string[]
  current: number // 1-indexé
}

export default function Stepper({ steps, current }: StepperProps) {
  return (
    <ol className="stepper" aria-label="Progression de la réservation">
      {steps.map((label, index) => {
        const number = index + 1
        const state = number < current ? 'done' : number === current ? 'current' : 'todo'
        return (
          <li
            key={label}
            className={`stepper__item is-${state}`}
            aria-current={state === 'current' ? 'step' : undefined}
          >
            <span className="stepper__dot" aria-hidden="true">
              {state === 'done' ? <CheckIcon size={14} /> : number}
            </span>
            <span className="stepper__label">
              {label}
              {state === 'done' && <span className="sr-only"> (terminée)</span>}
            </span>
          </li>
        )
      })}
    </ol>
  )
}
