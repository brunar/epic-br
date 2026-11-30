'use client';
import { useState } from 'react';
import { searchCities } from '@/components/cities/search-cities';
import {
  useCombobox,
  useForceRerender,
} from '@/utils/performance/force-re-render';

function UseMemoPage() {
  const forceRerender = useForceRerender();
  const [inputValue, setInputValue] = useState('');

  // wrap this searchCities in a call to `useMemo`
  const cities = searchCities(inputValue).slice(0, 500);

  const {
    selectedItem: selectedCity,
    highlightedIndex,
    getInputProps,
    getItemProps,
    getLabelProps,
    getMenuProps,
    selectItem,
  } = useCombobox({
    items: cities,
    inputValue,
    onInputValueChange: ({ inputValue: newValue = '' }) =>
      setInputValue(newValue),
    onSelectedItemChange: ({ selectedItem: selectedCity }) =>
      alert(
        selectedCity
          ? `You selected ${selectedCity.name}`
          : 'Selection Cleared',
      ),
    itemToString: (city) => (city ? city.name : ''),
  });

  return (
    <>
      <h2>useMemo</h2>
      <p className="mb-4">useMemo is to prevent unnecessary re-computations.</p>
      <div className="city-app">
        <button onClick={forceRerender}>force rerender</button>
        <div>
          <label {...getLabelProps()}>Find a city</label>
          <div>
            <input {...getInputProps({ type: 'text' })} />
            <button onClick={() => selectItem(null)} aria-label="toggle menu">
              &#10005;
            </button>
          </div>
          <ul {...getMenuProps()}>
            {cities.map((city, index) => {
              const isSelected = selectedCity?.id === city.id;
              const isHighlighted = highlightedIndex === index;
              return (
                <li
                  key={city.id}
                  {...getItemProps({
                    index,
                    item: city,
                    style: {
                      fontWeight: isSelected ? 'bold' : 'normal',
                      backgroundColor: isHighlighted ? 'lightgray' : 'inherit',
                    },
                  })}
                >
                  {city.name}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      <style>{`
        [role='listbox'] {
            height: 300px;
            width: 300px;
            overflow-y: scroll;
            margin: 0;
            background-color: #eee;
            padding: 0;
            list-style: none;
            position: relative;

            [role='option'] {
                height: 20px;
                &[aria-selected='true'] {
                    font-weight: bold;
                }
                &[data-hovered='true'],
                &[data-focused='true'] {
                    background-color: #ddd;
                }
            }
        }
      `}</style>
    </>
  );
}

export default UseMemoPage;
