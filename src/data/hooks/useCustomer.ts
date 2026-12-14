import EntryChecklist from "@/models/EntryChecklist";
import { baseURL } from "@/utils/api";
import { useContext, useEffect, useState } from "react";
import { Auth } from "../contexts/Auth";
import { PaginationModel } from "@/models/PaginationModel";
import { Customer } from "@/models/Customer";

function useCustomer() {

  const [message, setMessage] = useState<string>('');
  const [status, setStatus] = useState<boolean>(false);
  const [activeMessage, setActiveMessage] = useState<boolean>(false);
  const [entryChecklists, setEntryChecklists] = useState<EntryChecklist[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [pagination, setPagination] = useState<PaginationModel>({} as PaginationModel);

  const { business } = useContext(Auth);

  function handleActiveMessage() {
    setActiveMessage(true);
    setTimeout(() => {
      setActiveMessage(false);
    }, 4000);
  }

  async function saveChecklist(entryChecklist: Partial<EntryChecklist>) {
    try {
      const responseEntryChecklist = await fetch(`${baseURL}/customers/register-entry-checklist/${business.payload.businessId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          entryChecklistId: entryChecklist.entry_checklist_id,
          checkinDate: entryChecklist.checkin_date,
          observations: entryChecklist.observations,
          name: entryChecklist.name,
          email: entryChecklist.email,
          cpf: entryChecklist.cpf,
          phone: entryChecklist.phone,
          model: entryChecklist.model,
          kilometer: entryChecklist.kilometer,
          plate: entryChecklist.plate
        })
      });
      const dataEntryChecklist = await responseEntryChecklist.json();
      handleActiveMessage();
      if (dataEntryChecklist.statusCode === 500) {
        setMessage(dataEntryChecklist.message);
        setStatus(responseEntryChecklist.ok);
      }
      setMessage(dataEntryChecklist.message);
      setStatus(responseEntryChecklist.ok);
    } catch (error) {
      console.log(error);
    }
  }

  async function loadChecklists(businessId: string, page: number, name?: string) {
    try {
      const convertPage = page === 0 ? 1 : Number(page);
      let response;
      if (name) {
        response = await fetch(`${baseURL}/customers/entry-checklists/${businessId}?page=${convertPage}&name=${name}`, {
          credentials: 'include'
        });
      } else {
        response = await fetch(`${baseURL}/customers/entry-checklists/${businessId}?page=${convertPage}`, {
          credentials: 'include'
        });
      }
      if (response.status === 401) {
        handleActiveMessage();
      }
      const data = await response.json();
      setEntryChecklists(data.checklists);
      setPagination(data.pagination);
    } catch (error: any) {
      console.log(`Erro ao carregar checklists: ${error.message}`)
    }
  }

  async function getEntryChecklist(entryChecklistId: string) {
    const response = await fetch(`${baseURL}/customers/entry-checklist/${entryChecklistId}`);
    const data = await response.json();
    return data.entryChecklist;
  }

  async function getAllCustomers() {
    const response = await fetch(`${baseURL}/customers`);
    const data = await response.json();
    setCustomers(data);
  }

  useEffect(() => {
    getAllCustomers();
  }, [setCustomers]);

  return {
    entryChecklists,
    saveChecklist,
    loadChecklists,
    pagination,
    getEntryChecklist,
    customers,
    message,
    activeMessage,
    status,
    handleActiveMessage
  }

}

export { useCustomer }

