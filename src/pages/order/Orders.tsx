import { Breadcrumbs, toast, useEffect, useState } from '@/utils/imports'
import SwitchStatus from './components/SwitchStatus'
import OrdersTable from '@/components/originui/comp-478-orders'
import type { Order } from './types/Order.type'
import { useMutation } from '@tanstack/react-query'
import { handleGetOrders } from './functions/handleGetOrders'
import { useGlobals } from '@/context/GlobalContext'
import Loader from '@/components/base/Loader'
import NoResults from '@/components/base/NoResults'
import { Button } from '@/components/ui/button'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function Orders() {
  const { domain } = useGlobals()
  const navigate = useNavigate()
  const { t } = useTranslation()

  const [status, setStatus] = useState<string>('paid')
  const [orders, setOrders] = useState<Order[]>([])

  // GET ALL ORDERS
  const mutationGetOrders = useMutation({
    mutationFn: () => handleGetOrders(domain, status),
    onError: (err: Error) => {
      toast.error(err.message)
    },
    onSuccess: (res) => {
      setOrders(res.items ?? []);
      toast.success(res.message);
    }
  });

  useEffect(() => {
    mutationGetOrders.mutate()
  }, [status])

  return (
    <div className="container flex flex-col items-center md:gap-24 gap-14 overflow-hidden">
      <Breadcrumbs title={["your", "orders"]} path={["home", "orders"]} />

      <div className='flex flex-col items-center justify-center gap-3'>
        <SwitchStatus setStatus={setStatus} />
        <Button className='cursor-pointer' onClick={() => navigate('new')}>
          {t('order.create_an_order')}
        </Button>
      </div>

      {
        mutationGetOrders.isPending ? <Loader />
          : mutationGetOrders.error ? <NoResults />
            : <OrdersTable data={orders} />
      }

    </div>
  )
}





