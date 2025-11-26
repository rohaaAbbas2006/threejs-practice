// import { NestedResponse } from "../../types/NestedResponse";
import MouseCube from "@/components/MinimalCube/MouseCube";

export default async function Home() {
  // const res = await fetch("http://localhost:3000/data/nested.json");
  // const data: NestedResponse = await res.json();
  // const productData = data.data.orders.flatMap((order) => order.items);
  // const orders = data.data.orders;
  // const orderTags = productData.flatMap((item) => item.product?.tags || []);
  // const userAddress = data?.data?.user?.addresses.flatMap((address) => address);
  // const specificOrder = orders?.find((item) => item.orderId === 9001);
  // console.log({ data, productData, userAddress, specificOrder });
  return (
    <>
      <MouseCube />
    </>
  );
}
