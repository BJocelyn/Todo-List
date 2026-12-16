import { forwardRef } from 'react';
import styles from './TextInputWithLabel.module.css';

const TextInputWithLabel = forwardRef(function TextInputWithLabel(
  {
    elementId,
    labelText,
    onChange,
    value,
    type = 'text',
    required = false,
    maxLength,
  },
  ref
) {
  return (
    <div className={styles.inputContainer}>
      <label className={styles.label} htmlFor={elementId}>
        {labelText}
      </label>

      <input
        className={styles.input}
        id={elementId}
        type={type}
        value={value}
        onChange={onChange}
        ref={ref}
        required={required}
        maxLength={maxLength}
      />
    </div>
  );
});

export default TextInputWithLabel;