'use client'

import { useEffect, useState } from 'react';
import './checklist-detail.css';
import EntryChecklist from '@/models/EntryChecklist';
import { useCustomer } from '@/data/hooks/useCustomer';

export default function ChecklistDetail({
  params,
}: { params: { entry_checklist_id: string } }) {

  const [entryChecklist, setEntryChecklist] = useState<EntryChecklist>({} as EntryChecklist);

  const { entry_checklist_id } = params;
  const {
    getEntryChecklist
  } = useCustomer();

  async function detail() {
    const checklistDetail = await getEntryChecklist(entry_checklist_id);
    setEntryChecklist(checklistDetail);
  }

  useEffect(() => {
    detail();
  }, [entryChecklist]);

  return (
    <section className='checklist-detail-container'>
      <div className='checklist-detail'>
        <p>checklist id {entryChecklist.name}</p>
        <p>checklist detail</p>
      </div>
    </section>
  );
}
