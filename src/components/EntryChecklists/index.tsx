'use client';

import { Message } from '../Message';
import { useContext, useEffect } from 'react';
import { IconInfoCircle, IconSearch, IconTrash } from '@tabler/icons-react';
import { Pagination } from '../Pagination';
import './checklists.css';
import { Auth } from '@/data/contexts/Auth';
import { useSearch } from '@/data/hooks/useSearch';
import { useCustomer } from '@/data/hooks/useCustomer';
import EntryChecklist from '@/models/EntryChecklist';
import { Format } from '@/utils/Format';
import Link from 'next/link';

interface EntryChecklistsProps {
  selectedEntryChecklist(entryChecklist: EntryChecklist): void;
}

function EntryChecklists({ selectedEntryChecklist }: EntryChecklistsProps) {

  const { business } = useContext(Auth);

  const {
    entryChecklists,
    loadChecklists,
    pagination,
    message,
    status,
    activeMessage
  } = useCustomer();

  const {
    search,
    changePage,
    showAll,
    inputTitle,
    page,
    setInputTitle
  } = useSearch({ loadCb: loadChecklists, paramName: 'name' });

  useEffect(() => {
    loadChecklists(business.payload?.businessId, page, inputTitle!);
  }, [entryChecklists, inputTitle]);

  return (
    <section className='entry-checklists-container'>
      <Message
        message={message}
        status={status}
        activeMessage={activeMessage}
      />
      <div className='entry-checklists'>
        <div className='table-container'>
          <div className='header-table'>
            <h2>Checklists de entrada</h2>
            <div className='box-inputs'>
              <form onSubmit={search}>
                <div className='input-box'>
                  <input
                    value={inputTitle!}
                    onChange={(e) => setInputTitle(e.target.value)}
                    type='search'
                    placeholder='Filtrar pelo nome'
                  />
                  <IconSearch onClick={search} className='btn-search' size={20} stroke={.5} />
                </div>
              </form>
              <button onClick={showAll} className='btn-all'>Todas</button>
            </div>
          </div>
          <table className='table-entry-checklists'>
            <thead>
              <tr>
                <th>Nome</th>
                <th>E-mail</th>
                <th>Telefone</th>
                <th>Modelo</th>
                <th>Kilometragem</th>
                <th>Placa</th>
                <th>Data de entrada</th>
                <th>Observações</th>
                {/* <th>Ações</th> */}
              </tr>
            </thead>
            <tbody>
              {entryChecklists.map((entryChecklist: EntryChecklist) => (
                <tr key={entryChecklist.entry_checklist_id}>
                  <td>
                    <span className='cell-header'>Nome</span>
                    {entryChecklist.name}
                  </td>
                  <td>
                    <span className='cell-header'>E-mail</span>
                    {entryChecklist.email}
                  </td>
                  <td>
                    <span className='cell-header'>Celular</span>
                    {entryChecklist.phone}
                  </td>
                  <td>
                    <span className='cell-header'>Modelo</span>
                    {entryChecklist.model}
                  </td>
                  <td>
                    <span className='cell-header'>Kilometragem</span>
                    {entryChecklist.kilometer}
                  </td>
                  <td>
                    <span className='cell-header'>Placa</span>
                    {entryChecklist.plate}
                  </td>
                  <td>
                    <span className='cell-header'>Data de entrada</span>
                    {Format.formatDate(new Date(entryChecklist.checkin_date))}
                  </td>
                  <td>
                    <span className='cell-header'>Observações</span>
                    {entryChecklist.observations === null ? 'Sem observações' : entryChecklist.observations}
                  </td>
                  {/* <td className='actions'> */}
                  {/*   <span className='cell-header'>Ações</span> */}
                  {/*   <Link href={`checklist-detail/${entryChecklist.entry_checklist_id}`}> */}
                  {/*     <IconInfoCircle className='detail' stroke={1} /> */}
                  {/*   </Link> */}
                  {/* </td> */}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Pagination
          pagination={pagination}
          changePage={changePage}
        />
      </div>
    </section>
  );
}

export { EntryChecklists }

