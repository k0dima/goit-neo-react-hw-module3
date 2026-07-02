import { useId } from 'react';
import css from './SearchBox.module.css';

export default function SearchBox({ value, onChange }) {
  const searchFieldId = useId();

  return (
    <label htmlFor={searchFieldId} className={css.label}>
      Find contacts by name
      <input
        id={searchFieldId}
        className={css.input}
        type="text"
        value={value}
        onChange={event => onChange(event.target.value)}
      />
    </label>
  );
}
