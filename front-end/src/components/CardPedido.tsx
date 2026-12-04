import { CalendarFold, Clock, User } from "lucide-react";

type CardPedidoProps = {
  id: number;
  name: string;
  date: string;
  orderTime: string;
  deliveredTime: string;
  total: number;
};

export function CardPedido({
  id,
  name,
  date,
  orderTime,
  deliveredTime,
  total,
}: CardPedidoProps) {
  return (
    <div className="rounded-md bg-[#F2DAAC] p-2 text-[#32343E]">
      <div className="flex justify-between">
        <p>#{id}</p>
        <select name="" id="" className="font-bold" defaultValue="Pendente">
          <option value="Pendente" disabled>
            Pendente
          </option>
          <option value="Retirado">Retirado</option>
          <option value="Cancelado">Cancelado</option>
        </select>
      </div>

      <div className="mt-2 flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <User size={16} />
          <p className="text-xs">{name}</p>
        </div>
        <div className="flex items-center gap-2">
          <CalendarFold size={16} />
          <p className="text-xs">{date}</p>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2">
            <Clock size={16} />
            <p className="text-xs">{orderTime}</p>
          </div>
          <div className="flex items-center gap-2">
            <Clock size={16} />
            <p className="text-xs">{deliveredTime ? deliveredTime : "-"}</p>
          </div>
        </div>
        <div className="mt-2 h-[2px] w-full bg-[#32343E]"></div>
        <p className="text-right text-lg font-bold">R${total}</p>
      </div>
    </div>
  );
}
