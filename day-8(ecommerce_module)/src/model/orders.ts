import { orderType } from "../types/orderType.js";
export class Order{
    orderDetails:orderType;
    protected constructor(orderDetails:orderType){
        this.orderDetails=orderDetails;
    }
    getOrder():orderType{
        return this.orderDetails;
    }

}