import { useMutation } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate, useParams } from "react-router-dom";
import type { Language, Order, Status } from "./types/Order.type";
import { useGlobals } from "@/context/GlobalContext";
import { handleGetOrder } from "./functions/handleGetOrder";
import { handlePostOrder } from "./functions/handlePostOrder";
import { Breadcrumbs } from "@/utils/imports";
import type { ChangeEvent } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select";


export default function Order() {
  const { orderId } = useParams(); //<{ orderId?: string }>
  const { domain } = useGlobals()
  const navigate = useNavigate()
  const defaultOrder: Order = {
    id: "",
    userId: "",
    certificateId: "",
    name: "",
    description: "",
    price: 5.00,
    mobile: "",
    language: "AR", // as Language
    status: "paid", // as Status
    createdAt: "",
    updatedAt: ""
  }

  const [order, setOrder] = useState<Order>(defaultOrder)

  // GET ORDER
  const mutationGetOrder = useMutation({
    mutationFn: () => handleGetOrder(domain, orderId),
    onError: (err: Error) => {
      toast.error(err.message)
    },
    onSuccess: (res) => {
      setOrder(res.order);
      toast.success(res.message);
    }
  });

  // POST ORDER
  const mutationPostOrder = useMutation({
    mutationFn: () => handlePostOrder(domain, order),
    onError: (err: Error) => {
      toast.error(err.message)
    },
    onSuccess: (res) => {
      navigate('/orders')
      toast.success(res.message);
    }
  });

  useEffect(() => {
    if (orderId)
      mutationGetOrder.mutate()
  }, [orderId])

  // Generic change handler for text/number inputs
  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (orderId) return
    const { name, value } = e.target;
    setOrder(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // For select inputs (Language, Status)
  const handleSelectChange = (name: keyof Order, value: string) => {
    setOrder(prev => ({
      ...prev,
      [name]: value as Language | Status
    }));
  };

  const handleSubmit = () => {
    const requiredFields: (keyof Order)[] = [
      "name",
      "description",
      "mobile",
      "language"
    ];

    // Find any missing value
    const missingFields = requiredFields.filter(
      key => order[key] === "" || order[key] === null || order[key] === undefined
    );

    // Validate mobile format again
    const mobileRegex = /^\+\d{9,}$/;
    const invalidMobile = !mobileRegex.test(order.mobile);

    if (missingFields.length > 0) {
      toast.error(`Please fill in all required fields: ${missingFields.join(", ")}`);
      return;
    }

    if (invalidMobile) {
      toast.error("Invalid format. Use +1234567890");
      return;
    }
    mutationPostOrder.mutate()
  };



  return (
    <div className="container flex flex-col items-center md:gap-24 gap-14 overflow-hidden">
      <Breadcrumbs title={["your", "order"]} path={["home", "orders", orderId ? 'order' : 'new_order']} />

      <Card className="w-full flex flex-wrap max-w-3xl shadow-lg sm:rounded-2xl rounded-none">
        <CardHeader>
          <CardTitle className="text-2xl font-semibold">Order Details</CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Name */}
          <div className="w-full">
            <Label htmlFor="name">Name</Label>
            <Input disabled={orderId ? true : false} id="name" name="name" value={order.name} onChange={handleChange} />
          </div>

          {/* Description */}
          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea disabled={orderId ? true : false} id="description" name="description" value={order.description} onChange={handleChange} />
          </div>

          {/* Price */}
          <div>
            <Label htmlFor="price">Price</Label>
            <Input disabled={true} id="price" name="price" type="number" step="0.01" value={order.price} />
          </div>

          {/* Mobile */}
          <div>
            <Label htmlFor="mobile">Mobile</Label>
            <Input
              disabled={orderId ? true : false}
              id="mobile" name="mobile"
              value={order.mobile}
              onChange={handleChange}
            />
          </div>

          {/* Language */}
          <div>
            <Label htmlFor="language">Language</Label>
            <Select
              disabled={orderId ? true : false}
              onValueChange={val => handleSelectChange("language", val)}
              value={order.language}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select language" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="EN">English</SelectItem>
                <SelectItem value="AR">Arabic</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Status */}
          <div>
            <Label htmlFor="status">Status</Label>
            <Select disabled={true} value={order.status}>
              <SelectTrigger>
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="paid">Paid</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* CertificateId */}
          {
            order.certificateId && order.status === 'completed' &&
            (
              <Link to={`/certificates/make-one/${order.certificateId}`}>
                <Button
                  className="w-full cursor-pointer"
                >
                  GO to certificate
                </Button>
              </Link>
            )
          }

          {/* Submit */}
          {!orderId &&
            <Button disabled={mutationPostOrder.isPending ? true : false}
              className="w-full mt-4 cursor-pointer"
              onClick={handleSubmit}
            >
              {
                mutationPostOrder.isPending ? 'loading...' : 'post Order'
              }
            </Button>}
        </CardContent>
      </Card>
    </div >
  )
}
