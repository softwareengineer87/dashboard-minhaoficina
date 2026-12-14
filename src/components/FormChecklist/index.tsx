'use client'

import EntryChecklist from '@/models/EntryChecklist';
import './form-checklist.css';
import { useCustomer } from '@/data/hooks/useCustomer';
import { Message } from '../Message';
import { useContext, useEffect } from 'react';
import { useSearch } from '@/data/hooks/useSearch';
import { Auth } from '@/data/contexts/Auth';

interface FormChecklistProps {
  changeChecklist(entryChecklist: Partial<EntryChecklist>): void;
  checklist: Partial<EntryChecklist>;
  cancell(): void;
}

function FormChecklist({
  changeChecklist,
  checklist,
  cancell
}: FormChecklistProps) {

  const { business } = useContext(Auth);

  const {
    saveChecklist,
    loadChecklists,
    pagination,
    message,
    status,
    activeMessage
  } = useCustomer();

  const {
    page,
    inputPage,
    setInputPage,
    inputTitle
  } = useSearch({ loadCb: loadChecklists, paramName: 'name' });

  async function handleForm() {
    await saveChecklist(checklist);
  }

  useEffect(() => {
    loadChecklists(business.payload?.businessId, page);
  }, [inputPage,
    setInputPage,
    pagination,
    inputTitle]);

  return (
    <section className='form-checklist-container'>
      <Message
        message={message}
        status={status}
        activeMessage={activeMessage}
      />
      <div className='form-checklist'>
        <form className='forms'>
          <div className='box-inputs'>
            <div className='input-form'>
              <label htmlFor='name'>E-mail</label>
              <input
                onChange={(e) => changeChecklist({ ...checklist, email: e.target.value })}
                value={checklist.email ?? ''}
                type='text'
                id='name'
                placeholder='E-mail do cliente'
              />
            </div>
            <div className='input-form'>
              <label htmlFor='name'>Nome</label>
              <input
                onChange={(e) => changeChecklist({ ...checklist, name: e.target.value })}
                value={checklist.name ?? ''}
                type='text'
                id='name'
                placeholder='Nome do cliente'
              />
            </div>
            <div className='input-form'>
              <label htmlFor='cpf'>CPF</label>
              <input
                onChange={(e) => changeChecklist({ ...checklist, cpf: e.target.value })}
                value={checklist.cpf ?? ''}
                type='text'
                id='cpf'
                placeholder='CPF do cliente' />
            </div>
            <div className='input-form'>
              <label htmlFor='tel'>Telefone</label>
              <input
                onChange={(e) => changeChecklist({ ...checklist, phone: e.target.value })}
                value={checklist.phone ?? ''}
                type='text'
                id='tel'
                placeholder='Telefone do cliente'
              />
            </div>
          </div>
          <div className='box-inputs'>
            <div className='input-form'>
              <label htmlFor='model'>Modelo</label>
              <input
                onChange={(e) => changeChecklist({ ...checklist, model: e.target.value })}
                value={checklist.model ?? ''}
                type='text'
                id='model'
                placeholder='Modelo do veiculo'
              />
            </div>
            <div className='input-form'>
              <label htmlFor='kilometer'>Kilometragem</label>
              <input
                onChange={(e) => changeChecklist({ ...checklist, kilometer: e.target.value })}
                value={checklist.kilometer ?? ''}
                type='number'
                id='kilometer'
                placeholder='Kilometragem'
              />
            </div>
          </div>
          <div className='box-inputs'>
            <div className='input-form'>
              <label htmlFor='plate'>Placa</label>
              <input
                onChange={(e) => changeChecklist({ ...checklist, plate: e.target.value })}
                value={checklist.plate ?? ''}
                type='text'
                id='plate'
                placeholder='Placa'
              />
            </div>
            <div className='input-form'>
              <label htmlFor='checkin-date'>Data de entrada</label>
              <input
                onChange={(e) => changeChecklist({ ...checklist, checkin_date: e.target.value })}
                value={checklist.checkin_date ?? ''}
                type='date'
                id='checkin-date'
                placeholder='Data de entrada'
              />
            </div>
            <div className='input-form'>
              <label htmlFor='observation'>Observação</label>
              <textarea
                onChange={(e) => changeChecklist({ ...checklist, observations: e.target.value })}
                value={checklist.observations ?? ''}
                id='plate'
                placeholder='Observação: pertences dentro do veiculo, estado do veiculo etc...'
              >
              </textarea>
            </div>
          </div>
        </form>
        <div className='buttons-form'>
          <button onClick={handleForm} className='btn-save'>Salvar</button>
          <button onClick={cancell} className='btn-save'>Cancelar</button>
        </div>
      </div>
    </section>
  );
}

export { FormChecklist }
