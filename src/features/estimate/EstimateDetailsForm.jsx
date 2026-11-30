import { TextField } from '../../shared/ui/TextField'
import styles from './EstimateDetailsForm.module.css'

export function EstimateDetailsForm({ id, fields, values, required, invalidField, onChange, onSubmit }) {
  return <form id={id} className={styles.siteForm} onSubmit={onSubmit}>
    {fields.map(({ name, label, hint, maxLength }) => {
      const fieldId = id + '-' + name
      const isAddress = name === 'address'
      const invalid = name === invalidField
      return <div key={name}>
        <label htmlFor={fieldId}>{label}</label>
        <TextField as={isAddress ? 'input' : 'textarea'} id={fieldId} name={name} value={values[name] ?? ''} placeholder={hint} maxLength={maxLength}
          required={required} invalid={invalid} aria-describedby={invalid ? fieldId + '-error' : undefined}
          {...(isAddress ? { inputMode: 'url', autoComplete: 'url' } : { rows: 2 })}
          onChange={event => onChange(name, event.target.value)} />
        {invalid && <p id={fieldId + '-error'} className={styles.siteError} role="alert">
          {isAddress ? 'Укажите адрес сайта, например example.ru.' : 'Заполните это поле.'}
        </p>}
      </div>
    })}
  </form>
}
