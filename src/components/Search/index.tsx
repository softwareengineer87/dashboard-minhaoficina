
import { IconSearch } from '@tabler/icons-react';
import './search.css';
import { useEffect, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

function Search() {

  const [actualMonth, setActualMonth] = useState<string>('');
  const [inputSearch, setInputSearch] = useState<string>('');

  const months = [
    'janeiro',
    'fevereiro',
    'marco',
    'abril',
    'maio',
    'junho',
    'julho',
    'agosto',
    'setembro',
    'outubro',
    'novembro',
    'dezembro'
  ];

  const { push } = useRouter();
  const searchParams = useSearchParams();
  const patchname = usePathname();

  function getActualMonth() {
    const month = new Date().getMonth();
    for (let i = 0; i < months.length; i++) {
      if (month === i) {
        setActualMonth(months[i]);
      }
    }
  }

  function createQueryString(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    params.set(key, value);
    return params.toString();
  }

  useEffect(() => {
    getActualMonth();
  }, [actualMonth]);

  return (
    <section className='search-container'>
      <div className='search'>
        <div className='search-left'>
          <p>Dados do mês: </p>
          <select className='months'>
            <option selected >{actualMonth}</option>
            {months.map((month, i) => (
              <option
                key={i}
                value={month}
                onClick={() => push(`${patchname}?${createQueryString('month', month)}`)}
              >
                {month}
              </option>
            ))}
          </select>
        </div>
        <div className='search-right'>
          <form className='search-form'>
            <div className='box-input'>
              <input
                value={inputSearch}
                type='search'
                placeholder='Procurar...'
              />
              <button className='btn-search'
                onClick={() => push(`/?month=${actualMonth}`)}
              >
                <IconSearch
                  size={20}
                  className='icon-search'
                />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export { Search }

