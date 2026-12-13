import{productType} from "../types/productType.js"
export class product{
    productDetails:productType;
    protected constructor(productDetails:productType){
        this.productDetails = productDetails;

    }
    getproduct():productType{
        return this.productDetails;
    }
}