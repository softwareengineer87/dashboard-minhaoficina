'use client'

import { FormChecklist } from '@/components/FormChecklist';
import './checklist.css';
import { useContext, useEffect, useState } from 'react';
import EntryChecklist from '@/models/EntryChecklist';
import { useCustomer } from '@/data/hooks/useCustomer';
import { Auth } from '@/data/contexts/Auth';
import { EntryChecklists } from '@/components/EntryChecklists';

function Checklist() {

  const [entryChecklist, setEntryChecklist] = useState<Partial<EntryChecklist> | null>(null);

  const { business } = useContext(Auth);

  const {
    loadChecklists
  } = useCustomer();

  function selectedEntryChecklist(entryChecklist: Partial<EntryChecklist>) {
    setEntryChecklist(entryChecklist);
  }

  function cancell() {
    setEntryChecklist(null);
  }

  useEffect(() => {
    loadChecklists(business.payload?.businessId, 1);
  }, [entryChecklist]);

  return (
    <section className='checklist-container'>
      <div className='checklist'>
        {entryChecklist ? (
          <FormChecklist
            changeChecklist={setEntryChecklist}
            checklist={entryChecklist}
            cancell={cancell}
          />
        ) : (
          <section className='list'>
            <button
              className='btn-checklist'
              onClick={() => setEntryChecklist({})}
            >
              Criar Checklist de entrada
            </button>
            <EntryChecklists
              selectedEntryChecklist={selectedEntryChecklist}
            />
          </section>
        )}
      </div>
    </section>
  );

}

export default Checklist;
