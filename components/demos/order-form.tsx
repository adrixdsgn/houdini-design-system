"use client"

import * as React from "react"

import { Badge, MultiplierBadge } from "@/components/houdini/badge"
import { Checkbox } from "@/components/houdini/checkbox"
import { Input } from "@/components/houdini/input"
import {
  OrderDivider,
  OrderForm,
  OrderMore,
  OrderRow,
  OrderStepper,
  ProductType,
  ProductTypes,
  StrategyHeader,
} from "@/components/houdini/order-form"
import { Slider } from "@/components/houdini/slider"
import { Switch } from "@/components/houdini/switch"

const rupiah = (value: number) => `Rp${value.toLocaleString("id-ID")}`

export default function OrderFormDemo() {
  const [price, setPrice] = React.useState(8050)
  const [lot, setLot] = React.useState(200)
  const [strategy, setStrategy] = React.useState(true)
  const [stopPrice, setStopPrice] = React.useState(4850)
  const [loss, setLoss] = React.useState(3)

  return (
    <div className="flex w-full flex-wrap items-start justify-center gap-6">
      <OrderForm onSubmit={(e) => e.preventDefault()}>
        <ProductTypes defaultValue="day" aria-label="Product type">
          <ProductType value="day" title="Daytrading" badges={<><MultiplierBadge size="small">1x</MultiplierBadge><Badge variant="campaign-small">0% Fee</Badge></>}>
            Max Rp850.500.000
          </ProductType>
          <ProductType value="long" title="Long Term" badges={<MultiplierBadge size="small" type="margin">2.8</MultiplierBadge>}>
            Max Rp750.500.000
          </ProductType>
        </ProductTypes>
        <OrderDivider />
        <OrderRow label="Tipe Order">
          <Input aria-label="Tipe Order" size="32" defaultValue="Limit" readOnly />
        </OrderRow>
        <OrderRow label="Harga">
          <OrderStepper label="Harga" value={price} onValueChange={setPrice} step={25} format={rupiah} />
        </OrderRow>
        <OrderRow label="Lot">
          <OrderStepper label="Lot" value={lot} onValueChange={setLot} />
        </OrderRow>
        <OrderMore>Pengaturan transaksi lainnya</OrderMore>
        <OrderDivider />
        <div className="type-metadata-12-regular flex justify-between text-hds-text-tertiary">
          <span>Buying Power</span>
          <b>Rp1.000.000.000</b>
        </div>
        <Slider tone="yellow" defaultValue={[15]} />
        <div className="type-body-14-regular flex items-center gap-2">
          Total Beli
          <Badge variant="cash-limit">Cash Limit</Badge>
          <span className="type-body-14-extrabold ml-auto">{rupiah(price * lot * 100)}</span>
        </div>
      </OrderForm>

      <OrderForm onSubmit={(e) => e.preventDefault()}>
        <StrategyHeader control={<Switch checked={strategy} onCheckedChange={setStrategy} aria-label="Stop Loss/Take Profit" />}>
          Stop Loss/Take Profit
        </StrategyHeader>
        {strategy ? (
          <div className="flex flex-col gap-2">
            <div className="type-metadata-12-regular grid grid-cols-[165fr_131fr] items-center gap-2">
              <label className="flex items-center gap-2"><Checkbox defaultChecked className="size-4" />Harga Aktivasi Stop Loss</label>
              <span>Batas Kerugian</span>
              <OrderStepper label="Harga aktivasi" value={stopPrice} onValueChange={setStopPrice} step={25} format={(v) => v.toLocaleString("id-ID")} />
              <OrderStepper label="Batas kerugian" value={loss} onValueChange={setLoss} format={(v) => `${v}%`} />
            </div>
            <p className="type-metadata-12-regular">
              Jika harga pasar turun ke {rupiah(stopPrice)}, order jual dikirim untuk membatasi kerugian di sekitar <b>Rp150 (-{loss}%).</b>
            </p>
          </div>
        ) : (
          <p className="type-metadata-12-regular -mt-2 text-hds-text-tertiary">Jual otomatis untuk membatasi kerugian</p>
        )}
      </OrderForm>
    </div>
  )
}
