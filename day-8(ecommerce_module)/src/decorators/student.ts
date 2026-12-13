function course(target:Function){
    console.log("course decorator excuted..");
    console.log("class Nmae:",target);
}
@course
export class subject{
    name:string;
    constructor(name:string){
        this.name=name;
        console.log("subject object created")
    }
}