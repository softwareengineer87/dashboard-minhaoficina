'use client'

import { Format } from "@/utils/Format";
import { StatisticCard } from "../StatisticCard";
import {
  IconCurrencyDollar,
  IconList,
  IconUsers
} from '@tabler/icons-react';
import { useStock } from "@/data/hooks/useStock";
import { useCustomer } from "@/data/hooks/useCustomer";

function Statistics() {

  const {
    totalValueProducts,
    productQuantity
  } = useStock();

  const {
    customers
  } = useCustomer();

  return (
    <section className='statistics'>
      <StatisticCard
        total={customers.length}
        description='Total de clientes'
        icon={<IconUsers />}
      />
      <StatisticCard
        total={Format.formatPrice(0)}
        description='Receita mensal'
        icon={<IconCurrencyDollar />}
      />
      <StatisticCard
        total={productQuantity}
        description='Total de produtos cadastrados'
        icon={<IconList />}
      />
      <StatisticCard
        total={Format.formatPrice(totalValueProducts)}
        description='Valor total em produtos'
        icon={<IconCurrencyDollar />}
      />
    </section>
  );
}

export { Statistics }

